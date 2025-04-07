import { c as m } from "../../chunks/runtime.js";
import { l as _ } from "../../chunks/loadModules.js";
import { d, i as p, j as g, g as u, c as y, e as w } from "../../chunks/mapViewUtils.js";
import { c as b } from "../../chunks/queryUtils.js";
import { u as L } from "../../chunks/useT9n.js";
import { html as a, nothing as f } from "lit";
import { createRef as n, ref as h } from "lit-html/directives/ref.js";
import { LitElement as F, createEvent as v, noShadowRoot as I, safeClassMap as c } from "@arcgis/lumina";
import { css as $ } from "@lit/reactive-element/css-tag.js";
import "@arcgis/instant-apps-components";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const C = $`@layer{/** @license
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
 */:host{display:block;--calcite-label-margin-bottom: 0px;--solutions-theme-foreground-color: var(--calcite-color-foreground-1)}.width-full{width:100%!important}.width-0{width:0}.height-full{height:100%!important}.height-0{height:0}.overflow-hidden{overflow:hidden}.border{border:1px solid var(--calcite-color-border-3)}.notice-msg{padding:10px;width:calc(100% - 20px)}.progress-bar{padding:12px}.footer-top-button{padding-bottom:7px}.footer-button{height:35px}.feature-pagination{background-color:var(--calcite-color-foreground-1)!important;border-block-end:1px solid var(--calcite-color-border-3);display:flex;justify-content:center;padding:5px 0}.pagination-count{color:var(--calcite-color-brand);border-bottom:1px solid var(--calcite-color-brand);font-weight:700}.report-submitted-msg{position:absolute;z-index:1000}.share-node{display:flex}}`;
