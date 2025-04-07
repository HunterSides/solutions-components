import { c as a } from "../../chunks/runtime.js";
import { u as c } from "../../chunks/useT9n.js";
import { html as l, nothing as d } from "lit";
import { LitElement as p, createEvent as n } from "@arcgis/lumina";
import { css as h } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const m = h`/** @license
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
 */:host{display:block}.padding-start-1{padding-inline-start:1rem}.border-override{--calcite-accordion-border-color: var(--calcite-color-border-1) !important}.display-flex{display:flex}.align-center{align-items:center}.solution-list-item-label{color:var(--calcite-color-text-1);font-size:var(--calcite-font-size--1)}.solution-list-item-label,.solution-list-item-description{font-family:var(--calcite-font-family);font-weight:var(--calcite-font-weight-normal);overflow-wrap:break-word;word-break:break-word}.solution-list-item-description{font-size:var(--calcite-font-size--2);margin-block-start:.125rem;color:var(--calcite-color-text-3)}.solution-list-item-content{display:flex;flex:1 1 auto;flex-direction:column;justify-content:center;line-height:1.375}`;
class u extends p {
  constructor() {
    super(...arguments), this.listSelectionMode = "none", this.templateInfos = [], this._sortedTemplateInfos = [], this._translations = c({ name: "solution-item-accordion" }), this._sortOrder = [
      "Hub Site Application",
      "Hub Page",
      "Web Experience",
      "Instant App",
      "Web Mapping Application",
      "Dashboard",
      "StoryMap",
      "Form",
      "QuickCapture Project",
      "Workflow",
      "Big Data Analytic (hosted)",
      "Real Time Analytic (hosted)",
      "Feed (hosted)",
      "Tool",
      "Notebook",
      "Data Pipeline",
      "Project Package",
      "Desktop Application Template",
      "TypeNotFound",
      "Web Map",
      "Web Scene",
      "Feature Layer (hosted, view)",
      "Feature Layer (hosted)",
      "Table (hosted, view)",
      "Table (hosted)",
      "Tile Layer",
      "CSV",
      "Microsoft Excel",
      "Microsoft Word",
      "Report Template",
      "Rule Package",
      "Group"
    ], this.solutionItemHover = n(), this.solutionItemSelect = n(), this.solutionTypeHover = n();
  }
  static {
    this.properties = { locale: 1, listSelectionMode: 1, templateInfos: 0, _sortedTemplateInfos: 16, _translations: 16 };
  }
  static {
    this.styles = m;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("templateInfos") && (this.hasUpdated || this.templateInfos?.length > 0) && this.templateInfosWatchHandler();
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
  async templateInfosWatchHandler() {
    this._sortedTemplateInfos = this._sortTemplates();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Collapses all items in the accordion. */
  async collapseAll() {
    this.el?.shadowRoot?.querySelectorAll("calcite-accordion-item")?.forEach((i) => {
      i.expanded = !1;
    });
  }
  /**
   * Deselects all items in the accordion and closes the accordion item containing it.
   * Only applies when selectionMode is "single" or "single-persist".
   */
  async deselectAll() {
    (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") && this.el?.shadowRoot?.querySelectorAll("calcite-list-item")?.forEach((i) => {
      i.selected && (i.selected = !1, (i.parentElement?.parentElement).expanded = !1);
    });
  }
  /**
   * Selects an item in the accordion and expands the accordion item containing it.
   * Only applies when selectionMode is "single" or "single-persist".
   *
   * @param id the id of the item to select
   */
  async selectItem(e) {
    (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") && this.el?.shadowRoot?.querySelectorAll("calcite-list-item")?.forEach((t) => {
      t.id === e && (t.selected = !0, (t.parentElement?.parentElement).expanded = !0);
    });
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    this._sortedTemplateInfos = this._sortTemplates();
  }
  /** Renders the component. */
  render() {
    return this._getAccordion();
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Deselect all items in the accordion except the one with the provided id.
   * Only applies when selectionMode is "single" or "single-persist".
   *
   * @param id the id of the item to keep selected
   * @protected
   */
  _deselectOthers(e) {
    (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") && this.el?.shadowRoot?.querySelectorAll("calcite-list-item")?.forEach((t) => {
      t.id !== e && (t.selected = !1);
    });
  }
  /**
   * Get the Accordion component
   *
   * @returns the Accordion component
   * @protected
   */
  _getAccordion() {
    const e = [], i = this._sortedTemplateInfos.reduce((t, s) => {
      const o = this._getTypeForDisplay(s.type, s.typeKeywords);
      return e.indexOf(o) < 0 && (e.push(o), t.push(this._getAccordionItem(s))), t;
    }, []);
    return l`<calcite-accordion class="border-override" selection-mode=single>${i}</calcite-accordion>`;
  }
  /**
   * Get the Accordion Item component with the appropriate icon and template type
   * Only one accordion item per type.
   *
   * @param templateInfo the current templateInfo to handle
   * @returns the Accordion Item component
   * @protected
   */
  _getAccordionItem(e) {
    const i = this._getTypeForDisplay(e.type, e.typeKeywords), t = this._sortedTemplateInfos.filter((s) => this._getTypeForDisplay(s.type, s.typeKeywords) === i);
    return l`<calcite-accordion-item .description=${`${i} (${t.length})`} @mouseenter=${() => this.solutionTypeHover.emit({ itemType: i, entering: !0 })} @mouseleave=${() => this.solutionTypeHover.emit({ itemType: i, entering: !1 })}><solution-item-icon class="padding-start-1 display-flex align-center" slot=actions-start .type=${e.type} .typeKeywords=${e.typeKeywords}></solution-item-icon>${this._getList(t)}</calcite-accordion-item>`;
  }
  /**
   * Get the list of template infos for the current type
   *
   * @param templateInfos filtered list of templateInfos for the current type
   * @returns the List component
   * @protected
   */
  _getList(e) {
    const i = this._sortTemplatesByTitle(e);
    return l`<calcite-list label selection-appearance=border .selectionMode=${this.listSelectionMode}>${i.map((t) => this._getListItem(t))}</calcite-list>`;
  }
  /**
   * Get list item for the current type
   *
   * @param templateInfo the current templateInfo to handle
   * @returns the List item component
   * @protected
   */
  _getListItem(e) {
    return l`<calcite-list-item id=${e.id ?? d} @mouseenter=${() => this.solutionItemHover.emit({ itemId: e.id, entering: !0 })} @mouseleave=${() => this.solutionItemHover.emit({ itemId: e.id, entering: !1 })} @calciteListItemSelect=${() => {
      this._deselectOthers(e.id), this.solutionItemSelect.emit({ itemId: e.id, selected: !0 });
    }} .value=${e.id}><div class="solution-list-item-content" slot=content><div class="solution-list-item-label">${e.title}</div><div class="solution-list-item-description">${e.snippet}</div></div>${e.url ? l`<div slot=actions-end><calcite-action icon=launch .id=${e.id + "-launch"} @click=${() => window.open(e.url, "_blank")} text></calcite-action><calcite-tooltip overlay-positioning=fixed .referenceElement=${e.id + "-launch"}><span>${this._translations?.openDetails}</span></calcite-tooltip></div>` : null}</calcite-list-item>`;
  }
  /**
   * Sort the templates based on the title
   *
   * @returns the sorted templates
   * @protected
   */
  _sortTemplatesByTitle(e) {
    return e.sort((i, t) => i.title < t.title ? -1 : i.title > t.title ? 1 : 0);
  }
  /**
   * Sort the templates based on the defined order in _sortOrder
   *
   * @returns the sorted templates
   * @protected
   */
  _sortTemplates() {
    return this.templateInfos.sort((e, i) => {
      const t = this._getTypeForSort(e), s = this._getTypeForSort(i), o = this._sortOrder.indexOf(t), r = this._sortOrder.indexOf(s);
      return o - r;
    });
  }
  /**
   * This function will update the type value to match how we would like it sorted.
   *
   * @param templateInfo
   * @returns the sorted templates
   * @protected
   */
  _getTypeForSort(e) {
    let i = this._getTypeForDisplay(e.type, e.typeKeywords);
    return this._sortOrder.indexOf(i) < 0 && (i = "TypeNotFound"), i;
  }
  /**
   * This function will update the type value to match how we would like it displayed.
   *
   * @param type the current item type
   * @param typeKeywords the type keywords for the current item
   * @returns the updated type value
   * @protected
   */
  _getTypeForDisplay(e, i) {
    let t = e;
    if (e === "Feature Service") {
      const s = i.indexOf("View Service") > -1, o = i.indexOf("Table") > -1;
      t = s && o ? "Table (hosted, view)" : o ? "Table (hosted)" : s ? "Feature Layer (hosted, view)" : "Feature Layer (hosted)";
    }
    return e === "Web Mapping Application" && (t = i.indexOf("configurableApp") > -1 ? "Instant App" : t), t = e === "Geoprocessing Service" ? "Tool" : t, t = e === "Feed" ? "Feed (hosted)" : t, t = e === "Real Time Analytic" ? "Real Time Analytic (hosted)" : t, t = e === "Big Data Analytic" ? "Big Data Analytic (hosted)" : t, t = e === "Vector Tile Service" ? "Tile Layer" : t, t;
  }
}
a("solution-item-accordion", u);
export {
  u as SolutionItemAccordion
};
