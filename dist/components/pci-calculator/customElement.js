import { c as s } from "../../chunks/runtime.js";
import { html as i } from "lit-html";
import { c as d } from "../../chunks/pciUtils.js";
import { createRef as c, ref as o } from "lit-html/directives/ref.js";
import { LitElement as n, safeClassMap as a } from "@arcgis/lumina";
import { css as r } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const u = r`/** @license
 * Copyright 2025 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */:host{display:block;--calcite-label-margin-bottom: 0}.label-display{display:block;padding-bottom:1rem}.display-flex{display:flex}.display-grid{display:grid}.display-table{display:table}.display-inline-table{display:inline-table}.display-none{display:none}.display-inherit{display:inherit}.padding-top-1{padding-top:1rem}.main-input{width:300px;padding-inline-end:1rem}.float-end{float:inline-end}.position-relative{position:relative}.position-right{position:absolute;right:0}`;
class p extends n {
  constructor() {
    super(...arguments), this.showAddDeduct = !1, this._deductValuesElement = c();
  }
  static {
    this.properties = { showAddDeduct: 16 };
  }
  static {
    this.styles = u;
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------
  /** Renders the component. */
  render() {
    const t = this.showAddDeduct ? "display-none" : "display-grid", e = this.showAddDeduct ? "position-relative" : "display-none";
    return i`<div class=${a(t)}><div class="label-display"><calcite-label class="label-display">\r\n              Enter comma delimited deduct values${this._getDeductValuesInput()}</calcite-label></div><div>${this._getCalculateButton()}</div></div><div class=${a(e)}><div class="position-right"><calcite-action appearance=transparent class="float-end" icon=x @click=${() => this._toggleShowAddDeduct()} scale=s text></calcite-action></div><deduct-calculator class="display-grid padding-top-1" @deductValueComplete=${this._addDeductValue}></deduct-calculator></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Load the calculate deduct values calculate UI
   *
   * @returns calculate deduct value UI node
   * @protected
   */
  _getDeductValuesInput() {
    return i`<div class="display-flex"><calcite-input class="main-input" ${o(this._deductValuesElement)}></calcite-input><calcite-action appearance=transparent icon=plus-circle @click=${() => this._toggleShowAddDeduct()} scale=s text></calcite-action></div>`;
  }
  /**
   * Add the calculate PCI button
   *
   * @returns calculate PCI button
   * @protected
   */
  _getCalculateButton() {
    return this._deductValuesElement.value ? i`<calcite-button @click=${() => this._calculatePCI(this._deductValuesElement?.value?.value || "")}>\r\n        Calculate PCI</calcite-button>` : void 0;
  }
  /**
   * Toggle the value that controls show/hide of the deduct value UI
   *
   * @protected
   */
  _toggleShowAddDeduct() {
    this.showAddDeduct = !this.showAddDeduct;
  }
  /**
   * Hide the calculate deduct value UI and add the newly calculated value
   *
   * @param event the event from the calculate deduct value control
   * @protected
   */
  _addDeductValue(t) {
    this._toggleShowAddDeduct(), this._deductValuesElement.value && (this._deductValuesElement.value.value += Math.abs(parseFloat(this._deductValuesElement.value.value)) > 0 ? `,${t.detail}` : t.detail);
  }
  /**
   * Calculate the PCI value based on the ASTM methodology
   *
   * @param deductValuesString string with comma delimited numbers
   * Survery123 does not accept array type arguments for passing to scripts.
   * The string will be parsed within the script that will be consumed by Survey123
   * @protected
   */
  _calculatePCI(t) {
    const e = d(t, !0), l = e <= 10 ? "Failed" : e <= 25 ? "Serious" : e <= 40 ? "Very Poor" : e <= 55 ? "Poor" : e <= 70 ? "Fair" : e <= 85 ? "Satisfactory" : "Good";
    console.log(`PCI: ${e}`), console.log(`Rating: ${l}`), alert("See debug console for results");
  }
}
s("pci-calculator", p);
export {
  p as PciCalculator
};
