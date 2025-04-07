import { g as b, c as y } from "../../chunks/runtime.js";
import { e as c, f as l, a as d } from "../../chunks/interfaces.js";
import { l as S } from "../../chunks/loadModules.js";
import { b as w, c as v } from "../../chunks/mapViewUtils.js";
import { s as p } from "../../chunks/publicNotificationStore.js";
import { c as $, r as k } from "../../chunks/downloadUtils.js";
import { u as L } from "../../chunks/useT9n.js";
import { nothing as g, html as o } from "lit";
import { createRef as f, ref as _ } from "lit-html/directives/ref.js";
import { LitElement as x, createEvent as E, noShadowRoot as T, safeClassMap as h } from "@arcgis/lumina";
import { css as I } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const C = I`@layer{/** @license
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
 */:host{display:block;--calcite-input-message-spacing-value: 0}.align-center{align-items:center}.border-bottom-1{border-width:0px;border-bottom-width:1px;border-style:solid;border-color:var(--calcite-color-border-3)}.action-bar-size{height:3.5rem;width:100%}.w-1-2{width:50%}.w-1-3{width:33.33%}.width-full{width:100%}.height-full{height:100%}.padding-1{padding:1rem}.padding-top-sides-1{padding-block-start:1rem;padding-inline-start:1rem;padding-inline-end:1rem}.padding-sides-1{padding-inline-start:1rem;padding-inline-end:1rem}.padding-end-1-2{padding-inline-end:.5rem}.padding-top-1-2{padding-block-start:.5rem}.padding-top-1{padding-top:1rem}.padding-bottom-1{padding-bottom:1rem}.padding-bottom-1-2{padding-bottom:.5rem}.info-blue{color:#00a0ff}.info-message{justify-content:center;display:grid}.font-bold{font-weight:700}.display-flex{display:flex}.display-block{display:block}.display-none{display:none}.border-bottom{border-bottom:1px solid var(--calcite-color-border-2)}.padding-start-1-2{padding-inline-start:.5rem}.list-border{border:1px solid var(--calcite-color-border-2)}.margin-sides-1{margin-inline-start:1rem;margin-inline-end:1rem}.margin-start-1-2{margin-inline-start:.5rem}.float-right{float:right}.float-right[dir=rtl],.float-left{float:left}.float-left[dir=rtl]{float:right}.margin-top-0{margin-block-start:0!important}.height-1-1-2{height:1.5rem}.main-background{background-color:var(--calcite-color-foreground-2)}.position-right{position:absolute;right:1rem}.position-right[dir=rtl]{position:absolute;left:1rem}.label-margin-0{--calcite-label-margin-bottom: 0}.list-label{color:var(--calcite-color-text-1)}.list-label,.list-description{font-family:var(--calcite-sans-family);font-size:var(--calcite-font-size--2);font-weight:var(--calcite-font-weight-normal);overflow-wrap:break-word;word-break:break-word}.list-description{margin-block-start:.125rem;color:var(--calcite-color-text-3)}.img-container{width:100%;height:100%}.font-weight-500{font-weight:500}.background-override{height:100%;width:100%;--calcite-color-foreground-3: var(--calcite-color-brand);--calcite-color-foreground-2: var(--calcite-color-brand-hover);--calcite-color-text-1: var(--calcite-color-text-inverse)}.word-wrap-anywhere{word-wrap:anywhere}.tooltip-message{padding:5px 8px;font-weight:var(--calcite-font-weight-normal);color:var(--calcite-color-text-2);max-width:400px}}`;