class S extends F {
  constructor() {
    super(...arguments), this.defaultWebmap = "", this.enableHome = !0, this.enableSearch = !0, this.enableSnapping = !1, this.enableZoom = !0, this.layerExpressions = [], this.mapInfos = [], this.showUserImageInCommentsList = !1, this.showFeatureSymbol = !1, this.showMyReportsOnly = !1, this.theme = "light", this.showFullCommentTitle = !0, this.filterByMapExtent = !1, this.sortOption = "newest", this._filterActive = !1, this._flowItems = [], this._hasValidLayers = !1, this._reportSubmitted = !1, this._showSubmitCancelButton = !1, this._showLoadingIndicator = !1, this._sidePanelCollapsed = !1, this._translations = L({ blocking: !0, name: "crowdsource-reporter" }), this._updatedProgressBarStatus = 25, this._updatedSortOption = "newest", this._commentSubmitted = !1, this._addingCommentFailed = !1, this._filterOpen = !1, this._createFeature = n(), this._featureDetails = n(), this._featureList = n(), this._filterList = n(), this._layerList = n(), this._createRelatedFeature = n(), this._shareNode = n(), this._formElements = [], this.togglePanel = v();
  }
  static {
    this.properties = { center: 1, commentButtonText: 1, commentSubmittedMessage: 1, defaultWebmap: 1, description: 1, enableAnonymousAccess: 5, enableAnonymousComments: 5, enableComments: 5, enableHome: 5, enableLogin: 5, enableNewReports: 5, enableSearch: 5, enableSnapping: 5, enableZoom: 5, isMobile: 5, layerExpressions: 0, layerId: 1, level: 1, locale: 1, loginTitle: 1, mapInfos: 0, mapView: 0, objectId: 1, reportButtonText: 1, reportingOptions: 0, reportsHeader: 1, reportSubmittedMessage: 1, searchConfiguration: 0, showComments: 5, showUserImageInCommentsList: 5, showFeatureSymbol: 5, showMyReportsOnly: 5, submitNewReportsMessage: 1, theme: 1, zoomToScale: 9, floorLevel: 1, showFullCommentTitle: 5, filterByMapExtent: 5, sortOption: 1, _featureCreationFailedErrorMsg: 16, _filterActive: 16, _flowItems: 16, _hasValidLayers: 16, _mapInfo: 16, _reportSubmitted: 16, _selectedLayerName: 16, _showSubmitCancelButton: 16, _showLoadingIndicator: 16, _sidePanelCollapsed: 16, _translations: 16, _updatedProgressBarStatus: 16, _updatedSorting: 16, _updatedSortOption: 16, _commentSubmitted: 16, _addingCommentFailed: 16, _filterOpen: 16 };
  }
  static {
    this.styles = C;
  }
  static {
    this.shadowRootOptions = I;
  }
  /**
   * Called before every render().
   * Update the filter list's initial definition expressions when the filter list component is available
   */
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("isMobile") && this.isMobileWatchHandler(this.isMobile), e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("floorLevel") && this.floorLevelWatchHandler(), e.has("showMyReportsOnly") && (this.hasUpdated || this.showMyReportsOnly !== !1) && this.showMyReportsOnlyWatchHandler(), e.has("sortOption") && (this.hasUpdated || this.sortOption !== "newest") && this.sortOptionWatchHandler(), e.has("filterByMapExtent") && (this.hasUpdated || this.filterByMapExtent !== !1) && this.filterByMapExtentChangeWatchHandler(), e.has("layerExpressions") && (this.hasUpdated || this.layerExpressions?.length > 0) && this.layerExpressionsWatchHandler(), e.has("showFeatureSymbol") && (this.hasUpdated || this.showFeatureSymbol !== !1) && this.showFeatureSymbolWatchHandler(), (this._flowItems.includes("filter-panel") || this._filterOpen) && this._filterList.value?.updateInitDefExpressions({ initDefExpressions: this._initDefExpressions });
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Called each time the mapView prop is changed. */
  async isMobileWatchHandler(e) {
    this.updatePanelState(!1, this._showFullPanel), e && this._flowItems[this._flowItems.length - 1] === "filter-panel" ? (await this.backFromFilterPanel(), this._filterOpen = !0) : !e && this._filterOpen && (await this._closeFilter(), this._flowItems = [...this._flowItems, "filter-panel"]);
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called each time the mapView prop is changed. */
  async mapViewWatchHandler() {
    await this.mapView.when(async () => {
      this.setInitExpressions(), await this.setMapView();
    });
  }
  /** Called each time the floorLevel prop is changed. */
  async floorLevelWatchHandler() {
    if (this._editableLayerIds)
      for (const e of this._editableLayerIds) {
        const t = await d(this.mapView, e);
        t && t.floorInfo?.floorField && this._updateFloorDefinitionExpression(t);
      }
    this._flowItems[this._flowItems.length - 1] === "layer-list" && this._layerList.value && await this._layerList.value.refresh(), this._featureList.value && this._featureList.value.refresh(), this._createFeature.value && this._createFeature.value.refresh(this.floorLevel);
  }
  /** Called each time the my reports toggle is changed */
  async showMyReportsOnlyWatchHandler() {
    this._editableLayerIds && (await this._updateFeatures(), this.refreshLists());
  }
  /** Update sorting options when the sortOption prop is changed */
  async sortOptionWatchHandler() {
    this.updateSortingOptions();
  }
  /** Called each time the filterByMapExtent prop is changed */
  filterByMapExtentChangeWatchHandler() {
    this.refreshLists();
  }
  /** Called each time the layerExpressions prop is changed */
  async layerExpressionsWatchHandler() {
    this.resetFilterList(), await this.handleSelectedLayersFilter(), await this._featureList.value?.refresh();
  }
  /** Called each time the showFeatureSymbol prop is changed */
  async showFeatureSymbolWatchHandler() {
    await this._featureList.value?.refresh();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Method to update layerExpressions with the translated values */
  async updateLayerExpressionsT9n(e) {
    if (this._t9nLayerExpressions = e || this.layerExpressions, this._filterList.value != null)
      await this._filterList.value.handleUpdatingT9nData(this._t9nLayerExpressions);
    else if (this._currentLayerExpressions != null) {
      const t = structuredClone(this._currentLayerExpressions);
      this.handleLayerExpressionsT9n(t, this._t9nLayerExpressions), this._currentLayerExpressions = t;
    }
    return Promise.resolve();
  }
  /**
   * Called once just after the component is first connected to the DOM.
   * Create component translations and monitor the mediaQuery change to detect mobile/desktop mode
   *
   * @returns Promise when complete
   */
  async load() {
    this._urlParamsLoaded = !1, await this._initModules(), await this.mapView?.when(async () => {
      this._layers = this.reportingOptions ? Object.keys(this.reportingOptions).filter((e) => this.reportingOptions[e].visible) : [], this.setInitExpressions(), await this.setMapView();
    });
  }
  /** Renders the component. */
  render() {
    const e = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    return a`${this._reportSubmitted && a`<calcite-alert auto-close class=${c(e + " report-submitted-msg")} icon=check-circle kind=success label @calciteAlertClose=${() => {
      this._reportSubmitted = !1;
    }} open placement=top><div slot=message>${this.reportSubmittedMessage ? this.reportSubmittedMessage : this._translations.submitMsg}</div></calcite-alert>` || ""}${this._featureCreationFailedErrorMsg && a`<calcite-alert auto-close class=${c(e)} icon=x-octagon kind=danger label @calciteAlertClose=${() => {
      this._featureCreationFailedErrorMsg = "";
    }} open placement=top><div slot=title>${this._translations.error}</div><div slot=message>${this._featureCreationFailedErrorMsg}</div></calcite-alert>` || ""}${this._commentSubmitted && a`<calcite-alert auto-close class=${c("report-submitted " + e)} icon=check-circle kind=success label @calciteAlertClose=${() => {
      this._commentSubmitted = !1;
    }} open placement=top><div slot=message>${this.commentSubmittedMessage || this._translations.commentSubmittedMsg}</div></calcite-alert>` || ""}${this._addingCommentFailed && a`<calcite-alert auto-close class=${c(e)} icon=x-octagon kind=danger label @calciteAlertClose=${() => {
      this._addingCommentFailed = !1;
    }} open placement=top><div slot=title>${this._translations.error}</div><div slot=message>${this._translations.addingCommentFailedMsg}</div></calcite-alert>` || ""}<div><calcite-shell content-behind>${this._getReporter()}</calcite-shell></div>${this.isMobile && this.filterModal() || ""}`;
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
    const [e, t] = await _([
      "esri/core/reactiveUtils",
      "esri/layers/support/FeatureFilter"
    ]);
    this.reactiveUtils = e, this.FeatureFilter = t;
  }
  /**
   * Set the selected layer id and layer name
   *
   * @param layerId string layerId of the selected layer
   * @param layerName string layerName of the selected layer
   */
  async setSelectedLayer(e, t) {
    this._selectedLayerId = e, this._selectedLayer = await d(this.mapView, e), this._selectedLayerName = t, this._validLayers.forEach((i) => {
      this._nonVisibleValidLayers.find((r) => r.id === i.id) || i.set("visible", !e || i.id === e);
    });
  }
  /**
   * Returns the layers configuration
   *
   * @param layerId string layerId of the selected layer
   * @returns Configuration for the layerId
   */
  _getLayersConfig(e) {
    return this.reportingOptions && this.reportingOptions[e] ? this.reportingOptions[e] : null;
  }
  /**
   * Get the reporter app functionality
   *
   * @protected
   */
  _getReporter() {
    const e = [];
    this._flowItems.forEach((i) => {
      switch (i) {
        case "layer-list":
          e.push(this.getLayerListFlowItem());
          break;
        case "feature-list":
          e.push(this.getFeatureListFlowItem(this._selectedLayerId, this._selectedLayerName));
          break;
        case "filter-panel":
          e.push(this.getFilterPanel());
          break;
        case "feature-details":
          e.push(this.getFeatureDetailsFlowItem());
          break;
        case "reporting-layer-list":
          e.push(this.getChooseCategoryFlowItem());
          break;
        case "feature-create":
          e.push(this.getFeatureCreateFlowItem());
          break;
        case "comment-details":
          e.push(this.getCommentDetailsFlowItem());
          break;
        case "add-comment":
          e.push(this.getAddCommentFlowItem());
          break;
      }
    });
    const t = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    return a`<calcite-panel class=${c("width-full " + t)}>${this.mapView ? a`<calcite-flow>${e?.length > 0 && e || ""}</calcite-flow>` : a`<calcite-loader label scale=m></calcite-loader>`}</calcite-panel>`;
  }
  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   */
  filterModal() {
    return (this.layerExpressions ? this.layerExpressions.filter((t) => t.id === this._selectedLayerId) : []).length > 0 && a`<calcite-modal aria-labelledby=modal-title class="modal" kind=brand @calciteModalClose=${() => void this._closeFilter()} .open=${this._filterOpen} width-scale=s><div class="display-flex align-center" id=modal-title slot=header>${this._translations?.filterLayerTitle?.replace("{{title}}", this._selectedLayerName)}</div><div slot=content></div></calcite-modal>` || "";
  }
  /**
   * When true the filter modal will be displayed
   *
   * @protected
   */
  _toggleFilter() {
    this._filterOpen = !this._filterOpen;
  }
  /**
   * Close the filter modal
   *
   * @protected
   */
  async _closeFilter() {
    this._filterOpen = !1, this._filterList.value != null && (this._currentLayerExpressions = await this._filterList.value.getCurrentLayerExpressions());
  }
  /**
   * On sort option click update the sort field and sort order
   *
   * @param sortField sort field
   * @param sortOrder sort order
   * @param sortOption selected sort option (Newest/Oldest/Highest Voted/Lowest Voted)
   */
  async sortOptionClick(e, t, i) {
    this._updatedSorting = {
      field: e,
      order: t
    }, this._updatedSortOption = i;
  }
  /**
   * On sort button click, display the sorting options
   *
   * @returns Sort options list
   */
  _toggleSort() {
    const e = this.reportingOptions && this.reportingOptions[this._selectedLayerId] && this.reportingOptions[this._selectedLayerId].like && this.reportingOptions[this._selectedLayerId].likeField;
    return a`<calcite-popover auto-close label offset-distance=0 .placement=${this.isMobile ? "leading-start" : "bottom-start"} pointer-disabled reference-element=sort-popover><calcite-list label selection-mode=single-persist><calcite-list-item .label=${this._translations.sortNewest} @calciteListItemSelect=${() => {
      this._selectedLayer && this.sortOptionClick(this._selectedLayer.objectIdField, "desc", "newest");
    }} .selected=${this._updatedSortOption === "newest"} value=newest></calcite-list-item><calcite-list-item .label=${this._translations.sortOldest} @calciteListItemSelect=${() => {
      this._selectedLayer && this.sortOptionClick(this._selectedLayer.objectIdField, "asc", "oldest");
    }} .selected=${this._updatedSortOption === "oldest"} value=oldest></calcite-list-item>${e && a`<calcite-list-item .label=${this._translations.sortHighestVoted} @calciteListItemSelect=${() => {
      const t = this.reportingOptions[this._selectedLayerId].likeField;
      t !== void 0 && this.sortOptionClick(t, "desc", "highestVoted");
    }} .selected=${this._updatedSortOption === "highestVoted"} value=highestVoted></calcite-list-item><calcite-list-item .label=${this._translations.sortLowestVoted} @calciteListItemSelect=${() => {
      const t = this.reportingOptions[this._selectedLayerId].likeField;
      t && this.sortOptionClick(t, "asc", "lowestVoted");
    }} .selected=${this._updatedSortOption === "lowestVoted"} value=lowestVoted></calcite-list-item>` || ""}</calcite-list></calcite-popover>`;
  }
  /**
   * Reset the filter
   *
   * @protected
   */
  async _handleFilterListReset() {
    this._filterActive = !1;
  }
  /**
   * Check if the layers definitionExpression has been modified and update the feature list depending on the applied filters
   *
   * @protected
   */
  async _handleFilterUpdate(e) {
    this._showLoadingIndicator = !0, this._filterActive = e, this._featureList.value && await this._featureList.value.refresh(), this._showLoadingIndicator = !1;
  }
  /**
   * Get the feature layer list
   *
   * @returns the layer list items
   * @protected
   */
  getLayerListFlowItem() {
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this.reportsHeader} .selected=${this._flowItems[this._flowItems.length - 1] === "layer-list"}>${this.isMobile && this.getActionToExpandCollapsePanel() || ""}${this._hasValidLayers && this.enableNewReports && a`<calcite-button appearance=solid @click=${this.navigateToChooseCategory} slot=footer width=full>${this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText}</calcite-button>` || ""}<calcite-panel><layer-list .applyLayerViewFilter=${this.showMyReportsOnly} class="height-full" .filterByMapExtent=${this.filterByMapExtent} .layers=${this._editableLayerIds?.length > 0 ? this._editableLayerIds : this._layers} .locale=${this.locale} .mapView=${this.mapView} @layerSelect=${this.displayFeaturesList} @layersListLoaded=${this.layerListLoaded} show-feature-count show-next-icon ${h(this._layerList)}></layer-list></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Get the layer list for creating a report
   *
   * @returns Choose category flow item
   * @protected
   */
  getChooseCategoryFlowItem() {
    const e = this.reportingOptions ? Object.keys(this.reportingOptions).filter((t) => this.reportingOptions[t].visible && this.reportingOptions[t].reporting && this._layerItemsHash[t] && this._layerItemsHash[t].supportsAdd) : [];
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText} @calciteFlowItemBack=${this.backFromSelectedPanel} .selected=${this._flowItems[this._flowItems.length - 1] === "reporting-layer-list"}><calcite-panel><div class="progress-bar"><calcite-progress type=determinate .value=${this._updatedProgressBarStatus}></calcite-progress></div><calcite-notice class="notice-msg" icon=lightbulb kind=success open><div slot=message>${this._translations.chooseCategoryMsg}</div></calcite-notice><layer-list class="height-full" .layers=${e} .locale=${this.locale} .mapView=${this.mapView} @layerSelect=${this.navigateToCreateFeature}></layer-list></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Get Feature create form of the selected feature layer
   *
   * @returns feature create form
   * @protected
   */
  getFeatureCreateFlowItem() {
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this._selectedLayerName} @calciteFlowItemBack=${this.backFromCreateFeaturePanel} .selected=${this._flowItems[this._flowItems.length - 1] === "feature-create"}>${this._showSubmitCancelButton && a`<div class=width-full slot=footer><calcite-button appearance=solid class="footer-top-button footer-button" @click=${this.onCreateFeatureSubmitButtonClick} width=full>${this._translations.submit}</calcite-button><calcite-button appearance=outline class=footer-button @click=${this.backFromCreateFeaturePanel} width=full>${this._translations.cancel}</calcite-button></div>` || ""}<calcite-panel><div class="progress-bar"><calcite-progress type=determinate .value=${this._updatedProgressBarStatus}></calcite-progress></div><create-feature customize-submit enable-search .enableSnapping=${this.enableSnapping} .floorLevel=${this.floorLevel} .formElements=${this._formElements.find((e) => e.id === this._selectedLayerId)} .isMobile=${this.isMobile} .locale=${this.locale} .mapView=${this.mapView} @drawComplete=${this.onFormReady} @editingAttachment=${this.showSubmitCancelButton} @fail=${this.createFeatureFailed} @modeChanged=${this.backFromCreateFeaturePanel} @progressStatus=${this.updatedProgressStatus} @success=${this.onReportSubmitted} .searchConfiguration=${this.searchConfiguration} .selectedLayerId=${this._selectedLayerId} .submitNewReportsMessage=${this.submitNewReportsMessage} ${h(this._createFeature)}></create-feature></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Update the progress bar status when editor panel changes
   *
   * @param evt Event which has progress bar status
   * @protected
   */
  updatedProgressStatus(e) {
    this._updatedProgressBarStatus = e.detail;
  }
  /**
   * When form is ready then show submit and cancel button
   *
   * @protected
   */
  onFormReady() {
    this._showSubmitCancelButton = !0;
  }
  /**
   * When Add attachment panel is enabled hide the submit and cancel button
   *
   * @protected
   */
  showSubmitCancelButton(e) {
    this._showSubmitCancelButton = !e.detail;
  }
  /**
   * On back from create feature, call submit editor to destroy the Editor widget instance
   *
   * @protected
   */
  onCreateFeatureSubmitButtonClick() {
    this._createFeature.value && this._createFeature.value.submit();
  }
  /**
   * On back from create feature, call close editor to destroy the Editor widget instance
   *
   * @protected
   */
  backFromCreateFeaturePanel() {
    this._createFeature.value && this.updateNonVisibleLayersOnMap(!1), this.backFromSelectedPanel();
  }
  /**
   * On back from create realated feature, call submit editor to destroy the Editor widget instance
   *
   * @protected
   */
  onCreateRelatedFeatureSubmitButtonClick() {
    this._createRelatedFeature.value && this._createRelatedFeature.value.submit();
  }
  /**
   * On back from create related feature, call close editor to destroy the Editor widget instance
   *
   * @protected
   */
  backFromCreateRelatedFeaturePanel() {
    this._createRelatedFeature.value && (this._showSubmitCancelButton = !1), this.backFromSelectedPanel();
  }
  /**
   * On creating the feature is failed, show the error message
   *
   * @param evt Event which has feature failed message
   * @protected
   */
  createFeatureFailed(e) {
    console.error(e.detail), this._featureCreationFailedErrorMsg = e.detail.message;
  }
  /**
   * On submit report navigate to the layer list home page and refresh the layer list
   *
   * @protected
   */
  async onReportSubmitted() {
    this.updateNonVisibleLayersOnMap(!1), await this.navigateToHomePage(), this._reportSubmitted = !0, this._updatedProgressBarStatus = 25, this._showFullPanel && this.updatePanelState(this._sidePanelCollapsed, !1);
  }
  /**
   * On adding the is failed, show the error message
   *
   * @param evt Event which has comment failed message
   * @protected
   */
  addCommentFailed(e) {
    console.error(e.detail), this._addingCommentFailed = !0;
  }
  /**
   * On submit comment navigate to the feature list and refresh the feature details
   *
   * @protected
   */
  async onCommentSubmitted() {
    this._commentSubmitted = !0, this.backFromSelectedPanel(), this._showLoadingIndicator = !0, this._featureDetails.value && await this._featureDetails.value.refresh(this._currentFeature), setTimeout(() => {
      this._showLoadingIndicator = !1;
    }, 300);
  }
  /**
   * Navigates to layer-list
   *
   * @protected
   */
  async navigateToHomePage() {
    await this.setSelectedFeatures([]), this._layerList.value && await this._layerList.value.refresh(), this._editableLayerIds.length === 1 ? (this._featureList.value && await this._featureList.value.refresh(), this._flowItems = ["feature-list"]) : this._flowItems = ["layer-list"];
  }
  /**
   * On layer select open the feature create flow item
   *
   * @param evt Event which has details of selected layerId and layerName
   * @protected
   */
  async navigateToCreateFeature(e) {
    e.detail.layerId && e.detail.layerName && await this.setSelectedLayer(e.detail.layerId, e.detail.layerName), this.updateNonVisibleLayersOnMap(!0), this._getFormElements(), this._showSubmitCancelButton = !1, this.updatePanelState(!1, !0), this._flowItems = [...this._flowItems, "feature-create"];
  }
  /**
   * On report an incident button click open the create a report panel with the layer list
   *
   * @protected
   */
  navigateToChooseCategory() {
    this.updatePanelState(!1, !0), this._flowItems = [...this._flowItems, "reporting-layer-list"];
  }
  /**
   * updates the non visible layer visibility
   *
   * @param visible boolean value to set the layers visibility
   */
  updateNonVisibleLayersOnMap(e) {
    this._nonVisibleValidLayers.find((i) => i.id === this._selectedLayerId) && this._selectedLayer && this._selectedLayer.set("visible", e);
  }
  /**
   * When layer list is loaded, we will receive the list of layers, if its  means we don't have any valid layer to be listed
   *
   * @param evt Event which has list of layers
   * @protected
   */
  async layerListLoaded(e) {
    if (this._layerList.value && this._flowItems[this._flowItems.length - 1] === "layer-list" || this._flowItems[0] === "feature-list") {
      const i = e.detail, s = await p(this.mapView), r = [];
      this._validLayers = [], this._nonVisibleValidLayers = [], s.forEach((l) => {
        i.includes(l.id) && (this._validLayers.push(l), l.visible || this._nonVisibleValidLayers.push(l), this._getLayersConfig(l.id)?.reporting && this._layerItemsHash[l.id] && this._layerItemsHash[l.id].supportsAdd && r.push(l.id));
      }), this.handleMapClick(), this._hasValidLayers = r.length > 0, this._urlParamsLoaded || (this._urlParamsLoaded = !0, await this.loadFeatureFromURLParams());
    }
  }
  /**
   * On click of layer list item show feature list
   *
   * @param evt Event which has details of selected layerId and layerName
   * @protected
   */
  async displayFeaturesList(e) {
    await this.setSelectedLayer(e.detail.layerId, e.detail.layerName), this.updateSortingOptions(), this.handleSelectedLayersFilter(), this._flowItems = [...this._flowItems, "feature-list"], this._prevSelectedLayerId = this._selectedLayerId;
  }
  /**
   * Updates the sorting options based on the selected sort preference.
   *
   * @protected
   */
  updateSortingOptions() {
    const e = this.sortOption === "" ? "newest" : this.sortOption, t = e === "oldest" || e === "lowestVoted" ? "asc" : "desc", i = this.reportingOptions?.[this._selectedLayerId]?.like ? this.reportingOptions?.[this._selectedLayerId]?.likeField : "", s = this._selectedLayer && (e === "newest" || e === "oldest") ? this._selectedLayer.objectIdField : i;
    this._updatedSorting = {
      field: s || "",
      order: t
    }, this._updatedSortOption = !i && (e === "highestVoted" || e === "lowestVoted") ? "newest" : e;
  }
  /**
   * On back from filter panel get the filter's init state
   *
   * @protected
   */
  async backFromFilterPanel() {
    this._filterList.value != null && (this._currentLayerExpressions = await this._filterList.value.getCurrentLayerExpressions()), this._featureList.value && await this._featureList.value.refresh(), this.backFromSelectedPanel();
  }
  /**
   * On back from selected panel navigate to the previous panel
   *
   * @protected
   */
  backFromSelectedPanel() {
    this._updatedProgressBarStatus = 25;
    const e = [...this._flowItems];
    if (e[e.length - 1] === "comment-details" || e[e.length - 1] === "add-comment" || this.clearHighlights(), (e[e.length - 1] === "reporting-layer-list" || e[e.length - 1] === "feature-create" && (e[0] === "feature-list" || e[e.length - 2] === "feature-list")) && this.updatePanelState(this._sidePanelCollapsed, !1), e.pop(), e.length === 1 && e[0] === "layer-list") {
      this.navigateToHomePage();
      return;
    }
    this._flowItems = [...e];
  }
  /**
   * Toggle side panel in case of mobile mode
   *
   * @protected
   */
  toggleSidePanel() {
    this._sidePanelCollapsed = !this._sidePanelCollapsed, this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
  }
  /**
   * Updates the Panel state
   *
   * @param sidePanelCollapsed side panel collapsed state
   * @param showFullPanel updated panel state
   * @protected
   */
  updatePanelState(e, t) {
    this._sidePanelCollapsed = e, this._showFullPanel = t, this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
  }
  /**
   * When feature is selected from list store that and show feature details
   *
   * @param evt Event which has details of selected feature
   */
  async onFeatureSelectFromList(e) {
    this._showLoadingIndicator = !0, await this.setSelectedFeatures([e.detail]), this._flowItems = [...this._flowItems, "feature-details"];
  }
  /**
   * Gets related table id of the selected feature's layer
   *
   * @protected
   */
  async getRelatedTable() {
    const e = this._currentFeature?.layer, t = await g(this.mapView);
    e.relationships?.some((i) => {
      const s = t.filter((r) => e.url === r.url && r.layerId === i.relatedTableId);
      return s && s.length > 0 ? (this._relatedTable = s[0], !0) : !1;
    });
  }
  /**
   * Show loading indicator while updating the feature details component
   *
   * @param isLoading is feature detail component loading
   */
  async updatingFeatureDetails(e) {
    this._showLoadingIndicator = e;
  }
  /**
   * On Feature details change update the Layer title and the current selected layer id
   *
   * @param evt Event hold the details of current feature graphic from the feature-details
   * @protected
   */
  async selectionChanged(e) {
    this.updatingFeatureDetails(!0), await this.setCurrentFeature(e.detail.selectedFeature[0]), this.highlightOnMap(e.detail.selectedFeature[0]), this._selectedFeatureIndex = e.detail.selectedFeatureIndex, this._featureDetails.value && await this._featureDetails.value.refresh(e.detail.selectedFeature[0]);
  }
  /** Shows the add comments panel */
  showAddCommentsPanel() {
    this._flowItems = [...this._flowItems, "add-comment"];
  }
  /**
   * When comment is selected from list store that and show comment details
   *
   * @param evt Event which has details of selected feature
   * @protected
   */
  async onCommentSelectFromList(e) {
    this._selectedRelatedFeature = [e.detail], this._flowItems = [...this._flowItems, "comment-details"];
  }
  /**
   * Get feature list of the selected feature layer
   *
   * @param layerId Layer id
   * @param layerName Layer name
   * @returns feature list node
   * @protected
   */
  getFeatureListFlowItem(e, t) {
    const i = this._getLayersConfig(this._selectedLayerId)?.reporting && this._layerItemsHash[this._selectedLayerId].supportsAdd, s = this._currentLayerExpressions?.length;
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${t} .loading=${!this.isMobile && this._showLoadingIndicator} @calciteFlowItemBack=${this.backFromSelectedPanel} .selected=${this._flowItems[this._flowItems.length - 1] === "feature-list"}>${this._toggleSort()}<calcite-action icon=sort-ascending-arrow id=sort-popover slot=header-actions-end .text=${this._translations.sort || ""} title=${this._translations.sort ?? f}></calcite-action>${s && a`<calcite-action icon=filter .indicator=${this._filterActive} @click=${() => {
      this.isMobile ? this._toggleFilter() : this._flowItems = [...this._flowItems, "filter-panel"];
    }} slot=header-actions-end .text=${this._translations.filter || ""} title=${this._translations.filter ?? f}></calcite-action>` || ""}${this.isMobile && this.getActionToExpandCollapsePanel() || ""}${this.enableNewReports && i && a`<calcite-button appearance=solid @click=${this.navigateToCreateFeature} slot=footer width=full>${this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText}</calcite-button>` || ""}<calcite-panel>${a`<feature-list .applyLayerViewFilter=${this.showMyReportsOnly} class="height-full" .filterByMapExtent=${this.filterByMapExtent} highlight-on-hover .locale=${this.locale} .mapView=${this.mapView} .noFeaturesFoundMsg=${this._translations.featureErrorMsg} @featureSelect=${this.onFeatureSelectFromList} page-size=30 .reportingOptions=${this.reportingOptions} .selectedLayerId=${e} .showFeatureSymbol=${this.showFeatureSymbol} .sortingInfo=${this._updatedSorting} ${h(this._featureList)}></feature-list>`}</calcite-panel></calcite-flow-item>`;
  }
  /**
   * Returns the calcite-flow item for filter
   *
   * @returns Node
   * @protected
   */
  getFilterPanel() {
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this._translations?.filterLayerTitle?.replace("{{title}}", this._selectedLayerName)} .loading=${this._showLoadingIndicator} @calciteFlowItemBack=${this.backFromFilterPanel} .selected=${this._flowItems[this._flowItems.length - 1] === "filter-panel"}>${this.isMobile && this.getActionToExpandCollapsePanel() || ""}<div class=width-full slot=footer><div class=width-full slot=footer><calcite-button appearance=solid class="footer-top-button footer-button" .disabled=${!this._filterActive} @click=${this.resetFilterList} width=full>${this._translations.resetFilter}</calcite-button><calcite-button appearance=outline class=footer-button @click=${this.backFromFilterPanel} width=full>${this._translations.close}</calcite-button></div></div><calcite-panel><instant-apps-filter-list .closeBtnOnClick=${() => {
    }} combobox-overlay-positioning=fixed .layerExpressions=${this._currentLayerExpressions} @filterListReset=${() => void this._handleFilterListReset()} @filterUpdate=${() => {
      const e = this._filterList.value?.filterCount;
      e !== void 0 && this._handleFilterUpdate(e > 0);
    }} .view=${this.mapView} ${h(this._filterList)}></instant-apps-filter-list></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Returns the calcite-flow item for feature details
   *
   * @returns Node
   */
  getFeatureDetailsFlowItem() {
    const e = this._selectedLayer?.relationships, t = this._getLayersConfig(this._selectedLayerId)?.comment && e && e.length > 0 && this._relatedTable;
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this._selectedLayerName} .loading=${this._showLoadingIndicator} @calciteFlowItemBack=${this.backFromSelectedPanel} .selected=${this._flowItems[this._flowItems.length - 1] === "feature-details"}>${this.isMobile && this.getActionToExpandCollapsePanel() || ""}<instant-apps-social-share class=share-node flip-rtl popover-button-icon-scale=s remove-popover-offset scale=m share-button-color=neutral share-button-type=action slot=header-actions-end social-media .view=${this.mapView} ${h(this._shareNode)}></instant-apps-social-share>${this._selectedFeature.length > 1 && this.getFeaturesPagination() || ""}<calcite-panel><feature-details class=full-height .enableSnapping=${this.enableSnapping} .graphics=${this._selectedFeature} .layerItemsHash=${this._layerItemsHash} .locale=${this.locale} .mapView=${this.mapView} @addComment=${this.showAddCommentsPanel} @commentSelect=${this.onCommentSelectFromList} @featureSelectionChange=${this.selectionChanged} @likeOrDislikeClicked=${() => {
      this._featureList.value && this._featureList.value.refresh(!0);
    }} @loadingStatus=${(i) => void this.updatingFeatureDetails(i.detail)} .reportingOptions=${this.reportingOptions} .showFullCommentTitle=${this.showFullCommentTitle} .showUserImageInCommentsList=${this.showUserImageInCommentsList} ${h(this._featureDetails)}></feature-details>${t && a`<calcite-button appearance=solid @click=${this.showAddCommentsPanel} slot=footer width=full>${this.commentButtonText || this._translations.comment}</calcite-button>` || ""}</calcite-panel></calcite-flow-item>`;
  }
  /**
   * Returns the pagination for the multiple features
   * Create pagination to avoid the overlap of like, dislike and comment section
   *
   * @returns Node
   */
  getFeaturesPagination() {
    return a`<div class="feature-pagination"><div><calcite-button appearance=transparent icon-start=chevron-left id=solutions-back @click=${() => this._featureDetails.value && void this._featureDetails.value.back()} scale=s width=full></calcite-button><calcite-tooltip placement=top reference-element=solutions-back><span>${this._translations.back}</span></calcite-tooltip></div><calcite-button appearance=transparent @click=${() => this._featureDetails.value && void this._featureDetails.value.toggleListView()} scale=s><span class="pagination-count">${this._getCount()}</span></calcite-button><div><calcite-button appearance=transparent icon-start=chevron-right id=solutions-next @click=${() => this._featureDetails.value && void this._featureDetails.value.next()} scale=s width=full></calcite-button><calcite-tooltip placement=top reference-element=solutions-next><span>${this._translations.next}</span></calcite-tooltip></div></div>`;
  }
  /**
   * Returns the calcite-flow item for comment details
   *
   * @returns Node
   */
  getCommentDetailsFlowItem() {
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this._relatedTable.title || ""} @calciteFlowItemBack=${this.backFromSelectedPanel} .selected=${this._flowItems[this._flowItems.length - 1] === "comment-details"}>${this.isMobile && this.getActionToExpandCollapsePanel() || ""}<calcite-panel><info-card .enableSnapping=${this.enableSnapping} .graphics=${this._selectedRelatedFeature} .locale=${this.locale} .mapView=${this.mapView}></info-card></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Returns the calcite-flow item for add comment
   *
   * @returns Node
   */
  getAddCommentFlowItem() {
    return a`<calcite-flow-item .collapsed=${this.isMobile && this._sidePanelCollapsed} .heading=${this._relatedTable.title || ""} @calciteFlowItemBack=${this.backFromCreateRelatedFeaturePanel} .selected=${this._flowItems[this._flowItems.length - 1] === "add-comment"}>${this.isMobile && this.getActionToExpandCollapsePanel() || ""}<div class=width-full slot=footer>${this._showSubmitCancelButton && a`<div class=width-full slot=footer><calcite-button appearance=solid class="footer-top-button footer-button" @click=${this.onCreateRelatedFeatureSubmitButtonClick} width=full>${this._translations.submit}</calcite-button><calcite-button appearance=outline class=footer-button @click=${this.backFromCreateRelatedFeaturePanel} width=full>${this._translations.cancel}</calcite-button></div>` || ""}</div><calcite-panel><create-related-feature customize-submit .enableSnapping=${this.enableSnapping} .locale=${this.locale} .mapView=${this.mapView} @fail=${this.addCommentFailed} @formReady=${this.onFormReady} @isActionPending=${this.showSubmitCancelButton} @success=${this.onCommentSubmitted} .selectedFeature=${this._currentFeature} .table=${this._relatedTable} ${h(this._createRelatedFeature)}></create-related-feature></calcite-panel></calcite-flow-item>`;
  }
  /**
   * Sets the selected features and updates the first feature as the current selected feature
   *
   * @param features Graphics array of the features selected
   */
  async setSelectedFeatures(e) {
    this._selectedFeature = e, await this.setCurrentFeature(this._selectedFeature.length ? this._selectedFeature[0] : void 0);
  }
  /**
   * Set the object id of the current selected feature, and also updates the current selected layer details
   *
   * @param selectedFeature Graphic currently shown in feature details
   */
  async setCurrentFeature(e) {
    if (this._currentFeature = e, e && e.layer) {
      const t = e.layer;
      t.title && this.setSelectedLayer(t.id, t.title), this._currentFeatureId = e.attributes[t.objectIdField], this._getLayersConfig(t.id)?.comment && t.relationships && t.relationships.length > 0 && await this.getRelatedTable();
    } else
      this._editableLayerIds.length > 1 && (this.setSelectedLayer("", ""), this.handlePrevLayersFilter()), this._currentFeatureId = "";
    this._updateShareURL();
  }
  /**
   * Highlights the feature on map
   *
   * @param selectedFeature Graphic currently shown in feature details
   */
  async highlightOnMap(e) {
    if (this.clearHighlights(), e && e.geometry && e.layer && e.layer.id !== void 0) {
      const t = await u(this.mapView, e.layer.id.toString());
      if (t) {
        t.highlightOptions = null;
        const i = Number(e.getObjectId());
        this._highlightHandle = await y([i], t, this.mapView, !0, this.zoomToScale);
      }
    }
    this.updatingFeatureDetails(!1);
  }
  /**
   * Clears the highlight
   *
   * @protected
   */
  clearHighlights() {
    this._highlightHandle && this._highlightHandle.remove();
  }
  /**
   * Returns the action button to Expand/Collapse side panel in mobile mode
   *
   * @protected
   */
  getActionToExpandCollapsePanel() {
    return a`<calcite-action .icon=${this._sidePanelCollapsed ? "chevrons-up" : "chevrons-down"} @click=${this.toggleSidePanel} slot=header-actions-end .text=${(this._sidePanelCollapsed ? this._translations.expand : this._translations.collapse) || ""}></calcite-action>`;
  }
  /**
   * Set the current map info when maps change
   *
   * @protected
   */
  async setMapView() {
    await this.getLayersToShowInList(), await this._updateFeatures(), this._editableLayerIds?.length === 1 ? await this.renderFeaturesList() : this._flowItems = ["layer-list"], this.mapView.popupEnabled = !1, this._defaultCenter && this._defaultLevel && (await this.mapView.goTo({
      center: this._defaultCenter,
      zoom: this._defaultLevel
    }), this._defaultCenter = void 0, this._defaultLevel = void 0);
  }
  /**
   * Handle map click event
   *
   * @param layers Array of layerIds
   * @protected
   */
  handleMapClick() {
    this._mapClickHandle && this._mapClickHandle.remove(), this._mapClickHandle = this.reactiveUtils.on(() => this.mapView, "click", this.onMapClick.bind(this));
  }
  /**
   * On map click do hitTest and get the clicked graphics from both reporting and non-reporting layers, and show feature details
   *
   * @param event IMapClick map click event details
   * @protected
   */
  async onMapClick(e) {
    this.mapView.popupEnabled = !1;
    const t = await this.mapView.hitTest(e);
    if (t.results.length > 0) {
      const i = [];
      t.results.forEach(function(l) {
        l.type === "graphic" && i.push(l.graphic);
      });
      const s = i.filter((l) => {
        if (l.layer?.type === "feature") {
          const o = l.layer;
          return this._validLayers.includes(o);
        } else
          return !1;
      }), r = i.filter((l) => {
        if (l.layer?.type === "feature") {
          const o = l.layer;
          return !this._validLayers.includes(o) && o?.popupEnabled && o?.id;
        } else
          return !1;
      });
      if (s.length > 0 && (await this.setSelectedFeatures(s), this._flowItems.length && this._flowItems.includes("feature-details") ? (this._flowItems = [...this._flowItems.slice(0, this._flowItems.indexOf("feature-details") + 1)], await this.highlightOnMap(i[0])) : this._flowItems = [...this._flowItems, "feature-details"]), r.length > 0) {
        this.mapView.popupEnabled = !0;
        const l = {
          features: r,
          updateLocationEnabled: !0
        };
        await this.mapView.openPopup(l);
      }
    }
  }
  /**
   * Get the current index of total string
   *
   * @returns the index of total string
   * @protected
   */
  _getCount() {
    const e = (this._selectedFeatureIndex + 1).toString(), t = this._selectedFeature.length.toString();
    return (this._translations.indexOfTotal || "").replace("{{index}}", e).replace("{{total}}", t);
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof CrowdsourceReporter_T9n;
  // }
  /**
   * Applies a definition expression when floor field and level are available
   *
   * @param layer FeatureLayer on which the definitionExpression should be updated
   * @protected
   */
  _updateFloorDefinitionExpression(e) {
    const i = `${e?.floorInfo?.floorField} = '${this.floorLevel}'`, s = e.definitionExpression;
    e.definitionExpression = s && s?.indexOf(this._floorExpression) > -1 ? s.replace(this._floorExpression, i) : i, this._floorExpression = i;
  }
  /**
   * Gets the form template elements
   *
   * @protected
   */
  _getFormElements() {
    const e = this._selectedLayer;
    if (e?.floorInfo?.floorField && this.floorLevel && e?.formTemplate) {
      const i = this._formElements.find((s) => s.id === e.id);
      (this._formElements.length === 0 || !i) && this._formElements.push({
        id: e.id,
        orgElements: e.formTemplate.elements,
        orgExpressionInfos: e.formTemplate.expressionInfos
      });
    }
  }
  /**
   * Returns the ids of all OR configured layers that support edits with the update capability
   *
   * @param hash each layer item details
   * @param layersEditingDisabled list layer ids for which editing is disabled
   * @returns array of editable layer ids
   */
  reduceToConfiguredLayers(e, t) {
    return Object.keys(e).reduce((i, s) => {
      const r = this.reportingOptions ? this._getLayersConfig(s)?.visible : e[s].supportsAdd;
      return !t.includes(s) && r && i.push(s), i;
    }, []);
  }
  /**
   * Refreshes the layer and feature list
   *
   * @protected
   */
  refreshLists() {
    setTimeout(() => {
      this._layerList.value && this._flowItems[this._flowItems.length - 1] === "layer-list" && this._layerList.value.refresh(), this._featureList.value && this._featureList.value.refresh();
    }, 50);
  }
  /**
   * updates the features for layer/feature list
   *
   * @protected
   */
  async _updateFeatures() {
    for (const e of this._editableLayerIds) {
      const t = await u(this.mapView, e);
      t && (await this._showMyFeaturesOnly(t), t.layer?.floorInfo?.floorField && this.floorLevel && this._updateFloorDefinitionExpression(t.layer));
    }
  }
  /**
   * Show only loggedIn user's features
   *
   * @param featureLayerView on which the filter should be applied
   * @protected
   */
  async _showMyFeaturesOnly(e) {
    const t = this.mapView.map.portalItem.portal?.credential?.userId;
    if (t && e) {
      const i = e.layer.editFieldsInfo?.creatorField.toLowerCase();
      e.filter = this.showMyReportsOnly && i ? new this.FeatureFilter({
        where: i + "='" + t + "'"
      }) : null;
    }
  }
  /**
   * Creates the list of layers to be listed in layer list
   *
   * @protected
   */
  async getLayersToShowInList() {
    const e = await w(this.mapView, !0), t = await p(this.mapView), i = [];
    t.forEach((s) => {
      s?.type === "feature" && s?.editingEnabled && s?.capabilities?.operations?.supportsAdd && (e[s.id].supportsAdd = !0), s?.editingEnabled || i.push(s.id);
    }), this._editableLayerIds = this.reduceToConfiguredLayers(e, i), this._layerItemsHash = e;
  }
  /**
   * renders feature list
   *
   * @protected
   */
  async renderFeaturesList() {
    this._flowItems = ["feature-list"];
    const e = {
      detail: this._editableLayerIds
    };
    await this.layerListLoaded(e), await this.setSelectedLayer(this._validLayers[0].id, this._validLayers[0]?.title || ""), this.updateSortingOptions(), this.handleSelectedLayersFilter();
  }
  /**
   * Updates the share url for current selected feature
   *
   * @protected
   */
  _updateShareURL() {
    const e = this._shareNode.value?.shareUrl;
    if (!e)
      return;
    const t = new URL(e);
    this._selectedLayerId ? t.searchParams.set("layerid", this._selectedLayerId) : t.searchParams.delete("layerid"), this._selectedFeature?.length ? t.searchParams.set("oid", this._currentFeatureId) : t.searchParams.delete("oid"), this._shareNode.value && (this._shareNode.value.shareUrl = t.href);
  }
  /**
   * Navigates to selected features detail based on the URL params
   *
   * @protected
   */
  async loadFeatureFromURLParams() {
    if (this.center && this.level && await this.mapView.goTo({
      center: this.center.split(";").map(Number),
      zoom: this.level
    }), this.layerId && this.objectId) {
      const e = await d(this.mapView, this.layerId);
      if (e) {
        const t = await b([Number(this.objectId)], e, [], !0, this.mapView.spatialReference);
        t.length && (await this.setSelectedFeatures(t), this._flowItems.length && this._flowItems[this._flowItems.length - 1] !== "feature-details" ? this._flowItems = [...this._flowItems, "feature-details"] : this._flowItems = [...this._flowItems]);
      }
    }
  }
  /**
   * Handles updating the current layer expressions and definition expression for the selected layer
   *
   * @protected
   */
  async handleSelectedLayersFilter() {
    if (this._selectedLayer) {
      const e = this.layerExpressions ? structuredClone(this.layerExpressions.filter((t) => t.id === this._selectedLayerId)) : [];
      this._t9nLayerExpressions != null && this.handleLayerExpressionsT9n(e, this._t9nLayerExpressions), this._currentLayerExpressions = e, this.setActiveDefinitionExpressions();
    }
  }
  /**
   * Handles updating the previous layer's definition expression to it's initial definition expression
   *
   * @protected
   */
  async handlePrevLayersFilter() {
    if (this._prevSelectedLayerId) {
      const e = await d(this.mapView, this._prevSelectedLayerId);
      e && (e.definitionExpression = this._initDefExpressions[this._prevSelectedLayerId]);
    }
  }
  /**
   * Resets the selected layer's definition expression with the initial definition expression
   *
   * @protected
   */
  resetFilterList() {
    this._filterList.value?.forceReset(), this._selectedLayer != null && (this._selectedLayer.definitionExpression = this._initDefExpressions[this._selectedLayerId], this._filterActive = !1);
  }
  /**
   * Sets the active definition expressions for the selected layer
   *
   * @protected
   */
  setActiveDefinitionExpressions() {
    if (this._selectedLayer == null)
      return;
    const e = [];
    if (this._currentLayerExpressions && this._currentLayerExpressions?.length > 0) {
      const t = this._currentLayerExpressions[0];
      for (const i of t.expressions) {
        const { active: s, definitionExpression: r } = i;
        s && r && e.push(`(${r})`);
      }
      this._filterActive = e.length > 0, this.updateFilterLayerDefExpression(e, t.operator);
    }
  }
  /**
   * Updates the selected layer's definition expression based on the active expressions
   *
   * @protected
   */
  updateFilterLayerDefExpression(e, t) {
    const i = this._initDefExpressions[this._selectedLayerId], s = e?.length > 0 && i ? `(${e.join(t)}) AND (${i})` : e.length > 0 ? e.join(t) : i;
    this._selectedLayer && (this._selectedLayer.definitionExpression = s);
  }
  /**
   * Sets the initial definition expressions for all the feature layers
   *
   * @protected
   */
  setInitExpressions() {
    if (this._initDefExpressions = {}, this.mapView == null)
      return;
    const e = this.mapView.map;
    e.allLayers.concat(e.allTables).forEach((t) => {
      if (t.type !== "feature")
        return;
      const i = t;
      this._initDefExpressions[i.id] = i.definitionExpression || "";
    });
  }
  /**
   * Handles updating the layer expressions with the translated strings
   *
   * @protected
   */
  handleLayerExpressionsT9n(e, t) {
    e?.forEach((i) => {
      const s = t?.find((r) => r.id === i.id);
      s != null && (i.title = s.title, i.expressions?.forEach((r) => {
        const l = s.expressions?.find((o) => o.id === r.id);
        l != null && (r.name = l.name);
      }));
    });
  }
}
m("crowdsource-reporter", S);
export {
  S as CrowdsourceReporter
};
