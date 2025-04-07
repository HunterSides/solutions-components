import { c as v } from "../../chunks/runtime.js";
import { l as C } from "../../chunks/loadModules.js";
import { b as I, c as G, g as L } from "../../chunks/mapViewUtils.js";
import { d as V, g as E, a as k } from "../../chunks/queryUtils.js";
import { a as d } from "../../chunks/interfaces.js";
import { s as p } from "../../chunks/publicNotificationStore.js";
import { l as y } from "../../chunks/languageUtil.js";
import { u as O } from "../../chunks/useT9n.js";
import { html as c } from "lit";
import { createRef as f, ref as _ } from "lit-html/directives/ref.js";
import { LitElement as T, createEvent as $, noShadowRoot as F, safeClassMap as u, safeStyleMap as D } from "@arcgis/lumina";
import { css as N } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
/**
 * @license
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
 */
function R(g) {
  const t = ((g.closest("[lang]") ?? g.shadowRoot?.ownerDocument?.documentElement)?.lang || navigator?.language || "en").toLowerCase();
  return y.has(t) ? y.get(t) : y.has(t.slice(0, 2)) ? y.get(t.slice(0, 2)) : "en";
}
const W = N`@layer{/** @license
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
 */:host{display:block}.div-visible{display:inherit}.div-visible-search{display:flex;height:44px;align-items:center;padding-bottom:0}.div-not-visible{display:none}.padding-bottom-1{padding-bottom:1rem}.padding-top-1{padding-top:1rem}.search-widget{width:100%!important;border:1px solid var(--calcite-color-border-input)}.w-100{width:100%}.w-50{width:50%}.search-distance-container{padding-top:"1rem"!important}.end-border{border-inline-end:1px solid var(--calcite-color-border-2)}.search-distance{display:flex;padding-top:1rem}.font-bold{font:bold}.border-bottom{border-bottom:1px solid var(--calcite-color-border-2)}.tooltip-container{display:flex}.padding-start-1-2{padding-inline-start:.5rem}.padding-end-1-2{padding-inline-end:.5rem}.icon{--calcite-color-icon-color: var(--calcite-color-brand)}.tooltip-message{padding:5px 8px;font-weight:var(--calcite-font-weight-normal);color:var(--calcite-color-text-2);max-width:400px}}`;
