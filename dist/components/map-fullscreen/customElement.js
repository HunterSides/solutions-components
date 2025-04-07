import { c as t } from "../../chunks/runtime.js";
import { l as s } from "../../chunks/loadModules.js";
import { html as l } from "lit";
import { createRef as n, ref as a } from "lit-html/directives/ref.js";
import { LitElement as r, createEvent as c } from "@arcgis/lumina";
import { css as h } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const o = h`/** @license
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
class d extends r {
  constructor() {
    super(...arguments), this._fullscreenElement = n(), this.fullscreenStateChange = c();
  }
  static {
    this.properties = { mapView: 0, fullscreenWidget: 0 };
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /**
   * Called each time the mapView prop is changed.
   *
   * @returns Promise when complete
   */
  async mapViewWatchHandler() {
    await this.mapView.when(async () => {
      await this._initFullscreenWidget();
    });
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules();
  }
  /** Renders the component. */
  render() {
    return l`<div class="fullscreen-widget" ${a(this._fullscreenElement)}></div>`;
  }
  /**
   * Called just after the component updates.
   * It's never called during the first render().
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async updated() {
    this.hasUpdated || await this._initFullscreenWidget();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    await this._initFullscreenWidget();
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
    const [e, i] = await s(["esri/widgets/Fullscreen", "esri/core/reactiveUtils"]);
    this.Fullscreen = e, this.reactiveUtils = i;
  }
  /**
   * Initialize the search widget
   *
   * @protected
   */
  async _initFullscreenWidget() {
    this.mapView && this._fullscreenElement.value && !this.fullscreenWidget ? (this.fullscreenWidget = new this.Fullscreen({
      view: this.mapView
    }), await this.fullscreenWidget.when(() => {
      this._fullscreenStateChangeHandle && this._fullscreenStateChangeHandle.remove(), this._fullscreenStateChangeHandle = this.reactiveUtils.watch(() => this.fullscreenWidget.viewModel.state, (e) => this.fullscreenStateChange.emit(e));
    })) : this.fullscreenWidget && (this.fullscreenWidget.view = this.mapView);
  }
  static {
    this.styles = o;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("mapView") && this.mapViewWatchHandler();
  }
}
t("map-fullscreen", d);
export {
  d as MapFullscreen
};
