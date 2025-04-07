import { c as g } from "../../chunks/runtime.js";
import { l as m } from "../../chunks/loadModules.js";
import { P as y } from "../../chunks/popupUtils.js";
import { d as u, g as c, c as w } from "../../chunks/mapViewUtils.js";
import { u as _ } from "../../chunks/useT9n.js";
import { html as l, nothing as x } from "lit";
import { createRef as f, ref as d } from "lit-html/directives/ref.js";
import { LitElement as L, createEvent as I, noShadowRoot as b, safeClassMap as F, safeStyleMap as v } from "@arcgis/lumina";
import { css as S } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const E = S`@layer{/** @license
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
 */:host{display:block}.width-full{width:100%}.pagination{display:flex;justify-content:center}.error-msg{padding:10px;width:calc(100% - 20px)}.feature-list-popup-title{font-weight:500;white-space:pre-line}.feature-list-popup-title-small{font-size:small;white-space:pre-line}.feature-list-popup-title-small-ellipsis{font-size:small;white-space:nowrap!important;text-overflow:ellipsis;overflow:hidden}.popup-title{padding:0 5px;word-break:break-word}.profile-img{margin:0 5px;min-width:32px}.like-container{display:flex;align-items:center;gap:5px;color:gray!important;font-style:italic}.feature-symbol{padding:0 3px;min-width:30px;display:flex;justify-content:center}.search{padding:10px;background-color:var(--calcite-color-foreground-1)!important;border-block-end:1px solid var(--calcite-color-border-3)}}`;
