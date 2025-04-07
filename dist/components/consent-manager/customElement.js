import { c as h } from "../../chunks/runtime.js";
import { __rest as g } from "tslib";
import { u as f } from "../../chunks/useT9n.js";
import { LitElement as w, createEvent as y } from "@arcgis/lumina";
import { css as b } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const m = "esri-telemetry";
function I(s) {
  return new Promise((e, n) => {
    s.onload = e, s.onerror = n, (!E(s) || s.body) && e();
  });
}
function v(s) {
  const { id: t, dataAttribute: e } = s;
  return !!document.getElementById(t) || !!document.querySelector(`[data-${m}="${e}"]`);
}
function E(s) {
  const { body: t, src: e, id: n, dataAttribute: i, section: r = "body", type: o = "text/javascript", async: c = !1, defer: d = !1, onload: a, onerror: p } = s;
  if (typeof window > "u")
    throw new u("Window is undefined: Cannot add script element.");
  if (v(s)) {
    console.log(`script (${n || i}) is already present, skipping`);
    return;
  }
  const l = _({
    id: n,
    dataAttribute: i,
    type: o,
    async: c,
    defer: d,
    body: t,
    src: e,
    onload: a,
    onerror: p
  });
  return r === "body" ? document.body.appendChild(l) : document.head.appendChild(l);
}
class u extends Error {
}
function _({ id: s, dataAttribute: t, type: e, async: n, defer: i, body: r, src: o, onload: c, onerror: d }) {
  const a = document.createElement("script");
  return s && (a.id = s), t && a.setAttribute(`data-${m}`, t), o && (a.src = o), r && (a.innerText = r), a.type = e, a.async = n, a.defer = i, c && (a.onload = c), d && (a.onerror = d), a;
}
function A(s) {
  return s.map((t) => {
    const e = [];
    return ["src", "id", "dataAttribute", "type"].forEach((n) => {
      let i = n;
      n === "dataAttribute" && (i = "data-esri-telemetry"), t[n] && e.push(`${i}="${t[n]}"`);
    }), ["async", "defer"].forEach((n) => {
      t[n] && e.push(`${n}`);
    }), `<script ${e.join(" ")}>${t.body ? t.body : ""}<\/script>`;
  }).join("");
}
class S {
  constructor(t) {
    var e;
    if (this.name = "googleAnalytics", this.dimensions = {}, this.metrics = {}, typeof window < "u" && !(!((e = t?.measurementIds) === null || e === void 0) && e.length))
      throw new Error("at least one measurementId needs to be provided in your configuration");
    Object.assign(this, t);
  }
  _getScripts() {
    return [
      {
        dataAttribute: "google-analytics",
        async: !0,
        src: `https://www.googletagmanager.com/gtag/js?id=${this.measurementIds ? this.measurementIds[0] : ""}`
      }
    ];
  }
  getScriptTags() {
    return A(this._getScripts());
  }
  async init() {
    if (typeof window > "u")
      throw new u("Window is undefined: Cannot add script element.");
    await Promise.all(this._getScripts().map((t) => I(t))), this.injectConfig();
  }
  // we log page views manually, even though ga4 can do so automatically for pages now
  logPageView(t, e = {}) {
    const n = this.buildCustomParams(e), i = Object.assign({ page_title: t || window.location.pathname }, n);
    return window.gtag("event", "page_view", i), !0;
  }
  logEvent(t) {
    let { action: e } = t, n = g(t, ["action"]);
    const i = e || "other", r = this.buildCustomParams(n);
    return window.gtag("event", i, r), !0;
  }
  disable() {
    this.measurementIds && this.measurementIds.forEach((t) => {
      window[`ga-disable-${t}`] = !0;
    });
  }
  enable() {
    this.measurementIds && this.measurementIds.forEach((t) => {
      window[`ga-disable-${t}`] = void 0;
    });
  }
  // injects configs for each measurement id 
  injectConfig() {
    window.dataLayer = window.dataLayer || [], window.gtag = function() {
      window.dataLayer.push(arguments);
    }, window.gtag("js", /* @__PURE__ */ new Date());
    const t = {
      custom_map: this.createDimensionsAndMetricsCustomMap(this.dimensions, this.metrics),
      send_page_view: !1,
      anonymize_ip: !0
      // anonymize ip for each event/page view tracked
    };
    this.measurementIds.forEach((e) => {
      window.gtag("config", e, t);
    });
  }
  buildCustomParams(t) {
    let e, { category: n, label: i } = t;
    return e = this.verifyCustomDimensionAndMetrics(t), n && (e = Object.assign(Object.assign({}, e), { event_category: n })), i && (e = Object.assign(Object.assign({}, e), { event_label: i })), e;
  }
  verifyCustomDimensionAndMetrics(t) {
    const e = this.createDimensionsAndMetricsCustomMap(this.dimensions, this.metrics), n = Object.values(e);
    return Object.keys(t).filter((r) => n.includes(r)).reduce((r, o) => Object.assign(r, { [o]: t[o] }), {});
  }
  createDimensionsAndMetricsCustomMap(t = {}, e = {}) {
    const n = this.createMetricCustomMap(e), i = this.createDimensionCustomMap(t);
    return Object.assign(Object.assign({}, n), i);
  }
  // under the assumption that our metrics come like { timeMetric: 1, otherMetric: 3} where metric_name: index
  createMetricCustomMap(t = {}) {
    return Object.keys(t).map(function(e) {
      return {
        // format of metric<Index>: metric_name
        key: `metric${t[e]}`,
        value: e
      };
    }).filter((e) => e).reduce((e, { key: n, value: i }) => (e[n] = i, e), {});
  }
  // under the assumption that our dimensions come like { someAttribute: 7, datasetId: 6} where dimension_name: index
  createDimensionCustomMap(t = {}) {
    return Object.keys(t).map(function(e) {
      return {
        // format of dimension<Index>: dimension_name
        key: `dimension${t[e]}`,
        value: e
      };
    }).filter((e) => e).reduce((e, { key: n, value: i }) => (e[n] = i, e), {});
  }
}
const C = b`/** @license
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
 */:host{display:block}.consent-panel{position:fixed;display:block;z-index:5000;bottom:0;left:0;width:100%;height:auto;text-align:center}.cookie-consent-popup-container{position:relative;display:block;bottom:0;left:0;width:100%;margin:0;padding-top:1rem;padding-bottom:1rem;transition:transform .5s ease-out 0s;background-color:#333333f2;color:#fff}.button-container{position:static;margin-bottom:1rem;display:flex;justify-content:center;flex-wrap:wrap}.padding-end-1{padding-inline-end:1rem}.link-text{--calcite-ui-text-link: var(--calcite-color-text-inverse);--calcite-ui-brand: var(--calcite-color-text-inverse);--calcite-color-text-link: var(--calcite-color-text-inverse);--calcite-color-brand-underline: var(--calcite-color-text-inverse);--calcite-color-brand: var(--calcite-color-text-inverse)}`;
