import { c as n } from "../../chunks/runtime.js";
import { html as r, nothing as c } from "lit";
import { LitElement as a, createEvent as l, noShadowRoot as o } from "@arcgis/lumina";
import { css as d } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const h = d`@layer{/** @license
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
 */.icon-text{@apply truncate;}}`;
class p extends a {
  constructor() {
    super(...arguments), this.templateHierarchy = [], this.solutionItemSelected = l();
  }
  static {
    this.properties = { selectedItemId: 3, templateHierarchy: 2 };
  }
  static {
    this.styles = h;
  }
  static {
    this.shadowRootOptions = o;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("templateHierarchy") && (this.hasUpdated || this.templateHierarchy?.length > 0) && this.valueWatchHandler(this.templateHierarchy, t.get("templateHierarchy"));
  }
  valueWatchHandler(t, e) {
    t && t !== e && Array.isArray(t) && t.length > 0 && this._treeItemSelected(t[0].id);
  }
  load() {
    this.valueWatchHandler(this.templateHierarchy, []);
  }
  /** Renders the component. */
  render() {
    return r`<calcite-tree>${this.renderHierarchy(this.templateHierarchy)}</calcite-tree>`;
  }
  renderHierarchy(t) {
    return t.map((e) => {
      const i = !!(this.selectedItemId && this.selectedItemId === e.id);
      return e.dependencies && e.dependencies.length > 0 ? r`<calcite-tree-item @click=${(s) => this._treeItemSelected(e.id, s)} .selected=${i}><solution-item-icon .type=${e.type} .typeKeywords=${e.typeKeywords}></solution-item-icon><span class="icon-text" title=${e.title ?? c}>${e.title}</span><calcite-tree slot=children>${this.renderHierarchy(e.dependencies)}</calcite-tree></calcite-tree-item>` : r`<calcite-tree-item @click=${(s) => this._treeItemSelected(e.id, s)} .selected=${i}><solution-item-icon .type=${e.type} .typeKeywords=${e.typeKeywords}></solution-item-icon><span class="icon-text" title=${e.title ?? c}>${e.title}</span></calcite-tree-item>`;
    });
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
  _treeItemSelected(t, e = void 0) {
    const i = e?.target?.closest("calcite-tree-item");
    i && (i.expanded = !i?.expanded), this.selectedItemId = t, this.solutionItemSelected.emit(t);
  }
}
n("solution-contents", p);
export {
  p as SolutionContents
};
