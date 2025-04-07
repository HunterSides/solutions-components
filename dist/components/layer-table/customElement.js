import { c as b } from "../../chunks/runtime.js";
import { l as m } from "../../chunks/loadModules.js";
import { b as g, d as y, g as w } from "../../chunks/mapViewUtils.js";
import { b as I } from "../../chunks/queryUtils.js";
import { d as v } from "../../chunks/downloadUtils.js";
import { u as x } from "../../chunks/useT9n.js";
import { nothing as d, html as n } from "lit";
import { createRef as c, ref as f } from "lit-html/directives/ref.js";
import { LitElement as E, createEvent as u, noShadowRoot as O, safeClassMap as _ } from "@arcgis/lumina";
import { css as S } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const T = S`@layer{/** @license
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
 */:host{display:block}.height-full{height:100%}.height-full-adjusted{height:calc(100% - 20px)}.width-full{width:100%}.display-flex{display:flex}.display-none{display:none}.table-border{border:1px solid var(--calcite-color-border-2)}.border-end{border-inline-end:1px solid var(--calcite-color-border-2)}.border-bottom{border-bottom:1px solid var(--calcite-color-border-2)}.padding-5{padding:5px}.padding-end-1{padding-inline-end:1rem}.height-51-px{height:51px}.height-50-px{height:50px}.bottom-left{position:absolute;left:0;bottom:0;padding-left:5px}html[dir=rtl] .bottom-left{position:absolute;right:0;bottom:0;padding-right:5px}.height-19{height:19px}.background{background-color:var(--calcite-color-background)}.text-color{color:var(--calcite-color-text-1)}.align-center{align-items:center}.danger-color{color:var(--calcite-color-status-danger)}.esri-feature-table vaadin-grid{border:none!important}vaadin-grid-cell-content{font-size:14px!important;color:var(--calcite-color-text-3)!important}.share-action{position:absolute;right:0;left:unset}html[dir=rtl] .share-action{left:0;right:unset}.disabled{cursor:default!important;user-select:none;opacity:var(--calcite-opacity-disabled);pointer-events:none}.instant-app-share{height:50px!important;display:inline-flex}.border-top{border-top:1px solid var(--calcite-color-border-2)}.modal{--calcite-modal-content-padding: 0}.esri-feature-table__table-container{height:100%}.search-container{background-color:var(--calcite-color-foreground-1)!important}.search{--calcite-color-border-input: var(--calcite-color-border-3);width:60%;padding:10px}.delete-red{--calcite-icon-color: var(--calcite-color-status-danger);--calcite-color-text-1: var(--calcite-color-status-danger);--calcite-color-text-3: var(--calcite-color-status-danger)}}`;