class x extends w {
  constructor() {
    super(...arguments), this._translations = f({ name: "consent-manager" }), this._loaded = !1, this.consentGranted = y();
  }
  static {
    this.properties = { amazonAppId: 1, amazonAppName: 1, amazonUserPoolID: 1, amazonVersion: 1, firstUseVar: 1, locale: 1, measurementIds: 0, portal: 0, _open: 16, _translations: 16 };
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
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Initialize and return the telemetry instance if consent has been granted */
  // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  // todo import issue
  //async getInstance(): Promise<Telemetry | undefined> {
  async getInstance() {
    if (localStorage.getItem(this.firstUseVar) === "true" || this.portal?.eueiEnabled)
      return await this._init(), this._telemetryInstance;
  }
  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    this._open = localStorage.getItem(this.firstUseVar) === null;
  }
  /** Renders the component. */
  render() {
    return "";
  }
  /**
   * Called once after the component is loaded
   *
   * @returns Promise when complete
   */
  loaded() {
    this.consentGranted.emit({
      granted: localStorage.getItem(this.firstUseVar) === "true"
    });
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  async _init() {
    this._loaded || (this.portal, this.measurementIds?.length > 0 && new S({
      measurementIds: this.measurementIds
    }), this.amazonUserPoolID, this._loaded = !0);
  }
  /** Set the open prop to false when the alert is closed */
  _alertClosed() {
    this._open = !1, localStorage.getItem(this.firstUseVar) !== "true" && localStorage.setItem(this.firstUseVar, "false");
  }
  /**
   * Store the users granting of consent
   *
   * @protected
   */
  _accept() {
    localStorage.setItem(this.firstUseVar, "true"), this.consentGranted.emit({
      granted: !0
    }), this._open = !1;
  }
  static {
    this.styles = C;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("locale") && this.localeWatchHandler();
  }
}
h("consent-manager", x);
export {
  x as ConsentManager
};
