import { c as r } from "../../chunks/runtime.js";
import { u as s } from "../../chunks/useT9n.js";
import { html as a } from "lit";
import { LitElement as n, createEvent as l } from "@arcgis/lumina";
import { css as o } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const c = o`/** @license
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
 */:host{@apply block;}.container-border{@apply overflow-y-auto;}.org-var-header{@apply mx-0 mt-0 mb-4;}`;
class h extends n {
  constructor() {
    super(...arguments), this.value = "", this._organizationVariables = [], this._translations = s({ name: "solution-organization-variables" }), this.organizationVariableSelected = l();
  }
  static {
    this.properties = { locale: 1, value: 3, _organizationVariables: 16, _translations: 16 };
  }
  static {
    this.styles = c;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("value") && (this.hasUpdated || this.value !== "") && this.valueWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  valueWatchHandler() {
    this._organizationVariables = JSON.parse(this.value);
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
  }
  /** Renders the component. */
  render() {
    return a`<div><h4 class="org-var-header">${this._translations.orgVariables}</h4></div><div class="container-border"><calcite-tree id=variable-label>${this._renderHierarchy(this._organizationVariables)}</calcite-tree></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /**
   * Renders the organization based variable items the user can insert at runtime
   *
   * @param objs a list of organization variables to render
   */
  _renderHierarchy(e) {
    return e.map((i) => a`<calcite-tree-item @click=${() => this._treeItemSelected(i.id, i.value)}>${i.title}</calcite-tree-item>`);
  }
  /**
   * Publishes the `organizationVariableSelected` event containing `itemId`, the id of the selected variable and the value of the variable.
   *
   * @param itemId Item id as reported by click event
   * @param value Variable id as reported by click event
   */
  _treeItemSelected(e, t) {
    this.organizationVariableSelected.emit({
      itemId: e,
      value: t
    });
  }
}
r("solution-organization-variables", h);
export {
  h as SolutionOrganizationVariables
};