class F extends E {
  constructor() {
    super(), this.enableColumnReorder = !0, this.selectedIds = [], this.createFilterModal = !0, this._allIds = [], this._csvExporting = !1, this._fetchingData = !1, this._filterActive = !1, this._filterOpen = !1, this._selectAllActive = !1, this._showHideOpen = !1, this._showOnlySelected = !1, this._translations = x({ name: "layer-table" }), this._searchPlaceHolder = "", this._size = 0, this._queryingData = !1, this._defaultFilterHonored = !1, this._defaultGlobalIdHonored = !1, this._defaultOidHonored = !1, this._filterList = c(), this._loaded = !1, this._observerSet = !1, this._selectionFromMap = !1, this._shareNode = c(), this._showHideDropdown = c(), this._moreDropdown = c(), this._toolbar = c(), this._skipEditCheck = !1, this._outOFExtentOids = [], this._shouldUpdateTableOnExtentChange = !0, this.featureSelectionChange = u(), this.toggleFilter = u(), this.showDelete = u(), this.listenOn(window, "beforeMapInfoChange", this.beforeMapInfoChange, { capture: !0 }), this.listenOn(window, "editorInitialized", this.editorInitialized), this.listenOn(window, "closeEdit", this.closeEdit), this.listenOn(window, "selectionChanged", this.selectionChanged), this.listenOn(window, "beforeLayerSelectionChange", this.beforeLayerSelectionChange), this.listenOn(window, "layerSelectionChange", this.layerSelectionChange), this.listenOn(window, "editsComplete", this.editsComplete), this.listenOn(window, "facilityChanged", this.facilityChanged), this.listenOn(window, "levelChanged", this.levelChanged), this.listenOn(window, "siteChanged", this.siteChanged), this.listenOn(window, "noLayersFound", this.noLayersFound), this.listenOn(window, "clearSelection", this.clearSelection);
  }
  static {
    this.properties = { appLayout: 1, defaultGlobalId: 0, defaultLayerId: 1, defaultOid: 0, enableAutoRefresh: 5, enableColumnReorder: 5, enableCSV: 5, enableInlineEdit: 5, enableShare: 5, honorMapFieldSettings: 5, isMobile: 5, locale: 1, mapHidden: 5, mapInfo: 0, mapView: 0, onlyShowUpdatableLayers: 5, selectedIds: 0, shareIncludeEmbed: 5, shareIncludeSocial: 5, showNewestFirst: 5, zoomAndScrollToSelected: 5, zoomToScale: 9, createFilterModal: 5, _allIds: 16, _controlsThatFit: 16, _csvExporting: 16, _fetchingData: 16, _filterActive: 16, _filterOpen: 16, _layer: 16, _selectAllActive: 16, _showHideOpen: 16, _showOnlySelected: 16, _toolInfos: 16, _translations: 16, _fullTextSearchInfo: 16, _searchPlaceHolder: 16, _size: 16, _queryingData: 16 };
  }
  static {
    this.styles = T;
  }
  static {
    this.shadowRootOptions = O;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("appLayout") && this.appLayoutWatchHandler(), e.has("defaultOid") && this.defaultOidWatchHandler(), e.has("defaultGlobalId") && this.defaultGlobalIdWatchHandler(), e.has("enableCSV") && this.enableCSVWatchHandler(), e.has("enableInlineEdit") && this.enableInlineEditWatchHandler(), e.has("enableShare") && this.enableShareWatchHandler(), e.has("_controlsThatFit") && this._controlsThatFitWatchHandler(), e.has("locale") && this.localeWatchHandler(), e.has("mapHidden") && this.mapHiddenWatchHandler(), e.has("isMobile") && this.isMobileWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("_layer") && this._layerWatchHandler(), e.has("selectedIds") && (this.hasUpdated || JSON.stringify(e.get("selectedIds")) !== JSON.stringify(this.selectedIds)) && this.selectedIdsWatchHandler();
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
  /** Handle url defaults when defaultOid is set */
  async defaultOidWatchHandler() {
    await this._handleDefaults();
  }
  /** Handle url defaults when defaultGlobalId is set */
  async defaultGlobalIdWatchHandler() {
    await this._handleDefaults();
  }
  /** Reset the toolInfos when export csv is enabled/disabled */
  enableCSVWatchHandler() {
    this._toolInfos?.length > 0 && this._initToolInfos();
  }
  /** Update the table when enableInlineEdit is enabled/disabled */
  enableInlineEditWatchHandler() {
    this._table && (this._table.editingEnabled = this._editEnabled && this.enableInlineEdit);
  }
  /** Update the toolbar when the share button is enabled/disabled */
  enableShareWatchHandler() {
    this._toolbar.value && this._updateToolbar();
  }
  /** watch for changes to the list of controls that will currently fit in the display */
  _controlsThatFitWatchHandler() {
    const e = this._controlsThatFit ? this._controlsThatFit.reduce((t, i) => (t.push(i.id), t), []) : [];
    this._toolInfos = this._toolInfos?.reduce((t, i) => {
      if (i && this._controlsThatFit) {
        const s = this._getId(i.icon);
        i.isOverflow = e.indexOf(s) < 0, t.push(i);
      }
      return t;
    }, []);
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Reset the toolInfos when mapHidden prop changes so we can show/hide any map dependant tool(s) */
  mapHiddenWatchHandler() {
    this._toolInfos?.length > 0 && this._initToolInfos();
  }
  /** When isMobile is false we need to init the tool infos for the dynamic toolbar */
  isMobileWatchHandler() {
    !this._toolInfos && !this.isMobile && this._initToolInfos();
  }
  /** watch for changes in map view and get the first layer */
  async mapViewWatchHandler() {
    this._mapClickHandle && this._mapClickHandle.remove(), this.mapView && (this._floorExpression = void 0, this._searchExpression = void 0, this.mapView.highlights = [
      {
        name: "default",
        color: "#00FFFF"
      },
      {
        name: "current-selection",
        color: "#ff00ff"
      },
      {
        name: "temporary",
        color: "#FFFF00"
      }
    ], this._updateShareUrl(), this._mapClickHandle = this.reactiveUtils.on(() => this.mapView, "click", (e) => {
      this._mapClicked(e);
    }));
  }
  /** watch for changes in layer view and verify if it has editing enabled */
  async _layerWatchHandler() {
    this._fetchingData = !0, await this._layer?.when(async () => {
      this._definitionExpression = this._layer?.definitionExpression, this._floorField = this._layer?.floorInfo?.floorField, this._updateFloorDefinitionExpression(), await this._resetTable(), this.createFilterModal && this._initLayerExpressions(), this._updateShareUrl(), this._fetchingData = !1;
    });
  }
  /** watch for selection changes */
  async selectedIdsWatchHandler() {
    this._updateShareUrl(), this._validateEnabledActions(), this._selectAllActive && this.selectedIds.length !== this._allIds.length && (this._selectAllActive = !1), this.selectedIds.length > 0 && (this._table.rowHighlightIds.removeAll(), this._table.rowHighlightIds.add(this.selectedIds[0]));
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Closes the filter */
  async closeFilter() {
    await this._closeFilter();
  }
  /** Reset the filter */
  async filterReset() {
    this._filterByExtentHandle && (this._table.filterGeometry = void 0, this._filterByExtentHandle.remove(), this._filterByExtentHandle = void 0), await this._handleFilterListReset();
  }
  /** Updates the filter */
  async filterUpdate(e, t) {
    await this._handleFilterUpdate(e), t ? (this._shouldUpdateTableOnExtentChange = !0, this._handleTableOnMapExtent()) : t === !1 && (this._table.filterGeometry = void 0, this._filterByExtentHandle?.remove(), this._filterByExtentHandle = void 0, await this._updateAllIds());
  }
  /** Validate if the table should update */
  async validateTableUpdate(e) {
    this._shouldUpdateTableOnExtentChange = e;
  }
  /** Validate if the editor has any pending edits */
  async validateActiveEdits() {
    return this._validateActiveEdits([], this.selectedIds);
  }
  /** refresh the feature table */
  async refresh() {
    this._table && await this._refresh();
  }
  /** Listen for changes to map info and load the appropriate map */
  async beforeMapInfoChange(e) {
    const t = e.detail.ref, i = e.detail.mapInfo;
    if (this._hasPendingEdits()) {
      e.preventDefault();
      const l = await this._validateActiveEdits([], this.selectedIds);
      await t.setMapByID(l ? i.id : e.detail.currentId, !l);
    }
  }
  /**
   * Get the Editor instance after it's been initialized
   *
   * @param evt CustomEvent that contains the editor instance
   * @returns a promise when the operation has completed
   */
  async editorInitialized(e) {
    this._shouldUpdateTableOnExtentChange = !1, this._editor = e.detail;
  }
  /**
   * Respond to and close the edit record display
   *
   * @returns a promise when the operation has completed
   */
  async closeEdit() {
    this._shouldUpdateTableOnExtentChange = !0, this._filterByExtentHandle && this._handleTableOnMapExtent();
  }
  /**
   * Scroll and zoom to the selected feature from the Features widget.
   *
   * @param evt CustomEvent the graphic for the current selection
   */
  async selectionChanged(e) {
    const t = e.detail.selectedFeature[0], i = Number(t.getObjectId()), s = this._table;
    if (s.rowHighlightIds.length && s.rowHighlightIds.removeAll(), s.rowHighlightIds.add(i), this._highlightFeatures(i), this.zoomAndScrollToSelected) {
      const l = this._table.viewModel.getObjectIdIndex(i);
      this._table.scrollToIndex(l);
      const a = t.layer, h = this.mapView.allLayerViews.toArray();
      let o;
      h.some(async (r) => r.layer.title === a?.title && r.layer.type === "feature" ? (o = r, await g([i], o, this.mapView, !0, void 0, this.zoomToScale), !0) : !1);
    }
  }
  /**
   * Handles before layer selection change
   *
   * @param evt CustomEvent the id for the current layer
   */
  async beforeLayerSelectionChange(e) {
    if (this._hasPendingEdits()) {
      e.preventDefault();
      const i = e.detail.ref, s = await this._validateActiveEdits([], this.selectedIds);
      return e.detail.selectedIds ? await i.setLayerByIds(s ? e.detail.newIds : e.detail.currentIds, !0) : await i.setLayerById(s ? e.detail.newId : e.detail.currentId, !0);
    }
  }
  /**
   * Handles layer selection change to show new table
   *
   * @param evt CustomEvent the id for the current layer
   */
  async layerSelectionChange(e) {
    await this._layerSelectionChanged(e);
  }
  /** Refresh the table when edits are completed */
  async editsComplete(e) {
    const t = e.detail;
    (t === "delete" || t === "add") && (this._allIds = await this.queryAllIds()), await this._refresh();
  }
  /** Refresh the table when floor filter facility is changed */
  async facilityChanged(e) {
    this._floorFacility = e.detail, this._updateFloorDefinitionExpression();
  }
  /** Refresh the table when floor filter level is changed */
  async levelChanged(e) {
    this._floorLevel = e.detail, this._updateFloorDefinitionExpression();
  }
  /** Refresh the table when floor filter site is changed */
  async siteChanged(e) {
    this._floorSite = e.detail, this._updateFloorDefinitionExpression();
  }
  /** Refresh the table when */
  async noLayersFound() {
    this._layer = void 0, this._allIds = [], this._clearSelection();
  }
  /** Clears the selection from table */
  async clearSelection() {
    await this._validateActiveEdits([], this.selectedIds) && this._clearSelection();
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this._initModules(), this._initToolInfos(), this._resizeObserver || (this._resizeObserver = new ResizeObserver(() => this._onResize()));
  }
  /** Renders the component. */
  render() {
    const e = this._fetchingData ? "display-none" : "", t = this._fetchingData ? "" : "display-none", i = this._queryingData ? "" : "display-none", s = this._size.toString(), l = this.selectedIds.length.toString(), a = this.isMobile ? "height-full" : "height-full-adjusted", h = this._canShowFullTextSearch();
    return this._validateActiveActions(), n`<div><calcite-scrim class=${_(i)} .loading=${this._queryingData}></calcite-scrim><calcite-shell>${this._getTableControlRow("header")}<div class=${`width-full ${a}`}><calcite-panel class="height-full width-full">${h && n`<div class="search-container border-bottom"><calcite-input class=search clearable icon=search @calciteInputChange=${(o) => void this._searchTextChanged(o)} .placeholder=${this._searchPlaceHolder} title=${this._searchPlaceHolder ?? d} type=search></calcite-input></div>` || ""}<calcite-loader class=${_(t)} .label=${this._translations.fetchingData || ""} scale=l></calcite-loader><div class=${_(e)} ${f(this.onTableNodeCreate)}></div></calcite-panel></div>${this.isMobile ? void 0 : n`<div class="bottom-left text-color height-19" id=solutions-selected-count-div>${(this._translations.recordsSelected || "").replace("{{total}}", s).replace("{{selected}}", l)}</div>`}</calcite-shell>${this.createFilterModal && this._filterModal() || ""}</div>`;
  }
  /** Called once after the component is loaded */
  loaded() {
    !this.isMobile && !this._observerSet && this._toolbar.value && (this._resizeObserver.observe(this._toolbar.value), this._observerSet = !0);
  }
  /** Called after the component is rendered */
  updated() {
    document.onclick = (e) => this._handleDocumentClick(e), this._updateToolbar();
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
    const [e, t, i] = await m([
      "esri/widgets/FeatureTable",
      "esri/core/reactiveUtils",
      "esri/widgets/FeatureTable/support/TableTemplate"
    ]);
    this.FeatureTable = e, this.reactiveUtils = t, this.TableTemplate = i;
  }
  /**
   * Search using the fullTextSearch on layer and filter the table
   *
   * @param event The input change event
   */
  async _searchTextChanged(e) {
    this._fullTextSearchInfo.forEach((t) => {
      t.searchTerm = e.target.value;
    }), this._searchFullText();
  }
  /** Search using the fullTextSearch on layer and filter the table */
  async _searchFullText() {
    let e = [], t = !1;
    if (this._showOnlySelected)
      e = this._tempSelectedIds, t = !0;
    else if (await this._validateActiveEdits([], this.selectedIds))
      this._clearSelection(), this._tempSelectedIds = [];
    else
      return;
    this._searchExpression && this._clearSearchDefinitionExpression();
    let i = [];
    if (this._fullTextSearchInfo?.length && this._fullTextSearchInfo[0].searchTerm) {
      const s = this._layer?.createQuery();
      s.fullText = this._fullTextSearchInfo, i = this._layer ? await this._layer.queryObjectIds(s) : [], t && e?.length && (i = i.filter((l) => e.includes(l))), await this._updateSearchDefinitionExpression(i?.length ? i : [-1]);
    }
    t && i?.length && (this._showOnlySelected = !0, this._table.highlightIds.addMany(i.reverse())), await new Promise((s) => setTimeout(s, 800)), await this._updateAllIds();
  }
  /** Clears the applied search expression on the layer */
  _clearSearchDefinitionExpression() {
    const e = this._layer?.definitionExpression;
    this._searchExpression && e && e?.indexOf(this._searchExpression) > -1 && this._layer && (e?.indexOf(" AND (" + this._searchExpression) > -1 ? this._layer.definitionExpression = e.replace(` AND (${this._searchExpression})`, "") : this._layer.definitionExpression = e.replace(this._searchExpression, "")), this._searchExpression = void 0;
  }
  /**
   * Update the search expression in layer
   *
   * @param searchedIds Array of objectIds satisfying the full search text
   */
  async _updateSearchDefinitionExpression(e) {
    const t = this._layer?.definitionExpression;
    if (this._layer)
      if (e?.length && t) {
        const i = `objectId in(${e})`;
        this._layer.definitionExpression = this._searchExpression && t?.indexOf(this._searchExpression) > -1 ? t.replace(this._searchExpression, i) : t ? `${t} AND (${i})` : i, this._searchExpression = i;
      } else
        this._clearSearchDefinitionExpression();
  }
  /** Validates if full text search is enabled and and indexes for fullTextSearch available on the layer */
  _canShowFullTextSearch() {
    return this._layer?.capabilities?.query?.supportsFullTextSearch && this._layer.indexes.items.filter((e) => e.indexType == "FullText").length > 0;
  }
  /** Create list of full text search info */
  _getFullTextSearchInfo() {
    if (this._fullTextSearchInfo = [], this._layer?.capabilities?.query?.supportsFullTextSearch) {
      const e = this._layer.indexes?.filter((t) => t.indexType == "FullText");
      if (e?.length) {
        const t = [];
        e.forEach((s) => {
          t.push(...s.fields.split(","));
        });
        const i = [];
        t.forEach((s) => {
          const l = this._layer?.getField(s.trim());
          l?.alias && i.push(l.alias);
        }), this._searchPlaceHolder = (this._translations.searchPlaceholder || "").replace("{{fields}}", i.join(", ")), this._fullTextSearchInfo.push({
          onFields: ["*"],
          searchTerm: "",
          searchType: "prefix"
        });
      }
    }
  }
  /** Update the toolbar when its size changes */
  _onResize() {
    this._updateToolbar();
  }
  /**
   * Gets a row of controls that can be used for various interactions with the table
   *
   * @param slot string optional slot to display the control within
   * @returns The dom node that contains the controls
   */
  _getTableControlRow(e) {
    return n`<div class=${"display-flex height-51-px border-bottom"} slot=${e ?? d} ${f(this._toolbar)}>${this._getActionBar()}${this.isMobile ? void 0 : this._getDropdown("more-table-options")}${this.enableShare && !this.isMobile ? this._getShare("share") : void 0}</div>`;
  }
  /**
   * Gets a row of controls that can be used for various interactions with the table
   *
   * @param slot string optional slot to display the control within
   * @returns The dom node that contains the controls
   */
  _getActionBar() {
    const e = this.isMobile ? "width-full" : "", t = this.isMobile ? "border-top" : "";
    return n`<calcite-action-bar class=${_(e)} expand-disabled expanded id=${this._getId("bar") ?? d} layout=horizontal><div class=${`border-end ${e} ${t}`} id=solutions-map-layer-picker-container><map-layer-picker appearance=transparent .defaultLayerId=${this.defaultLayerId} display=inline-flex height=50 .isMobile=${this.isMobile} .locale=${this.locale} .mapView=${this.mapView} @lyShowUpdatableLayers=${this.onlyShowUpdatableLayers} placeholder-icon=layers scale=l .selectedIds=${this._layer ? [this._layer?.id] : []} show-single-layer-as-label show-tables type=dropdown></map-layer-picker></div>${this.isMobile ? void 0 : this._getActions()}</calcite-action-bar>`;
  }
  /**
   * Get the actions that are used for various interactions with the table
   *
   * @returns VNode[] the action nodes
   */
  _getActions() {
    return this._getActionItems()?.reduce((t, i) => (i && !i.isOverflow && t.push(i.isDanger ? this._getDangerAction(i.icon, i.label, i.func, i.disabled) : i.isSublist && this._table?.columns?.length > 0 ? n`<calcite-dropdown close-on-select-disabled id=${this._getId(i.icon) ?? d} @calciteDropdownBeforeClose=${() => this._forceShowHide()} ${f(this._showHideDropdown)}>${this._getAction(i.active, this._showHideOpen ? "chevron-down" : i.icon, i.indicator, i.label, i.func, i.disabled, !!i.loading, "trigger")}${this._showHideOpen ? this._getFieldlist() : void 0}</calcite-dropdown>` : this._getAction(i.active, i.icon, i.indicator, i.label, i.func, i.disabled, !!i.loading)), t), []);
  }
  /**
   * Get the list of fields as dropdown items and store the current selected state so
   * we can show/hide the appropriate fields
   *
   * @returns Node with the fields as dropdown items
   */
  _getFieldlist() {
    return this._columnsInfo ? n`<calcite-dropdown-group selection-mode=multiple>${Object.keys(this._columnsInfo).map((e) => {
      const t = this._columnsInfo[e];
      return n`<calcite-dropdown-item .id=${`layer-table-${e.toLowerCase().replaceAll(" ", "")}`} .label=${e} @click=${(i) => {
        const s = i.target;
        this._columnsInfo[s.label] = !s.selected, s.selected ? this._table.hideColumn(s.label) : this._table.showColumn(s.label);
      }} .selected=${t}>${e}</calcite-dropdown-item>`;
    })}</calcite-dropdown-group>` : void 0;
  }
  /** Update actions enabled prop based on number of selected indexes */
  _validateEnabledActions() {
    const e = this._featuresSelected(), t = this.selectedIds.length > 1 && this._layer?.capabilities?.operations?.supportsUpdate, i = ["zoom-to-object", "pencil", "trash", "erase", "selected-items-filter"];
    this._toolInfos?.forEach((s) => {
      s && i.indexOf(s.icon) > -1 && (s.disabled = s.icon === "pencil" ? !t : !e);
    });
  }
  /** Update actions active prop based on a stored value */
  _validateActiveActions() {
    const e = ["filter", "list-check-all", "selected-items-filter"];
    this._toolInfos?.forEach((t) => {
      t && e.indexOf(t.icon) > -1 && (t.icon === "filter" && (t.indicator = this._filterActive), t.icon === "list-check-all" && (t.active = this._selectAllActive), t.icon === "selected-items-filter" && (t.active = this._showOnlySelected, t.label = this._showOnlySelected ? this._translations.showAll || "" : this._translations.showSelected || ""));
    });
  }
  /**
    * Get the full list of toolInfos.
    * Order is important. They should be listed in the order they should display in the UI from
    * Left to Right for the action bar and Top to Bottom for the dropdown.
    */
  _initToolInfos() {
    const e = this._featuresSelected();
    this.selectedIds.length > 1 && this._layer?.capabilities?.operations?.supportsUpdate;
    const t = !this.mapHidden && !this._layer?.isTable, i = this._featuresEmpty(), s = !this._layer?.isTable || this._hasFilterExpressions();
    if (this._translations) {
      const l = [];
      t && l.push({
        active: !1,
        icon: "zoom-to-object",
        indicator: !1,
        label: this._translations.zoom || "",
        func: () => this._zoom(),
        disabled: !e,
        isOverflow: !1
      }), s && l.push({
        active: !1,
        icon: "filter",
        indicator: !1,
        label: this._translations.filters || "",
        func: () => this.createFilterModal ? this._toggleFilter() : this.toggleFilter.emit(),
        disabled: !1,
        isOverflow: !1
      }), this._deleteEnabled && l.push({
        active: !1,
        icon: "trash",
        indicator: !1,
        label: this._translations.delete || "",
        func: () => this._showDelete(),
        disabled: !e,
        isDanger: !0,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: "erase",
        indicator: !1,
        label: this._translations.clearSelection || "",
        func: () => void this.clearSelection(),
        disabled: !e,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: "selected-items-filter",
        indicator: !1,
        label: (this._showOnlySelected ? this._translations.showAll : this._translations.showSelected) || "",
        func: () => this._toggleShowSelected(),
        disabled: !e,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: "list-check-all",
        indicator: !1,
        func: async () => await this._selectAll(),
        label: this._translations.selectAll || "",
        disabled: i,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: "compare",
        indicator: !1,
        func: async () => await this._switchSelected(),
        label: this._translations.switchSelected || "",
        disabled: i,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: "refresh",
        indicator: !1,
        func: () => this._refresh(),
        label: this._translations.refresh || "",
        disabled: !1,
        isOverflow: !1
      }), this.enableCSV && l.push({
        active: !1,
        icon: "export",
        indicator: !1,
        func: () => void this._exportToCSV(),
        label: this._translations.exportCSV || "",
        loading: this._csvExporting,
        disabled: i,
        isOverflow: !1
      }), l.push({
        active: !1,
        icon: this._showHideOpen ? "chevron-down" : "chevron-right",
        indicator: !1,
        func: () => this._toggleShowHide(),
        label: this._translations.showHideColumns || "",
        disabled: !1,
        isOverflow: !1,
        isSublist: !0
      }), this._toolInfos = l, this._defaultVisibleToolSizeInfos = void 0;
    }
  }
  /**
   * Applies a definition expression when floor field and level are available
   *
   * @returns boolean
   */
  _updateFloorDefinitionExpression() {
    if (this._floorField && this._floorLevel) {
      const e = `${this._floorField} = '${this._floorLevel}'`, t = this._layer?.definitionExpression;
      this._layer && (this._layer.definitionExpression = t && this._floorExpression && t?.indexOf(this._floorExpression) > -1 ? t.replace(this._floorExpression, e) : t ? `${t} AND (${e})` : e), this._floorExpression = e;
    }
  }
  /**
   * Returns true when one ore more features are selected
   *
   * @returns boolean
   */
  _featuresSelected() {
    return this.selectedIds.length > 0;
  }
  /**
   * Return true when we have no features
   *
   * @returns boolean
   */
  _featuresEmpty() {
    return this._allIds.length === 0;
  }
  /**
   * Return true when we have at least 1 layer expression for the current layer
   *
   * @returns boolean
   */
  _hasFilterExpressions() {
    let e = [];
    const t = this._layer?.id;
    return this.mapInfo?.filterConfig?.layerExpressions && t !== void 0 && (e = this.mapInfo.filterConfig.layerExpressions.filter((i) => i.id === t)), e.length > 0;
  }
  /** Add/Remove tools from the action bar and dropdown based on available size */
  _updateToolbar() {
    this._timeout && clearTimeout(this._timeout), !this.isMobile && this._toolbar.value && this._toolInfos && (this._timeout = setTimeout(() => {
      clearTimeout(this._timeout), this._setToolbarSizeInfos();
      const e = this._toolbar.value?.offsetWidth;
      let t = this._toolbarSizeInfos.reduce((s, l) => (s += l.width, s), 0);
      const i = ["solutions-more", "solutions-map-layer-picker-container", "map-picker", "solutions-action-share"];
      if (e !== void 0 && t > e) {
        if (this._toolbarSizeInfos.length > 0) {
          const s = [...this._toolbarSizeInfos].reverse().reduce((l, a) => (i.indexOf(a.id) < 0 && (t > e ? t -= a.width : l.push(a)), l), []).reverse();
          this._setControlsThatFit(s, i);
        }
      } else if (this._defaultVisibleToolSizeInfos) {
        const s = this._toolbarSizeInfos.reduce((h, o) => (h.push(o.id), h), []);
        let l = !1;
        const a = [...this._defaultVisibleToolSizeInfos].reduce((h, o) => (!l && i.indexOf(o.id) < 0 && (s.indexOf(o.id) > -1 || e !== void 0 && t + o.width <= e) ? (s.indexOf(o.id) < 0 && (t += o.width), h.push(o)) : i.indexOf(o.id) < 0 && e !== void 0 && t + o.width > e && (l = !0), h), []);
        this._setControlsThatFit(a, i);
      }
    }, 100));
  }
  /**
   * Validate if controls that fit the current display has changed or
   * is different from what is currently displayed
   */
  _setControlsThatFit(e, t) {
    let i = JSON.stringify(e) !== JSON.stringify(this._controlsThatFit);
    document.getElementById("solutions-action-bar")?.childNodes?.forEach((l) => {
      l.nodeType === 1 && l.id && t.indexOf(l.id) < 0 && !i && (i = this._controlsThatFit.map((a) => a.id).indexOf(l.id) < 0);
    }), i && (this._controlsThatFit = [...e]);
  }
  /** Get the id and size for the toolbars current items */
  _setToolbarSizeInfos() {
    let e = !1;
    this._toolbarSizeInfos = [], this._toolbar.value?.childNodes.forEach((t) => {
      t.nodeType === 1 && (t.id === "solutions-action-bar" ? t.childNodes.forEach((i) => {
        i.id && i.offsetWidth > 0 && this._toolbarSizeInfos.push({
          id: i.id,
          width: i.offsetWidth
        }), e || (e = i.offsetWidth > 0);
      }) : !t.referenceElement && t.id && (this._toolbarSizeInfos.push({
        id: t.id,
        width: t.offsetWidth
      }), e || (e = t.offsetWidth > 0)));
    }), e && !this._defaultVisibleToolSizeInfos && (this._defaultVisibleToolSizeInfos = [...this._toolbarSizeInfos]);
  }
  /**
   * Get a list of toolInfos that should display outside of the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should not display in the overflow dropdown
   */
  _getActionItems() {
    return this._toolInfos?.filter((e) => e && !e.isOverflow) || [];
  }
  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @param id string the id for the dropdown and its tooltip
   * @returns VNode the dropdown node
   */
  _getDropdown(e) {
    const t = this._getDropdownItems();
    return t.length > 0 ? n`<calcite-dropdown close-on-select-disabled .disabled=${this._layer === void 0} id=solutions-more @calciteDropdownBeforeClose=${() => this._forceShowHide()} ${f(this._moreDropdown)}><calcite-action appearance=solid id=${e ?? d} label @click=${() => this._closeShowHide()} slot=trigger text><calcite-button appearance=transparent icon-end=chevron-down kind=neutral>${this._translations.more}</calcite-button></calcite-action><calcite-dropdown-group selection-mode=none>${t.reduce((i, s) => (i.push(n`<calcite-dropdown-group class=${`${s.disabled ? "disabled" : ""} ${s.icon === "trash" ? "delete-red" : ""}`} selection-mode=none><calcite-dropdown-item .disabled=${s.loading} .iconStart=${s.isSublist && this._showHideOpen ? "chevron-down" : s.loading ? "" : s.icon} .id=${`layer-table-${s.icon}`} @click=${s.func}>${s.loading ? n`<div class=display-flex><calcite-loader inline .label=${s.label} scale=m></calcite-loader>${s.label}</div>` : s.label}</calcite-dropdown-item></calcite-dropdown-group>`), i), [])}</calcite-dropdown-group>${this._showHideOpen ? this._getFieldlist() : void 0}</calcite-dropdown>` : void 0;
  }
  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should display in the dropdown
   */
  _getDropdownItems() {
    return this._toolInfos?.filter((e) => e && e.isOverflow);
  }
  /**
   * Get an action and tooltip
   *
   * @param icon string the name of the icon to display, will also be used as the id
   * @param label string the text to display and label the action
   * @param func any the function to execute
   * @param disabled boolean when true the user will not be able to interact with the action
   * @returns VNode The node representing the DOM element that will contain the action
   */
  _getAction(e, t, i, s, l, a, h, o) {
    const r = this._layer === void 0 ? !0 : a;
    return n`<div class=display-flex id=${this._getId(t) ?? d} slot=${o ?? d}><calcite-action .active=${e} appearance=solid .disabled=${r} .icon=${t} .id=${`layer-table-${t}`} .indicator=${i} .label=${s} .loading=${h} @click=${l} .text=${s} text-enabled></calcite-action>${this._getToolTip("bottom", t, s)}</div>`;
  }
  /**
   * Show the delete dialog
   *
   * @param
   */
  _showDelete() {
    this.showDelete.emit({
      ids: this._getIds()
    });
  }
  /**
   * Get an action and tooltip for share
   *
   * @param icon string the name of the icon to display, will also be used in its id
   * @returns VNode The node representing the DOM element that will contain the action
   */
  _getShare(e) {
    return n`<div class="share-action" id=${this._getId(e) ?? d}>${this._getToolTip("bottom", e, this._translations.share || "")}</div>`;
  }
  /** Called each time the values that are used for custom url params change */
  _updateShareUrl() {
    const e = this._shareNode.value?.shareUrl;
    if (!e)
      return;
    const t = new URL(e);
    this.mapInfo?.id ? t.searchParams.set("webmap", this.mapInfo.id) : t.searchParams.delete("webmap"), this._layer?.id ? t.searchParams.set("layer", this._layer.id) : t.searchParams.delete("layer"), this.selectedIds?.length > 0 ? t.searchParams.set("oid", this.selectedIds.join(",")) : t.searchParams.delete("oid"), t.searchParams.set("applayout", this.appLayout), this._shareNode.value && (this._shareNode.value.shareUrl = t.href);
  }
  /**
   * Get a tooltip
   *
   * @param label string accessible name for the component
   * @param placement string where the tooltip should display
   * @param referenceElement string the element the tooltip will be associated with
   * @param text string the text to display in the tooltip
   * @returns VNode The tooltip node
   */
  _getToolTip(e, t, i) {
    return document.getElementById(t) ? n`<calcite-tooltip .placement=${e} .referenceElement=${t}><span>${i}</span></calcite-tooltip>` : void 0;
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
  /**
   * Get an action with danger color icon and text
   *
   * @param icon string the name of the icon to display, will also be used as the id
   * @param label string the text to display and label the action
   * @param func any the function to execute
   * @param disabled boolean when true the user will not be able to interact with the action
   * @returns VNode The node representing the DOM element that will contain the action
   */
  _getDangerAction(e, t, i, s) {
    const l = this._layer === void 0 ? !0 : s;
    return n`<div class="display-flex" id=${this._getId(e) ?? d}>${n`<calcite-action appearance=solid .disabled=${l} id=${e ?? d} @click=${i} text><calcite-button appearance=transparent .iconStart=${e} kind=danger>${t}</calcite-button></calcite-action>`}${this._getToolTip("bottom", e, t)}</div>`;
  }
  /**
   * Return all currently selected IDs from the table
   *
   * @returns number[] the selected ids
   */
  _getIds() {
    return this._table?.highlightIds?.map((e) => parseInt(e.toString(), 10)).toArray();
  }
  /**
   * Store a reference to the table node after it's first created
   * and initializes the FeatureTable
   *
   * @param node HTMLDivElement The node representing the DOM element that will contain the widget.
   */
  onTableNodeCreate(e) {
    this._tableNode = e;
  }
  /**
   * Initialize the FeatureTable
   *
   * @param node HTMLDivElement The node representing the DOM element that will contain the widget.
   */
  async _getTable(e, t) {
    this._layer && (await this._layer.when(() => {
      this._table = new this.FeatureTable({
        autoRefreshEnabled: this.enableAutoRefresh,
        layer: this._layer,
        view: this.mapView,
        columnReorderingEnabled: this.enableColumnReorder,
        editingEnabled: this._editEnabled && this.enableInlineEdit,
        highlightEnabled: !1,
        multiSortEnabled: !1,
        attachmentsEnabled: !0,
        visibleElements: {
          columnDescriptions: !1,
          header: !1,
          menu: !1,
          progress: !1
        },
        tableTemplate: {
          columnTemplates: t
        },
        container: e
      });
    }), await this._table.when(() => {
      this._table.viewModel.addHandles(this._table.highlightIds.on("change", (i) => {
        this._handleOnChange(i);
      })), this._table.viewModel.addHandles(this._table.on("cell-pointerover", this.tempHighlightOnHover.bind(this))), this._table.viewModel.addHandles(this._table.on("cell-pointerout", this._removeTempHighlight.bind(this))), this.listenOn(this._tableNode, "mouseleave", this._removeTempHighlight), this._table.viewModel.addHandles(this.reactiveUtils.watch(() => this._table.size, (i) => {
        this._size = i;
      }));
    }));
  }
  async _handleOnChange(e) {
    if (!await this._validateActiveEdits([...e.added], [...e.removed]))
      return;
    const i = [...this._getIds()];
    this.selectedIds = i.reverse(), this._tempSelectedIds = [...this.selectedIds], this._finishOnChange(), this._selectionFromMap = !1, this._highlightFeatures(this.selectedIds[0]);
  }
  /**
   * Validate if the editor has any pending edits
   *
   * @param added ids added as a result of selection change
   * @param removed ids removed as a result of selection change
   * @returns a promise with a boolean value that represents if selection change should be handled normally
   */
  async _validateActiveEdits(e, t) {
    let i = !0;
    if (this._editor && !this._skipEditCheck) {
      if (this._hasPendingEdits()) {
        let l = !1;
        try {
          this._editor.viewModel.activeWorkflow && await this._editor.viewModel.activeWorkflow.cancel({
            force: !1
          });
        } catch (a) {
          l = a?.name === "workflow:cancel-denied";
        }
        l && (i = !1, this._skipEditCheck = !0, e.length > 0 ? this._table.highlightIds.removeMany(e) : t.length > 0 && this._table.highlightIds.addMany(t));
      }
    } else
      i = !this._skipEditCheck, this._skipEditCheck = !1;
    return this._shouldUpdateTableOnExtentChange = i, i;
  }
  /** Check if the editor has any pending edits */
  _hasPendingEdits() {
    const e = this._editor?.viewModel?.hasPendingEdits, t = this._editor?.activeWorkflow?.activeWorkflow?.hasPendingEdits;
    return e || t;
  }
  /** Handle any updates after a selection change has occured and emit the results */
  _finishOnChange() {
    this._showOnlySelected && (this._featuresSelected() ? this._table.filterBySelectionEnabled = !0 : this._toggleShowSelected()), this.featureSelectionChange.emit(this.selectedIds);
  }
  /**
   * Highlight feature when hovered over table row
   *
   * @param e The Feature table pointer over event
   */
  tempHighlightOnHover(e) {
    if (this._removeTempHighlight(), this._selectedLayerView) {
      const t = e.feature;
      this._temporaryFeatureHandle = this._selectedLayerView?.highlight([t], { name: "temporary" });
    }
  }
  /** Clears the temporary highlight */
  _removeTempHighlight() {
    this._temporaryFeatureHandle && this._temporaryFeatureHandle.remove();
  }
  /**
   * Highlights the current and secondary features on map
   *
   * @param currentFeatureId selected current feature id
   */
  _highlightFeatures(e) {
    if (this._clearHighlights(), this._selectedLayerView && (this._currentFeatureHighlightHandle = this._selectedLayerView?.highlight([e], { name: "current-selection" }), this.selectedIds.length > 1)) {
      const t = this.selectedIds.filter((i) => i !== e);
      this._defaultFeaturesHandle = this._selectedLayerView?.highlight(t, { name: "default" });
    }
  }
  /** Clears the highlights */
  _clearHighlights() {
    this._removeTempHighlight(), this._currentFeatureHighlightHandle && this._currentFeatureHighlightHandle.remove(), this._defaultFeaturesHandle && this._defaultFeaturesHandle.remove();
  }
  /** Reset the tables column templates when we get new column config */
  _resetColumnTemplates() {
    if (this._layer) {
      const e = this._getColumnTemplates(this._layer?.id, this._layer?.fields);
      e?.length === 0 ? this._tableNode?.classList.add("display-none") : this._tableNode?.classList.remove("display-none");
      const t = this._table?.tableTemplate?.columnTemplates, i = t && e && t.length !== e.length || e?.some((s, l) => t && t[l] ? JSON.stringify(t[l]) !== JSON.stringify(s) : !1);
      if (this._table && e && (i || !this._columnsInfo)) {
        this._table.tableTemplate = new this.TableTemplate({
          columnTemplates: e
        });
        const s = e.map((l) => l.fieldName);
        this._initColumnsInfo(s);
      }
    }
  }
  /** Reset basic table props */
  async _resetTable() {
    if (this._loaded = !1, this._clearSelection(), this._allIds = await this.queryAllIds(), !this._table && this._layer) {
      const e = this._getColumnTemplates(this._layer.id, this._layer?.fields);
      await this._getTable(this._tableNode, e);
    } else
      this._table.view = this.mapView, this._table.layer = this._layer;
    await this._initLayerRefresh(), this._checkEditEnabled(), this._table.editingEnabled = this._editEnabled && this.enableInlineEdit, await this._table.when(), setTimeout(() => {
      this._loaded || this.finishLoading();
    }, 1e3), await this.reactiveUtils.once(() => this._table.state === "loaded").then(async () => {
      await this.finishLoading();
    });
  }
  /** Finish the table loading tasks */
  async finishLoading() {
    try {
      this._loaded = !0, this._table.highlightIds.removeAll(), this._table.objectIds.removeAll(), this._resetColumnTemplates(), this._showOnlySelected = !1, await this._handleDefaults(), await this._sortTable(), this._initToolInfos(), this._controlsThatFitWatchHandler(), this._updateToolbar(), ["esri-feature-table", "esri-widget"].forEach((t) => {
        this._tableNode.classList.contains(t) || this._tableNode.classList.add(t);
      });
    } catch (e) {
      console.log(e);
    }
  }
  /** Update the current IDs when that layers data is modified */
  async _initLayerRefresh() {
    this._refreshHandle && this._refreshHandle.remove(), this._layer && (this._refreshHandle = this._layer.on("refresh", (e) => {
      e.dataChanged && this._updateAllIds();
    }));
  }
  /** Reset _allIds when the layers data has changed and refresh the selection ids and table */
  async _updateAllIds() {
    const e = await this.queryAllIds(), t = this.selectedIds.filter((i) => this._allIds.indexOf(i) > -1);
    (JSON.stringify(e) !== JSON.stringify(this._allIds) || JSON.stringify(this.selectedIds) !== JSON.stringify(t)) && (this._allIds = e, this.selectedIds = t, await this._refresh());
  }
  /** Handle default OID or GlobalID from url parameters */
  async _handleDefaults() {
    if (!this._defaultOidHonored && this.defaultOid && this.defaultOid?.length > 0 && this.defaultOid[0] > -1 && this._table && (await this._selectDefaultFeature(this.defaultOid), this._defaultOidHonored = !0, this.defaultOid = void 0, this._showOnlySelected = !1, this._toggleShowSelected()), !this._defaultGlobalIdHonored && this.defaultGlobalId && this.defaultGlobalId?.length > 0 && this._table && this._layer) {
      const e = await I(this.defaultGlobalId, this._layer), t = e?.length > 0 ? e.map((i) => Number(i.getObjectId())) : void 0;
      t && await this._selectDefaultFeature(t), this._defaultGlobalIdHonored = !0, this.defaultGlobalId = void 0, this._showOnlySelected = !1, this._toggleShowSelected();
    }
  }
  /**
   * Store the column names and current hidden status to support show/hide of columns
   *
   * @param fieldNames optional list of names from new config options
   */
  _initColumnsInfo(e) {
    const t = this._table?.columns.reduce((l, a) => ((!e || e?.indexOf(a.name) > -1) && (l[a.name] = !a.hidden), l), {}), i = this._table?.columns.map((l) => l.name);
    (e ? e.filter((l) => i.indexOf(l) < 0) : []).forEach((l) => {
      t[l] = !0;
    }), this._columnsInfo = e ? e.reduce((l, a) => (l[a] = t[a], l), {}) : t;
  }
  /** Select the feature that was specified via url params */
  async _selectDefaultFeature(e) {
    e.length > 0 && this._table.highlightIds.addMany(e);
  }
  /** Verify edit capabilities of the layer */
  _checkEditEnabled() {
    this._editEnabled = !!(this._layer?.editingEnabled && this._layer?.capabilities?.operations.supportsUpdate), this._deleteEnabled = !!(this._layer?.editingEnabled && this._layer?.capabilities?.operations.supportsDelete);
  }
  /** Sort the table with the configured field and the sort order */
  async _sortTable() {
    let e = this._layer?.objectIdField, t = "desc", i;
    const s = this.mapInfo?.layerOptions?.layers, l = this._layer?.id;
    s && s.length > 0 && l !== void 0 && (i = s.filter((a) => a.id === l), i && i.length > 0 && (i = i[0], i.sortField && i.fields?.includes(i.sortField) && (e = i.sortField), t = i?.sortOrder ? i.sortOrder : "desc")), this._table && this._layer && (await this._table.when(), await this._layer.when(() => {
      e && this._table.sortColumn(e, t);
    }));
  }
  /** Open show/hide dropdown */
  _forceShowHide() {
    this._showHideDropdown.value && (this._showHideDropdown.value.open = this._showHideOpen), this._moreDropdown.value && (this._moreDropdown.value.open = this._showHideOpen);
  }
  /** Toggle show/hide dropdown */
  _toggleShowHide() {
    this._showHideOpen = !this._showHideOpen;
  }
  /** Open show/hide dropdown */
  _closeShowHide() {
    this._showHideOpen = !1;
  }
  /**
   * Close show/hide dropdown when the user clicks outside of it
   *
   * @param e clicked event from mouse
   * @protected
   */
  _handleDocumentClick(e) {
    const t = e.target?.id;
    t.startsWith("layer-table-") && this._moreDropdown.value ? this._moreDropdown.value.open = !0 : this._showHideOpen && Object.keys(this._columnsInfo).indexOf(t) < 0 && t !== "chevron-right" && (this._closeShowHide(), this._moreDropdown.value && (this._moreDropdown.value.open = !1), this._showHideDropdown.value && (this._showHideDropdown.value.open = !1));
  }
  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   * @protected
   */
  _filterModal() {
    return n`<calcite-dialog class="filter-content-space" .heading=${this._translations?.filter?.replace("{{title}}", this._layer?.title || "")} id=solutions-filter-dialog kind=brand modal @calciteDialogClose=${() => void this._closeFilter()} .open=${this._filterOpen} width-scale=s></calcite-dialog>`;
  }
  /**
   * Reset the filter active prop
   *
   * @protected
   */
  async _handleFilterListReset() {
    this._filterActive = !1, this._updateShareUrl(), await this._searchFullText();
  }
  /**
   * Check if the layers definitionExpression has been modified
   *
   * @protected
   */
  async _handleFilterUpdate(e) {
    if (this._floorExpression && this._layer) {
      const t = this._layer.definitionExpression, i = new RegExp(`${this._floorField} = ['].+[']`, "gm");
      this._layer.definitionExpression = t && this._floorField && t.indexOf(`${this._floorField} = '`) > -1 ? t.replace(i, this._floorExpression) : t ? `${t} AND (${this._floorExpression})` : this._floorExpression;
    }
    this._filterActive = e, this._updateShareUrl(), await this._searchFullText();
  }
  /** Update the table when extent is changed */
  _handleTableOnMapExtent() {
    this._table && (this._filterByExtentHandle = this.reactiveUtils.when(
      () => this.mapView.stationary,
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      async () => {
        if (this._shouldUpdateTableOnExtentChange) {
          await new Promise((l) => setTimeout(l, 800)), this._table.filterGeometry = this.mapView.extent;
          const e = {
            geometry: this.mapView.extent
          }, t = this._layer && await this._layer.queryObjectIds(e), i = this.selectedIds.filter((l) => !t?.includes(l)), s = this._outOFExtentOids.filter((l) => t?.includes(l));
          i.length > 0 && (this._table && this._table?.viewModel?.attachmentsViewOptions?.objectId && this._table.viewModel.hideAttachmentsView(), this._table.highlightIds.removeMany(i), this._outOFExtentOids = [...this._outOFExtentOids, ...i]), s.length > 0 && (this.selectedIds = [.../* @__PURE__ */ new Set([...this.selectedIds, ...s])], this._table.highlightIds.removeAll(), this._table.highlightIds.addMany(this.selectedIds.reverse()), this._outOFExtentOids = this._outOFExtentOids.filter((l) => !s.includes(l)));
        }
        this._allIds = await this.queryAllIds();
      },
      {
        initial: !0
      }
    ));
  }
  /**
   * Close the filter modal
   *
   * @protected
   */
  async _closeFilter() {
    this._filterOpen && (this._allIds = await this.queryAllIds(), this._filterOpen = !1);
  }
  /**
   * Query the layer for applied filter
   *
   * @returns Promise with the featureSet from the layer that match the provided ids
   */
  async queryAllIds() {
    if (this._layer) {
      const e = this._layer.createQuery();
      return e.geometry = this._filterByExtentHandle ? this.mapView.extent : null, e.where = this._layer.definitionExpression || "1=1", await this._layer.queryObjectIds(e);
    } else
      return [];
  }
  /**
   * Handle map click events to keep table and map click selection in sync
   *
   * @param evt IMapClick map click event details
   * @protected
   */
  async _mapClicked(e) {
    const t = {
      include: this._layer
    }, i = await this.mapView.hitTest(e.screenPoint, t);
    i.results.length > 0 ? (i.results.forEach((s) => {
      const l = Number(s.graphic.getObjectId());
      this._table.highlightIds.indexOf(l) < 0 && (this._selectionFromMap = !0, this._table.highlightIds.add(l));
    }), this._showOnlySelected && (this._table.filterBySelectionEnabled = !0)) : await this.clearSelection();
  }
  /**
   * Select or deselect all rows
   *
   * @protected
   */
  async _selectAll() {
    const e = this._allIds, t = e.filter((s) => this.selectedIds.indexOf(s) < 0);
    await this._validateActiveEdits(t, this.selectedIds) ? (this._table.highlightIds.removeAll(), this._table.highlightIds.addMany(e), this.selectedIds = e, this._finishOnChange(), this._selectAllActive = !0) : this._skipEditCheck = !1;
  }
  /**
   * Toggle the show only selected flag
   *  When showOnly is true only the selected features will be shown in the table
   *
   * @protected
   */
  _toggleShowSelected() {
    this._showOnlySelected = !this._showOnlySelected, this._table.filterBySelectionEnabled = this._showOnlySelected;
  }
  /**
   * Clears the selected indexes
   *
   * @protected
   */
  _clearSelection() {
    this.selectedIds = [], this._outOFExtentOids = [], this._table && this._table?.viewModel?.attachmentsViewOptions?.objectId && this._table.viewModel.hideAttachmentsView(), this._table?.highlightIds.removeAll(), this._clearHighlights(), this._table?.rowHighlightIds.removeAll(), this._finishOnChange();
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
   * Store any filters for the current layer.
   * Should only occur on layer change
   *
   * @protected
   */
  _initLayerExpressions() {
    const e = this.mapInfo?.filterConfig?.layerExpressions;
    this._layerExpressions = e ? e.filter((t) => t.id === this._layer?.id) : [], this._filterList.value && (this._filterList.value.layerExpressions = this._layerExpressions, this._filterActive = this._layerExpressions.filter((t) => t.expressions.filter((i) => i.active).length > 0).length > 0);
  }
  /**
   * Select all rows that are not currently selectd
   *
   * @protected
   */
  async _switchSelected() {
    const e = [...this.selectedIds], t = this._allIds.reduce((s, l) => (e.indexOf(l) < 0 && s.push(l), s), []).sort((s, l) => s - l);
    await this._validateActiveEdits(t, e) ? (this._table.highlightIds.removeAll(), this._table.highlightIds.addMany(t), this.selectedIds = t, this._finishOnChange()) : this._skipEditCheck = !1;
  }
  /**
   * Export all selected rows as CSV
   *
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  async _exportToCSV() {
    const e = {}, t = this._getIds();
    this._layer && this._layer.title && (e[this._layer.id] = {
      selectionSetNames: [this._layer.title],
      ids: t,
      layer: this._layer
    });
    const i = this._table.columns.toArray().reduce((s, l) => {
      if (!l.hidden) {
        const a = l?.name || l?.fieldName;
        a && s.push(a.toLocaleLowerCase());
      }
      return s;
    }, []);
    this._updateToolInfoLoading("export", !0), this._csvExporting = !0, await v(
      this.mapView.map,
      e,
      !1,
      // formatUsingLayerPopup
      !1,
      // removeDuplicates
      !0,
      // addColumnTitle
      i,
      !0,
      !0
    ), this._updateToolInfoLoading("export", !1), this._csvExporting = !1;
  }
  /**
   * Set the loading prop in the stored toolInfos
   *
   * @protected
   */
  _updateToolInfoLoading(e, t) {
    this._toolInfos.some((i) => i?.icon === e ? (i.loading = t, !0) : !1);
  }
  /**
   * Refreshes the table and maintains the current scroll position
   *
   * @protected
   */
  async _refresh() {
    await this._validateActiveEdits([], this.selectedIds) && (await this._table?.refresh(), this._allIds = await this.queryAllIds(), this.featureSelectionChange.emit(this.selectedIds));
  }
  /**
   * Zoom to all selected features
   *
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  async _zoom() {
    this._layer && await g(this.selectedIds, this._selectedLayerView, this.mapView, !0, void 0, this.zoomToScale);
  }
  /**
   * Handles layer selection change to show new table
   *
   * @param evt CustomEvent the id for the current layer
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  async _layerSelectionChanged(e) {
    const t = e.detail[0];
    if (t !== this._layer?.id || this._featuresEmpty()) {
      this._fetchingData = !0;
      const i = await y(this.mapView, t);
      i && await i.when(async () => {
        this._selectedLayerView = i.isTable ? null : await w(this.mapView, i.id), this._table && this._table?.viewModel?.attachmentsViewOptions?.objectId && this._table.viewModel.hideAttachmentsView(), this._shouldUpdateTableOnExtentChange = !0, this._layer = i, this._getFullTextSearchInfo();
      });
    }
    this._fetchingData = !1;
  }
  /**
   * Get any column templates for the current map
   *
   * @param id item ID of the current map
   * @returns a list of column templates if they exist
   * @protected
   */
  _getColumnTemplates(e, t) {
    let i;
    this.mapInfo?.layerOptions?.layers.some((o) => o.id === e ? (i = o, !0) : !1);
    const s = this._layer?.attributeTableTemplate?.elements;
    let l = [];
    s?.length > 0 && this.honorMapFieldSettings && (l = s.map((o) => o.fieldName));
    const a = i?.fields && i?.fieldOrder ? i.fieldOrder.filter((o) => i?.fields && i.fields.indexOf(o) > -1) : l.length > 0 ? l : void 0;
    let h;
    return t && (h = t.reduce((o, r) => {
      const p = {
        type: "field",
        fieldName: r.name,
        label: r.alias,
        menuConfig: this._getMenuConfig(r.name)
      };
      return i && i?.fields ? i.fields.indexOf(r.name) > -1 && o.push(p) : l.length > 0 ? l.indexOf(r.name) > -1 && o.push(p) : o.push(p), o;
    }, [])), h ? a ? h?.sort(this._sortFields.bind(this, a)) : h : [];
  }
  _sortFields(e, t, i) {
    return e?.indexOf(t.fieldName) - e.indexOf(i.fieldName);
  }
  /**
   * Get the menu config that adds the ability to hide the current column
   *
   * @protected
   */
  _getMenuConfig(e) {
    return {
      items: [
        {
          label: this._translations.hideField,
          icon: "view-hide",
          autoCloseMenu: !0,
          clickFunction: () => {
            this._handleHideClick(e);
          }
        }
      ]
    };
  }
  /**
   * Hide the table column for the provided name
   *
   * @protected
   */
  _handleHideClick(e) {
    this._columnsInfo[e] = !1, this._table.hideColumn(e), this._table.tableTemplate && this._table.tableTemplate.columnTemplates.forEach((t) => {
      t.fieldName === e && (t.visible = !1);
    });
  }
}
b("layer-table", F);
export {
  F as LayerTable
};
