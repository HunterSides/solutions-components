import { c as h } from "../../chunks/runtime.js";
import { e as c, i as y, g as d } from "../../chunks/mapViewUtils.js";
import { f as p } from "../../chunks/languageUtil.js";
import { a as m } from "../../chunks/loadModules.js";
import { u as L } from "../../chunks/useT9n.js";
import { html as a } from "lit";
import { LitElement as f, createEvent as o, noShadowRoot as u } from "@arcgis/lumina";
import { css as w } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const g = w`@layer{/** @license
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
 */:host{display:block}.error-msg{padding:10px}.layer-name{font-weight:500;word-break:break-word}.feature-count{padding:0 10px}}`;
class _ extends f {
  constructor() {
    super(...arguments), this.showFeatureCount = !0, this.showNextIcon = !1, this.applyLayerViewFilter = !1, this.filterByMapExtent = !1, this._noLayersToDisplay = !1, this._mapLayerIds = [], this._isLoading = !1, this._translations = L({ name: "layer-list" }), this.layerSelect = o(), this.layersListLoaded = o();
  }
  static {
    this.properties = { mapView: 0, layers: 0, locale: 1, showFeatureCount: 5, showNextIcon: 5, applyLayerViewFilter: 5, filterByMapExtent: 5, _noLayersToDisplay: 16, _mapLayerIds: 16, _isLoading: 16, _translations: 16 };
  }
  static {
    this.styles = g;
  }
  static {
    this.shadowRootOptions = u;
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
  /** Watch for filterByMapExtent change and update the layer list */
  filterByMapExtentWatchHandler(e) {
    e ? this.initializeMapExtentFilter() : this._filterByMapExtentHandle && this._filterByMapExtentHandle.remove();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Refresh the layer list which will fetch the latest layer count and update the list
   *
   * @returns Promise that resolves when the operation is complete
   */
  async refresh() {
    await this.setLayers();
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this.initModules(), this.filterByMapExtent && this.initializeMapExtentFilter();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    await this.setLayers();
  }
  /** Renders the component. */
  render() {
    return a`${this._isLoading && a`<calcite-loader label scale=m></calcite-loader>` || ""}${!this._isLoading && this.mapView && this._noLayersToDisplay && a`<calcite-notice class="error-msg" icon=layers-reference kind=danger open><div slot=title>${this._translations.error}</div><div slot=message>${this._translations.noLayerToDisplayErrorMsg}</div></calcite-notice>` || ""}${!this._isLoading && this.mapView && a`<calcite-list label selection-appearance=border selection-mode=none>${this.renderLayerList()}</calcite-list>` || ""}`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async initModules() {
    const [e] = await m(["esri/core/reactiveUtils"]);
    this.reactiveUtils = e;
  }
  /**
   * Updates the layer list based on map view extent
   *
   * @protected
   */
  initializeMapExtentFilter() {
    this._filterByMapExtentHandle = this.reactiveUtils.when(() => this.mapView.stationary, () => {
      this.setLayers();
    }, {
      initial: !0
    });
  }
  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  async setLayers() {
    this.mapView && (this._isLoading = !0, await this.initLayerHash(), this._isLoading = !1);
  }
  /**
   * Create a layer hash for layer name display
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  async initLayerHash() {
    const e = [];
    this._layerItemsHash = await c(this.mapView, !0);
    const s = await y(this.mapView);
    for (const t of s)
      if (t?.type === "feature" && this.showFeatureCount) {
        const i = t.createQuery();
        if (t?.definitionExpression && (i.where = i.where + " AND " + t.definitionExpression), this.applyLayerViewFilter) {
          const r = await d(this.mapView, t.id);
          r?.filter?.where && (i.where = i.where ? i.where + " AND " + r.filter.where : r.filter.where);
        }
        i.geometry = this.filterByMapExtent ? this.mapView.extent : null;
        const n = t.queryFeatureCount(i);
        e.push(n), n.then(async (r) => {
          const l = isNaN(r) ? "" : await p(r, {
            places: 0,
            api: 4,
            type: "decimal"
          });
          this._layerItemsHash[t.id].formattedFeatureCount = l;
        });
      }
    await Promise.all(e).then(() => {
      const t = this.getLayersToBeShownInList(this._layerItemsHash);
      this._mapLayerIds = t.reverse(), this.handleNoLayersToDisplay();
    }, () => {
      this._mapLayerIds = [], this.handleNoLayersToDisplay();
    });
  }
  /** Set no layers to display state and emit event */
  handleNoLayersToDisplay() {
    this._noLayersToDisplay = !(this._mapLayerIds.length > 0), this.layersListLoaded.emit(this._mapLayerIds);
  }
  /**
   * Returns the ids of configured layers that needs to be shown in the list
   *
   * @param hash each layer item details
   * @returns array of layer ids
   */
  getLayersToBeShownInList(e) {
    const s = this.layers?.length > 0 ? this.layers : [];
    return Object.keys(e).reduce((t, i) => (s.indexOf(i) > -1 && t.push(i), t), []);
  }
  /**
   * Render feature layer list
   *
   * @returns layer list
   * @protected
   */
  renderLayerList() {
    return this._mapLayerIds.length > 0 ? this._mapLayerIds.reduce((e, s) => {
      if (this._layerItemsHash[s]) {
        const t = this.getLayerListItem(s);
        t && e.push(t);
      }
      return e;
    }, []) : void 0;
  }
  /**
   * Get each item
   *
   * @param layerId Layer id
   * @returns individual item
   * @protected
   */
  getLayerListItem(e) {
    const s = this._layerItemsHash[e].name, t = this._layerItemsHash[e].formattedFeatureCount;
    return a`<calcite-list-item @calciteListItemSelect=${() => {
      this.onLayerItemSelected(e);
    }}><div class="layer-name" slot=content-start>${s}</div>${this.showFeatureCount && t !== void 0 && t !== "" && a`<div class="feature-count" slot=content-end>${"(" + t + ")"}</div>` || ""}${this.showNextIcon && a`<calcite-icon flip-rtl icon=chevron-right scale=s slot=content-end></calcite-icon>` || ""}</calcite-list-item>`;
  }
  /**
   * On click of layer list item emit the event along with the selected layerId and layerName
   *
   * @param layerId Layer id
   * @protected
   */
  onLayerItemSelected(e) {
    this.layerSelect.emit({ layerId: e, layerName: this._layerItemsHash[e].name });
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof LayerList_T9n;
  // }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("filterByMapExtent") && (this.hasUpdated || this.filterByMapExtent !== !1) && this.filterByMapExtentWatchHandler(this.filterByMapExtent);
  }
}
h("layer-list", _);
export {
  _ as LayerList
};
