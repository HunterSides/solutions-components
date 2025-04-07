import { c as o } from "../../chunks/runtime.js";
import { html as i } from "lit-html";
import { E as a, a as s, b as u } from "../../chunks/pciUtils.js";
import { createRef as c, ref as n } from "lit-html/directives/ref.js";
import { LitElement as p, createEvent as m } from "@arcgis/lumina";
import { css as d } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const y = d`/** @license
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
 */:host{display:block;--calcite-label-margin-bottom: 0}.label-display{display:block;padding-bottom:1rem}`;
class h extends p {
  constructor() {
    super(...arguments), this._densityElement = c(), this._typeElement = c(), this._severityElement = c(), this._types = Object.keys(a).filter((e) => !isNaN(Number(a[e]))), this.deductValueComplete = m();
  }
  static {
    this.styles = y;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------
  /** Renders the component. */
  render() {
    return i`<div class="label-display"><calcite-label class="label-display">\r\n            Density %${this._getDensityInput()}</calcite-label><calcite-label class="label-display">\r\n            Type${this._getTypeInput()}</calcite-label><calcite-label class="label-display">\r\n            Severity${this._getSeverityInput()}</calcite-label></div><div>${this._getCalculateInput()}</div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Render the density input
   *
   * @returns a node with a control to set the density number (float)
   * @protected
   */
  _getDensityInput() {
    return i`<calcite-input max=100 min=0 type=number ${n(this._densityElement)}></calcite-input>`;
  }
  /**
   * Render the distress type input
   *
   * @returns a node with a control that shows the distress type name and value
   * for example ALLIGATOR_CRACKING (1)
   * @protected
   */
  _getTypeInput() {
    return i`<calcite-select label ${n(this._typeElement)}>${this._types.map((e, t) => i`<calcite-option .value=${a[e].toString()}>${`${e} (${t + 1})`}</calcite-option>`)}</calcite-select>`;
  }
  /**
   * Render the distress type input
   *
   * @returns a node with a control that shows the distress type name and value
   * for example ALLIGATOR_CRACKING (1)
   * @protected
   */
  _getSeverityInput() {
    return i`<calcite-select label ${n(this._severityElement)}><calcite-option .value=${s.H}>\r\n          High</calcite-option><calcite-option .value=${s.M}>\r\n          Medium</calcite-option><calcite-option .value=${s.L}>\r\n          Low</calcite-option></calcite-select>`;
  }
  /**
   * Render calculate deduct value button
   *
   * @returns a node with a control that calculates the deduct value
   * @protected
   */
  _getCalculateInput() {
    const e = this._typeElement.value && parseFloat(this._typeElement.value.value), t = this._severityElement.value && this._severityElement.value.value, l = this._densityElement.value && parseFloat(this._densityElement.value.value);
    return i`<calcite-button @click=${() => this._calculateDeduct(e, t, l)}>\r\n        Calculate Deduct Value</calcite-button>`;
  }
  /**
   * Calculate the deduct value based on the user inputs using the ASTM methodology
   *
   * @param type distress type 1-19 based on ASTM
   * @param severity "H" | "M" | "L" high, med, low based on ASTM
   * @param density percent density of the distress type and severity based on total sample area
   * @protected
   */
  _calculateDeduct(e, t, l) {
    if (e && t && !isNaN(l)) {
      const r = u(e.toString(), t.toString(), l.toString(), !0);
      this.deductValueComplete.emit(r), alert(r);
    } else
      alert("Type, severity, and a density number are required");
  }
}
o("deduct-calculator", h);
export {
  h as DeductCalculator
};
