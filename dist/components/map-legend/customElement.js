import { c as i } from "../../chunks/runtime.js";
import { l as t } from "../../chunks/loadModules.js";
import { html as s } from "lit";
import { createRef as n, ref as a } from "lit-html/directives/ref.js";
import { LitElement as r } from "@arcgis/lumina";
import { css as d } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const o = d`/**
 * @license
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
 */:host{display:block}`;
class l extends r {
  constructor() {
    super(...arguments), this._legendElement = n();
  }
  static {
    this.properties = { mapView: 0, legendWidget: 0 };
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  // TODO add doc
  async mapViewWatchHandler() {
    await this.mapView.when(() => {
      this._initLegend(this.mapView);
    });
  }
  // TODO check all load...for async
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    return this._initModules();
  }
  /** Renders the component. */
  render() {
    return s`<div ${a(this._legendElement)}></div>`;
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    this.mapView && await this.mapViewWatchHandler();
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
    const [e] = await t(["esri/widgets/Legend"]);
    this.Legend = e;
  }
  /** Initialize the basemap gallery or reset the current view if it already exists */
  _initLegend(e) {
    e && this.Legend && (this.legendWidget ? this.legendWidget.view = e : this.legendWidget = new this.Legend({
      container: this._legendElement.value,
      respectLayerDefinitionExpression: !0,
      view: e
    }));
  }
  static {
    this.styles = o;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("mapView") && this.mapViewWatchHandler();
  }
}
i("map-legend", l);
export {
  l as MapLegend
};
