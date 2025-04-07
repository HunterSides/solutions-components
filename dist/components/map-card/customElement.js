import { c as u } from "../../chunks/runtime.js";
import { l as _ } from "../../chunks/loadModules.js";
import { joinAppProxies as b } from "templates-common-library/functionality/proxy";
import { g, b as w } from "../../chunks/mapViewUtils.js";
import { u as y } from "../../chunks/useT9n.js";
import { html as h, nothing as c } from "lit";
import { createRef as r, ref as d } from "lit-html/directives/ref.js";
import { LitElement as I, createEvent as p, noShadowRoot as v, safeClassMap as f } from "@arcgis/lumina";
import { css as S } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const $ = S`@layer{/** @license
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
 */:host{display:block;--calcite-label-margin-bottom: 0;--calcite-block-padding: 0}.map-height{height:calc(100% - 53px)}.height-full{height:100%}.height-49-px{height:49px}.box-shadow{box-shadow:none!important}.visibility-hidden-1{visibility:hidden;height:1px}.display-none{display:none}.display-block{display:block}}`;
class L extends I {
  constructor() {
    super(), this.defaultWebmapId = "", this.enableShare = !1, this.homeZoomIndex = 3, this.homeZoomPosition = "top-left", this.homeZoomToolsSize = "m", this.mapInfos = [], this.mapWidgetsIndex = 0, this.mapWidgetsPosition = "top-right", this.mapWidgetsSize = "m", this._translations = y({ name: "map-card" }), this._showHideOpen = !1, this._defaultWebmapHonored = !1, this._loadedId = "", this._mapDiv = r(), this._mapPicker = r(), this._mapTools = r(), this._moreDropdown = r(), this._mapListExpanded = !1, this._filterActive = !1, this._mapLayerPicker = r(), this._toolbar = r(), this._observerSet = !1, this.mapChanged = p(), this.beforeMapChanged = p(), this.toggleFilter = p(), this.clearSelection = p(), this.listenOn(window, "mapInfoChange", this.mapInfoChange), this.listenOn(window, "noLayersFound", this.noLayersFound), this.listenOn(window, "layerSelectionChange", this.layerSelectionChange), this.enableSingleExpand = !0, this.stackTools = !0;
  }
  static {
    this.properties = { appLayout: 1, appProxies: 1, defaultWebmapId: 1, defaultLayerId: 1, enableHome: 5, enableLegend: 5, enableFloorFilter: 5, enableFullscreen: 5, enableShare: 5, enableSingleExpand: 5, enableSearch: 5, enableBasemap: 5, basemapConfig: 0, hide: 5, homeZoomIndex: 9, homeZoomPosition: 1, homeZoomToolsSize: 1, locale: 1, mapInfos: 0, mapWidgetsIndex: 9, mapWidgetsPosition: 1, mapWidgetsSize: 1, mapView: 0, stackTools: 5, theme: 1, toolOrder: 0, isMapLayout: 5, shareIncludeEmbed: 5, shareIncludeSocial: 5, selectedFeaturesIds: 0, selectedLayer: 0, zoomToScale: 9, onlyShowUpdatableLayers: 5, isMobile: 5, mapInfo: 0, _translations: 16, _searchConfiguration: 16, _webMapInfo: 16, _showHideOpen: 16, _toolInfos: 16, _controlsThatFit: 16 };
  }
  static {
    this.styles = $;
  }
  static {
    this.shadowRootOptions = v;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("appLayout") && this.appLayoutWatchHandler(), e.has("enableHome") && this.enableHomeWatchHandler(), e.has("enableShare") && (this.hasUpdated || this.enableShare !== !1) && this.enableShareWatchHandler(), e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("selectedLayer") && this.selectedLayerWatchHandler(), e.has("selectedFeaturesIds") && this.selectedFeaturesIdsWatchHandler(), e.has("_controlsThatFit") && this._controlsThatFitWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Update the url params when the appLayout changes */
  appLayoutWatchHandler() {
    this._updateShareUrl();
  }
  /** Add/remove home widget */
  enableHomeWatchHandler() {
    this.mapView && this._initHome();
  }
  /** Update the toolbar when the share button is enabled/disabled */
  enableShareWatchHandler() {
    this._toolbar.value && this._updateToolbar();
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** watch for changes in map view and get the first layer */
  async mapViewWatchHandler() {
    this.mapView && this._updateShareUrl();
  }
  /** watch for changes in layer view and verify if it has editing enabled */
  async selectedLayerWatchHandler() {
    await this.selectedLayer?.when(async () => {
      this._definitionExpression = this.selectedLayer?.definitionExpression;
    });
  }
  /** watch for features ids changes */
  async selectedFeaturesIdsWatchHandler() {
    this._updateShareUrl(), this._validateEnabledActions();
  }
  /** watch for changes to the list of controls that will currently fit in the display */
  _controlsThatFitWatchHandler() {
    const e = this._controlsThatFit ? this._controlsThatFit.reduce((i, t) => (i.push(t.id), i), []) : [];
    this._toolInfos = this._toolInfos?.map((i) => {
      if (i && this._controlsThatFit) {
        const t = this._getId(i.icon);
        return i.isOverflow = e.indexOf(t) < 0, i;
      }
    });
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Reset the filter */
  async resetFilter() {
    this._filterActive = !1, this._updateShareUrl();
  }
  /** updates the filter */
  async updateFilterState(e) {
    this._filterActive = e, this._updateShareUrl();
  }
  /** updates the layer in map layer picker */
  async updateLayer() {
    this._mapLayerPicker.value && this._mapLayerPicker.value.updateLayer();
  }
  /** Listen for changes to map info and load the appropriate map */
  async mapInfoChange(e) {
    await this._loadMap(e.detail);
  }
  /** Listen for change when mapview doesn't contain any layer */
  noLayersFound() {
    this.selectedLayer = void 0, this.selectedFeaturesIds = [];
  }
  /** Handles layer selection change to show new table */
  layerSelectionChange() {
    setTimeout(() => {
      this._initToolInfos();
    }, 50);
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules(), this._initToolInfos(), this._resizeObserver || (this._resizeObserver = new ResizeObserver(() => this._updateToolbar()));
  }
  /** Renders the component. */
  render() {
    const e = this.isMapLayout ? "display-flex height-49-px" : "", i = this.hide ? "visibility-hidden-1" : "", t = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light", s = this.mapInfos?.length > 1 || this.isMapLayout ? "map-height" : "height-full", a = this.isMapLayout ? "" : "display-none";
    return this._validateActiveActions(), h`<div class=${`${e} width-full`} ${d(this._toolbar)}>${this._getActionBar()}${!this.isMobile && this.isMapLayout && this._getDropdown("more-table-options") || ""}${this.enableShare && !this.isMobile && this.isMapLayout ? this._getShare("share") : void 0}</div><calcite-progress class=${f(a)} value=0></calcite-progress><div class=${`${s} ${i}`} ${d(this._mapDiv)}></div>${h`<map-tools .basemapConfig=${this.basemapConfig} class=${`box-shadow ${t}`} .enableBasemap=${this.enableBasemap} .enableFloorFilter=${this.enableFloorFilter} .enableFullscreen=${this.enableFullscreen} .enableHome=${this.enableHome} .enableLegend=${this.enableLegend} .enableSearch=${this.enableSearch} .enableSingleExpand=${this.enableSingleExpand} .homeZoomToolsSize=${this.homeZoomToolsSize} .locale=${this.locale} .mapView=${this.mapView} .mapWidgetsSize=${this.mapWidgetsSize} .position=${this.mapWidgetsPosition} .searchConfiguration=${this._searchConfiguration} .stackTools=${this.stackTools} .toolOrder=${this.toolOrder} ${d(this._mapTools)}></map-tools>`}`;
  }
  /** Called each time after the component is loaded */
  updated() {
    this.isMapLayout && this._updateToolbar(), document.onclick = (e) => this._handleDocumentClick(e);
  }
  /** Called once after the component is loaded */
  loaded() {
    !this.isMobile && !this._observerSet && this._toolbar.value && (this._resizeObserver.observe(this._toolbar.value), this._observerSet = !0), this._updateShareUrl();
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
    const [e, i, t, s] = await _([
      "esri/WebMap",
      "esri/views/MapView",
      "esri/widgets/Home",
      "esri/config"
    ]);
    this.WebMap = e, this.MapView = i, this.Home = t, this.esriConfig = s;
  }
  /**
   * Load the webmap for the provided webMapInfo
   *
   * @param webMapInfo the webmap id and name to load
   */
  async _loadMap(e) {
    const i = !this._defaultWebmapHonored && this.defaultWebmapId, t = this.mapInfos?.filter((o) => o.id === this.defaultWebmapId), s = JSON.stringify(e) !== JSON.stringify(this._webMapInfo);
    this._webMapInfo = i && t ? t[0] : !e?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : e;
    const a = this._webMapInfo.id, l = i && e?.id === this.defaultWebmapId;
    if (this._loadedId !== a && !i || l) {
      const o = new this.WebMap({
        portalItem: { id: a }
      });
      this.appProxies && (await o.load(), await b(o, this.esriConfig, this.appProxies)), this.mapView = new this.MapView({
        container: this._mapDiv.value,
        map: o,
        resizeAlign: "center"
      }), this._loadedId = a, this._searchConfiguration = this._webMapInfo.searchConfiguration, this.beforeMapChanged.emit(), await this.mapView.when(() => {
        this._initHome(), this._mapTools.value && this.mapView.ui.add(this._mapTools.value, { position: this.mapWidgetsPosition, index: this.mapWidgetsIndex }), this._defaultWebmapHonored = l ? !0 : this._defaultWebmapHonored, this.mapChanged.emit({
          id: a,
          mapView: this.mapView
        });
      });
    } else i ? (this._defaultWebmapHonored = !0, this._mapPicker.value && this._mapPicker.value.setMapByID(a)) : s && (this._searchConfiguration = this._webMapInfo.searchConfiguration, this.beforeMapChanged.emit(), this.mapChanged.emit({
      id: a,
      mapView: this.mapView
    }));
    this._updateShareUrl();
  }
  /**
   * Add/Remove tools from the action bar and dropdown based on available size
   *
   * @protected
   */
  _updateToolbar() {
    this._timeout && clearTimeout(this._timeout), !this.isMobile && this._toolbar.value && this._toolInfos && (this._timeout = setTimeout(() => {
      clearTimeout(this._timeout), this._setToolbarSizeInfos();
      const e = this._toolbar?.value?.offsetWidth || 0;
      let i = this._toolbarSizeInfos.reduce((s, a) => (s += a.width, s), 0);
      const t = ["solutions-more", "solutions-map-layer-picker-container", "map-picker", "solutions-action-share"];
      if (i > e) {
        if (this._toolbarSizeInfos.length > 0) {
          const s = [...this._toolbarSizeInfos].reverse().reduce((a, l) => (t.indexOf(l.id) < 0 && (i > e ? i -= l.width : a.push(l)), a), []).reverse();
          this._setControlsThatFit(s, t);
        }
      } else if (this._defaultVisibleToolSizeInfos) {
        const s = this._toolbarSizeInfos.reduce((o, n) => (o.push(n.id), o), []);
        let a = !1;
        const l = [...this._defaultVisibleToolSizeInfos].reduce((o, n) => (!a && t.indexOf(n.id) < 0 && (s.indexOf(n.id) > -1 || i + n.width <= e) ? (s.indexOf(n.id) < 0 && (i += n.width), o.push(n)) : t.indexOf(n.id) < 0 && i + n.width > e && (a = !0), o), []);
        this._setControlsThatFit(l, t);
      }
    }, 250));
  }
  /**
   * Validate if controls that fit the current display has changed or
   * is different from what is currently displayed
   *
   * @param _setControlsThatFit
   * @param skipControls
   * @protected
   */
  _setControlsThatFit(e, i) {
    let t = JSON.stringify(e) !== JSON.stringify(this._controlsThatFit);
    document.getElementById("solutions-action-bar")?.childNodes?.forEach((a) => {
      a.nodeType === 1 && i.indexOf(a.id) < 0 && !t && (t = this._controlsThatFit.map((l) => l.id).indexOf(a.id) < 0);
    }), t && (this._controlsThatFit = [...e]);
  }
  /**
   * Get the id and size for the toolbars current items
   *
   * @protected
   */
  _setToolbarSizeInfos() {
    let e = !1;
    this._toolbarSizeInfos = [], this._toolbar?.value?.childNodes.forEach((i) => {
      i.nodeType === 1 && (i.id === "solutions-action-bar" ? i.childNodes.forEach((t) => {
        t.nodeType === 1 && (this._toolbarSizeInfos.push({
          id: t.id,
          width: t.offsetWidth
        }), e || (e = t.offsetWidth > 0));
      }) : i.referenceElement || (this._toolbarSizeInfos.push({
        id: i.id,
        width: i.offsetWidth
      }), e || (e = i.offsetWidth > 0)));
    }), e && !this._defaultVisibleToolSizeInfos && (this._defaultVisibleToolSizeInfos = [...this._toolbarSizeInfos]);
  }
  /**
   * Gets a row of controls that can be used for various interactions with the table
   *
   * @returns The dom node that contains the controls
   * @protected
   */
  _getActionBar() {
    const e = this.mapInfos?.length > 1 ? "" : "display-none", i = this.isMapLayout ? "display-flex" : "display-block", t = this.isMobile ? "border-top" : "", s = this.isMapLayout ? "" : "display-none";
    return h`<calcite-action-bar class=${f(i)} expand-disabled expanded id=${this._getId("bar") ?? c} layout=horizontal><map-picker class=${f(e)} id=map-picker .isMapLayout=${this.isMapLayout} .locale=${this.locale} .mapInfos=${this.mapInfos} ${d(this._mapPicker)}></map-picker><div class=${`mapView-header display-flex ${s}`} id=solutions-map-layer-picker-container><div class=${`border-end ${i} ${t}`}>${this.mapView && h`<map-layer-picker appearance=transparent .defaultLayerId=${this.defaultLayerId} display=inline-flex height=50 .isMobile=${this.isMobile} .locale=${this.locale} .mapView=${this.mapView} @lyShowUpdatableLayers=${this.onlyShowUpdatableLayers} placeholder-icon=layers scale=l .selectedIds=${this.selectedLayer ? [this.selectedLayer.id] : []} show-single-layer-as-label show-tables show-tables-disabled type=dropdown ${d(this._mapLayerPicker)}></map-layer-picker>` || ""}</div></div>${!this.isMobile && this.isMapLayout ? this._getActions() : void 0}</calcite-action-bar>`;
  }
  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @param id string the id for the dropdown and its tooltip
   * @returns VNode the dropdown node
   * @protected
   */
  _getDropdown(e) {
    const i = this._getDropdownItems();
    return i.length > 0 ? h`<calcite-dropdown close-on-select-disabled .disabled=${this.selectedLayer === void 0} id=solutions-more @calciteDropdownBeforeClose=${() => this._forceShowHide()} ${d(this._moreDropdown)}><calcite-action appearance=solid id=${e ?? c} label @click=${() => this._closeShowHide()} slot=trigger text><calcite-button appearance=transparent icon-end=chevron-down kind=neutral>${this._translations.more}</calcite-button></calcite-action><calcite-dropdown-group selection-mode=none>${i.map((t) => h`<calcite-dropdown-group class=${f(t.disabled ? "disabled" : "")} selection-mode=none><calcite-dropdown-item .disabled=${t.loading} .iconStart=${t.icon} id=solutions-subset-list @click=${t.func}>${t.loading ? h`<div class=display-flex><calcite-loader inline .label=${t.label} scale=m></calcite-loader>${t.label}</div>` : t.label}</calcite-dropdown-item></calcite-dropdown-group>`)}</calcite-dropdown-group></calcite-dropdown>` : void 0;
  }
  /**
   * Get an action and tooltip for share
   *
   * @param icon string the name of the icon to display, will also be used in its id
   * @returns VNode The node representing the DOM element that will contain the action
   */
  _getShare(e) {
    return h`<div class="share-action" id=${this._getId(e) ?? c}>${this._getToolTip("bottom", e, this._translations.share)}</div>`;
  }
  /** Called each time the values that are used for custom url params change */
  _updateShareUrl() {
    const e = this._shareNode?.shareUrl;
    if (!e)
      return;
    const i = new URL(e);
    this._loadedId ? i.searchParams.set("webmap", this._loadedId) : i.searchParams.delete("webmap"), this.selectedLayer?.id ? i.searchParams.set("layer", this.selectedLayer.id) : i.searchParams.delete("layer"), this.selectedFeaturesIds?.length > 0 ? i.searchParams.set("oid", this.selectedFeaturesIds.join(",")) : i.searchParams.delete("oid"), i.searchParams.set("applayout", this.appLayout), this._shareNode.shareUrl = i.href;
  }
  /**
   * Open show/hide dropdown
   *
   * @protected
   */
  _closeShowHide() {
    this._showHideOpen = !1;
  }
  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should display in the dropdown
   * @protected
   */
  _getDropdownItems() {
    return this._toolInfos?.filter((e) => e && e.isOverflow);
  }
  /**
   * Get the full list of toolInfos.
   * Order is important. They should be listed in the order they should display in the UI from
   * Left to Right for the action bar and Top to Bottom for the dropdown.
   *
   * @protected
   */
  _initToolInfos() {
    const e = this.selectedFeaturesIds?.length > 0;
    if (this.selectedFeaturesIds?.length > 1, this._translations) {
      const i = [];
      i.push({
        active: !1,
        icon: "zoom-to-object",
        indicator: !1,
        label: this._translations.zoom || "",
        func: () => this._zoom(),
        disabled: !e,
        isOverflow: !1
      }), i.push({
        active: !1,
        icon: "filter",
        indicator: !1,
        label: this._translations.filters || "",
        func: () => this._toggleFilter(),
        disabled: !1,
        isOverflow: !1
      }), i.push({
        active: !1,
        icon: "refresh",
        indicator: !1,
        label: this._translations.refresh || "",
        func: () => this.selectedLayer?.refresh(),
        disabled: !1,
        isOverflow: !1
      }), i.push({
        active: !1,
        icon: "erase",
        indicator: !1,
        label: this._translations.clearSelection || "",
        func: () => this.clearSelection.emit(),
        disabled: !e,
        isOverflow: !1
      }), this._toolInfos = i, this._defaultVisibleToolSizeInfos = void 0;
    }
  }
  /**
   * Update actions active prop based on a stored value
   *
   * @protected
   */
  _validateActiveActions() {
    const e = ["filter"];
    this._toolInfos?.forEach((i) => {
      i && e.indexOf(i.icon) > -1 && i.icon === "filter" && (i.indicator = this._filterActive);
    });
  }
  /**
   * Update actions enabled prop based on number of selected indexes
   *
   * @protected
   */
  _validateEnabledActions() {
    const e = this.selectedFeaturesIds?.length > 0, i = this.selectedFeaturesIds?.length > 1 && this.selectedLayer?.capabilities?.operations?.supportsUpdate, t = ["zoom-to-object", "pencil", "erase"];
    this._toolInfos?.forEach((s) => {
      s && t.indexOf(s.icon) > -1 && (s.disabled = s.icon === "pencil" ? !i : !e);
    });
  }
  /**
   * Add/remove the home widget base on enableHome prop
   *
   * @protected
   */
  _initHome() {
    if (this.enableHome) {
      this._homeWidget = new this.Home({
        view: this.mapView
      }), this.mapView.ui.add(this._homeWidget, { position: this.homeZoomPosition, index: this.homeZoomIndex });
      const e = this.homeZoomToolsSize === "s" ? "32px" : this.homeZoomToolsSize === "m" ? "40px" : "48px";
      this._homeWidget.domNode.style.height = e, this._homeWidget.domNode.style.width = e;
    } else this._homeWidget && this.mapView.ui.remove(this._homeWidget);
  }
  /** Toggle show/hide dropdown */
  _toggleShowHide() {
    this._showHideOpen = !this._showHideOpen;
  }
  /** Open show/hide dropdown */
  _forceShowHide() {
    this._moreDropdown.value && (this._moreDropdown.value.open = this._showHideOpen);
  }
  /** Close show/hide dropdown when the user clicks outside of it */
  _handleDocumentClick(e) {
    const i = e.target?.id;
    i === "solutions-subset-list" ? this._moreDropdown.value && (this._moreDropdown.value.open = !0) : this._showHideOpen && i !== "solutions-subset-list" && i !== "solutions-more" && i !== "chevron-down" && this._moreDropdown.value && (this._showHideOpen = !1, this._moreDropdown.value.open = !1), e.target.tagName !== "MAP-PICKER" && (this._mapListExpanded = !1, this._mapPicker.value && this._mapPicker.value.close());
  }
  /**
   * Zoom to all selected features
   *
   * @returns a promise that will resolve when the operation is complete
   */
  async _zoom() {
    if (this.selectedLayer) {
      const e = await g(this.mapView, this.selectedLayer.id);
      e && await w(this.selectedFeaturesIds, e, this.mapView, !0, void 0, this.zoomToScale);
    }
  }
  /**
   * toggle the filter
   *
   * @protected
   */
  async _toggleFilter() {
    this.toggleFilter.emit();
  }
  /**
   * Return true when we have at least 1 layer expression for the current layer
   *
   * @returns boolean
   */
  _hasFilterExpressions() {
    let e = [];
    return this.mapInfo?.filterConfig?.layerExpressions && this.selectedLayer?.id && (e = this.mapInfo.filterConfig.layerExpressions.filter((i) => i.id === this.selectedLayer?.id)), e.length > 0;
  }
  /**
   * Get the actions that are used for various interactions with the table
   *
   * @returns VNode[] the action nodes
   */
  _getActions() {
    return this._getActionItems()?.reduce((i, t) => (t && !t.isOverflow && i.push(this._getAction(t.active, t.icon, t.indicator, t.label, t.func, t.disabled, t.loading)), i), []);
  }
  /**
   * Get a tooltip
   *
   * @param placement string where the tooltip should display
   * @param referenceElement string the element the tooltip will be associated with
   * @param text string the text to display in the tooltip
   * @returns VNode The tooltip node
   */
  _getToolTip(e, i, t) {
    return document.getElementById(i) ? h`<calcite-tooltip .placement=${e} .referenceElement=${"map-" + i}><span>${t}</span></calcite-tooltip>` : void 0;
  }
  /**
   * Get a list of toolInfos that should display outside of the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should not display in the overflow dropdown
   */
  _getActionItems() {
    return this._toolInfos?.filter((e) => e && !e.isOverflow);
  }
  /**
   * Get an action and tooltip
   *
   * @param active boolean if true the icon is in use
   * @param icon string the name of the icon to display, will also be used as the id
   * @param indicator if true the icon will shown using indicator
   * @param label string the text to display and label the action
   * @param func any the function to execute
   * @param disabled boolean when true the user will not be able to interact with the action
   * @param loading if true loading indicator will shown
   * @param slot slot for the action
   * @returns VNode The node representing the DOM element that will contain the action
   */
  _getAction(e, i, t, s, a, l, o, n) {
    const m = this.selectedLayer === void 0 ? !0 : l;
    return h`<div class=display-flex id=${this._getId(i) ?? c} slot=${n ?? c}><calcite-action .active=${e} appearance=solid .disabled=${m} .icon=${i} .id=${"map-" + i} .indicator=${t} .label=${s} .loading=${o} @click=${a} .text=${s} text-enabled></calcite-action>${this._getToolTip("bottom", i, s)}</div>`;
  }
  /**
   * Get an id with a prefix to the user supplied value
   *
   * @param id the unique value for the id
   * @returns the new id with the prefix value
   */
  _getId(e) {
    return `solutions-action-${e}`;
  }
}
u("map-card", L);
export {
  L as MapCard
};
