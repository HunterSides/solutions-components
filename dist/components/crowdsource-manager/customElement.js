import { c as y } from "../../chunks/runtime.js";
import { g as s } from "../../chunks/interfaces.js";
import { d as v } from "../../chunks/mapViewUtils.js";
import { u as $ } from "../../chunks/useT9n.js";
import { html as l, nothing as C } from "lit";
import { createRef as h, ref as c } from "lit-html/directives/ref.js";
import { LitElement as L, createEvent as p, noShadowRoot as x, safeStyleMap as I, safeClassMap as u } from "@arcgis/lumina";
import { css as M } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const S = M`@layer{/** @license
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
 */:host{display:block;--calcite-label-margin-bottom: 0px;--solutions-theme-foreground-color: var(--calcite-color-foreground-1)}.padding-1-2{padding:.5rem}.display-flex{display:flex}.width-full{width:100%}.width-1-2{position:relative;width:50%}.width-1-3{position:relative;width:33.33%}.width-2-3{position:relative;width:66.66%}.width-0{width:0}.height-full{height:100%}.height-1-2{position:relative;height:50%}.height-0{height:0}.toggle-node{width:51px;height:51px}.overflow-hidden{overflow:hidden}.flex-column{flex-direction:column}.border{border:1px solid var(--calcite-color-border-3)}.border-bottom{border-bottom:1px solid var(--calcite-color-border-3)}.border-right{border-right:2px solid var(--calcite-color-border-3)}.border-sides{border-left:1px solid var(--calcite-color-border-3);border-right:1px solid var(--calcite-color-border-3)}.position-relative{position:relative}.position-absolute{position:absolute}.position-sticky{position:sticky}.height-50{height:50%}.top-51{top:51px}.adjusted-height-50{height:calc(50% - 25px)}.adjusted-height-100{height:calc(100% - 50px)}.adjusted-height-100-51{height:calc(100% - 51px)}.display-none{display:none!important}.adjusted-height-50_25{height:calc(50% + 25px)}.position-absolute-53{position:absolute;top:53px}.display-grid{display:grid}.height-50-px{height:50px}.padding-inline-start-75{padding-inline-start:.75rem}.align-items-center{align-items:center}.esri-floor-filter__close-levels-button,.esri-floor-filter__level-button,.esri-floor-filter__browse-button{width:40px!important;height:40px!important}.position-absolute-50{position:absolute;inset:50px 0 0}.position-absolute-0{position:absolute;inset:0}.visibility-hidden{visibility:hidden;height:0px}.position-fixed{position:fixed}.border-width-0{border-width:0px}.border-bottom-width-0{border-bottom-width:0px}.floating-container{position:fixed;width:100px;height:10px;bottom:0;right:0;margin:100px 0}.floating-container .floating-button{box-shadow:0 10px 25px #5c5d5e99;-webkit-transform:translatey(5px);transform:translatey(5px);-webkit-transition:all .3s;transition:all .3s}.z-index-0{z-index:0!important}.z-index-1{z-index:1!important}.filter-content-space{--calcite-dialog-content-space: 0px}.background-dark{background:var(--calcite-color-background)}.filter-extent-container{display:flex;justify-content:space-between;align-items:center;padding:10px 0}.filter-modal-buttons{display:flex;padding:12px;gap:10px}.filter-extent-message{align-items:center;display:flex;gap:5px}}`;
