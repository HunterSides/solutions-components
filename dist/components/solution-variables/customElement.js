import { c as s } from "../../chunks/runtime.js";
import { u as r } from "../../chunks/useT9n.js";
import { html as a, nothing as l } from "lit";
import { LitElement as n, createEvent as c } from "@arcgis/lumina";
import { css as o } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const h = o`/** @license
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
 */:host{@apply block;}.container-border{@apply overflow-y-hidden;}.org-var-header{@apply my-4 mx-0;}.icon-text{@apply truncate;}`;
class d extends n {
  constructor() {
    super(...arguments), this.value = "", this._solutionVariables = [], this._translations = r({ name: "solution-variables" }), this.solutionVariableSelected = c();
  }
  static {
    this.properties = { value: 3, locale: 1, _solutionVariables: 16, _translations: 16 };
  }
  static {
    this.styles = h;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("locale") && this.localeWatchHandler(), t.has("value") && (this.hasUpdated || this.value !== "") && this.valueWatchHandler();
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
    this._solutionVariables = JSON.parse(this.value);
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
  }
  /** Renders the component. */
  render() {
    return a`<div><h4 class="org-var-header">${this._translations.solVariables}</h4></div><div class="container-border"><calcite-tree id=variable-label>${this._renderHierarchy(this._solutionVariables)}</calcite-tree></div>`;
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
   * Render the solution item variables that the user can insert into temaplates at runtime.
   *
   * @param objs a list of variable items that have been gathered from the solutions templates
   */
  _renderHierarchy(t) {
    return t.map((e) => e.dependencies && e.dependencies.length > 0 ? a`<calcite-tree-item @click=${this._toggleExpand}><solution-item-icon .type=${e.type}></solution-item-icon><span class="icon-text" title=${e.title ?? l}>${e.title}</span><calcite-tree slot=children>${this._renderHierarchy(e.dependencies)}</calcite-tree></calcite-tree-item>` : a`<calcite-tree-item @click=${() => this._treeItemSelected(e.id, e.value)}>${e.title}</calcite-tree-item>`);
  }
  /**
   * Publishes the `solutionVariableSelected` event containing `itemId`, the id of the selected variable and the value of the variable.
   *
   * @param id Item id as reported by click event
   * @param value Variable id as reported by click event
   */
  _treeItemSelected(t, i) {
    this.solutionVariableSelected.emit({
      itemId: t,
      value: i
    });
  }
  /**
   * Toggle the tree item that was clicked
   *
   * @param evt the clicks mouse event
   */
  _toggleExpand(t = void 0) {
    const i = t?.target?.closest("calcite-tree-item");
    i && (i.expanded = !i.expanded);
  }
}
s("solution-variables", d);
export {
  d as SolutionVariables
};
