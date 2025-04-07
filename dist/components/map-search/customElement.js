import { c as l } from "../../chunks/runtime.js";
import { l as d } from "../../chunks/loadModules.js";
import { html as p } from "lit";
import { createRef as u, ref as m } from "lit-html/directives/ref.js";
import { LitElement as f } from "@arcgis/lumina";
import { css as y } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const S = y`/** @license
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
 */:host{display:block}.search-widget{width:100%!important;border:1px solid var(--calcite-color-border-input)}`;
class g extends f {
  constructor() {
    super(...arguments), this.popupEnabled = !1, this.resultGraphicEnabled = !1, this._searchElement = u();
  }
  static {
    this.properties = { mapView: 0, popupEnabled: 5, resultGraphicEnabled: 5, searchConfiguration: 0, searchTerm: 1, searchWidget: 0 };
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /**
   * Called each time the searchConfiguration prop is changed.
   *
   * @returns Promise when complete
   */
  async watchSearchConfigurationHandler() {
    this._initSearchWidget();
  }
  /**
   * Called each time the mapView prop is changed.
   *
   * @returns Promise when complete
   */
  async mapViewWatchHandler() {
    await this.mapView.when(() => {
      this._initSearchWidget();
    });
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  loaded() {
    return this._initSearchWidget();
  }
  /** Renders the component. */
  render() {
    return p`<div class="search-widget" ${m(this._searchElement)}></div>`;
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
    const [e, r] = await d([
      "esri/widgets/Search",
      "esri/layers/FeatureLayer"
    ]);
    this.Search = e, this.FeatureLayer = r;
  }
  /**
   * Initialize the search widget
   *
   * @protected
   */
  _initSearchWidget() {
    if (this.mapView && this._searchElement.value && !this.searchWidget) {
      let e = {
        view: this.mapView,
        container: this._searchElement.value,
        searchTerm: this.searchTerm
      };
      this.searchConfiguration && (e = {
        ...this._getSearchConfig(this.searchConfiguration, this.mapView)
      }), this.searchWidget = new this.Search(e), this.searchWidget.popupEnabled = this.popupEnabled, this.searchWidget.resultGraphicEnabled = this.resultGraphicEnabled;
    } else
      this.searchWidget && (this.searchWidget.view = this.mapView);
  }
  /**
   * Initialize the search widget based on user defined configuration
   *
   * @param searchConfiguration search configuration defined by the user
   * @param view the current map view
   * @protected
   */
  _getSearchConfig(e, r) {
    const o = "includeDefaultSources", a = e.sources;
    return a && a?.length > 0 ? (e[o] = !1, a.forEach((t) => {
      if (t.hasOwnProperty("layer")) {
        const i = t, s = i.layer?.id, c = s ? r.map.findLayerById(s) : null, n = i?.layer?.url;
        c ? i.layer = c : n && (i.layer = new this.FeatureLayer(n));
      }
    }), a?.forEach((t) => {
      if (t.hasOwnProperty("locator")) {
        const i = t;
        if (i?.name === "ArcGIS World Geocoding Service") {
          const s = i.outFields || ["Addr_type", "Match_addr", "StAddr", "City"];
          i.outFields = s, i.singleLineFieldName = "SingleLine";
        }
        i.url = i.url, delete i.url;
      }
    })) : e = {
      ...e,
      includeDefaultSources: !0
    }, e;
  }
  static {
    this.styles = S;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("searchConfiguration") && this.watchSearchConfigurationHandler(), e.has("mapView") && this.mapViewWatchHandler();
  }
}
l("map-search", g);
export {
  g as MapSearch
};
