import { c as f } from "../../chunks/runtime.js";
import { l as _ } from "../../chunks/loadModules.js";
import { P as g } from "../../chunks/popupUtils.js";
import { u as b } from "../../chunks/useT9n.js";
import { nothing as w, html as i } from "lit";
import { LitElement as m, createEvent as a, noShadowRoot as v, safeStyleMap as y, safeClassMap as n } from "@arcgis/lumina";
import { css as x } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const $ = x`@layer{/** @license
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
 */:host{display:block;--calcite-label-margin-bottom: 0}.padding-1-2{padding:.5rem}.display-none{display:none!important}.display-flex{display:flex}.position-absolute{position:absolute;inset:0;overflow:auto}.feature-node{position:relative!important}.feature-node .esri-features__footer{display:none!important}.button-container{justify-content:center;align-items:center}.top-border{border-top:1px solid var(--calcite-color-border-1)}.width-100{width:100%}.esri-features__container{padding:.5rem!important;background-color:var(--calcite-color-foreground-1)!important;height:100%!important}.overflow-hidden{overflow:hidden}.height-40{height:40px}.end-border{border-inline-end:1px solid var(--calcite-color-border-1)}.font-bold{font-weight:700}.z-index-1{z-index:1}.visibility-hidden{visibility:hidden;height:0px}.padding-inline-start-1{padding-inline-start:1rem}.border-width-0{border-width:0px}.pagination-action{position:relative;left:3px}.pagination-count{color:var(--calcite-color-brand);border-bottom:1px solid var(--calcite-color-brand);font-weight:700}}`;
