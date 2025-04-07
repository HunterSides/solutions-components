import { c as s } from "../../chunks/runtime.js";
import { _ as l } from "../../chunks/solution-store.js";
import { u as o } from "../../chunks/useT9n.js";
import { html as a, nothing as i } from "lit";
import { LitElement as c, noShadowRoot as n, safeStyleMap as e } from "@arcgis/lumina";
import { css as r } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const h = r`@layer{/** @license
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
 */.configuration-container{@apply w-full h-full relative;}.configuration{@apply absolute top-0 right-0 bottom-0 left-0 flex p-2 border-lightgray;}.config-tabs{@apply w-full;}.config-tab{@apply w-full overflow-y-auto;height:inherit}}`;
class b extends c {
  constructor() {
    super(...arguments), this.itemId = "", this.solutionVariables = "", this.organizationVariables = "", this._translations = o({ name: "solution-item" });
  }
  static {
    this.properties = { authentication: 0, itemId: 3, locale: 1, solutionVariables: 3, organizationVariables: 3, itemType: 16, _translations: 16 };
  }
  static {
    this.styles = h;
  }
  static {
    this.shadowRootOptions = n;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("itemId") && (this.hasUpdated || this.itemId !== "") && this.itemIdWatchHandler(), t.has("locale") && this.localeWatchHandler();
  }
  itemIdWatchHandler() {
    const t = l.getItemInfo(this.itemId);
    this.itemType = t?.type;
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
  /** Called once just after the component is first connected to the DOM. */
  load() {
  }
  /** Renders the component. */
  render() {
    return a`<div class="configuration-container"><div class="configuration">${this._showGroupTabs(this.itemType === "Group")}${this._showItemTabs(this.itemType !== "Group")}</div></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Events
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Public Methods
  //
  //--------------------------------------------------------------------------
  /**
   * Render tabs based on group item types
   *
   * @param visible Should the current tab be visible
   */
  _showGroupTabs(t) {
    return a`<calcite-tabs class="config-tabs" style=${e({ display: t ? "inherit" : "none" })}><calcite-tab-nav slot=tab-nav><calcite-tab-title>${this._translations.groupDetailsTab}</calcite-tab-title><calcite-tab-title>${this._translations.sharingTab}</calcite-tab-title></calcite-tab-nav><calcite-tab class="config-tab" id=group-tab selected><solution-item-details itemId=${this.itemId ?? i} .locale=${this.locale}></solution-item-details></calcite-tab><calcite-tab class="config-tab" id=share-tab><solution-item-sharing .groupId=${this.itemId} .locale=${this.locale}></solution-item-sharing></calcite-tab></calcite-tabs>`;
  }
  /**
   * Render tabs based for an items details, data, and props section from a template
   *
   * @param visible Should the current tab be visible
   */
  _showItemTabs(t) {
    return a`<calcite-tabs class="config-tabs" style=${e({ display: t ? "inherit" : "none" })}><calcite-tab-nav slot=tab-nav><calcite-tab-title>${this._translations.itemDetailsTab}</calcite-tab-title><calcite-tab-title>${this._translations.dataTab}</calcite-tab-title><calcite-tab-title>${this._translations.propertiesTab}</calcite-tab-title><calcite-tab-title>${this._translations.resourcesTab}</calcite-tab-title></calcite-tab-nav><calcite-tab class="config-tab" selected><solution-item-details itemId=${this.itemId ?? i} .locale=${this.locale}></solution-item-details></calcite-tab><calcite-tab class="config-tab" id=data-tab><solution-template-data instanceid=data itemId=${this.itemId ?? i} .locale=${this.locale} .organizationVariables=${this.organizationVariables} .solutionVariables=${this.solutionVariables}></solution-template-data></calcite-tab><calcite-tab class="config-tab" id=props-tab><solution-template-data instanceid=properties itemId=${this.itemId ?? i} .locale=${this.locale} .organizationVariables=${this.organizationVariables} .solutionVariables=${this.solutionVariables}></solution-template-data></calcite-tab><calcite-tab class="config-tab" id=resources-tab><solution-resource-item .authentication=${this.authentication} class="solutions-resource-container" itemId=${this.itemId ?? i} .locale=${this.locale}></solution-resource-item></calcite-tab></calcite-tabs>`;
  }
}
s("solution-item", b);
export {
  b as SolutionItem
};