class P extends x {
  constructor() {
    super(), this.addresseeLayerIds = [], this.bufferColor = [227, 139, 79, 0.8], this.bufferOutlineColor = [255, 255, 255], this.defaultBufferDistance = 0, this.defaultBufferUnit = "feet", this.defaultExportTitle = "", this.defaultNumLabelsPerPage = 6, this.enableLayerFeatures = !0, this.enableLayerFeaturesOnLoad = !1, this.enableSearchDistance = !0, this.enableSearchDistanceOnLoad = !1, this.enableSketchTools = !0, this.initialNotice = "", this.selectionLayerIds = [], this.showRefineSelection = !1, this.showSearchSettings = !0, this._exportGraphics = !1, this._addMap = !1, this._addResults = !0, this._addTitle = !1, this._downloadActive = !0, this._exportType = c.PDF, this._fetchingData = !1, this._numDuplicates = 0, this._pageType = l.LIST, this._saveEnabled = !1, this._selectionSets = [], this._translations = L({ name: "public-notification" }), this._downloadTools = f(), this._onboardingImageUrl = "", this._removeDuplicates = f(), this._selectTools = f(), this._titleElement = f(), this._titleValue = void 0, this._numSelected = 0, this.searchConfigurationChange = E(), this.listenOn(window, "selectionSetsChanged", this.selectionSetsChanged);
  }
  static {
    this.properties = { addresseeLayerIds: 0, bufferColor: 1, bufferOutlineColor: 1, customLabelEnabled: 5, defaultBufferDistance: 9, defaultBufferUnit: 1, defaultExportTitle: 1, defaultNumLabelsPerPage: 9, enableLayerFeatures: 5, enableLayerFeaturesOnLoad: 5, enableSearchDistance: 5, enableSearchDistanceOnLoad: 5, enableSketchTools: 5, featureEffect: 0, featureHighlightEnabled: 5, locale: 1, mapView: 0, noResultText: 1, initialNotice: 1, searchConfiguration: 0, selectionLayerIds: 0, showRefineSelection: 5, showSearchSettings: 5, sketchLineSymbol: 1, sketchPointSymbol: 1, sketchPolygonSymbol: 1, _exportGraphics: 16, _addMap: 16, _addResults: 16, _addTitle: 16, _downloadActive: 16, _exportType: 16, _fetchingData: 16, _isMobile: 16, _numDuplicates: 16, _pageType: 16, _saveEnabled: 16, _selectionSets: 16, _translations: 16 };
  }
  static {
    this.styles = C;
  }
  static {
    this.shadowRootOptions = T;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(this.mapView), e.has("searchConfiguration") && this.watchSearchConfigurationHandler(this.searchConfiguration, e.get("searchConfiguration")), e.has("sketchLineSymbol") && this.sketchLineSymbolWatchHandler(this.sketchLineSymbol, e.get("sketchLineSymbol")), e.has("sketchPointSymbol") && this.sketchPointSymbolWatchHandler(this.sketchPointSymbol, e.get("sketchPointSymbol")), e.has("sketchPolygonSymbol") && this.sketchPolygonSymbolWatchHandler(this.sketchPolygonSymbol, e.get("sketchPolygonSymbol")), e.has("_pageType") && (this.hasUpdated || this._pageType !== l.LIST) && this.pageTypeWatchHandler(this._pageType, e.get("_pageType"));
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
  /** Called each time the mapView prop is changed. */
  async mapViewWatchHandler(e) {
    e?.popup && (this._popupsEnabled = e?.popupEnabled), this._initSearchConfiguration(this.searchConfiguration);
  }
  /**
   * Called each time the searchConfiguration prop is changed.
   *
   * @returns Promise when complete
   */
  async watchSearchConfigurationHandler(e, t) {
    const i = JSON.stringify(e);
    this.mapView && (i !== JSON.stringify(t) || i && !this._searchConfiguration) && (this._searchConfiguration = JSON.parse(i), this.searchConfigurationChange.emit(this._searchConfiguration), this._home());
  }
  /** Called each time the sketchLineSymbol prop is changed. */
  async sketchLineSymbolWatchHandler(e, t) {
    e && JSON.stringify(e) !== JSON.stringify(t) && this._setLineSymbol(e);
  }
  /** Called each time the sketchPointSymbol prop is changed. */
  async sketchPointSymbolWatchHandler(e, t) {
    e && JSON.stringify(e) !== JSON.stringify(t) && this._setPointSymbol(e);
  }
  /** Called each time the sketchPolygonSymbol prop is changed. */
  async sketchPolygonSymbolWatchHandler(e, t) {
    e && JSON.stringify(e) !== JSON.stringify(t) && this._setPolygonSymbol(e);
  }
  /** Called each time the pageType prop is changed. */
  async pageTypeWatchHandler(e, t) {
    if (this._checkPopups(), this.mapView?.popup && (this.mapView.popupEnabled = e !== l.LIST ? !1 : this._popupsEnabled), e === l.EXPORT && (this._fetchingData = !0, this._numDuplicates = await this._getNumDuplicates(), this._updateExportGraphics(), this._fetchingData = !1), this._clearHighlight(), (t === l.SELECT || t === l.REFINE) && await this._clearSelection(), t === l.EXPORT && this._removeExportGraphics(), e !== l.SELECT)
      return this._highlightFeatures();
  }
  /** Handle changes to the selection sets */
  selectionSetsChanged(e) {
    this._selectionSets = [...e.detail];
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------
  /** Called every time the component is connected to the DOM */
  // TODO...is this right...the lifecycle method??
  connectedCallback() {
    super.connectedCallback(), this._mediaQuery = window.matchMedia("(max-width: 600px)"), this.listenOn(this._mediaQuery, "change", (e) => this._setIsMobile(e));
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules(), this._initSymbols(), this._onboardingImageUrl = b("assets/public-notification/images/onboarding.png");
  }
  /** Renders the component. */
  render() {
    const e = this._isMobile ? "footer" : "header";
    return o`<calcite-shell><calcite-action-bar class="border-bottom-1 action-bar-size" expand-disabled layout=horizontal slot=${e ?? g}>${this._getActionGroup("list-check", l.LIST, this._translations.myLists || "")}${this.showRefineSelection ? this._getActionGroup("test-data", l.REFINE, this._translations.refineSelection || "") : null}${this._getActionGroup("export", l.EXPORT, this._translations.export || "")}</calcite-action-bar>${this._getPage(this._pageType)}</calcite-shell>`;
  }
  /** Called once just after the component is first loaded. */
  loaded() {
    this._initSearchConfiguration(this.searchConfiguration);
  }
  /** Called every time the component is disconnected from the DOM */
  disconnectedCallback() {
    super.disconnectedCallback();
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
    const [e, t, i] = await S([
      "esri/geometry/geometryEngine",
      "esri/symbols/support/jsonUtils",
      "esri/Graphic"
    ]);
    this._geometryEngine = e, this._jsonUtils = t, this.Graphic = i;
  }
  /**
   * Load the search configuration
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  _initSearchConfiguration(e) {
    this.searchConfiguration && !this._searchConfiguration && this.mapView && (this._searchConfiguration = e, this.searchConfigurationChange.emit(this._searchConfiguration), this._home());
  }
  /**
   * Initialize the default symbols that will be used when creating new graphics
   *
   * @protected
   */
  _initSymbols() {
    this._setLineSymbol(this.sketchLineSymbol), this._setPointSymbol(this.sketchPointSymbol), this._setPolygonSymbol(this.sketchPolygonSymbol);
  }
  /**
   * Convert a JSON representation of a line symbol and/or set the line symbol
   *
   * @param v SimpleLineSymbol or a JSON representation of a line symbol
   * @protected
   */
  _setLineSymbol(e) {
    const t = e?.type === "simple-line";
    this.sketchLineSymbol = t ? e : this._jsonUtils.fromJSON(e || {
      type: "esriSLS",
      color: [130, 130, 130, 255],
      width: 2,
      style: "esriSLSSolid"
    });
  }
  /**
   * Convert a JSON representation of a point symbol and/or set the point symbol
   *
   * @param v SimpleMarkerSymbol or a JSON representation of a point symbol
   * @protected
   */
  _setPointSymbol(e) {
    const t = e?.type === "simple-marker";
    this.sketchPointSymbol = t ? e : this._jsonUtils.fromJSON(e || {
      type: "esriSMS",
      color: [255, 255, 255, 255],
      angle: 0,
      xoffset: 0,
      yoffset: 0,
      size: 6,
      style: "esriSMSCircle",
      outline: {
        type: "esriSLS",
        color: [50, 50, 50, 255],
        width: 1,
        style: "esriSLSSolid"
      }
    });
  }
  /**
   * Convert a JSON representation of a polygon symbol and/or set the polygon symbol
   *
   * @param v SimpleFillSymbol or a JSON representation of a polygon symbol
   * @protected
   */
  _setPolygonSymbol(e) {
    const t = e?.type === "simple-fill";
    this.sketchPolygonSymbol = t ? e : this._jsonUtils.fromJSON(e || {
      type: "esriSFS",
      color: [150, 150, 150, 51],
      outline: {
        type: "esriSLS",
        color: [50, 50, 50, 255],
        width: 2,
        style: "esriSLSSolid"
      },
      style: "esriSFSSolid"
    });
  }
  /**
   * Set _isMobile to true when the view is 600px or less
   *
   * @param evt event from media query
   * @protected
   */
  _setIsMobile(e) {
    this._isMobile = e.matches;
  }
  /**
   * Get a calcite action group for the current action
   *
   * @param icon the icon to display for the current action
   * @param disabled should the action be disabled
   * @param pageType what page type will the action navigate to
   * @param tip information tip to display helpful details to end user
   * @protected
   */
  _getActionGroup(e, t, i) {
    const s = this.showRefineSelection ? "w-1-3" : "w-1-2";
    return o`<calcite-action-group class=${h(s)} layout=horizontal><div class="background-override"><calcite-action .active=${this._pageType === t} alignment=center class="width-full height-full" .icon=${e} id=${e ?? g} @click=${() => {
      this._setPageType(t);
    }} text></calcite-action></div><calcite-tooltip label placement=bottom .referenceElement=${e}><span>${i}</span></calcite-tooltip></calcite-action-group>`;
  }
  /**
   * Navigate to the defined page type
   *
   * @param pageType what page type will the action navigate to
   * @protected
   */
  _setPageType(e) {
    this._pageType = e;
  }
  /**
   * Navigate to the defined page type
   *
   * @param pageType what page type will the action navigate to
   * @returns the page node
   * @protected
   */
  _getPage(e) {
    let t;
    switch (e) {
      case l.LIST:
        t = this._getListPage();
        break;
      case l.SELECT:
        t = this._getSelectPage();
        break;
      case l.EXPORT:
        t = this._getExportPage();
        break;
      case l.REFINE:
        t = this._getRefinePage();
        break;
    }
    return t;
  }
  /**
   * Create the List page that shows as the initial home screen
   * This page is also used to show and selection sets that have been created
   *
   * @returns the page node
   * @protected
   */
  _getListPage() {
    const e = this._hasSelections(), t = e ? this._translations.listHasSetsTip : this.initialNotice !== "" ? this.initialNotice : this._translations.selectLayerAndAdd;
    return o`<calcite-panel>${this._getLabel(this._translations.myLists || "")}${this._getNotice(t || "", "padding-sides-1 padding-bottom-1", "word-wrap-anywhere")}${e ? this._getSelectionSetList() : this._getOnboardingImage()}<div class="display-flex padding-1"><calcite-button @click=${() => {
      this._setPageType(l.SELECT);
    }} width=full><span class="font-weight-500">${this._translations.add}</span></calcite-button></div></calcite-panel>`;
  }
  /**
   * Display an image to help illustrate the basic workflow of the widget
   *
   * @returns the image node to display
   * @protected
   */
  _getOnboardingImage() {
    return o`<div class="display-flex padding-sides-1"><img class="img-container" role=presentation src=${this._onboardingImageUrl ?? g}></div>`;
  }
  /**
   * Create the selection sets list node for the List page
   *
   * @returns selection sets list node
   * @protected
   */
  _getSelectionSetList() {
    return o`<div class="padding-top-1-2 padding-bottom-1-2"><calcite-list class="list-border margin-sides-1" label>${this._selectionSets.reduce((e, t, i) => {
      const s = this._getSelectionSetIds(t);
      let a = !0;
      return t.workflowType === d.REFINE && (a = Object.keys(t.refineInfos).reduce((r, u) => {
        const m = t.refineInfos[u];
        return r += m.addIds.length + m.removeIds.length, r;
      }, 0) > 0), a && e.push(o`<calcite-list-item .label=${t.label} @click=${() => this._gotoSelection(t, this.mapView)}><div slot=content><div class="list-label">${t.label}</div><div class="list-description">${t?.layerView?.layer.title}</div><div class="list-description">${(this._translations.selectedFeatures || "").replace("{{n}}", s.length.toString())}</div></div>${this._getAction(!0, "pencil", "", (n) => this._openSelection(t, n), !1, "actions-end")}${this._getAction(!0, "x", "", (n) => this._deleteSelection(i, n), !1, "actions-end")}</calcite-list-item>`), e;
    }, [])}</calcite-list></div>`;
  }
  /**
   * Get the ids for a given selection set
   * For most sets this will be selectedIds
   * For the Refine set we are only concerned with IDs from ADD operations on any of the layers
   *
   * @returns an array of the IDs
   * @protected
   */
  _getSelectionSetIds(e) {
    return e.workflowType !== d.REFINE ? e.selectedIds : Object.keys(e.refineInfos).reduce((t, i) => [...t, ...e.refineInfos[i].addIds], []);
  }
  /**
   * Check if any valid selection sets exist.
   *
   * @returns true if valid selection sets exist
   * @protected
   */
  _hasSelections(e = !1) {
    let t = [];
    const i = this._selectionSets.some((s) => s.workflowType === d.REFINE ? (t = this._getSelectionSetIds(s), !0) : !1);
    return e && i ? t.length > 0 || this._selectionSets.length > 1 : this._selectionSets.length > 0;
  }
  /**
   * Check if any duplicate labels exist
   *
   * @returns true if duplicates are found
   * @protected
   */
  async _getNumDuplicates() {
    const e = this._getExportInfos(), t = await $(this.mapView.map, e), i = k(t);
    return t.length - i.length;
  }
  /**
   * Get key details about what to export
   *
   * @returns IExportInfos that contain ids and layer
   * @protected
   */
  _getExportInfos() {
    return this._selectionSets.reduce((e, t) => {
      if (t.download)
        if (t.workflowType !== d.REFINE && t?.layerView) {
          const i = t.layerView.layer.id;
          i !== void 0 && this._updateIds(i, t.layerView, t.selectedIds, e);
        } else
          Object.keys(t.refineInfos).forEach((i) => {
            const s = t.refineInfos[i];
            s.addIds.length > 0 && this._updateIds(i, s.layerView, s.addIds, e);
          });
      return e;
    }, {});
  }
  /**
   * Consolidate ids for each layer
   *
   * @param id the layer id from the selectionSet
   * @param layerView the layerView from the selectionSet
   * @param ids the selectedIds from the selectionSet
   * @param obj the object that will store the consolidated ids and layer info
   * @returns IExportInfo key details that will be used for export
   * @protected
   */
  _updateIds(e, t, i, s) {
    return s[e] ? s[e].ids = s[e].ids.concat(i) : s[e] = {
      layerView: t,
      ids: i
    }, s;
  }
  /**
   * Create the Select page that shows the selection workflows
   *
   * @returns the page node
   * @protected
   */
  _getSelectPage() {
    const e = this._translations.selectSearchTip || "";
    return o`<calcite-panel>${this._getLabel(this._translations?.stepTwoFull || "", !0)}${this._getNotice(e, "padding-1", "word-wrap-anywhere")}<div><map-select-tools .bufferColor=${this.bufferColor} .bufferOutlineColor=${this.bufferOutlineColor} class="font-bold" .customLabelEnabled=${this.customLabelEnabled} .defaultBufferDistance=${this.defaultBufferDistance} .defaultBufferUnit=${this.defaultBufferUnit} .enableLayerFeatures=${this.enableLayerFeatures} .enableLayerFeaturesOnLoad=${this.enableLayerFeaturesOnLoad} .enableSearchDistance=${this.enableSearchDistance} .enableSearchDistanceOnLoad=${this.enableSearchDistanceOnLoad} .enableSketchTools=${this.enableSketchTools} .enabledLayerIds=${this.addresseeLayerIds} .isUpdate=${!!this._activeSelection} .locale=${this.locale} .mapView=${this.mapView} .noResultText=${this.noResultText} @selectionSetChange=${this._updateForSelection} .searchConfiguration=${this._searchConfiguration} .searchDistanceEnabled=${this.enableSearchDistanceOnLoad} .selectionLayerIds=${this.selectionLayerIds} .selectionSet=${this._activeSelection} .sketchLineSymbol=${this.sketchLineSymbol} .sketchPointSymbol=${this.sketchPointSymbol} .sketchPolygonSymbol=${this.sketchPolygonSymbol} .useLayerFeaturesEnabled=${this.enableLayerFeaturesOnLoad} ${_(this._selectTools)}></map-select-tools></div>${this._getPageNavButtons(this._translations.done || "", this._numSelected === 0, () => {
      this._saveSelection();
    }, this._translations.cancel || "", !1, () => {
      this._home();
    })}</calcite-panel>`;
  }
  /**
   * Create the main download page that has the shared aspects of both PDF and CSV
   * But only show the current PDF or CSV page content
   *
   * @returns the page node
   * @protected
   */
  _getExportPage() {
    const e = this._hasSelections(this.showRefineSelection), t = this._numDuplicates > 0 ? "display-block" : "display-none";
    return o`<calcite-panel><div>${this._getLabel(this._translations.export || "", !1)}${e ? o`<div>${this._getNotice(this._translations.exportTip || "", "padding-sides-1")}${this._getLabel(this._translations.exportListsLabel || "")}${this._getExportSelectionLists()}<div class=${h("padding-sides-1 " + t)}><div class="display-flex"><calcite-label layout=inline><calcite-checkbox ${_(this._removeDuplicates)}></calcite-checkbox><div class="display-flex">${this._translations.removeDuplicate}<div class="info-message padding-start-1-2"><calcite-input-message class="info-blue margin-top-0" scale=m>${` ${(this._translations.numDuplicates || "").replace("{{n}}", this._numDuplicates.toString())}`}</calcite-input-message></div></div></calcite-label><calcite-icon class="padding-start-1-2 icon" .flipRtl=${this.locale?.toLowerCase() !== "he"} icon=question id=remove-duplicates-icon scale=s></calcite-icon></div><calcite-popover closable label overlay-positioning=fixed reference-element=remove-duplicates-icon><span class="tooltip-message">${this._translations.duplicatesTip}</span></calcite-popover></div><div class="border-bottom"></div><div class="padding-top-sides-1"><calcite-segmented-control class="w-100" @calciteSegmentedControlChange=${this._exportTypeChange} width=full><calcite-segmented-control-item .checked=${this._exportType === c.PDF} class="w-50 end-border" .value=${c.PDF}><span class="font-weight-500">${this._translations.pdf}</span></calcite-segmented-control-item><calcite-segmented-control-item .checked=${this._exportType === c.CSV} class="w-50" .value=${c.CSV}><span class="font-weight-500">${this._translations.csv}</span></calcite-segmented-control-item></calcite-segmented-control></div><div class="padding-bottom-1">${this._getExportOptions()}</div><div class="padding-1 display-flex"><calcite-button .disabled=${!this._downloadActive || this._fetchingData || !this._addMap && !this._addResults} .loading=${this._fetchingData} @click=${() => void this._export()} width=full><span class="font-weight-500">${this._translations.export}</span></calcite-button></div></div>` : this._getNotice(this._translations.downloadNoLists || "", "padding-sides-1 padding-bottom-1")}</div></calcite-panel>`;
  }
  /**
   * Store the user selected export type CSV || PDF
   *
   * @protected
   */
  _exportTypeChange(e) {
    this._exportType = e.target.value;
  }
  /**
   * Render the export options to the user
   *
   * @protected
   */
  _getExportOptions() {
    const e = this._exportType === c.PDF ? "display-block" : "display-none", t = this._addTitle ? "display-block" : "display-none", i = this._addMap ? "display-flex" : "display-none", s = this._titleValue ? this._titleValue : this.defaultExportTitle ? this.defaultExportTitle : "", a = this._addResults ? "" : "display-none";
    return o`<div class=${h(e)}>${this._getLabel(this._translations.pdfOptions || "", !0)}<div class="padding-top-sides-1"><calcite-label class="label-margin-0" layout=inline><calcite-checkbox .checked=${this._addResults} @calciteCheckboxChange=${() => this._addResults = !this._addResults}></calcite-checkbox>${this._translations.addResults}</calcite-label></div><div class=${`padding-top-sides-1 ${a}`}><calcite-label class="label-margin-0">${this._translations.selectPDFLabelOption}</calcite-label></div><div class=${`padding-sides-1 ${a}`}><pdf-download .defaultNumLabelsPerPage=${parseInt(this.defaultNumLabelsPerPage.toString(), 10)} .disabled=${!this._downloadActive} .locale=${this.locale} ${_(this._downloadTools)}></pdf-download></div><div class="padding-top-sides-1"><calcite-label class="label-margin-0" layout=inline><calcite-checkbox .checked=${this._addTitle} @calciteCheckboxChange=${() => this._addTitle = !this._addTitle}></calcite-checkbox>${this._translations.title}</calcite-label></div><div class=${h(t)}>${this._getLabel(this._translations.title || "", !0, "")}<calcite-input-text class="padding-sides-1" @calciteInputTextInput=${() => this._changeTitle()} .placeholder=${this._translations.titlePlaceholder} .value=${s} ${_(this._titleElement)}></calcite-input-text></div><div class="padding-top-sides-1"><calcite-label class="label-margin-0" layout=inline><calcite-checkbox .checked=${this._addMap} @calciteCheckboxChange=${() => this._handleAddMapChange()}></calcite-checkbox>${this._translations.includeMap}</calcite-label></div><div class=${`padding-top-sides-1 ${i}`}><calcite-label class="label-margin-0" layout=inline><calcite-checkbox .checked=${this._exportGraphics} @calciteCheckboxChange=${() => this._handleExportGraphicsChange()}></calcite-checkbox>${this._translations.listGraphics}</calcite-label><calcite-icon class="padding-start-1-2 icon" .flipRtl=${this.locale?.toLowerCase() !== "he"} icon=question id=list-graphics-icon scale=s></calcite-icon><calcite-popover closable label overlay-positioning=fixed reference-element=list-graphics-icon><span class="tooltip-message">${this._translations.listGraphicsTip}</span></calcite-popover></div></div>`;
  }
  /**
   * Toggle the _addMap state variable and update the graphics on the map
   *
   * @protected
   */
  _handleAddMapChange() {
    this._addMap = !this._addMap, this._updateExportGraphics();
  }
  /**
   * Toggle the _exportGraphics state variable and update the graphics on the map
   *
   * @protected
   */
  _handleExportGraphicsChange() {
    this._exportGraphics = !this._exportGraphics, this._updateExportGraphics();
  }
  /**
   * Get the "sketch" or "buffer" graphics layer
   *
   * @param type The type of managed layer to fetch "sketch" | "buffer"
   * @protected
   */
  _getManagedLayer(e) {
    let t;
    return console.log(e), Object.keys(p.managedLayers).some((i) => {
      const s = this.mapView.map.layers.findIndex((a) => a.title === i);
      return p.managedLayers[i] === e ? (t = this.mapView.map.layers.getItemAt(s), !0) : !1;
    }), console.log(t), t;
  }
  /**
   * Update the export graphics by adding or removeing them
   *
   * @param clear When true the graphics layers will be cleared prior to adding any new graphics, defaults to false
   * @protected
   */
  _updateExportGraphics(e = !1) {
    (e || !this._exportGraphics || !this._addMap) && this._removeExportGraphics(), this._exportGraphics && this._addMap && this._addExportGraphics();
  }
  /**
   * Remove all buffer and sketch graphics
   *
   * @protected
   */
  _removeExportGraphics() {
    const e = this._getManagedLayer("sketch"), t = this._getManagedLayer("buffer");
    e && e.graphics.removeAll(), t && t.graphics.removeAll();
  }
  /**
   * Add all buffer and sketch graphics that are flagged for download
   *
   * @protected
   */
  _addExportGraphics() {
    const e = this._getManagedLayer("sketch"), t = this._getManagedLayer("buffer");
    this._selectionSets.forEach((i) => {
      if (i.download && (e && i.sketchGraphic && e.graphics.add(i.sketchGraphic), t)) {
        const s = {
          type: "simple-fill",
          color: this.bufferColor,
          outline: {
            color: this.bufferOutlineColor,
            width: 1
          }
        }, a = new this.Graphic({
          geometry: i.buffer,
          symbol: s
        });
        t.graphics.add(a);
      }
    });
  }
  /**
   * Render the refine page
   *
   * @protected
   */
  _getRefinePage() {
    const e = this._hasSelections();
    return o`<calcite-panel>${this._getLabel(this._translations.refineSelection || "")}${e ? o`<div>${this._getNotice(this._translations.refineTip || "", "padding-sides-1")}<refine-selection .enabledLayerIds=${this.selectionLayerIds} .locale=${this.locale} .mapView=${this.mapView} .selectionSets=${this._selectionSets} .sketchLineSymbol=${this.sketchLineSymbol} .sketchPointSymbol=${this.sketchPointSymbol} .sketchPolygonSymbol=${this.sketchPolygonSymbol}></refine-selection></div>` : this._getNotice(this._translations.refineTipNoSelections || "", "padding-sides-1")}</calcite-panel>`;
  }
  /**
   * Create the stacked navigation buttons for a page
   *
   * @param topLabel the label to use for the button on top
   * @param topDisabled should the button be disabled
   * @param topFunc the fucntion to execute when the button is clicked
   * @param bottomLabel the label to use for the button on bottom
   * @param bottomDisabled should the button be disabled
   * @param bottomFunc the fucntion to execute when the button is clicked
   * @returns the page node
   * @protected
   */
  _getPageNavButtons(e, t, i, s, a, n) {
    return o`<div class="padding-bottom-1"><div class="display-flex padding-top-sides-1"><calcite-button .disabled=${t} @click=${i} width=full><span class="font-weight-500">${e}</span></calcite-button></div><div class="display-flex padding-top-1-2 padding-sides-1"><calcite-button appearance=outline .disabled=${a} @click=${n} width=full><span class="font-weight-500">${s}</span></calcite-button></div></div>`;
  }
  /** Store the user defined title value */
  _changeTitle() {
    this._titleElement.value?.value && (this._titleValue = this._titleElement.value.value || "");
  }
  /**
   * Create an informational notice
   *
   * @param message the message to display in the notice
   * @param noticeClass any custom css for the notice (default is "padding-1")
   * @returns the notice node
   * @protected
   */
  _getNotice(e, t = "padding-1", i = "") {
    return o`<calcite-notice class=${h(t)} icon=lightbulb kind=success open><div class=${h(i)} slot=message>${e}</div></calcite-notice>`;
  }
  /**
   * Create a calcite label
   *
   * @param label value to display in the label
   * @param disableSpacing should extra calcite defined spacing be applied
   * @param labelClass by default label will be bold unless overridden here
   * @returns the label node
   * @protected
   */
  _getLabel(e, t = !1, i = "font-bold") {
    return i += t ? " label-margin-0" : "", o`<div class=padding-top-sides-1><calcite-label class=${h(i)}>${e}</calcite-label></div>`;
  }
  /**
   * Get selection set list node with checkbox for Download pages
   *
   * @returns the list node
   * @protectedlabel
   */
  _getExportSelectionLists() {
    return this._selectionSets.reduce((e, t) => {
      const i = this._getSelectionSetIds(t), s = t.workflowType !== d.REFINE || i.length > 0;
      return !this._downloadActive && t.download && s && (this._downloadActive = !0), s && e.push(o`<div class="display-flex padding-sides-1 padding-bottom-1"><calcite-checkbox .checked=${t.download} class="align-center" @click=${() => {
        this._toggleDownload(t.id);
      }}></calcite-checkbox><calcite-list class="list-border margin-start-1-2 width-full" id=download-list label><calcite-list-item .disabled=${!t.download} .label=${t.label} @click=${() => {
        this._toggleDownload(t.id);
      }}><div slot=content><div class="list-label">${t.label}</div><div class="list-description">${t?.layerView?.layer.title}</div><div class="list-description">${(this._translations.selectedFeatures || "").replace("{{n}}", i.length.toString())}</div></div></calcite-list-item></calcite-list></div>`), e;
    }, []) || o`<div></div>`;
  }
  /**
   * Toggle the disabled state for the download options based on user selection
   *
   * @param id the selection set id to toggle
   * @protected
   */
  async _toggleDownload(e) {
    let t = !1;
    this._selectionSets = this._selectionSets.map((i) => (i.download = i.id === e ? !i.download : i.download, t = i.download ? !0 : t, i)), this._updateExportGraphics(!0), this._downloadActive = t, this._fetchingData = !0, this._numDuplicates = await this._getNumDuplicates(), this._fetchingData = !1, await this._highlightFeatures();
  }
  /**
   * Download all selection sets as PDF or CSV or alert the user that they need to choose at least 1 export format
   *
   * @protected
   */
  async _export() {
    const e = this._addResults ? this._getSelectionIdsAndViews(this._selectionSets, !0) : {};
    if (this._exportType === c.PDF) {
      let t = "";
      this._addMap && this.mapView && (t = (await this.mapView.takeScreenshot({ width: 1500, height: 2e3 }))?.dataUrl), this._fetchingData = !0, this._downloadTools.value && this._removeDuplicates.value && await this._downloadTools.value.downloadPDF(this.mapView.map, e, this._removeDuplicates.value.checked, this._addTitle && this._titleElement.value ? this._titleElement.value.value : "", t), this._fetchingData = !1;
    }
    this._exportType === c.CSV && (this._fetchingData = !0, this._downloadTools.value && await this._downloadTools.value.downloadCSV(this.mapView.map, e, this._removeDuplicates.value?.checked || !1), this._fetchingData = !1);
  }
  /**
   * Sort selection sets by layer and retain key export details
   *
   * @param selectionSets selection sets to evaluate
   * @returns key export details from the selection sets
   * @protected
   */
  _getSelectionIdsAndViews(e, t = !1) {
    return (t ? e.filter((s) => s.download) : e).reduce((s, a) => {
      if (a.workflowType === d.REFINE)
        Object.keys(a.refineInfos).forEach((n) => {
          const r = a.refineInfos[n];
          if (r.addIds) {
            const u = r.layerView.layer.id;
            s = this._updateExportInfos(s, u, a.label, r.addIds, r.layerView);
          }
        });
      else {
        const n = a?.layerView?.layer.id;
        n !== void 0 && a.layerView && (s = this._updateExportInfos(s, n, a.label, a.selectedIds, a.layerView));
      }
      return s;
    }, {});
  }
  /**
   * Store the ids and selection set names for export
   *
   * @param exportInfos the current export infos object to update
   * @param id the layer id for the selection set
   * @param label the selection sets label
   * @param newIds the current ids
   * @param layerView the layer associated with the selection set
   * @returns key export details from the selection sets
   * @protected
   */
  _updateExportInfos(e, t, i, s, a) {
    return t && Object.keys(e).indexOf(t) > -1 ? (e[t].ids = [.../* @__PURE__ */ new Set([...e[t].ids, ...s])], e[t].selectionSetNames.push(i)) : t && (e[t] = {
      ids: s,
      layerView: a,
      selectionSetNames: [i]
    }), e;
  }
  /**
   * Create a calcite action
   *
   * @param enabled controls the enabled state of the control
   * @param icon the image to display in the action
   * @param text and supporting text for the action
   * @param onClick the fucntion the actio will execute
   * @param indicator boolean to control if an indicator should be shown (default is false)
   * @param slot the supporting slot to use
   * @returns the calcite action node
   * @protected
   */
  _getAction(e, t, i, s, a = !1, n = "") {
    return o`<calcite-action .disabled=${!e} .icon=${t} icon-flip-rtl .indicator=${a} @click=${s} slot=${n ?? g} .text=${i}></calcite-action>`;
  }
  /**
   * Store the number of selected features and if it's more than one enable save
   *
   * @returns the page node
   * @protected
   */
  _updateForSelection(e) {
    this._numSelected = e.detail, this._saveEnabled = this._numSelected > 0;
  }
  /**
   * Clear the selection and navigate to the home page
   *
   * @returns Promise when the function has completed
   * @protected
   */
  async _home() {
    await this._clearSelection(), this._setPageType(l.LIST);
  }
  /**
   * Update the selection sets with any new selections from the select tools
   *
   * @returns Promise when the function has completed
   * @protected
   */
  async _saveSelection() {
    const e = await this._selectTools.value?.getSelection();
    if (e) {
      const t = this._selectTools.value?.isUpdate;
      this._selectionSets = t ? this._selectionSets.map((i) => i.id === e.id ? e : i) : [...this._selectionSets, e];
    }
    return this._home();
  }
  /**
   * Clear any selections
   *
   * @returns Promise when the function has completed
   * @protected
   */
  async _clearSelection() {
    await this._selectTools.value?.clearSelection(), this._numSelected = 0, this._activeSelection = void 0;
  }
  /**
   * Delete the selection at the defined index
   *
   * @param index number that defines what selection set to delete
   * @protected
   */
  _deleteSelection(e, t) {
    return t.stopPropagation(), this._selectionSets = this._selectionSets.filter((i, s) => s !== e ? i : !1), this._highlightFeatures();
  }
  /**
   * Pan to the current selection
   *
   * @param selSet ISelectionSet to pan to
   * @param mapView Current MapView to pan within
   * @protected
   */
  _gotoSelection(e, t) {
    e.selectedIds && e.layerView && w(e.selectedIds, e.layerView, t, this.featureHighlightEnabled, this.featureEffect);
  }
  /**
   * Open the selection set for further adjustment
   *
   * @protected
   */
  _openSelection(e, t) {
    t.stopPropagation(), this._activeSelection = e, this._pageType = e.workflowType === d.REFINE ? l.REFINE : l.SELECT;
  }
  /**
   * Highlight any selected features in the map
   *
   * @protected
   */
  async _highlightFeatures() {
    this._clearHighlight();
    const e = this._getSelectionIdsAndViews(this._selectionSets, this._pageType === l.EXPORT), t = Object.keys(e);
    if (t.length > 0)
      for (let i = 0; i < t.length; i++) {
        const s = e[t[i]];
        console.log(i), s.layerView && p.highlightHandles.push(await v(s.ids, s.layerView, this.mapView));
      }
  }
  /**
   * Clear any highlighted features in the map
   *
   * @protected
   */
  _checkPopups() {
    typeof this._popupsEnabled != "boolean" && (this._popupsEnabled = this.mapView?.popupEnabled);
  }
  /**
   * Clear any highlighted features in the map
   *
   * @protected
   */
  _clearHighlight() {
    console.log("_clearHighlight"), p && p.highlightHandles && p.removeHandles();
  }
}
y("public-notification", P);
export {
  P as PublicNotification
};