class F extends L {
  constructor() {
    super(), this.defaultCenter = "", this.defaultGlobalId = "", this.defaultLayer = "", this.defaultLevel = "", this.defaultOid = "", this.defaultWebmap = "", this.honorMapFieldSettings = !1, this.introductionWindowEnabled = !1, this.enableAutoRefresh = !1, this.enableBasemap = !0, this.enableColumnReorder = !0, this.enableCSV = !0, this.enableFloorFilter = !0, this.enableFullscreen = !0, this.enableHome = !0, this.enableLegend = !0, this.enableSearch = !0, this.enableShare = !1, this.enableSnapping = !0, this.enableZoom = !0, this.mapInfos = [], this.onlyShowUpdatableLayers = !0, this.showNewestFirst = !0, this.theme = "light", this.zoomAndScrollToSelected = !1, this._deleteDialogOpen = !1, this._enableCreateFeatures = !0, this._hideFooter = !1, this._hideTable = !1, this._isMobile = !1, this._isPortraitMobile = !1, this._translations = $({ name: "crowdsource-manager" }), this._layoutMode = s.GRID, this._panelOpen = !0, this._numSelected = 0, this._filterOpen = !1, this._showInformationHeader = !0, this._isLoading = !0, this._defaultAppLayoutHonored = !1, this._defaultCenterHonored = !1, this._defaultLevelHonored = !1, this._layerTable = h(), this._shouldSetMapView = !1, this._filterList = h(), this._mapCard = h(), this._isMapViewOnLoad = !1, this.showIntroductionWindow = p(), this.showCoverPage = p(), this.listenOn(window, "featureSelectionChange", this.featureSelectionChange), this.listenOn(window, "popupClosed", this.popupClosed), this.listenOn(window, "layoutChanged", this.layoutChanged), this.listenOn(window, "mapChanged", this.mapChanged), this.listenOn(window, "layerSelectionChange", this.layerSelectionChange), this.listenOn(window, "showDelete", this.showDelete), this.listenOn(window, "idsFound", this.idsFound);
  }
  static {
    this.properties = { appLayout: 1, appProxies: 1, basemapConfig: 0, coverPageEnabled: 5, customInfoText: 1, defaultAppLayout: 1, defaultCenter: 1, defaultGlobalId: 1, defaultLayer: 1, defaultLevel: 1, defaultOid: 1, defaultWebmap: 1, honorMapFieldSettings: 5, introductionWindowEnabled: 5, enableAutoRefresh: 5, enableBasemap: 5, enableColumnReorder: 5, enableCSV: 5, enableFloorFilter: 5, enableFullscreen: 5, enableHome: 5, enableLegend: 5, enableSearch: 5, enableShare: 5, enableSnapping: 5, enableZoom: 5, locale: 1, mapInfos: 0, onlyShowUpdatableLayers: 5, popupHeaderColor: 1, popupHeaderHoverColor: 1, popupHeaderHoverTextColor: 1, popupHeaderTextColor: 1, searchConfiguration: 0, shareIncludeEmbed: 5, shareIncludeSocial: 5, showNewestFirst: 5, theme: 1, zoomAndScrollToSelected: 5, zoomToScale: 9, _deleteDialogOpen: 16, _enableCreateFeatures: 16, _hideFooter: 16, _hideTable: 16, _isMobile: 16, _isPortraitMobile: 16, _translations: 16, _layer: 16, _layoutMode: 16, _mapInfo: 16, _mapView: 16, _panelOpen: 16, _numSelected: 16, _filterOpen: 16, _showInformationHeader: 16, _layerIds: 16, _isLoading: 16, _mapExtentFilterChecked: 16 };
  }
  static {
    this.styles = S;
  }
  static {
    this.shadowRootOptions = x;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("appLayout") && this.appLayoutWatchHandler(this.appLayout, e.get("appLayout")), e.has("enableZoom") && (this.hasUpdated || this.enableZoom !== !0) && this.enableZoomWatchHandler(), e.has("locale") && this.localeWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Adjust layout based on current appLayout value */
  appLayoutWatchHandler(e, t) {
    e !== t && (this._layerTable.value?.validateTableUpdate(e === "splitView"), this._setActiveLayout(e), this.appLayout === "mapView" && this._layer?.isTable && this._mapCard.value && this._mapCard.value.updateLayer(), this._isMapViewOnLoad && (this._layerTable.value && this._layerTable.value.refresh(), this._isMapViewOnLoad = !1));
  }
  /** When true the map zoom tools will be available */
  enableZoomWatchHandler() {
    this._initMapZoom();
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Listen for changes in feature selection and show or hide the map, popup, and table */
  async featureSelectionChange(e) {
    this._numSelected = e.detail?.length;
  }
  /** Listen for when the popup is closed in mobile mode and hide the appropriate UI elements */
  async popupClosed() {
    this._isPortraitMobile && this.showHideMapPopupAndTable(!1);
  }
  /** Listen for layoutChanged event to be fired so we can adjust the layout */
  async layoutChanged(e) {
    this._layoutMode = e.detail;
  }
  /** Listen for mapChanged event to be fired then store the new mapView so components will be updated */
  async mapChanged(e) {
    this._mapChange = e.detail, await this._mapChange.mapView.when(async () => {
      await this._setMapView();
    });
  }
  /** Get the layer for the provided layer id */
  async layerSelectionChange(e) {
    const t = e.detail[0], i = await v(this._mapView, t);
    i && await i.when(() => {
      this._layerIds.length === 0 && this.appLayout === "mapView" && i.isTable && (this.appLayout = "splitView"), this._layer = i, this._initLayerExpressions(), this._handleFilterListReset(), this._isLoading = !1;
    });
  }
  /** Get the feature ids and open the delete dialog */
  async showDelete(e) {
    this._deleteIds = e.detail.ids, this._deleteDialogOpen = !0;
  }
  /** Get the layer ids from the map */
  async idsFound(e) {
    this._layerIds = e.detail.layerIds;
  }
  /**
   * Called once just after the component is first connected to the DOM.
   */
  load() {
    this._resizeObserver = new ResizeObserver(() => this._onResize());
  }
  /** Renders the component. */
  render() {
    const e = this.popupHeaderColor && this.popupHeaderColor !== "#FFFFFF" ? "border-width-0" : "";
    return l`<calcite-shell class="position-relative"><calcite-panel class=${`width-full height-full ${e}`} .loading=${this._isLoading}>${this._getBody(this._layoutMode, this._panelOpen, this._hideTable)}</calcite-panel>${this._getFooter()}</calcite-shell>${this._filterModal()}${this._deleteModal()}`;
  }
  /**
   * Called after each render
   * Used to delay the setting of the mapView when the popup is expaneded and obstructs the view
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async updated() {
    this._shouldSetMapView && (this._shouldSetMapView = !1, this._mapChange && await this._setMapView());
  }
  /** Called once after the component is loaded */
  loaded() {
    this._resizeObserver.observe(this.el), !this._defaultAppLayoutHonored && this.defaultAppLayout ? (this._defaultAppLayoutHonored = !0, this.appLayout = this.defaultAppLayout) : this.appLayout || (this.appLayout = "splitView"), this._isMapViewOnLoad = this.appLayout === "mapView", this._setActiveLayout(this.appLayout);
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Show View and Delete buttons in the footer when in isMobile is true
   *
   * @returns the footer node
   * @protected
   */
  _getFooter() {
    const e = this._numSelected > 0, t = this._layer?.editingEnabled && this._layer?.capabilities?.operations?.supportsDelete;
    return this._isPortraitMobile && e && !this._hideFooter ? l`<div class=${"width-100"} slot=footer><div class="display-flex padding-1-2"><calcite-button appearance=solid id=solutions-show @click=${() => this.showHideMapPopupAndTable(!0)} width=full>${(this._translations.view || "").replace("{{n}}", this._numSelected.toString())}</calcite-button>${t ? l`<delete-button class="padding-inline-start-1 width-full" id=solutions-delete .ids=${this._layerTable.value?.selectedIds} .layer=${this._layer} .locale=${this.locale}></delete-button>` : void 0}</div></div>` : void 0;
  }
  /**
   * sets the active layout to render
   *
   * @param appLayout new app layout
   * @protected
   */
  _setActiveLayout(e) {
    e === "splitView" && !this._panelOpen && this._toggleLayout(), e === "mapView" ? this._showMapInFullView() : this._showMapInCardView();
  }
  /**
   * Get the icon name to use for the divider icon based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the icon name
   * @protected
   */
  _getDividerIcon(e, t) {
    let i = "";
    switch (e) {
      case s.HORIZONTAL:
        i = t ? "chevrons-up" : "chevrons-down";
        break;
      case s.VERTICAL:
        i = t ? "chevrons-left" : "chevrons-right";
        break;
      case s.GRID:
        i = t ? "chevrons-left" : "chevrons-right";
        break;
    }
    return i;
  }
  /**
   * Get the css selector names to use for the map based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @param hideTable boolean when true the layer table is hidden
   * @returns the css selectors
   * @protected
   */
  _getMapSizeClass(e, t, i) {
    let a = "";
    switch (e) {
      case s.HORIZONTAL:
        a = `${t && !i ? "height-1-2 display-grid" : t && i ? "height-full" : "height-0"} width-full position-relative`;
        break;
      case s.GRID:
        a = `height-full position-relative ${t ? "width-1-3" : "width-0"}`;
        break;
      case s.VERTICAL:
        a = `height-full position-relative ${t ? "width-1-2" : "width-0"}`;
        break;
    }
    return a;
  }
  /**
   * Get the css selector names to use for the table based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the css selectors
   * @protected
   */
  _getTableSizeClass(e, t) {
    let i = "";
    switch (e) {
      case s.HORIZONTAL:
        i = `${t ? "height-1-2" : "height-full"} width-full display-flex flex-column`;
        break;
      case s.GRID:
        i = `${t ? "width-2-3" : "width-full"} height-full display-flex`;
        break;
      case s.VERTICAL:
        i = `${t ? "width-1-2" : "width-full"} height-full display-flex`;
        break;
    }
    return i;
  }
  /**
   * Get the table and map nodes based for the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the parent node that contains the table and map
   * @protected
   */
  _getBody(e, t, i) {
    const a = e === s.HORIZONTAL ? "" : "display-flex", o = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    return l`<calcite-panel class="width-full height-full position-absolute"><div class=${`width-full height-full overflow-hidden ${a}`}>${this._getMapAndCard(e, t, i)}${this._getTable(e, t, i)}</div>${this.coverPageEnabled && l`<div class="floating-container" @click=${this.coverPageButtonClick}><calcite-button appearance=solid class=${`floating-button ${o}`} icon-start=content-minimal kind=neutral label round scale=l split-child=primary width=auto></calcite-button></div>` || ""}${this.introductionWindowEnabled && l`<div class="floating-container" @click=${this.infoButtonClick}><calcite-button appearance=solid class=${`floating-button ${o}`} icon-start=information-letter kind=neutral label round scale=l split-child=primary width=auto></calcite-button></div>` || ""}</calcite-panel>`;
  }
  /** Emit the event when info button clicked */
  infoButtonClick() {
    this.showIntroductionWindow.emit();
  }
  /** Emit the event when cover page button clicked */
  coverPageButtonClick() {
    this.showCoverPage.emit();
  }
  /**
   * Get the map and card nodes based for the current layout options
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @param hideTable boolean when true the layer table is hidden
   * @returns the map node
   * @protected
   */
  _getMapAndCard(e, t, i) {
    const a = this._getMapSizeClass(e, t, i), o = !this._isPortraitMobile && this._isMobile ? "border-right" : "";
    return l`<div class=${`${a} overflow-hidden z-index-1 ${o}`}>${this._getMapNode(t)}${this._getPopupExpandNode()}</div>`;
  }
  /**
   * Get the map node based for the current layout options
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the map node
   * @protected
   */
  _getMapNode(e) {
    const t = this.appLayout === "mapView", i = this.appLayout === "tableView", a = t || i ? "position-absolute-0" : this._layoutMode === s.HORIZONTAL && (!this._isPortraitMobile || e) ? "" : "adjusted-height-50", o = this.defaultWebmap && this.defaultLayer;
    return l`<div class=${`${a} overflow-hidden`} id=card-mapView><map-card .appLayout=${this.appLayout} .appProxies=${this.appProxies} .basemapConfig=${this.basemapConfig} class="width-full" .defaultLayerId=${o ? this.defaultLayer : ""} .defaultWebmapId=${this.defaultWebmap} .enableBasemap=${this.enableBasemap} .enableFloorFilter=${this.enableFloorFilter} .enableFullscreen=${this.enableFullscreen} .enableHome=${this.enableHome} .enableLegend=${this.enableLegend} .enableSearch=${this.enableSearch} .enableShare=${this.enableShare} enable-single-expand .hidden=${!this._isPortraitMobile && i} home-zoom-index=3 home-zoom-position=top-left home-zoom-tools-size=s .isMapLayout=${t} .isMobile=${this._isMobile} .locale=${this.locale} .mapInfo=${this._mapInfo} .mapInfos=${this.mapInfos?.filter((n) => n.visible !== !1)} map-widgets-index=0 map-widgets-position=top-right map-widgets-size=m @lyShowUpdatableLayers=${this.onlyShowUpdatableLayers} @toggleFilter=${this._toggleFilter} .selectedFeaturesIds=${this._layerTable.value?.selectedIds} .selectedLayer=${this._layer} .shareIncludeEmbed=${this.shareIncludeEmbed} .shareIncludeSocial=${this.shareIncludeSocial} stack-tools .theme=${this.theme} .toolOrder=${["legend", "search", "fullscreen", "basemap", "floorfilter"]} .zoomToScale=${this.zoomToScale} ${c(this._mapCard)}></map-card></div>`;
  }
  /**
   * Get the expand node for the popup information
   *
   * @returns the expand node
   * @protected
   */
  _getPopupExpandNode() {
    const e = this._isMobile ? "height-full" : "height-full position-relative", t = this._isPortraitMobile && this._showInformationHeader ? "display-none height-0" : "", i = this.popupHeaderColor ? "" : this._isPortraitMobile ? "calcite-mode-light" : "calcite-mode-dark", a = this._isPortraitMobile && this._hideTable ? "position-absolute-0 width-full height-full" : this._isPortraitMobile ? "display-none height-0" : "", o = this.mapInfos?.length > 1 && this.appLayout === "tableView" ? "position-relative top-51" : "", n = this.appLayout !== "tableView" ? "position-sticky" : "";
    return l`<div class=${`${i} ${e} ${a} ${o} ${n}`} style=${I({
      "--calcite-color-foreground-1": this.popupHeaderColor,
      "--calcite-color-foreground-2": this.popupHeaderHoverColor,
      "--calcite-color-text-3": this.popupHeaderTextColor,
      "--calcite-color-text-2": this.popupHeaderTextColor
    })}><calcite-panel>${!this._isPortraitMobile && this._showInformationHeader || this._numSelected > 0 && !this._isPortraitMobile ? l`<div class=${`display-flex align-items-center ${t}`} slot=header-content><calcite-icon icon=information scale=s></calcite-icon><div class="padding-inline-start-75">${this._translations.information}</div></div>` : l`<div></div>`}${this._getCardNode()}</calcite-panel></div>`;
  }
  /**
   * Get the card node
   *
   * @returns the card node
   * @protected
   */
  _getCardNode() {
    const e = this.appLayout === "mapView", t = this.appLayout === "tableView", i = t && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : e || t ? "height-full" : this._numSelected > 0 && !this._isMobile ? "height-50" : this._showInformationHeader ? this._isPortraitMobile ? "height-full" : "height-50" : "adjusted-height-50_25", a = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    return l`<div class=${`width-50 height-full ${a}`}><card-manager class=${`${i} width-full`} .customInfoText=${this.customInfoText} .enableCreateFeatures=${this._enableCreateFeatures && !this._isMobile} .enableEditGeometry=${this?._mapInfo?.enableEditGeometry} .enableSnapping=${this.enableSnapping} .isMobile=${this._isPortraitMobile} .layer=${this._layer} .locale=${this.locale} .mapView=${this?._mapView} @backFromCreateWorkFlow=${() => {
      this._showInformationHeader = !0;
    }} @createWorkFlowStarted=${() => {
      this.appLayout = this._layer.isTable ? "tableView" : "mapView", this._showInformationHeader = !1;
    }} @featureOrRecordSubmitted=${() => this._layerTable.value && void this._layerTable.value.refresh()} .selectedFeaturesIds=${this._layerTable.value?.selectedIds} .selectingFeatureFromMap=${this.appLayout === "mapView"} .zoomAndScrollToSelected=${this.zoomAndScrollToSelected}></card-manager></div>`;
  }
  /**
   * Get the table node based for the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the table node
   * @protected
   */
  _getTable(e, t, i) {
    const a = this.appLayout === "mapView", o = this.appLayout === "tableView", n = i && this._isPortraitMobile ? "visibility-hidden" : a ? "display-none" : "", f = a ? "height-full width-full z-index-0" : "display-none", b = this._getTableSizeClass(e, t), m = e === s.HORIZONTAL ? "horizontal" : "vertical", _ = e === s.HORIZONTAL ? "header" : "panel-start", r = this.defaultWebmap && this.defaultLayer, d = this.defaultGlobalId ? this.defaultGlobalId?.indexOf(",") > -1 ? this.defaultGlobalId.split(",") : [this.defaultGlobalId] : void 0, g = this.defaultOid ? this.defaultOid?.indexOf(",") > -1 ? this.defaultOid.split(",").map((w) => parseInt(w, 10)) : [parseInt(this.defaultOid, 10)] : void 0;
    return l`<calcite-shell class=${`${b} border-bottom`}>${this._isMobile ? void 0 : l`<calcite-action-bar class="border-sides" expand-disabled .layout=${m} slot=${_ ?? C}>${this.getActions(e, t)}</calcite-action-bar>`}<div class=${`width-full height-full position-relative z-index-0 ${n}`}><layer-table .appLayout=${this.appLayout} .defaultGlobalId=${r ? d : void 0} .defaultLayerId=${r ? this.defaultLayer : ""} .defaultOid=${r && !d ? g : void 0} .enableAutoRefresh=${this.enableAutoRefresh} .enableCSV=${this.enableCSV} .enableColumnReorder=${this.enableColumnReorder} .enableInlineEdit=${this?._mapInfo?.enableInlineEdit} .enableShare=${this.enableShare} .honorMapFieldSettings=${this.honorMapFieldSettings} .isMobile=${this._isPortraitMobile} .locale=${this.locale} .mapHidden=${o} .mapInfo=${this._mapInfo} .mapView=${this?._mapView} @lyShowUpdatableLayers=${this.onlyShowUpdatableLayers} @toggleFilter=${this._toggleFilter} .shareIncludeEmbed=${this.shareIncludeEmbed} .shareIncludeSocial=${this.shareIncludeSocial} .showNewestFirst=${this.showNewestFirst} .zoomAndScrollToSelected=${this.zoomAndScrollToSelected} .zoomToScale=${this.zoomToScale} ${c(this._layerTable)}></layer-table></div><div class=${u(f)} id=full-map-view></div></calcite-shell>`;
  }
  /**
   * Returns the Actions for table's node
   *
   * @returns Node
   * @protected
   */
  getActions(e, t) {
    const i = this._getDividerIcon(e, t), a = t ? this._translations.close : this._translations.open, o = "toggle-layout";
    return l`<calcite-action .active=${this.appLayout === "splitView"} class="toggle-node" icon=browser id=browser-action @click=${() => {
      this.appLayout = "splitView";
    }} text></calcite-action><calcite-tooltip placement=right reference-element=browser-action><span>${this._translations.splitView}</span></calcite-tooltip><calcite-action .active=${this.appLayout === "tableView"} class="toggle-node" icon=dock-left id=dock-left-action @click=${() => {
      this.appLayout = "tableView";
    }} text></calcite-action><calcite-tooltip placement=right reference-element=dock-left-action><span>${this._translations.tableView}</span></calcite-tooltip><calcite-action .active=${this.appLayout === "mapView"} class="toggle-node" .disabled=${this._layerIds?.length === 0} icon=browser-map id=browser-map-action @click=${() => {
      this.appLayout = "mapView";
    }} text></calcite-action><calcite-tooltip placement=right reference-element=browser-map-action><span>${this._translations.mapView}</span></calcite-tooltip><calcite-action class="toggle-node" .icon=${i} id=${o} @click=${() => this._toggleLayout()} slot=actions-end text></calcite-action><calcite-tooltip placement=bottom .referenceElement=${o}><span>${a}</span></calcite-tooltip>`;
  }
  /**
   * Show delete dialog
   *
   * @returns node that will support delete or keep of the features
   * @protected
   */
  _deleteModal() {
    return l`<delete-dialog id=deleteDialogId .ids=${this._deleteIds} .layer=${this._layer} .locale=${this.locale} @deleteDialogClose=${() => this._deleteDialogOpen = !1} .open=${this._deleteDialogOpen}></delete-dialog>`;
  }
  /**
   * Shows the map extent filter
   *
   * @returns map extent filter
   * @protected
   */
  _mapExtentFilter() {
    const e = this._layerExpressions?.length === 0;
    return l`<calcite-panel><div><calcite-block class=${u(this.theme === "dark" ? "background-dark" : "")} heading menu-placement=bottom-end open><div class="filter-extent-container"><div class="filter-extent-message"><span>${this._translations.filterByExtentMsg}</span><calcite-icon icon=information id=filter-message-info scale=s></calcite-icon><calcite-tooltip overlay-positioning=fixed placement=top reference-element=filter-message-info>${this._translations.filterByExtentTooltipMsg}</calcite-tooltip></div><calcite-switch .checked=${this._mapExtentFilterChecked} @calciteSwitchChange=${(t) => {
      const a = !!(t.target.checked || this._filterList.value?.filterCount && this._filterList.value?.filterCount > 0);
      this._layerTable.value && this._layerTable.value.filterUpdate(a, t.target.checked), this._mapCard.value && this._mapCard.value.updateFilterState(a), this._mapExtentFilterChecked = t.target.checked;
    }} scale=m></calcite-switch></div></calcite-block>${e && l`<div class="filter-modal-buttons" slot=footer><calcite-button appearance=outline @click=${this._handleFilterListReset} width=full>${this._translations.Resetfilter}</calcite-button><calcite-button @click=${this._closeFilter} width=full>${this._translations.close}</calcite-button></div>` || ""}</div></calcite-panel>`;
  }
  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   * @protected
   */
  _filterModal() {
    return l`<calcite-dialog class="filter-content-space" .heading=${this._translations?.filter?.replace("{{title}}", this._layer?.title || "")} id=solutions-filter-dialog kind=brand modal @calciteDialogClose=${() => void this._closeFilter()} .open=${this._filterOpen} width=s>${!this._layer?.isTable && this._mapExtentFilter() || ""}</calcite-dialog>`;
  }
  /**
   * Update the filter state
   *
   * @protected
   */
  async _updateFilter() {
    const e = this._filterList?.value?.filterCount && this._filterList.value.filterCount > 0 || this._mapExtentFilterChecked;
    this._layerTable.value && await this._layerTable.value?.filterUpdate(e), this._mapCard.value && await this._mapCard.value.updateFilterState(e);
  }
  /**
   * Store any filters for the current layer.
   * Should only occur on layer change
   *
   * @protected
   */
  _initLayerExpressions() {
    const e = this._mapInfo?.filterConfig?.layerExpressions;
    this._layerExpressions = e ? e.filter((t) => t.id === this._layer?.id) : [], this._layerExpressions.filter((t) => t.expressions.filter((i) => i.active).length > 0).length > 0;
  }
  /**
   * Toggle the filter modal
   *
   * @protected
   */
  _toggleFilter() {
    this._filterOpen = !this._filterOpen;
  }
  /**
   * Reset the applied filters
   *
   * @protected
   */
  _handleFilterListReset() {
    this._mapExtentFilterChecked = !1, this._mapCard.value && this._mapCard.value.resetFilter(), this._layerTable.value && this._layerTable.value.filterReset();
  }
  /**
   * Close the filter modal
   *
   * @protected
   */
  async _closeFilter() {
    this._filterOpen && (this._filterOpen = !1, this._layerTable.value && this._layerTable.value.closeFilter());
  }
  /**
   * Update the component layout when its size changes
   *
   * @protected
   */
  _onResize() {
    const e = this.el.offsetWidth < 1024, t = !this._isMobile && e;
    this._isMobile = e, t && (this._panelOpen = !0), this._isMobile ? (this.showHideMapPopupAndTable(!this._isMobile), this._isPortraitMobile = !!window.matchMedia("(orientation: portrait)").matches, this.appLayout = "splitView") : this._isPortraitMobile = !1, this._layoutMode = this._isPortraitMobile ? s.HORIZONTAL : s.GRID;
  }
  /**
   * Open/Close the appropriate panel.
   * The panel that is toggled is dependent upon the layout mode and if using classic grid or not
   *
   * @protected
   */
  _toggleLayout() {
    this._panelOpen = !this._panelOpen;
  }
  /**
   * shows the map in card view
   *
   * @protected
   */
  _showMapInCardView() {
    if (this.appLayout !== "mapView") {
      const e = document.getElementById("full-map-view")?.childNodes[0], t = document.getElementById("card-mapView");
      e && t && t.appendChild(e);
    }
  }
  /**
   * Shows the map in full view
   *
   * @protected
   */
  _showMapInFullView() {
    const e = document.getElementById("card-mapView")?.childNodes;
    let t;
    e?.forEach((a) => {
      !t && a.mapView && (t = a);
    });
    const i = document.getElementById("full-map-view");
    t && i && i.appendChild(t);
  }
  /**
   * Show/Hide the map, popup, and table
   *
   * @param show when true the map, popup, and table will be displayed
   * @protected
   */
  showHideMapPopupAndTable(e) {
    this._hideTable = e, this._hideFooter = e;
  }
  /**
   * Get the current map info (configuration details) when maps change
   *
   * @param id map changed id
   * @returns IMapInfo for the provided id
   * @protected
   */
  _getMapInfo(e) {
    let t;
    return this.mapInfos.some((i) => i.id === e ? (t = { ...i }, !0) : !1), t;
  }
  /**
   * Set the current map info when maps change
   *
   * @protected
   */
  async _setMapView() {
    const e = this._getMapInfo(this._mapChange.id);
    if (e) {
      this._mapInfo = e, this._enableCreateFeatures = this._mapInfo.enableCreateFeatures, this._mapView = this._mapChange.mapView, this._initMapZoom(), this._mapView.popupEnabled = !1;
      const t = !this.defaultCenter || this._defaultCenterHonored ? void 0 : this.defaultCenter?.split(";").map((a) => parseFloat(a)), i = !this.defaultLevel || this._defaultLevelHonored ? void 0 : parseInt(this.defaultLevel, 10);
      t && i && (await this._mapView.goTo({
        center: t,
        zoom: i
      }), this._defaultCenterHonored = !0, this._defaultLevelHonored = !0);
    }
  }
  /**
   * Add/remove zoom tools based on enableZoom prop
   *
   * @protected
   */
  _initMapZoom() {
    this.enableZoom ? this.enableZoom && this._mapView.ui.add({
      component: "zoom",
      position: "top-left",
      index: 0
    }) : this._mapView.ui.remove("zoom");
  }
}
y("crowdsource-manager", F);
export {
  F as CrowdsourceManager
};