class F extends m {
  constructor() {
    super(), this.enableEditGeometry = !1, this.enableSnapping = !1, this.isLoading = !1, this.allowEditing = !0, this.highlightEnabled = !0, this.paginationEnabled = !0, this.position = "absolute", this.showCloseBtn = !1, this._alertOpen = !1, this._count = "", this._editRecordOpen = !1, this._mobileTitle = "", this._showListView = !1, this._translations = b({ name: "info-card" }), this._featuresNodeId = "features-node" + (/* @__PURE__ */ new Date()).getMilliseconds().toString(), this.popupClosed = a(), this.clearSelection = a(), this.selectionChanged = a(), this.listenOn(window, "closeEdit", this.closeEdit), this.listenOn(window, "layerSelectionChange", this.layerSelectionChange), this.listenOn(window, "refreshGraphics", this.refreshGraphics);
  }
  static {
    this.properties = { enableEditGeometry: 5, enableSnapping: 5, graphics: 0, isLoading: 5, isMobile: 5, mapView: 0, allowEditing: 5, highlightEnabled: 5, locale: 1, paginationEnabled: 5, position: 1, showCloseBtn: 5, _alertOpen: 16, _count: 16, _editRecordOpen: 16, _mobileTitle: 16, _showListView: 16, _translations: 16, _navigatedToRelatedFeature: 16 };
  }
  static {
    this.styles = $;
  }
  static {
    this.shadowRootOptions = v;
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Watch for changes to the graphic and update the feature widget */
  async graphicsWatchHandler() {
    this._navigatedToRelatedFeature && this._features && (this._features.clear(), this._features.close(), this._count = "", this._navigatedToRelatedFeature = !1), await this.setGraphics();
  }
  /**
   * Watch for changes to the isMobile prop then init the Features widget
   * We need to know if the title should be displayed by the widget (non mobile)
   * or by us (mobile)
   */
  async isMobileWatchHandler() {
    await this._initFeaturesWidget();
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    if (this.el.lang = this.locale, this._features) {
      const e = [...this.graphics];
      this.graphics = [], this.graphics = e;
    }
  }
  /** Watch for changes to the mapView and re-init the Feature widget */
  async mapViewWatchHandler() {
    return await this._initFeaturesWidget();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Get the current selected feature from the Features widget
   *
   * @returns Promise resolving with the current feature
   */
  async getSelectedFeature() {
    return this._features.selectedFeature;
  }
  /**
   * Refresh the feature info
   *
   * @returns Promise when complete
   */
  async refresh() {
    await this.setGraphics();
  }
  /** Go to the previous feature in the features widget */
  async back() {
    this._features.previous(), this._count = this._getCount();
  }
  /** Go to the next feature in the features widget */
  async next() {
    this._features.next(), this._count = this._getCount();
  }
  /** Toggle the visibility of the features list view */
  async toggleListView() {
    this._showListView = !this._showListView;
    const e = this._features.selectedFeatureIndex;
    this._features.open({
      features: this.graphics,
      featureMenuOpen: this._showListView
    }), this._features.selectedFeatureIndex = e;
  }
  /** update the current graphics to the features widget */
  async updateCurrentGraphic(e) {
    this._features.selectedFeatureWidget && console.log(e);
  }
  /**
   * Respond to and close the edit record display
   *
   * @returns a promise when the operation has completed
   */
  async closeEdit() {
    this._editRecordOpen = !1;
  }
  /** Reset key properties when the layer selection changes */
  async layerSelectionChange() {
    this._showListView = !1, this._features?.viewModel && (this._features.viewModel.featureMenuOpen = !1, this._features.close());
  }
  /** Refresh the info-card graphics */
  async refreshGraphics(e) {
    this._navigatedToRelatedFeature || (this.graphics = [...e.detail]);
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this._initModules(), this._popupUtils = new g();
  }
  /**
   * Called once just after the component is fully loaded and the first render() occurs.
   *
   * @returns Promise when complete
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    this.graphics?.length > 0 && await this.setGraphics();
  }
  /** Renders the component. */
  render() {
    const e = this.isLoading ? "" : "display-none", t = this.isLoading || this._editRecordOpen ? "visibility-hidden" : "position-absolute", r = !this.isLoading && this._editRecordOpen ? "position-absolute" : "display-none", h = !this.isLoading && this._editRecordOpen || this._showListView ? "display-none" : "", s = this._features?.features?.length < 2 || this._navigatedToRelatedFeature, c = this.isMobile ? "display-none" : "", o = Number(this._features?.selectedFeature?.getObjectId()), d = isNaN(o) ? [] : [o], l = this._layer?.editingEnabled && this._layer?.capabilities?.operations?.supportsDelete, p = this._relatedFeature ? [this._relatedFeature] : this.graphics, u = this._navigatedToRelatedFeature ? 0 : this._features?.selectedFeatureIndex;
    return i`<calcite-shell class="z-index-1" style=${y({ position: this.position })}>${this._getHeader()}<calcite-loader class=${n(e)} .label=${this._translations.fetchingData || ""}></calcite-loader><div class=${n("esri-widget feature-node " + t)} id=${this._featuresNodeId ?? w}></div><div class=${`${h} width-100`} slot=footer>${this.allowEditing && i`<div class="display-flex top-border padding-1-2"><calcite-button appearance=solid id=solutions-edit @click=${() => this._openEditRecord()} width=full>${this._translations.edit}</calcite-button>${this.isMobile && l ? i`<delete-button class="padding-inline-start-1 width-100" id=solutions-delete .ids=${d} .layer=${this._layer} .locale=${this.locale} @editsComplete=${() => this._closePopup()}></delete-button>` : void 0}<calcite-tooltip placement=bottom reference-element=solutions-edit><span>${this._translations.edit}</span></calcite-tooltip>${this.isMobile && l ? i`<calcite-tooltip placement=bottom reference-element=solutions-delete><span>${this._translations.delete}</span></calcite-tooltip>` : void 0}</div>` || ""}${this.paginationEnabled && !s && i`<div class=${`display-flex padding-1-2 button-container top-border ${c}`}><div><calcite-button appearance=transparent .disabled=${s} icon-flip-rtl=both icon-start=chevron-left id=solutions-back @click=${() => this._back()} width=full></calcite-button><calcite-tooltip placement=top reference-element=solutions-back><span>${this._translations.back}</span></calcite-tooltip></div><calcite-action class="pagination-action" icon-flip-rtl @click=${() => this._toggleListView()} scale=s text text-enabled><span class="pagination-count">${this._count}</span></calcite-action><div><calcite-button appearance=transparent .disabled=${s} icon-flip-rtl=both icon-start=chevron-right id=solutions-next @click=${() => this._next()} width=full></calcite-button><calcite-tooltip placement=top reference-element=solutions-next><span>${this._translations.next}</span></calcite-tooltip></div></div>` || ""}</div><edit-card class=${n(r)} .enableEditGeometry=${this.enableEditGeometry} .enableSnapping=${this.enableSnapping} .graphicIndex=${u} .graphics=${p} .locale=${this.locale} .mapView=${this.mapView} .open=${this._editRecordOpen}></edit-card><calcite-alert icon=layer-broken kind=warning label @calciteAlertClose=${() => this._alertClosed()} .open=${this._alertOpen} placement=top><div slot=title>${this._translations.editDisabled}</div><div slot=message>${this._translations.enableEditing}</div></calcite-alert></calcite-shell>`;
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
    const [e, t] = await _(["esri/widgets/Features", "esri/core/reactiveUtils"]);
    this.Features = e, this.reactiveUtils = t;
  }
  /**
   * Initializes the features widget if not created and updates the feature widget and other required states
   *
   * @protected
   */
  async setGraphics() {
    this._features || await this._initFeaturesWidget(), this.graphics.length > 0 ? (this._layer = this.graphics[0]?.layer, this._editEnabled = !!(this._layer.editingEnabled && this._layer.capabilities?.operations.supportsUpdate), this._mobileTitle = await this._popupUtils.getPopupTitle(this.graphics[0], this.mapView.map), this._features.open({
      features: this.graphics
    })) : (this._features?.clear(), this._features?.close()), this._count = this._getCount();
  }
  /**
   * Init the Feature widget so we can display the popup content
   *
   * @returns a promise when the operation has completed
   * @protected
   */
  async _initFeaturesWidget() {
    return this.isMobile !== void 0 ? await this.mapView?.when(() => {
      if (this._features)
        this._features.view = this.mapView, this._features.visibleElements.actionBar = !1, this._features.visibleElements.closeButton = !!this.showCloseBtn, this._features.visibleElements.heading = !this.isMobile;
      else {
        this._features = new this.Features({
          view: this.mapView,
          container: this._featuresNodeId,
          visibleElements: {
            actionBar: !1,
            closeButton: this.showCloseBtn,
            featureMenuHeading: !1,
            heading: !this.isMobile
          }
        }), this._features.viewModel.highlightEnabled = !!this.highlightEnabled, this.reactiveUtils.watch(() => this._features.viewModel.featureMenuOpen, (t) => {
          this._count = this._getCount(), t || (this._showListView = t);
        }), this.reactiveUtils.watch(() => this._features.selectedFeatureIndex, (t) => {
          t > -1 && this._features.selectedFeature && this.selectionChanged.emit({
            selectedFeature: [this._features.selectedFeature],
            selectedFeatureIndex: this._features.selectedFeatureIndex
          });
        }), this.reactiveUtils.watch(() => this._features.selectedDrillInFeature, (t) => {
          t ? (this._relatedFeature = t, this._navigatedToRelatedFeature = !0) : (this._relatedFeature = void 0, this._navigatedToRelatedFeature = !1);
        });
        const e = this.el.querySelector("#" + this._featuresNodeId);
        this.listenOn(e, "calciteFlowItemClose", () => {
          this.clearSelection.emit();
        });
      }
    }) : Promise.resolve();
  }
  /**
   * Get the mobile header
   *
   * @returns the header node to display when in mobile mode
   * @protected
   */
  _getHeader() {
    return this.isMobile && !this._editRecordOpen ? i`<calcite-panel class="border-width-0" slot=header><calcite-action class="end-border" icon=chevron-left icon-flip-rtl @click=${() => this._closePopup()} scale=s slot=header-actions-start text></calcite-action><span class="font-bold" slot=header-content>${this._mobileTitle}</span></calcite-panel>` : void 0;
  }
  /** Close the popup and emit the selected features */
  _closePopup() {
    this.popupClosed.emit();
  }
  /** Set the alertOpen member to false when the alert is closed */
  _alertClosed() {
    this._alertOpen = !1;
  }
  /** Open the edit record */
  _openEditRecord() {
    this._editEnabled ? this._editRecordOpen = !0 : this._alertOpen = !0;
  }
  /** Go to the previous feature in the features widget */
  _back() {
    this._features.previous(), this._count = this._getCount();
  }
  /** Go to the next feature in the features widget */
  _next() {
    this._features.next(), this._count = this._getCount();
  }
  /**
   * Get the current index of total string
   *
   * @returns the index of total string
   */
  _getCount() {
    const e = (this._features?.viewModel.selectedFeatureIndex + 1).toString(), t = this._features?.features?.length.toString();
    return this._translations.indexOfTotal?.replace("{{index}}", e).replace("{{total}}", t) || "";
  }
  /** Toggle the visibility of the features list view */
  _toggleListView() {
    this._showListView = !this._showListView;
    const e = this._features.selectedFeatureIndex;
    this._features.open({
      features: this.graphics,
      featureMenuOpen: this._showListView
    }), this._features.selectedFeatureIndex = e;
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof InfoCard_T9n;
  // }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("graphics") && this.graphicsWatchHandler(), e.has("isMobile") && this.isMobileWatchHandler(), e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler();
  }
}
f("info-card", F);
export {
  F as InfoCard
};