class C extends L {
  constructor() {
    super(...arguments), this.pageSize = 100, this.highlightOnMap = !1, this.highlightOnHover = !1, this.textSize = "large", this.showInitialLoading = !0, this.showErrorWhenNoFeatures = !0, this.showUserImageInList = !1, this.showFeatureSymbol = !1, this.applyLayerViewFilter = !1, this.showFullTitle = !0, this.filterByMapExtent = !1, this._featureItems = [], this._featuresCount = 0, this._isLoading = !1, this._searchPlaceHolder = "", this._translations = _({ name: "feature-list" }), this._pagination = f(), this._calciteList = f(), this._validFieldTypes = ["small-integer", "integer", "big-integer", "single", "long"], this._likeFieldAvailable = !1, this.featureSelect = I();
  }
  static {
    this.properties = { selectedLayerId: 1, mapView: 0, noFeaturesFoundMsg: 1, pageSize: 9, highlightOnMap: 5, highlightOnHover: 5, locale: 1, sortingInfo: 0, whereClause: 1, textSize: 1, showInitialLoading: 5, showErrorWhenNoFeatures: 5, showUserImageInList: 5, showFeatureSymbol: 5, applyLayerViewFilter: 5, reportingOptions: 0, showFullTitle: 5, filterByMapExtent: 5, _featureItems: 16, _featuresCount: 16, _isLoading: 16, _searchPlaceHolder: 16, _fullTextSearchInfo: 16, _translations: 16 };
  }
  static {
    this.styles = E;
  }
  static {
    this.shadowRootOptions = b;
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
  /** Watch for selectedLayerId change and update layer instance and features list for new layerId */
  async selectedLayerWatchHandler() {
    this._selectedLayer = await u(this.mapView, this.selectedLayerId), await this.initializeFeatureItems();
  }
  /** Watch for sorting field or order change and update the features list */
  async sortingInfoWatchHandler() {
    await this.initializeFeatureItems();
  }
  /** Watch for whereclause change and update the features list */
  async whereClauseHandler() {
    await this.initializeFeatureItems();
  }
  /** Watch for filterByMapExtent change and update the features list */
  async filterByMapExtentHandler(e) {
    e ? this.initializeMapExtentFilter() : this._filterByMapExtentHandle && this._filterByMapExtentHandle.remove();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Refresh the feature list which will fetch the latest features and update the features list
   *
   * @param maintainPageState If true feature list page state will be maintained
   * @returns Promise that resolves when the operation is complete
   */
  async refresh(e) {
    if (e && this._pagination.value) {
      const t = {
        target: {
          startItem: this._pagination.value.startItem
        }
      };
      await this.pageChanged(t);
    } else this._searchExpression ? await this._searchFullText() : await this.initializeFeatureItems();
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this.initModules(), this._isLoading = !!this.showInitialLoading, this._popupUtils = new y(), this.mapView && this.selectedLayerId && (this._selectedLayer = await u(this.mapView, this.selectedLayerId), this._getFullTextSearchInfo()), this.filterByMapExtent && this.initializeMapExtentFilter();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    await this.initializeFeatureItems();
  }
  /** Renders the component. */
  render() {
    const e = this._canShowFullTextSearch();
    return l`<calcite-panel>${e && l`<calcite-input class=search clearable icon=search @calciteInputChange=${this._searchTextChanged} .placeholder=${this._searchPlaceHolder} title type=search></calcite-input>` || ""}${this._isLoading && l`<calcite-loader label scale=m></calcite-loader>` || ""}${this.showErrorWhenNoFeatures && this._featureItems.length === 0 && !this._isLoading && l`<calcite-notice class="error-msg" icon=feature-details kind=info open><div slot=message>${this.filterByMapExtent ? this._translations.featureErrorMsgInCurrentMapView : this.noFeaturesFoundMsg ? this.noFeaturesFoundMsg : this._translations.featureErrorMsg}</div></calcite-notice>` || ""}<calcite-list class=${F(this.textSize === "small" && !this.showFullTitle ? "overflow-hidden" : "")} label selection-appearance=border selection-mode=none ${d(this._calciteList)}>${!this._isLoading && this._featureItems.length > 0 && this._featureItems || ""}</calcite-list>${this.pageSize && this._featuresCount > this.pageSize && l`<div class="width-full" slot=footer><calcite-pagination class="pagination" @calcitePaginationChange=${this.pageChanged} .pageSize=${this.pageSize} start-item=1 .totalItems=${this._featuresCount} ${d(this._pagination)}></calcite-pagination></div>` || ""}</calcite-panel>`;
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
    const [e, t, i, s] = await m([
      "esri/Color",
      "esri/config",
      "esri/symbols/support/symbolUtils",
      "esri/core/reactiveUtils"
    ]);
    this.Color = e, this.esriConfig = t, this.symbolUtils = i, this.reactiveUtils = s;
  }
  /**
   * Return the where condition string considering the defined where clause and layer's definition expression
   *
   * @protected
   */
  async getWhereCondition() {
    let e = "1=1";
    if (this.whereClause && (e = this.whereClause), this._selectedLayer?.definitionExpression && (e = e + " AND " + this._selectedLayer.definitionExpression), this.applyLayerViewFilter) {
      const t = await c(this.mapView, this.selectedLayerId);
      t?.filter?.where && (e = e + " AND " + t.filter.where);
    }
    return e;
  }
  /**
   * Initialize the features list using the selected layer
   *
   * @protected
   */
  async initializeFeatureItems() {
    if (this._selectedLayer) {
      this._pagination.value?.goTo("start"), this._isLoading = !!this.showInitialLoading, this._featureItems = await this.queryPage(0);
      const t = {
        where: await this.getWhereCondition(),
        geometry: this.filterByMapExtent ? this.mapView.extent : null
      };
      this._featuresCount = await this._selectedLayer.queryFeatureCount(t), this._isLoading = !1;
    }
  }
  /** Updates the feature list based on map view extent */
  initializeMapExtentFilter() {
    this._filterByMapExtentHandle = this.reactiveUtils.when(() => this.mapView.stationary, () => {
      this.initializeFeatureItems();
    }, {
      initial: !0
    });
  }
  /**
   * On page change get the next updated feature list
   *
   * @param event page change event
   * @protected
   */
  async pageChanged(e) {
    this._isLoading = !0, this._highlightHandle && (this._highlightHandle.remove(), this._highlightHandle = void 0);
    const t = e.target.startItem - 1;
    this._featureItems = await this.queryPage(t), this._isLoading = !1;
  }
  /**
   * Validates if full text search is enabled and and indexes for fullTextSearch is set as display field on layer
   *
   * @protected
   */
  _canShowFullTextSearch() {
    return this._selectedLayer?.capabilities?.query?.supportsFullTextSearch && this._selectedLayer.indexes.items.filter((e) => e.indexType == "FullText").length > 0;
  }
  /** Create list of full text search info */
  _getFullTextSearchInfo() {
    if (this._fullTextSearchInfo = [], this._selectedLayer?.capabilities?.query?.supportsFullTextSearch) {
      const e = this._selectedLayer.indexes?.filter((t) => t.indexType == "FullText");
      if (e?.length) {
        const t = [];
        e.forEach((s) => {
          t.push(...s.fields.split(","));
        });
        const i = [];
        t.forEach((s) => {
          const a = this._selectedLayer?.getField(s.trim());
          i.push(a?.alias || "");
        }), this._searchPlaceHolder = this._translations.searchPlaceholder ? this._translations.searchPlaceholder.replace("{{fields}}", i.join(", ")) : "", this._fullTextSearchInfo.push({
          onFields: ["*"],
          searchTerm: "",
          searchType: "prefix"
        });
      }
    }
  }
  /**
   * Search using the fullTextSearch on layer and filter the list
   *
   * @param event The input change event
   * @protected
   */
  async _searchTextChanged(e) {
    this._fullTextSearchInfo.forEach((t) => {
      t.searchTerm = e.target.value;
    }), await this._searchFullText();
  }
  /**
   * Search using the fullTextSearch on layer
   *
   * @param event The input change event
   * @protected
   */
  async _searchFullText() {
    this._searchExpression && this._clearSearchDefinitionExpression();
    let e = [];
    if (this._fullTextSearchInfo && this._fullTextSearchInfo[0].searchTerm) {
      const t = this._selectedLayer?.createQuery();
      t && (t.fullText = this._fullTextSearchInfo, e = await this._selectedLayer?.queryObjectIds(t), await this._updateSearchDefinitionExpression(e?.length ? e : [-1]));
    }
    await this.initializeFeatureItems();
  }
  /**
   * Update the search expression in layer
   *
   * @param searchedIds Array of objectIds satisfying the full search text
   * @protected
   */
  async _updateSearchDefinitionExpression(e) {
    if (this._selectedLayer) {
      const t = this._selectedLayer.definitionExpression;
      if (e?.length) {
        const i = `objectId in(${e})`;
        this._selectedLayer.definitionExpression = this._searchExpression && t && t?.indexOf(this._searchExpression) > -1 ? t.replace(this._searchExpression, i) : t ? `${t} AND (${i})` : i, this._searchExpression = i;
      } else
        this._clearSearchDefinitionExpression();
    }
  }
  /**
   * Clears the applied search expression on the layer
   *
   * @protected
   */
  _clearSearchDefinitionExpression() {
    if (this._selectedLayer) {
      const e = this._selectedLayer?.definitionExpression;
      this._searchExpression && e && e?.indexOf(this._searchExpression) > -1 && (e?.indexOf(" AND (" + this._searchExpression) > -1 ? this._selectedLayer.definitionExpression = e.replace(` AND (${this._searchExpression})`, "") : this._selectedLayer.definitionExpression = e.replace(this._searchExpression, ""));
    }
    this._searchExpression = void 0;
  }
  /**
   * On feature click in feature list highlight the feature on the map
   *
   * @param event feature clicked event
   * @param selectedFeature selected feature graphic
   * @protected
   */
  async featureClicked(e, t) {
    if (this.clearHighlights(), this.highlightOnMap) {
      const i = Number(e.target.value), s = await c(this.mapView, this.selectedLayerId);
      this._highlightHandle = s ? await w([i], s, this.mapView, !0) : void 0;
    }
    await this.emitSelectedFeature(t);
  }
  /**
   * Emit selected feature with its complete graphics and attributes
   *
   * @param graphic selected feature graphic
   * @protected
   */
  async emitSelectedFeature(e) {
    const t = e.layer, i = t.createQuery();
    i.returnGeometry = !0;
    const s = Number(e.getObjectId());
    if (!isNaN(s) && i) {
      i.objectIds = [s];
      const a = await t.queryFeatures(i);
      this.featureSelect.emit(a.features[0]);
    }
  }
  /**
   * On feature hover in feature list highlight the feature on the map
   *
   * @param selectedFeature mouse hovered feature graphic
   * @protected
   */
  async onFeatureHover(e) {
    if (this.clearHighlights(), this.highlightOnHover) {
      const t = Number(e.getObjectId()), i = await c(this.mapView, this.selectedLayerId);
      i && (this._highlights && (i.highlights = JSON.parse(this._highlights)), i.highlightOptions = { color: new this.Color("#FFFF00") }, this._highlights = JSON.stringify(i.highlights), this._highlightHandle = i.highlight([t]));
    }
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
   * Query the selected feature layer, in descending order of object id's
   *
   * @param page 0th page number in the pagination item
   * @returns List of features items to be rendered
   * @protected
   */
  async queryPage(e) {
    const t = this._selectedLayer;
    if (t) {
      const i = this.sortingInfo?.field ? this.sortingInfo.field : t.objectIdField, s = this.sortingInfo?.order ? this.sortingInfo.order : "desc", a = await this.getWhereCondition(), r = {
        start: e,
        num: this.pageSize,
        outFields: ["*"],
        returnGeometry: !0,
        where: a,
        outSpatialReference: this.mapView.spatialReference.toJSON(),
        geometry: this.filterByMapExtent ? this.mapView.extent : null
      };
      i && s && (r.orderByFields = [i.toString() + " " + s]);
      const n = await t.queryFeatures(r);
      return await this.createFeatureItem(n);
    } else
      return;
  }
  /**
   * Creates list of items using the popup titles
   *
   * @param featureSet Queried FeatureSet
   * @returns List of features items to be rendered
   * @protected
   */
  async createFeatureItem(e) {
    const t = e?.features, i = this.reportingOptions && this.reportingOptions[this.selectedLayerId].like, s = t.map(async (a) => {
      const r = await this._popupUtils.getPopupTitle(a, this.mapView.map);
      let n, o;
      return this.showUserImageInList && this._selectedLayer?.editFieldsInfo?.creatorField && (n = await this.getUserInformation(a)), this.showFeatureSymbol && (o = await this.getFeatureSymbol(a)), i && this.getAbbreviatedLikeCount(a), this.getFeatureItem(a, r, o, n);
    });
    return Promise.all(s);
  }
  /**
   * Displays the abbrivated like count on the feature list
   *
   * @param feature feature of the layer
   * @protected
   */
  getAbbreviatedLikeCount(e) {
    const t = this._selectedLayer;
    if (t) {
      const i = this.reportingOptions[t.id].likeField;
      t.fields.forEach((s) => {
        if (this._validFieldTypes.indexOf(s.type) > -1 && s.name === i && this.reportingOptions[t.id].like) {
          this._likeFieldAvailable = !0;
          let a = e.attributes[i] || 0;
          a > 999 && this._translations.millionsAbbreviation && this._translations.thousandsAbbreviation && (a = a > 999999 ? this._translations.millionsAbbreviation.replace("{{abbreviated_value}}", Math.floor(a / 1e6).toString()) : this._translations.thousandsAbbreviation.replace("{{abbreviated_value}}", Math.floor(a / 1e3).toString())), this._abbreviatedLikeCount = a;
        }
      });
    }
  }
  /**
   * Get each feature item
   *
   * @param selectedFeature Each individual feature instance to be listed
   * @param popupTitle feature popup title
   * @param featureSymbol feature symbol preview html
   * @returns individual feature item to be rendered
   * @protected
   */
  getFeatureItem(e, t, i, s) {
    if (this._selectedLayer?.id && this._calciteList.value && this.reportingOptions) {
      const a = e.attributes[this._selectedLayer.objectIdField].toString();
      t = t ?? a;
      const r = Number(e.attributes[this.reportingOptions?.[this._selectedLayer.id].likeField || ""]).toLocaleString(), n = this.textSize === "small" && !this.showFullTitle ? "feature-list-popup-title-small-ellipsis" : this.textSize === "small" ? "feature-list-popup-title-small" : "feature-list-popup-title", o = this.showUserImageInList ? 115 : 65, p = this._calciteList.value.offsetWidth - o;
      return l`<calcite-list-item @mouseleave=${() => {
        this.clearHighlights();
      }} @mouseover=${() => {
        this.onFeatureHover(e);
      }} @calciteListItemSelect=${(h) => {
        this.featureClicked(h, e);
      }} .value=${a}>${this.showUserImageInList && l`<calcite-avatar class=profile-img .fullName=${s?.fullName} scale=m slot=content-start .thumbnail=${s?.userProfileUrl} .userId=${s?.id} .username=${s?.fullName ? s.username : void 0}></calcite-avatar>` || ""}${this.showFeatureSymbol && i && l`<div class=feature-symbol slot=content-start ${d((h) => h && h.replaceChildren(i))}></div>` || ""}<div class=${`popup-title ${n}`} slot=content-start style=${v({ maxWidth: this.textSize === "large" ? "none" : `${p}px` })}>${t}</div>${this._likeFieldAvailable && l`<div class=like-container id=${a.concat("like") ?? x} slot=content-end><span>${this._abbreviatedLikeCount}</span><calcite-icon icon=thumbs-up scale=s></calcite-icon><calcite-tooltip overlay-positioning=fixed placement=top .referenceElement=${a.concat("like")}>${r}</calcite-tooltip></div>` || ""}<calcite-icon flip-rtl icon=chevron-right scale=s slot=content-end></calcite-icon></calcite-list-item>`;
    } else
      return;
  }
  /**
   *
   * @param feature Each individual feature instance to be listed
   * @returns user information
   * @protected
   */
  async getUserInformation(e) {
    let t = this._selectedLayer?.editFieldsInfo?.creatorField;
    if (t) {
      e.attributes.hasOwnProperty(t.toLowerCase()) ? t = t.toLowerCase() : e.attributes.hasOwnProperty(t.toUpperCase()) && (t = t.toUpperCase());
      let i = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${e.attributes[t]}?f=json&returnUserLicensedItems=true`;
      const s = this.mapView.map.portalItem.portal?.credential?.token;
      s && (i += `&token=${s}`);
      const r = await (await fetch(i)).json(), n = r?.username ?? e.attributes[t];
      let o = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${n}/info/blob.png`;
      return r?.access && s && (o += `?token=${s}`), r.userProfileUrl = o, r;
    } else
      return;
  }
  /**
   * Creates a feature symbology
   *
   * @param feature Each individual feature
   * @returns Feature symbology
   * @protected
   */
  async getFeatureSymbol(e) {
    const t = document.createElement("div");
    return await this.symbolUtils.getDisplayedSymbol(e).then(async (i) => {
      if (i && await this.symbolUtils?.renderPreviewHTML(i, {
        node: t
      }), t.children?.length) {
        const s = t.children[0];
        if (s) {
          const a = Number(s.getAttribute("height")), r = Number(s.getAttribute("width"));
          r > 30 && s.setAttribute("width", "30"), a > 30 && s.setAttribute("height", "30"), s.setAttribute("viewBox", `0 0 ${r} ${a}`);
        }
      }
    }), t;
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof FeatureList_T9n;
  // }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("selectedLayerId") && this.selectedLayerWatchHandler(), e.has("sortingInfo") && this.sortingInfoWatchHandler(), e.has("whereClause") && this.whereClauseHandler(), e.has("filterByMapExtent") && (this.hasUpdated || this.filterByMapExtent !== !1) && this.filterByMapExtentHandler(this.filterByMapExtent);
  }
}
g("feature-list", C);
export {
  C as FeatureList
};