class x extends T {
  constructor() {
    super(), this.bufferColor = [227, 139, 79, 0.8], this.bufferOutlineColor = [255, 255, 255], this.enabledLayerIds = [], this.enableLayerFeatures = !0, this.enableLayerFeaturesOnLoad = !1, this.enableSearchDistance = !0, this.enableSearchDistanceOnLoad = !1, this.enableSketchTools = !0, this.geometries = [], this.isUpdate = !1, this.layerViews = [], this.selectionLayerIds = [], this.searchDistanceEnabled = !1, this.useLayerFeaturesEnabled = !1, this._numSelected = 0, this._selectionLoading = !1, this._translations = O({ name: "map-select-tools" }), this._bufferTools = f(), this._drawTools = f(), this._labelName = f(), this._searchElement = f(), this._selectedIds = [], this._selectionLabel = "", this._graphics = [], this._featuresCollection = {}, this.selectionSetChange = $(), this.listenOn(window, "searchConfigurationChange", this.searchConfigurationChangeChanged), this.listenOn(window, "distanceChanged", this.distanceChanged), this.listenOn(window, "unitChanged", this.unitChanged);
  }
  static {
    this.properties = { bufferColor: 1, bufferOutlineColor: 1, customLabelEnabled: 5, enabledLayerIds: 0, enableLayerFeatures: 5, enableLayerFeaturesOnLoad: 5, enableSearchDistance: 5, enableSearchDistanceOnLoad: 5, enableSketchTools: 5, defaultBufferDistance: 9, defaultBufferUnit: 1, geometries: 0, isUpdate: 5, layerViews: 0, locale: 1, mapView: 0, noResultText: 1, searchConfiguration: 0, selectionSet: 0, selectionLayerIds: 0, selectLayerView: 0, sketchLineSymbol: 0, sketchPointSymbol: 0, sketchPolygonSymbol: 0, searchDistanceEnabled: 5, useLayerFeaturesEnabled: 5, _numSelected: 16, _searchTerm: 16, _selectionLoading: 16, _translations: 16 };
  }
  static {
    this.styles = W;
  }
  static {
    this.shadowRootOptions = F;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("geometries") && (this.hasUpdated || this.geometries?.length > 0) && this.watchGeometriesHandler(this.geometries, e.get("geometries")), e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(this.mapView, e.get("mapView")), e.has("searchConfiguration") && this.watchSearchConfigurationHandler(this.searchConfiguration, e.get("searchConfiguration"));
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /**
   * Called each time the geometries prop is changed.
   *
   * @returns Promise when complete
   */
  async watchGeometriesHandler(e, t) {
    if (e !== t && e.length > 0)
      return this._highlightWithOIDsOrGeoms();
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called each time the mapView prop is changed. */
  async mapViewWatchHandler(e, t) {
    e && e !== t && await this._init();
  }
  /**
   * Called each time the searchConfiguration prop is changed.
   *
   * @returns Promise when complete
   */
  async watchSearchConfigurationHandler(e, t) {
    JSON.stringify(e) !== JSON.stringify(t) && await this._initSearchWidget();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Clear any selection results
   *
   * @returns Promise when the results have been cleared
   */
  async clearSelection() {
    return this._clearResults(!0, !0);
  }
  /**
   * Get the new selection set
   *
   * @returns Promise with the new selection set
   */
  async getSelection() {
    return /\S+/gm.test(this._selectionLabel) || await this._updateLabel(), {
      id: this.isUpdate ? this.selectionSet.id : Date.now(),
      searchResult: this._searchResult,
      buffer: this._bufferGeometry,
      distance: this._bufferTools.value?.distance,
      download: !0,
      unit: this._bufferTools.value?.unit,
      label: this._selectionLabel,
      selectedIds: this._selectedIds,
      layerView: this.selectLayerView,
      geometries: this.geometries,
      graphics: this._graphics,
      selectLayers: this.layerViews,
      skipGeomOIDs: this._skipGeomOIDs,
      searchDistanceEnabled: this.searchDistanceEnabled,
      workflowType: this._workflowType,
      useLayerFeaturesEnabled: this.useLayerFeaturesEnabled,
      sketchGraphic: this._sketchGraphic
    };
  }
  /** Handle changes to the search configuration */
  searchConfigurationChangeChanged(e) {
    this.searchConfiguration = e.detail;
  }
  /** Handle changes to the buffer distance value */
  async distanceChanged(e) {
    await this._distanceChanged(e.detail);
  }
  /** Handle changes to the buffer unit */
  async unitChanged(e) {
    e.detail.newValue !== e.detail.oldValue && (this._unit = e.detail.newValue, await this._updateLabel());
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    await this._init();
  }
  /** Renders the component. */
  render() {
    const e = this.enableSketchTools ? "" : "display-none", t = this.enableSketchTools ? "padding-top-1" : "";
    return c`${this._getMapLayerPicker()}<div class="border-bottom"></div><div class="padding-top-sides-1"><div class="search-widget" ${_(this._searchElement)}></div><div class=${u(t)}><map-draw-tools active class=${u(e)} .editGraphicsEnabled=${!this.useLayerFeaturesEnabled} .graphics=${this._graphics} .locale=${this.locale} .mapView=${this.mapView} @sketchGraphicsChange=${(s) => void this._sketchGraphicsChanged(s)} .pointSymbol=${this.sketchPointSymbol} .polygonSymbol=${this.sketchPolygonSymbol} .polylineSymbol=${this.sketchLineSymbol} ${_(this._drawTools)}></map-draw-tools></div>${this.enableSearchDistance ? this._getBufferOptions() : void 0}${this.enableLayerFeatures ? this._getUseLayerFeaturesOptions() : void 0}${this._getNumSelected()}</div><div class="border-bottom"></div>${this._getNameInput()}`;
  }
  /** Renders the buffer tools component. */
  _getBufferOptions() {
    this.enableSearchDistanceOnLoad && (this.searchDistanceEnabled = !0, this.enableSearchDistanceOnLoad = !1);
    const e = this.searchDistanceEnabled ? "search-distance" : "div-not-visible", t = typeof this.selectionSet?.distance == "number" ? this.selectionSet.distance : this.defaultBufferDistance;
    return c`<div><div class="padding-top-1 display-flex"><calcite-label class="label-margin-0 w-100" layout=inline-space-between><div class="tooltip-container">${this._translations.searchDistance}<calcite-icon class="padding-start-1-2 icon" .flipRtl=${this.locale?.toLowerCase() !== "he"} icon=question id=search-distance-icon scale=s></calcite-icon></div></calcite-label><calcite-popover closable label overlay-positioning=fixed reference-element=search-distance-icon><span class="tooltip-message">${this._translations.useSearchDistanceTootip}</span></calcite-popover><calcite-switch .checked=${this.searchDistanceEnabled} @calciteSwitchChange=${() => this.searchDistanceEnabled = !this.searchDistanceEnabled}></calcite-switch></div><div class=${u(e)}><buffer-tools .disabled=${!this.searchDistanceEnabled} .distance=${t} .geometries=${this.geometries} .locale=${this.locale} @bufferComplete=${(s) => void this._bufferComplete(s)} .unit=${this.selectionSet?.unit || this.defaultBufferUnit} ${_(this._bufferTools)}></buffer-tools></div></div>`;
  }
  /** Renders the map layer picker component. */
  _getUseLayerFeaturesOptions() {
    this.enableLayerFeaturesOnLoad && (this.useLayerFeaturesEnabled = !0, this.enableLayerFeaturesOnLoad = !1);
    const e = this.useLayerFeaturesEnabled ? "div-visible" : "div-not-visible";
    return c`<div><div class="padding-top-1 display-flex"><calcite-label class="label-margin-0 w-100" layout=inline-space-between><div class="tooltip-container">${this._translations.useLayerFeatures}<calcite-icon class="padding-start-1-2 icon" .flipRtl=${this.locale?.toLowerCase() !== "he"} icon=question id=use-layer-features-icon scale=s></calcite-icon></div></calcite-label><calcite-popover closable label overlay-positioning=fixed reference-element=use-layer-features-icon><span class="tooltip-message">${this._translations.useLayerFeaturesTooltip}</span></calcite-popover><calcite-switch .checked=${this.useLayerFeaturesEnabled} @calciteSwitchChange=${() => {
      this._useLayerFeaturesEnabledChanged();
    }}></calcite-switch></div><div class=${u(e + " padding-top-1")}><map-layer-picker .enabledLayerIds=${this.selectionLayerIds} .locale=${this.locale} .mapView=${this.mapView} @layerSelectionChange=${(t) => {
      this._layerSelectionChange(t);
    }} .selectedIds=${this.layerViews.map((t) => t.layer.id)}></map-layer-picker></div></div>`;
  }
  /** Renders the number of selected features */
  _getNumSelected() {
    const e = R(this.el), t = e && e === "en" ? `${this._translations.selectionLoading}...` : this._translations.selectionLoading;
    return c`<div class="padding-top-1 padding-bottom-1" style=${D({ "align-items": "end", display: "flex" })}>${this._selectionLoading ? c`<div><calcite-loader class="info-blue padding-end-1-2" inline .label=${t || ""} scale=m type=indeterminate></calcite-loader></div>` : c`<calcite-icon class="info-blue padding-end-1-2" icon=feature-layer scale=s></calcite-icon>`}<calcite-input-message class="info-blue" scale=m>${this._selectionLoading ? t : this.noResultText && this._numSelected === 0 ? this.noResultText : (this._translations.selectedFeatures || "").replace("{{n}}", this._numSelected.toString())}</calcite-input-message></div>`;
  }
  /** Renders the custom label input */
  _getNameInput() {
    const e = this.customLabelEnabled ? "" : "display-none";
    return c`<div class=${u("padding-sides-1 padding-top-1 " + e)}><calcite-label class="font-bold">${this._translations.listName}<calcite-input @input=${() => {
      this._selectionLabel = this._labelName.value ? this._labelName.value.value : "";
    }} .placeholder=${this._translations.listNamePlaceholder} .value=${this._selectionLabel || ""} ${_(this._labelName)}></calcite-input></calcite-label></div>`;
  }
  /**
   * Create the UI element that will expose the addressee layers
   *
   * @returns addressee layer list node
   * @protected
   */
  _getMapLayerPicker() {
    const e = this.selectionSet?.layerView?.layer.id;
    return c`<div class="display-flex padding-sides-1 padding-bottom-1"><calcite-label class="font-bold width-full label-margin-0">${this._translations.inputLayer}<map-layer-picker .enabledLayerIds=${this.enabledLayerIds} .locale=${this.locale} .mapView=${this.mapView} @layerSelectionChange=${(t) => void this._inputLayerSelectionChange(t)} .selectedIds=${this.selectLayerView ? [this.selectLayerView.layer.id] : this.selectionSet && e !== void 0 ? [e] : []}></map-layer-picker></calcite-label></div>`;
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
  async _initModules() {
    const [e, t, s, i, l, a] = await C([
      "esri/request",
      "esri/layers/GraphicsLayer",
      "esri/Graphic",
      "esri/widgets/Search",
      "esri/geometry/geometryEngine",
      "esri/layers/FeatureLayer"
    ]);
    this._esriRequest = e, this.GraphicsLayer = t, this.Graphic = s, this.Search = i, this._geometryEngine = l, this.FeatureLayer = a;
  }
  /**
   * Initialize the graphics layer, selection set, and search widget
   *
   * @returns Promise when the operation has completed
   */
  async _init() {
    this._initGraphicsLayer(), await this._initSelectionSet(), await this._initSearchWidget();
  }
  /**
   * Initialize the state of the component with any stored values in a selection set
   *
   * @protected
   */
  async _initSelectionSet() {
    this.selectionSet && (this._searchTerm = this.selectionSet.searchResult?.name, this._searchResult = this.selectionSet.searchResult, this._selectLayers = this.selectionSet.selectLayers, this._selectedIds = this.selectionSet.selectedIds, this._skipGeomOIDs = this.selectionSet.skipGeomOIDs || [], this.searchDistanceEnabled = this.selectionSet.searchDistanceEnabled, this.useLayerFeaturesEnabled = this.selectionSet.useLayerFeaturesEnabled, this._distance = this.selectionSet.searchDistanceEnabled ? this.selectionSet.distance : 0, this._unit = this.selectionSet.unit, this._workflowType = this.selectionSet.workflowType, this.selectLayerView = this.selectionSet.layerView, this._sketchGraphic = this.selectionSet.sketchGraphic, this.geometries = [...this.selectionSet?.geometries || []], this._graphics = this.geometries.map((e) => {
      const t = e.type === "point" ? this.sketchPointSymbol : e.type === "polyline" ? this.sketchLineSymbol : this.sketchPolygonSymbol;
      return new this.Graphic({
        geometry: e,
        symbol: t
      });
    }), this._selectionLabel = this.selectionSet?.label, this.useLayerFeaturesEnabled || await this._drawTools.value?.updateGraphics(), this.selectionSet.layerView && await I(this.selectionSet.selectedIds, this.selectionSet.layerView, this.mapView, !1));
  }
  /**
   * Initialize the search widget
   *
   * @protected
   */
  async _initSearchWidget() {
    if (this.mapView && this._searchElement.value) {
      const e = this._getSearchConfig(this.searchConfiguration, this.mapView), t = {
        view: this.mapView,
        container: this._searchElement.value,
        searchTerm: this._searchTerm,
        ...e
      };
      this._searchWidget ? (this._searchWidget.view = this.mapView, this._searchWidget.searchTerm = this._searchTerm) : this._searchWidget = new this.Search(t), this._searchWidget.popupEnabled = !1, this._searchWidget.resultGraphicEnabled = !1, this._searchWidget.viewModel.addHandles(this._searchWidget.on("search-clear", () => {
        const s = this._searchClearLabel();
        this._searchResult?.name && this._clearResults(!1, s);
      })), this._searchWidget.viewModel.addHandles(this._searchWidget.on("select-result", (s) => {
        this._selectResult(s.result);
      })), await this._searchWidget.when(() => {
        this._searchWidget && (this._searchWidget.allPlaceholder = this.searchConfiguration?.allPlaceholder && this.searchConfiguration.allPlaceholder.toLowerCase() !== "find address or place" ? this.searchConfiguration.allPlaceholder : this._translations.placeholder);
      });
    }
  }
  /**
   * Handle the result from the search widget.
   *
   * @param url the url of the layer view
   * @returns the url of the views source
   * @protected
   */
  async _selectResult(e) {
    if (e) {
      this._searchResult = e;
      const t = e.feature, s = t?.layer, i = this.selectLayerView?.layer, l = Number(t?.getObjectId());
      let a;
      s?.sourceJSON?.isView && s.url && (a = await this._getViewSourceUrl(s.url));
      let r;
      i?.sourceJSON?.isView && i.url && (r = await this._getViewSourceUrl(i.url));
      const h = s?.url?.toLowerCase(), o = a?.toLowerCase(), n = i?.url?.toLowerCase(), m = r?.toLowerCase(), b = h && n && (h === n || h === m || o === n || o === m) && !isNaN(l), S = b ? [l] : void 0;
      this._workflowType = d.SEARCH, this._updateLabel();
      const w = [e.feature];
      this._updateSelection(w, b, S), this._drawTools.value && (this._drawTools.value.graphics = w), this._searchWidget?.resultGraphic && (this._searchWidget.resultGraphic.visible = !1);
    } else {
      const t = this._searchClearLabel();
      this._clearResults(!1, t);
    }
  }
  /**
   * Get the source url for a view. This function supports single source views only.
   *
   * @param url the url of the layer view
   * @returns the url of the views source
   * @protected
   */
  async _getViewSourceUrl(e) {
    let t = "";
    const s = `${e}/sources?f=json`;
    try {
      const i = await this._esriRequest(s, {
        query: {
          f: "json"
        }
      });
      i?.data?.services?.length === 1 && (t = i.data.services[0].url);
    } catch (i) {
      console.log(i);
    }
    return t;
  }
  /**
   * Check if the current label should be cleared
   *
   * @returns true when the current label is based on search result
   * @protected
   */
  _searchClearLabel() {
    return this._searchResult?.name && this._labelName.value && this._labelName.value.value.indexOf(this._searchResult.name) > -1;
  }
  /**
   * Initialize the search widget based on user defined configuration
   *
   * @param searchConfiguration search configuration defined by the user
   * @param view the current map view
   * @protected
   */
  _getSearchConfig(e, t) {
    const s = e?.sources;
    return s && s?.length > 0 ? (e = {
      ...e,
      includeDefaultSources: !1
    }, s.forEach((i) => {
      if (i.hasOwnProperty("layer")) {
        const a = i, r = a.layer?.id, h = r ? t.map.findLayerById(r) : null, o = a?.layer?.url;
        h && a ? a.layer = h : o && (a.layer = new this.FeatureLayer(o));
      }
    }), s?.forEach((i) => {
      if (i.hasOwnProperty("locator")) {
        const a = i;
        if (a?.name === "ArcGIS World Geocoding Service") {
          const r = a.outFields || ["Addr_type", "Match_addr", "StAddr", "City"];
          a.outFields = r, a.singleLineFieldName = "SingleLine";
        }
        a.url = a.url, delete a.url;
      }
    })) : e = {
      ...e,
      includeDefaultSources: !0
    }, e;
  }
  /**
   * Initialize the graphics layer used to store any buffer grapghics
   *
   * @protected
   */
  _initGraphicsLayer() {
    const e = this._translations.bufferLayer || "";
    if (this.mapView) {
      const t = this.mapView.map.layers.findIndex((s) => s.title === e);
      if (t > -1)
        this._bufferGraphicsLayer = this.mapView.map.layers.getItemAt(t);
      else {
        this._bufferGraphicsLayer = new this.GraphicsLayer({ title: e, listMode: "hide" }), p.managedLayers[e] = "buffer";
        const s = this.mapView.map.layers.findIndex((i) => i.title === this._translations.sketchLayer);
        s > -1 ? this.mapView.map.layers.add(this._bufferGraphicsLayer, s) : this.mapView.map.layers.add(this._bufferGraphicsLayer);
      }
    }
  }
  /**
   * Handle changes in the sketch graphics
   *
   * @param event stores the graphics that will be used to select features
   * @param forceUpdate when true the drawn graphic will be used to select features from
   * use layer features layer...then the selected layer features will be used to select from the main input layer
   */
  async _sketchGraphicsChanged(e, t = !1) {
    const s = e.detail.graphics;
    if (s.length > 0 && s[0])
      if (t || (this._sketchGraphic = s[0]), this._workflowType = this.useLayerFeaturesEnabled ? d.SELECT : d.SKETCH, this._workflowType === d.SKETCH && this._drawTools.value && await this._drawTools.value.updateGraphics(), await this._updateLabel(), this._clearSearchWidget(), this.useLayerFeaturesEnabled && !t) {
        const i = Array.isArray(s) ? s.map((l) => l.geometry) : this.geometries;
        await this._selectLayerFeatures(i[0]);
      } else {
        const i = s.reduce((a, r) => (r?.layer?.objectIdField ? a.push(Number(r.attributes[r.layer.objectIdField])) : r.getObjectId && a.push(Number(r.getObjectId())), a), []), l = e.detail.useOIDs && i.length > 0;
        this._updateSelection(s, l, i), l && await this._highlightFeatures(i);
      }
    else
      await this._clearResults(!0, !0);
  }
  /**
   * Highlight the features in the map based on OIDs when skipOIDs have been defined
   *
   * @protected
   */
  async _highlightWithOIDsOrGeoms() {
    return this._skipGeomOIDs && this._skipGeomOIDs?.length > 0 ? (this._selectedIds = this._skipGeomOIDs, this._highlightFeatures(this._selectedIds)) : this._geomQuery(this.geometries);
  }
  /**
   * Highlight the features in the map
   *
   * @param ids the ids that should be highlighted
   * @protected
   */
  async _highlightFeatures(e) {
    p.removeHandles(), e.length > 0 && this.selectLayerView && p.highlightHandles.push(await G(e, this.selectLayerView, this.mapView)), this._numSelected = e.length, this.selectionSetChange.emit(e.length);
  }
  /**
   * Query the selectLayerView based on any user drawn geometries or buffers
   *
   * @param geometries Array of geometries used for the selection of ids from the select layer view
   * @returns Promise when the selection is complete and the graphics have been highlighted
   */
  async _selectFeatures(e) {
    this._selectionLoading = !0, this._selectedIds = this.selectLayerView && await V(e, this.selectLayerView.layer) || [], this._selectionLoading = !1, this._drawTools.value && (this._drawTools.value.graphics = this._graphics), await this._highlightFeatures(this._selectedIds);
  }
  /**
   * Query the selectLayerView based on any user drawn geometries or buffers
   *
   * @param evt CustomEvent that contains the result of the buffer
   * @protected
   */
  async _bufferComplete(e) {
    this._bufferGeometry = Array.isArray(e.detail) ? e.detail[0] : e.detail;
    let t = this._bufferTools.value && Number(this._bufferTools.value.distance), s = 0;
    if (this._bufferGeometry) {
      const i = {
        type: "simple-fill",
        color: this.bufferColor,
        outline: {
          color: this.bufferOutlineColor,
          width: 1
        }
      }, l = new this.Graphic({
        geometry: this._bufferGeometry,
        symbol: i
      });
      this._bufferGraphicsLayer.removeAll(), this._bufferGraphicsLayer.add(l), await this._selectFeatures([this._bufferGeometry]), await this.mapView.goTo(l.geometry?.extent), s = t, t = 0;
    } else
      this._bufferGraphicsLayer && this._bufferGraphicsLayer.removeAll(), await this._highlightWithOIDsOrGeoms();
    await this._distanceChanged({
      oldValue: t,
      newValue: s
    });
  }
  /**
   * Fetch a single geometry for each potential geometry type
   *
   * @param geometries All current selection geometries
   * @protected
   */
  _geomQuery(e) {
    const t = E(e, this._geometryEngine);
    return this._selectFeatures(t);
  }
  /**
   * Clear all stored values and general state for the component
   *
   * @param clearSearchWidget Optional boolean for clearing the search widget (default is true)
   * @param clearLabel Optional boolean for clearing the search label (default is true)
   * @protected
   */
  async _clearResults(e = !0, t = !1) {
    this._selectedIds = [], this._distance = void 0, this._unit = void 0, t && (this._selectionLabel = "", this._labelName.value && (this._labelName.value.value = "")), this._bufferGraphicsLayer && this._bufferGraphicsLayer.removeAll(), e && this._searchWidget && this._clearSearchWidget(), p.removeHandles(), this._drawTools.value?.clear && (this._graphics = [], await this._drawTools.value.clear()), this._numSelected = this._selectedIds.length, this.selectionSetChange.emit(this._numSelected);
  }
  /**
   * Clear all the search widget and any stored search result
   *
   * @protected
   */
  _clearSearchWidget() {
    this._searchWidget?.clear(), this._searchResult = void 0;
  }
  /**
   * Fetch a single geometry for the current geometry type
   *
   * @param type worflow type
   * @param graphics graphics to be used for selection
   * @param label selection label
   * @param useOIDs indicates if the OIDs should override the geometry for selection
   * @param oids list of IDs to select when useOIDs is true
   * @protected
   */
  _updateSelection(e, t, s) {
    this._selectedIds = t && s ? s : this._selectedIds, this._skipGeomOIDs = t ? s : void 0, this.geometries = Array.isArray(e) ? e.reduce((i, l) => (l.geometry && i.push(l.geometry), i), []) : this.geometries, this._graphics = e;
  }
  /**
   * Updates the label for the selection set
   *
   * @protected
   */
  async _updateLabel() {
    if (this.enableSearchDistance) {
      const e = this._translations.sketch && this._selectionLabel.indexOf(this._translations.sketch) > -1, t = this._translations.select && this._selectionLabel.indexOf(this._translations.select) > -1, s = this._selectionLabel.indexOf(this._searchResult?.name) > -1, i = this._workflowType === d.SEARCH ? this._searchResult?.name : this._workflowType === d.SELECT ? this._translations.select : this._translations.sketch, l = !this._unit && this._bufferTools.value ? this._bufferTools.value.unit : this._unit, a = this._bufferTools.value && l && await this._bufferTools.value.getTranslatedUnit(l), r = isNaN(Number(this._distance)) && this._bufferTools.value ? this._bufferTools.value.distance : this._distance;
      this._selectionLabel = e || t || s || !this._selectionLabel ? `${i} ${r} ${a}` : this._selectionLabel, this._labelName.value && (this._labelName.value.value = this._selectionLabel);
    }
  }
  /**
   * Gets the layer views from the map when the layer selection changes
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _layerSelectionChange(e) {
    if (Array.isArray(e.detail) && e.detail.length > 0) {
      const t = e.detail.map((s) => L(this.mapView, s));
      return Promise.all(t).then((s) => {
        this.layerViews = s.reduce((i, l) => (l && i.push(l), i), []), this._featuresCollection = {}, this._sketchGraphic && this._sketchGraphicsChanged({
          detail: {
            graphics: [this._sketchGraphic],
            useOIDs: !1
          }
        });
      });
    }
  }
  /**
   * Fetch the layer from the map
   *
   * @param evt layer selection change event
   * @returns Promise when the function has completed
   * @protected
   */
  async _inputLayerSelectionChange(e) {
    const t = e?.detail?.length > 0 ? e.detail[0] : "";
    (!this.selectLayerView || t !== this.selectLayerView.layer.id) && (this.selectLayerView = await L(this.mapView, t), await this._updateLabel(), this._bufferGeometry ? await this._selectFeatures([this._bufferGeometry]) : await this._highlightWithOIDsOrGeoms());
  }
  /** Handle changes to the buffer distance value */
  async _distanceChanged(e) {
    e.newValue !== e.oldValue && (this._distance = e.newValue, await this._updateLabel());
  }
  /**
   * Select features based on the input geometry
   *
   * @param geom the geometry used for selection
   * @returns Promise resolving when function is done
   * @protected
   */
  async _selectLayerFeatures(e) {
    this._selectionLoading = !0;
    const t = this.layerViews.map((s) => (this._featuresCollection[s.layer.id] = [], k(0, s.layer, e, this._featuresCollection)));
    return Promise.all(t).then(async (s) => {
      this._selectionLoading = !1;
      let i = [];
      s.forEach((o) => {
        Object.keys(o).forEach((n) => {
          i = i.concat(o[n]);
        });
      });
      let l = !1;
      i.forEach((o) => {
        const n = o.geometry;
        o.symbol = n && n.type === "point" ? this.sketchPointSymbol : n && n.type === "polyline" ? this.sketchLineSymbol : n && n.type === "polygon" ? this.sketchPolygonSymbol : void 0, l = o?.layer?.hasOwnProperty("objectIdField") || o.hasOwnProperty("getObjectId");
      });
      const a = this.layerViews[0].layer, r = this.selectLayerView?.layer, h = l && a.url === r?.url && r?.layerId === a.layerId;
      await this._sketchGraphicsChanged({
        detail: {
          graphics: i,
          useOIDs: h
        }
      }, !0);
    });
  }
  /**
   * Store use layer features value and re-select features based on the original sketch graphic
   *
   * @protected
   */
  _useLayerFeaturesEnabledChanged() {
    this.useLayerFeaturesEnabled = !this.useLayerFeaturesEnabled, this._sketchGraphic && this._sketchGraphicsChanged({
      detail: {
        graphics: [this._sketchGraphic],
        useOIDs: !1
      }
    });
  }
}
v("map-select-tools", x);
export {
  x as MapSelectTools
};
