import { c as u } from "../../chunks/runtime.js";
import { l as f } from "../../chunks/loadModules.js";
import { u as b } from "../../chunks/useT9n.js";
import { html as d, nothing as F } from "lit";
import { createRef as h, ref as n } from "lit-html/directives/ref.js";
import { LitElement as W, safeClassMap as o } from "@arcgis/lumina";
import { css as v } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const x = v`/** @license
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
 */:host{display:block}.display-none{display:none}.margin-top-1-2{margin-top:.5rem}.square-32{width:32px;height:32px}.square-40{width:40px;height:40px}.square-48{width:48px;height:48px}.width-40{width:40px}.square-40-41{width:40px;height:41px}.border-bottom{border-bottom:1px solid var(--calcite-color-border-3)}.box-shadow{box-shadow:0 1px 2px #0000004d}.margin-bottom-1-2{margin-bottom:.5rem}`;
class E extends W {
  constructor() {
    super(...arguments), this.homeZoomToolsSize = "m", this.layout = "vertical", this.mapWidgetsSize = "m", this.position = "top-right", this.stackTools = !0, this._hasFloorInfo = !1, this._translations = b({ name: "map-tools" }), this._showTools = !0, this._showBasemapWidget = !1, this._showFloorFilter = !1, this._showFullscreen = !1, this._showLegendWidget = !1, this._showSearchWidget = !1, this._basemapElement = h(), this._floorFilterElement = h(), this._fullscreenElement = h(), this._legendElement = h(), this._searchElement = h(), this._widgets = [];
  }
  static {
    this.properties = { basemapConfig: 0, enableLegend: 5, enableFloorFilter: 5, enableFullscreen: 5, enableSearch: 5, enableBasemap: 5, enableHome: 5, enableSingleExpand: 5, homeZoomToolsSize: 1, layout: 1, locale: 1, mapView: 0, mapWidgetsSize: 1, position: 1, searchConfiguration: 0, stackTools: 5, toolOrder: 0, _hasFloorInfo: 16, _translations: 16, _showTools: 16, _showBasemapWidget: 16, _showFloorFilter: 16, _showFullscreen: 16, _showLegendWidget: 16, _showSearchWidget: 16 };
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
  /** When the mapView loads check if it supports floor awareness */
  async mapViewWatchHandler() {
    await this.mapView.when(() => {
      this._hasFloorInfo = this.mapView?.map?.floorInfo;
    });
  }
  /** When the _showBasemapWidget property is true display the basemap gallery */
  async _showBasemapWidgetWatchHandler(e) {
    const s = this._basemapElement.value ? this._basemapElement.value.basemapWidget : void 0;
    s && (e ? this.mapView.ui.add(s, {
      position: this.position,
      index: 1
    }) : this.mapView.ui.remove(s));
  }
  /** When the _showBasemapWidget property is true display the basemap gallery */
  async _showFloorFilterWatchHandler(e) {
    const s = this._floorFilterElement.value ? this._floorFilterElement.value.floorFilterWidget : void 0;
    s && (e ? this.mapView.ui.add(s, {
      position: this.position,
      index: 1
    }) : this.mapView.ui.remove(s));
  }
  /** When the _showFullscreen property is true the app will consume the full screen */
  async _showFullscreenWatchHandler(e) {
    const s = this._fullscreenElement.value ? this._fullscreenElement.value.fullscreenWidget : void 0;
    s && (e ? s.viewModel.state === "ready" && s.viewModel.enter() : s.viewModel.state === "active" && s.viewModel.exit());
  }
  /** When the _showLegendWidget property is true display the search widget */
  async _showLegendWidgetWatchHandler(e) {
    const s = this._legendElement.value ? this._legendElement.value.legendWidget : void 0;
    s && (e ? this.mapView.ui.add(s, {
      position: this.position,
      index: 1
    }) : this.mapView.ui.remove(s));
  }
  /** When the _showSearchWidget property is true display the search widget */
  async _showSearchWidgetWatchHandler(e) {
    const s = this._searchElement.value ? this._searchElement.value.searchWidget : void 0;
    s && (e ? this.mapView.ui.add(s, {
      position: this.position,
      index: 1
    }) : this.mapView.ui.remove(s));
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules();
  }
  /** Renders the component. */
  render() {
    this._setZoomToolsSize();
    const e = this._showTools ? "chevrons-up" : "chevrons-down", s = this._showTools ? "" : "display-none", i = this._showSearchWidget ? "" : "display-none", t = this._showBasemapWidget ? "" : "display-none", a = this._showLegendWidget ? "" : "display-none", l = this._showFloorFilter ? "" : "display-none", r = this._showFullscreen ? "" : "display-none", c = this._showTools ? this._translations?.collapse : this._translations?.expand, p = !this.enableBasemap && !this.enableFullscreen && !this.enableLegend && !this.enableSearch ? "display-none" : "", m = this.enableSingleExpand ? "margin-top-1-2" : "", g = this.toolOrder ? this.toolOrder : ["legend", "search", "fullscreen", "floorfilter"], _ = this.stackTools ? "box-shadow" : "";
    return d`<div class=${o(p)}>${this.enableSingleExpand ? d`<div class="box-shadow">${this._getActionGroup(e, !1, c || "", () => this._toggleTools())}</div>` : void 0}<div class=${`${m} ${_} ${s}`}>${this._getMapWidgets(g)}</div></div><basemap-gallery .basemapConfig=${this.basemapConfig} class=${o(t)} .mapView=${this.mapView} ${n(this._basemapElement)}></basemap-gallery><map-search class=${o(i)} .mapView=${this.mapView} result-graphic-enabled .searchConfiguration=${this.searchConfiguration} ${n(this._searchElement)}></map-search><map-legend class=${o(a)} .mapView=${this.mapView} ${n(this._legendElement)}></map-legend><map-fullscreen class=${o(r)} .mapView=${this.mapView} @fullscreenStateChange=${(w) => this._fullscreenStateChange(w.detail)} ${n(this._fullscreenElement)}></map-fullscreen><floor-filter class=${o(l)} .enabled=${this.enableFloorFilter} .mapView=${this.mapView} ${n(this._floorFilterElement)}></floor-filter>`;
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
    const [e] = await f(["esri/widgets/Expand"]);
    this.Expand = e;
  }
  /**
   * Set the size of the zoom tools based on the user defined homeZoomToolsSize variable.
   *
   * @protected
   */
  _setZoomToolsSize() {
    const e = document.getElementsByClassName("esri-zoom")[0]?.children[0], s = document.getElementsByClassName("esri-zoom")[0]?.children[1];
    if (e && s) {
      const i = this.homeZoomToolsSize === "s" ? "32px" : this.homeZoomToolsSize === "m" ? "40px" : "48px";
      e.style.width = i, e.style.height = i, s.style.width = i, s.style.height = i;
    }
  }
  /**
   * Get the map widgets considering the user defined enabled values and tool order
   *
   * @protected
   */
  _getMapWidgets(e) {
    const s = this._showFullscreen ? "full-screen-exit" : "full-screen", i = this._showFullscreen ? this._translations.exitFullscreen : this._translations.enterFullscreen;
    return e.map((t) => {
      switch (t) {
        case "legend":
          return this.enableLegend && this.enableSingleExpand ? this._getActionGroup("legend", !1, this._translations.legend || "", () => this._showLegend()) : this.enableLegend ? this._getWidget(t, this._legendElement.value?.legendWidget, !0) : void 0;
        case "search":
          return this.enableSearch && this.enableSingleExpand ? this._getActionGroup("magnifying-glass", !1, this._translations.search || "", () => this._search()) : this.enableSearch ? this._getWidget(t, this._searchElement.value?.searchWidget, !0) : void 0;
        case "fullscreen":
          return this.enableFullscreen && this.enableSingleExpand ? this._getActionGroup(s, !1, i || "", () => this._expand()) : this.enableFullscreen ? this._getWidget(t, this._fullscreenElement.value?.fullscreenWidget, !1) : void 0;
        case "basemap":
          return this.enableBasemap && this.enableSingleExpand ? this._getActionGroup("basemap", !1, this._translations.basemap || "", () => this._toggleBasemapPicker()) : this.enableBasemap ? this._getWidget(t, this._basemapElement.value?.basemapWidget, !0) : void 0;
        case "floorfilter":
          return this.enableFloorFilter && this._hasFloorInfo && this.enableSingleExpand ? this._getActionGroup("urban-model", !1, this._translations.floorFilter || "", () => this._toggleFloorFilter()) : this.enableFloorFilter && this._hasFloorInfo ? this._getWidget(t, this._floorFilterElement.value?.floorFilterWidget, !0) : void 0;
        default:
          return "";
      }
    });
  }
  /**
   * Respond to fullscreen state change and ensure our state var is in sync
   *
   * @param state The fullscreen view model's state.
   * @protected
   */
  _fullscreenStateChange(e) {
    e === "ready" && this._showFullscreen ? this._showFullscreen = !1 : e === "active" && !this._showFullscreen && (this._showFullscreen = !0);
  }
  /**
   * Get a calcite action group for the current action
   *
   * @param icon the icon to display for the current action
   * @param disabled should the action be disabled
   * @param tip information tip to display helpful details to end user
   * @param func the associated onClick function to execute
   * @returns the dom node for the action group
   * @protected
   */
  _getActionGroup(e, s, i, t) {
    const a = this.mapWidgetsSize === "s" ? "square-32" : this.mapWidgetsSize === "m" ? "square-40" : "square-48", l = this.stackTools ? "" : "margin-bottom-1-2", r = this.stackTools ? "" : "box-shadow";
    return d`<div><calcite-action alignment=center class=${`${a} ${l} border-bottom ${r}`} .disabled=${s} .icon=${e} id=${e ?? F} @click=${t} scale=s text><calcite-icon icon=cheveron-up scale=s slot=icon></calcite-icon></calcite-action><calcite-tooltip label placement=trailing .referenceElement=${e}><span>${i}</span></calcite-tooltip></div>`;
  }
  /**
   * Add the widget to the UI and optionally to an Expand widget
   *
   * @param name the icon to display for the current action
   * @param content the widget to display
   * @param internalExpand when true the widget will be added to an Expand widget
   * @protected
   */
  _getWidget(e, s, i) {
    if (this._widgets.indexOf(e) < 0 && this.mapView && s) {
      const t = this.toolOrder.indexOf(e), a = new this.Expand({
        view: this.mapView,
        content: s
      }), l = this.enableHome ? 2 : 1;
      this.mapView.ui.add(i ? a : s, {
        position: this.position,
        index: t > -1 ? t + l : 1
      }), this._widgets.push(e);
    }
  }
  /** Show/Hide the legend widget */
  _showLegend() {
    this._showLegendWidget = !this._showLegendWidget, this._showTools = !1;
  }
  /** Show/Hide the search widget */
  _search() {
    this._showSearchWidget = !this._showSearchWidget, this._showTools = !1;
  }
  /** Show/Hide the basemap picker */
  _toggleBasemapPicker() {
    this._showBasemapWidget = !this._showBasemapWidget, this._showTools = !1;
  }
  /** Show/Hide the floor filter */
  _toggleFloorFilter() {
    this._showFloorFilter = !this._showFloorFilter, this._showTools = !1;
  }
  /** Enter/Exit fullscreen mode */
  _expand() {
    this._showFullscreen = !this._showFullscreen;
  }
  /** Show/Hide the map tools */
  _toggleTools() {
    this._showTools || (this._showBasemapWidget = !1, this._showSearchWidget = !1, this._showLegendWidget = !1, this._showFloorFilter = !1), this._showTools = !this._showTools;
  }
  static {
    this.styles = x;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("_showBasemapWidget") && (this.hasUpdated || this._showBasemapWidget !== !1) && this._showBasemapWidgetWatchHandler(this._showBasemapWidget), e.has("_showFloorFilter") && (this.hasUpdated || this._showFloorFilter !== !1) && this._showFloorFilterWatchHandler(this._showFloorFilter), e.has("_showFullscreen") && (this.hasUpdated || this._showFullscreen !== !1) && this._showFullscreenWatchHandler(this._showFullscreen), e.has("_showLegendWidget") && (this.hasUpdated || this._showLegendWidget !== !1) && this._showLegendWidgetWatchHandler(this._showLegendWidget), e.has("_showSearchWidget") && (this.hasUpdated || this._showSearchWidget !== !1) && this._showSearchWidgetWatchHandler(this._showSearchWidget);
  }
}
u("map-tools", E);
export {
  E as MapTools
};
