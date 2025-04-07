import { c as f } from "../../chunks/runtime.js";
import { _ as s } from "../../chunks/solution-store.js";
import { n as d } from "../../chunks/common.js";
import { C as l, b as h } from "../../chunks/interfaces.js";
import { u as p } from "../../chunks/useT9n.js";
import { html as n } from "lit";
import { LitElement as u, createEvent as c, noShadowRoot as m } from "@arcgis/lumina";
import { css as b } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const S = b`@layer{/** @license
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
 */.spatial-ref-switch{@apply m-inline-end-2;}.spatial-ref-component{@apply mt-2.5 m-inline-start-10;}#spatialRefDefn .sc-calcite-label-h label.sc-calcite-label{@apply m-0;}.spatial-ref-item-title{@apply mb-2 text-sm;}.spatial-ref-item-switch{@apply m-inline-end-2;}.switch-label{@apply text-sm;}.spatial-ref-services-list{margin-block-start:.5em;margin-block-end:.5em;list-style-type:none;padding-inline-start:2em}.spatial-ref-services-list-item{margin-top:.25rem}}`, o = "3857";
class g extends u {
  constructor() {
    super(), this.enabled = !1, this.enableDefault = !1, this.featureServices = [], this._translations = p({ name: "solution-spatial-ref" }), this.featureServiceSpatialReferenceChange = c(), this.enableDefaultSpatialReferenceChange = c(), this.enabledSpatialReferenceChange = c(), this.listenOn(window, "solutionStoreHasChanges", this.solutionStoreHasChanges);
  }
  static {
    this.properties = { enabled: 7, enableDefault: 7, featureServices: 2, locale: 1, _translations: 16 };
  }
  static {
    this.styles = S;
  }
  static {
    this.shadowRootOptions = m;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("enabled") && (this.hasUpdated || this.enabled !== !1) && this.enabledChanged(), e.has("enableDefault") && (this.hasUpdated || this.enableDefault !== !1) && this.enableDefaultChanged(), e.has("locale") && this.localeWatchHandler();
  }
  enabledChanged() {
    this._handleSpatialRefParamChange();
  }
  enableDefaultChanged() {
    this._handleDefaultSpatialRefParamChange();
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
  /** Called once just after the component is first connected to the DOM. */
  load() {
    this._updateUIFromStore();
  }
  render() {
    return this._updateUIFromStore(), n`<label class="switch-label"><calcite-switch .checked=${this.enabled} class="spatial-ref-switch" @calciteSwitchChange=${(e) => this.enabled = e.target.checked} scale=m></calcite-switch>${this._translations.enableSpatialReference}</label><br><div class="spatial-ref-component" id=spatialRefDefn>${this._renderFeatureServicesList(this.featureServices)}</div><label class="switch-label spatial-ref-component"><calcite-switch .checked=${this.enableDefault} class="spatial-ref-switch" .disabled=${!this.enabled} @calciteSwitchChange=${(e) => this.enableDefault = e.target.checked} scale=m></calcite-switch>${this._translations.enableDefaultSpatialReference}</label>`;
  }
  solutionStoreHasChanges() {
    this.featureServices = s.getStoreInfo("featureServices");
  }
  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------
  /**
   * Provides access to protected methods for unit testing.
   *
   * @param methodName Name of protected method to run
   * @param _arg1 First argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `solutionItemId`
   * @param _arg2 Second argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `templates`
   * @param _arg3 Third argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `authentication`
   * @returns
   */
  async _testAccess(e, t, a, i) {
    switch (e) {
      case "_parameterizeWkid":
        return Promise.resolve(this._parameterizeWkid(t));
      case "_unparameterizeWkid":
        return Promise.resolve(this._unparameterizeWkid(t));
    }
    return Promise.resolve(null);
  }
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /**
   * Disable spatial reference variable for all feature services.
   *
   * @param services list of service names
   */
  _clearFeatureServiceDefaults(e) {
    d(this.el.getElementsByClassName("spatial-ref-item-switch")).forEach((a) => a.checked = !1), e.forEach((a) => this._updateEnabledServices({ detail: { switched: !1 } }, a));
  }
  /** Toggles the enablement of the default spatial reference. */
  _handleDefaultSpatialRefParamChange() {
    this._updateStore(), this.enableDefaultSpatialReferenceChange.emit({
      defaultWkid: this.enableDefault ? o : ""
    });
  }
  /** Toggles the enablement of the spatial reference parameter. */
  _handleSpatialRefParamChange() {
    this.enabled || (this.enableDefault = !1, this._clearFeatureServiceDefaults(this.featureServices)), this._updateStore(), this.enabledSpatialReferenceChange.emit({
      enabled: this.enabled
    });
  }
  /**
   * Converts a wkid into a parameterized form for storage in the solution item data.
   *
   * @param wkid Wkid to parameterize; unchanged if already parameterized
   * @returns Parameterized wkid
   */
  _parameterizeWkid(e) {
    return e && (e.toString().startsWith(l) ? e : `${l}${e}${h}`);
  }
  /**
   * Create a switch control for each of the services
   *
   * @param services List of feature services
   * @returns a node to control each feature service
   */
  _renderFeatureServicesList(e) {
    const t = s.getStoreInfo("spatialReferenceInfo"), a = e.filter((i) => Object.keys(t.services).some((r) => r === i.id));
    return a.length > 0 ? n`<div><label class="spatial-ref-item-title">${this._translations.featureServicesHeading}</label><ul class="spatial-ref-services-list">${a.map((i) => n`<li class="spatial-ref-services-list-item"><label class="switch-label"><calcite-switch .checked=${t.services[i.id]} class="spatial-ref-item-switch" .disabled=${!this.enabled} @calciteSwitchChange=${(r) => this._updateEnabledServices(r, i)} scale=m></calcite-switch>${i.name}</label></li>`)}</ul></div>` : null;
  }
  /**
   * Updates the enabled/disabled state of the service in spatialReferenceInfo.
   *
   * @param event The event that triggered the change
   * @param service The service to update
   */
  _updateEnabledServices(e, t) {
    const a = s.getStoreInfo("spatialReferenceInfo"), i = e.detail?.switched !== void 0 ? e.detail.switched : e.target?.checked !== void 0 ? e.target.checked : !0;
    a.services[t.id] = i, s.setStoreInfo("spatialReferenceInfo", a), this._updateStore(), this.featureServiceSpatialReferenceChange.emit(t);
  }
  /**
   * Converts a parameterized wkid into a standard form for use in the solution item data.
   *
   * @param wkid Wkid to unparameterize; unchanged if not parameterized
   * @returns Unparameterized wkid
   */
  _unparameterizeWkid(e) {
    return e && e.toString().startsWith(l) ? e.substring(l.length, e.length - h.length) : e;
  }
  /**
   * Updates the enabled/disabled state of the services in the featureServices part of the store.
   *
   * @param spatialReferenceInfo The spatial reference information
   */
  _updateFeatureServices(e) {
    e.enabled || Object.keys(e.services).forEach((t) => {
      e.services[t] = !1;
    }), this.featureServices.forEach((t) => {
      t.enabled = e.services[t.id], t.wkid = t.enabled ? this._parameterizeWkid(t.wkid) : this._unparameterizeWkid(t.wkid);
    }), s.setStoreInfo("featureServices", this.featureServices);
  }
  /** Updates the enabled and spatialReference prop in spatialReferenceInfo. */
  _updateStore() {
    const e = s.getStoreInfo("spatialReferenceInfo");
    e.enabled = this.enabled, this.enabled && this.enableDefault ? e.default = o : e.hasOwnProperty("default") && delete e.default, s.setStoreInfo("spatialReferenceInfo", e), this._updateFeatureServices(e);
  }
  _updateUIFromStore() {
    const e = s.getStoreInfo("spatialReferenceInfo");
    this.enabled = e.enabled, this.enableDefault = !!e.default, this.featureServices = s.getStoreInfo("featureServices");
  }
}
f("solution-spatial-ref", g);
export {
  g as SolutionSpatialRef
};
