import { c as n } from "../../chunks/runtime.js";
import { u as l } from "../../chunks/useT9n.js";
import { html as s } from "lit";
import { createRef as r, ref as c } from "lit-html/directives/ref.js";
import { LitElement as d, createEvent as o, safeClassMap as h } from "@arcgis/lumina";
import { css as p } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const m = p`/** @license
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
 */:host{display:block;--solutions-theme-foreground-color: var(--calcite-color-foreground-1)}.width-full{width:100%}.width-26{width:26%!important}.height-full{height:100%}.display-flex{display:flex}.border-bottom-1{border-width:0px;border-bottom-width:1px;border-style:solid;border-color:var(--calcite-color-border-3)}.border-right{border-right:1px solid var(--calcite-color-border-3)}.action-bar-size{height:51px;width:100%}.map-list{position:absolute;display:flex;flex-direction:column;animation:calcite-scrim-fade-in var(--calcite-internal-animation-timing-medium) ease-in-out;background-color:var(--calcite-color-background);z-index:1000;width:100%;height:fit-content}.display-none{display:none}.align-center{align-items:center}.adjusted-height{max-height:calc(100% - 52px);overflow-y:auto}`;
class f extends d {
  constructor() {
    super(...arguments), this.mapInfos = [], this._mapListExpanded = !1, this._translations = l({ name: "map-picker" }), this._list = r(), this._loadedId = "", this._skipEditCheck = !1, this.beforeMapInfoChange = o(), this.mapInfoChange = o();
  }
  static {
    this.properties = { locale: 1, mapInfos: 0, isMapLayout: 5, _mapListExpanded: 16, _translations: 16 };
  }
  static {
    this.styles = m;
  }
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapInfos") && (this.hasUpdated || this.mapInfos?.length > 0) && this.mapInfosWatchHandler(this.mapInfos, e.get("mapInfos"));
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Called each time the _webMapInfo prop is changed. */
  _webMapInfoWatchHandler(e, t) {
    e && JSON.stringify(e) !== JSON.stringify(t) && (this._loadedId = e?.id, this.mapInfoChange.emit(e));
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called each time the mapInfos prop is changed. */
  async mapInfosWatchHandler(e, t) {
    e && JSON.stringify(e) !== JSON.stringify(t) && this._webMapSelected(e[0]);
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  async setMapByID(e, t = !1) {
    this._skipEditCheck = t;
    const i = this.mapInfos?.filter((a) => a.id === e);
    e && i?.length > 0 && this._webMapSelected(i[0]), this._skipEditCheck = !1;
  }
  /** Closes the list */
  async close() {
    this._mapListExpanded && (this._mapListExpanded = !1);
  }
  /** Expands the list */
  async toggle(e) {
    this._mapListExpanded = e;
  }
  /** Renders the component. */
  render() {
    return s`${this._getToolbar()}${this._getMapNameList(this._mapListExpanded)}`;
  }
  /** Called once after the component has loaded */
  loaded() {
    console.log("MP loaded");
    const e = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : void 0;
    e && this._webMapSelected(e);
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Get a calcite action group for the map list
   * Actions do not support multiple icons so this uses a block
   *
   * @returns the dom node for the action group
   * @protected
   */
  _getMapPicker() {
    const e = "map-picker-expand-toggle", t = this._mapListExpanded ? "chevron-up" : "chevron-down";
    return s`<div class="width-full"><calcite-button alignment=icon-end-space-between appearance=transparent class="width-full height-full" .iconEnd=${t} icon-start=map id=${e} kind=neutral @click=${() => this._chooseMap()} width=full>${this._webMapInfo?.name}</calcite-button><calcite-tooltip placement=bottom .referenceElement=${e}><span>${this._translations.switchMap}</span></calcite-tooltip></div>`;
  }
  /**
   * Create the toolbar (controls used for map and app interactions)
   *
   * @returns The dom node with the toolbar
   * @protected
   */
  _getToolbar() {
    return s`<div class="display-flex border-right"><calcite-action-bar class="border-bottom-1 action-bar-size" expand-disabled layout=horizontal slot=header>${this._getMapPicker()}</calcite-action-bar></div>`;
  }
  /**
   * Get a pick list for all maps in mapInfos
   *
   * @param show boolean to indicate if the list should be shown or hidden
   * @returns the dom node for the list of maps
   * @protected
   */
  _getMapNameList(e) {
    const t = this.isMapLayout ? "width-26" : "width-full", i = e ? `map-list border-bottom-1 adjusted-height ${t}` : "display-none";
    return s`<div class=${h(i)}><calcite-list id=mapList label selection-appearance=border selection-mode=single ${c(this._list)}>${this.mapInfos.map((a) => s`<calcite-list-item .label=${a.name} @click=${() => this._webMapSelected(a)} .selected=${a.id === this._loadedId} .value=${a.id}></calcite-list-item>`)}</calcite-list></div>`;
  }
  /**
   * Fired when the user clicks on the map list
   *
   * @param webMapInfo the web map id and name selected from the list
   */
  _webMapSelected(e) {
    const t = this._loadedId;
    this._loadedId = e.id;
    let i = !1;
    this._skipEditCheck ? i = !0 : this.beforeMapInfoChange.emit({
      currentId: t,
      mapInfo: e,
      ref: this.el
    }).defaultPrevented || (i = !0), i && (this._webMapInfoWatchHandler(e, this._webMapInfo), this._webMapInfo = e), this._mapListExpanded = !1;
  }
  /**
   * Toggles the open/close state of the map list
   *
   * @returns the dom node for the action group
   * @protected
   */
  _chooseMap() {
    this._mapListExpanded = !this._mapListExpanded;
  }
}
n("map-picker", f);
export {
  f as MapPicker
};
