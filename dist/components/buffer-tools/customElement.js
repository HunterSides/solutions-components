import { c as r } from "../../chunks/runtime.js";
import { l } from "../../chunks/loadModules.js";
import { u as o } from "../../chunks/useT9n.js";
import { html as i } from "lit";
import { createRef as h, ref as c } from "lit-html/directives/ref.js";
import { LitElement as u, createEvent as s } from "@arcgis/lumina";
import { css as d } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const f = d`/** @license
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
 */:host{display:block}.c-container{display:inline-flex}.flex-1{flex:"1"}.padding-end-1{padding-inline-end:1rem}.w-50{width:50%}`;
class m extends u {
  constructor() {
    super(...arguments), this.appearance = "text", this.distance = 0, this.geometries = [], this.min = 0, this.sliderTicks = 10, this.unionResults = !0, this.unit = "meters", this.disabled = !1, this._translations = o({ name: "buffer-tools" }), this._unitElement = h(), this.bufferComplete = s(), this.distanceChanged = s(), this.unitChanged = s();
  }
  static {
    this.properties = { appearance: 1, distance: 9, geometries: 0, locale: 1, max: 9, min: 9, sliderTicks: 9, unionResults: 5, unit: 1, disabled: 5, _translations: 16, _units: 16 };
  }
  static {
    this.styles = f;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("geometries") && (this.hasUpdated || this.geometries?.length > 0) && this.geometriesWatchHandler(), e.has("disabled") && (this.hasUpdated || this.disabled !== !1) && this.disabledWatchHandler(), e.has("locale") && this.localeWatchHandler(), e.has("_translations") && this._defineTranslations();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /**
   * Called each time the geometries prop is changed.
   * Buffer each of the geometries.
   */
  geometriesWatchHandler() {
    this._buffer();
  }
  /**
   * Called each time the disabled prop is changed.
   * Buffer each of the geometries.
   */
  disabledWatchHandler() {
    this._buffer();
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Get the translated unit for display
   *
   * @returns Promise resolving with the translated unit
   */
  async getTranslatedUnit(e) {
    return this._units || await this._defineTranslations(), this._units[e];
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this._initModules();
  }
  /** Renders the component. */
  render() {
    return this.appearance === "text" ? this._getTextBoxDisplay() : this._getSliderDisplay();
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Loads translations and defines unit names using those translations.
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _defineTranslations() {
    this._units = {
      feet: this._translations.feet || "",
      meters: this._translations.meters || "",
      miles: this._translations.miles || "",
      kilometers: this._translations.kilometers || ""
    };
  }
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _initModules() {
    const [e, t] = await l([
      "esri/geometry/operators/geodesicBufferOperator",
      "esri/geometry/operators/bufferOperator"
    ]);
    this._geodesicBufferOperator = e, this._bufferOperator = t;
  }
  /**
   * Gets the nodes for each of the possible distance units
   *
   * @returns An array of option nodes
   * @protected
   */
  _getUnits() {
    return Object.keys(this._units).map((e) => i`<calcite-option .label=${this._units[e]} .selected=${this.unit === e} .value=${e}></calcite-option>`);
  }
  /**
   * Store the user defined distance value and create a buffer
   *
   * @param event the event from the calcite input control
   * @protected
   */
  _setDistance(e) {
    const t = parseInt(e.target.value, 10);
    this.distance !== t && t >= this.min && (this.distanceChanged.emit({
      oldValue: this.distance,
      newValue: t
    }), this.distance = t, this.distance > 0 ? this._buffer() : this.bufferComplete.emit(void 0));
  }
  /**
   * Store the user defined unit value and create a buffer
   *
   * @protected
   */
  _setUnit(e) {
    this.unitChanged.emit({
      oldValue: this.unit,
      newValue: e
    }), this.unit = e, this._buffer();
  }
  /**
   * Create buffer geometry based on the user defined unit and distance
   *
   * @protected
   */
  _buffer() {
    this.disabled ? this.bufferComplete.emit(void 0) : (this._bufferTimeout && clearTimeout(this._bufferTimeout), this._bufferTimeout = setTimeout(async () => {
      if (this.geometries?.length > 0 && this.unit && this.distance > 0) {
        this._geodesicBufferOperator.isLoaded() || await this._geodesicBufferOperator.load();
        const t = this.geometries[0].spatialReference, a = this.geometries, n = t.isWGS84 || t.isWebMercator ? this._geodesicBufferOperator.executeMany(a, [this.distance], { union: this.unionResults, unit: this.unit }) : this._bufferOperator.executeMany(a, [this.distance], { unit: this.unit, union: this.unionResults });
        this.bufferComplete.emit(n);
      }
    }, 400));
  }
  /**
   * Render distance and unit as calcite input and select controls
   * This option will be used when the "appearance" prop is set to "text"
   *
   * @returns a node with the supporting controls
   * @protected
   */
  _getTextBoxDisplay() {
    return i`<div class="c-container"><calcite-input class="padding-end-1 w-50" .max=${this.max && this.max > 0 ? this.max : void 0} .min=${this.min} number-button-type=vertical @calciteInputInput=${this._setDistance} placeholder=0 type=number .value=${this.distance ? this.distance.toString() : void 0}></calcite-input><calcite-select class="flex-1 w-50" label=label @calciteSelectChange=${() => {
      this._unitElement?.value && this._setUnit(this._unitElement?.value.value);
    }} ${c(this._unitElement)}>${this._getUnits()}</calcite-select></div>`;
  }
  /**
   * Render distance control as a slider
   * This option will be used when the "appearance" prop is set to "slider"
   *
   * @returns a node with the supporting control
   * @protected
   */
  _getSliderDisplay() {
    return i`<div><calcite-slider label-handles .max=${this.max && this.max > 0 ? this.max : void 0} .min=${this.min} .ticks=${this.sliderTicks}></calcite-slider></div>`;
  }
  // TODO
  // Need to test if we can update _translations on events!!
  // protected updateMessages(component: any, messages: unknown[], messageOverrides: unknown) {
  //   component.messages = messages[0];
  //   if (messageOverrides) {
  //     component.messages = {
  //       ...component.messages,
  //       ...messageOverrides,
  //     };
  //   }
  // }
  // function handleOnLocaleChange(component: any, messageOverrides: unknown) {
  //   return async (locale: string) => {
  //     const localeToUse = await calculateLocale(locale);
  //     const messages = await getLocaleComponentStrings(component.el, localeToUse);
  //     updateMessages(component, messages, messageOverrides);
  //   };
  // }
  /**
   * Provides access to protected methods for unit testing.
   *
   * @param methodName Name of protected method to run
   * @param arg1 First argument to forward to method, e.g., for "_setDistance", `CustomEvent`
   * @returns
   */
  _testAccess(e, t) {
    switch (e) {
      case "_setUnit":
        return this._setUnit(t);
      case "_setDistance":
        return this._setDistance(t);
    }
    return null;
  }
}
r("buffer-tools", m);
export {
  m as BufferTools
};
