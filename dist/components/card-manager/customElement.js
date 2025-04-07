import { c as h } from "../../chunks/runtime.js";
import { c as d } from "../../chunks/queryUtils.js";
import { d as u } from "../../chunks/mapViewUtils.js";
import { u as p } from "../../chunks/useT9n.js";
import { html as a } from "lit";
import { createRef as m, ref as g } from "lit-html/directives/ref.js";
import { LitElement as f, createEvent as r, noShadowRoot as b, safeClassMap as o } from "@arcgis/lumina";
import { css as F } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const w = F`@layer{/** @license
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
 */:host{display:block!important}.display-flex{display:flex}.display-none{display:none}.w-100{width:100%}.padding-bottom-1{padding-bottom:1rem}.padding-1{padding:1rem}.position-relative{position:relative}.focus-margin{margin:1px 1px 0}.overflow-auto{overflow:auto}.height-full{height:100%}.position-static{position:static!important}.z-index-500{z-index:500!important}card-manager{display:block}}`;
class C extends f {
  constructor() {
    super(), this.enableEditGeometry = !1, this.enableSnapping = !1, this.enableCreateFeatures = !0, this._cardLoading = !1, this._showCreateFeatureComponent = !1, this._showSubmitBtn = !1, this._translations = p({ name: "card-manager" }), this._isFeatureCreated = !1, this._createFeature = m(), this.createWorkFlowStarted = r(), this.backFromCreateWorkFlow = r(), this.featureOrRecordSubmitted = r(), this.listenOn(window, "featureSelectionChange", this.featureSelectionChange), this.listenOn(window, "layerSelectionChange", this.layerSelectionChange);
  }
  static {
    this.properties = { customInfoText: 1, enableEditGeometry: 5, enableSnapping: 5, isMobile: 5, layer: 0, locale: 1, mapView: 0, zoomAndScrollToSelected: 5, selectedFeaturesIds: 0, enableCreateFeatures: 5, selectingFeatureFromMap: 5, _cardLoading: 16, _graphics: 16, _showCreateFeatureComponent: 16, _showSubmitBtn: 16, _translations: 16 };
  }
  static {
    this.styles = w;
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
  /** Query the layer for the provided ids and store the result graphics */
  async featureSelectionChange(e) {
    this._showCreateFeatureComponent && !this._isFeatureCreated && this._backFromCreateFeature();
    const t = e.detail;
    this._graphics = await this._getFeaturesByIds(t);
  }
  /** Get the layer view for the provided layer id */
  async layerSelectionChange(e) {
    this._showCreateFeatureComponent && this._backFromCreateFeature();
    const t = e.detail[0];
    this.layer = await u(this.mapView, t);
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    this.selectedFeaturesIds?.length > 0 && (this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds));
  }
  /** Renders the component. */
  render() {
    const e = this._graphics?.length > 0 ? "" : "display-none", t = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none", s = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "", i = this.layer?.isTable, n = i ? this._translations.createRecord : this._translations.createFeature, l = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? this._translations.selectFeaturesFromMapToStart : this._translations.selectFeaturesToStart, c = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
    return a`<div class="overflow-auto height-full"><calcite-shell class=${o("position-relative " + e)}><div class="position-static z-index-500"><info-card .enableEditGeometry=${this.enableEditGeometry} .enableSnapping=${this.enableSnapping} .graphics=${this._graphics} .isLoading=${this._cardLoading} .isMobile=${this.isMobile} .locale=${this.locale} .mapView=${this.mapView} show-close-btn></info-card></div></calcite-shell><calcite-shell class=${o("position-relative " + s)}><calcite-panel><div class=padding-1><calcite-notice .icon=${this.selectingFeatureFromMap ? "map" : "table"} icon-flip-rtl open><div slot=message>${l}</div></calcite-notice></div>${!this.isMobile && c && a`<calcite-button .disabled=${!this.layer} @click=${() => this._createFeatureBtnClicked()} slot=footer width=full>${i ? this._translations.createRecord : this._translations.createFeature}</calcite-button>` || ""}</calcite-panel></calcite-shell><calcite-shell class=${o("position-relative " + t)}><calcite-flow-item selected><calcite-panel .heading=${n}><calcite-action class="back-button hydrated" icon=chevron-left @click=${this._backFromCreateFeature} scale=s slot=header-actions-start text></calcite-action>${this.getEditorComponent()}${this._showSubmitBtn && a`<calcite-button appearance=solid class="footer-top-button footer-button" @click=${() => this._createFeature.value && void this._createFeature.value.submit()} slot=footer width=full>${this._translations.create}</calcite-button>` || ""}</calcite-panel></calcite-flow-item></calcite-shell></div>`;
  }
  /**
   * Returns the editor component for adding feature
   *
   * @returns Node
   */
  getEditorComponent() {
    return a`<div>${this._showCreateFeatureComponent && a`<create-feature customize-submit .enableSnapping=${this.enableSnapping && this.enableCreateFeatures} .locale=${this.locale} .mapView=${this.mapView} @drawComplete=${() => {
      this._showSubmitBtn = !0;
    }} @editingAttachment=${(e) => {
      this._showSubmitBtn = !e.detail;
    }} @progressStatus=${() => {
      setTimeout(() => {
        this._isFeatureCreated = !1;
      }, 2e3);
    }} @success=${this._featureCreated} .selectedLayerId=${this.layer?.id} ${g(this._createFeature)}></create-feature>` || ""}</div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Gets the Feature using its ids
   *
   * @param ids list of ids that are currently selected
   * @returns Promise when complete
   * @protected
   */
  async _getFeaturesByIds(e) {
    return (e.length > 0 && this.layer ? await d(e, this.layer, [], !0, this.mapView.spatialReference) : []).sort((s, i) => e.indexOf(Number(s.getObjectId())) - e.indexOf(Number(i.getObjectId())));
  }
  /**
   * Displays the feature creation functionality and changes the layout
   *
   * @protected
   */
  _createFeatureBtnClicked() {
    this._showCreateFeatureComponent = !0, this.createWorkFlowStarted.emit();
  }
  /**
   * Closes the Create feature component
   *
   * @protected
   */
  async _backFromCreateFeature() {
    this._createFeature.value && (this._showCreateFeatureComponent = !1, this.backFromCreateWorkFlow.emit()), this._showSubmitBtn = !1;
  }
  /**
   * On Submitting the form show the creator feature again
   *
   * @protected
   */
  _featureCreated() {
    this._showCreateFeatureComponent = !1, this._showSubmitBtn = !1, this._isFeatureCreated = !0, this.featureOrRecordSubmitted.emit(), setTimeout(() => {
      this._showCreateFeatureComponent = !0;
    }, 50);
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof CardManager_T9n;
  // }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler();
  }
}
h("card-manager", C);
export {
  C as CardManager
};
