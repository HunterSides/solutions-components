import { c as s } from "../../chunks/runtime.js";
import { l as r } from "../../chunks/loadModules.js";
import { html as o } from "lit";
import { createRef as a, ref as n } from "lit-html/directives/ref.js";
import { LitElement as h, createEvent as l } from "@arcgis/lumina";
import { css as d } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const c = d`/** @license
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
class f extends h {
  constructor() {
    super(...arguments), this._floorFilterElement = a(), this.facilityChanged = l(), this.levelChanged = l(), this.siteChanged = l();
  }
  static {
    this.properties = { enabled: 5, floorFilterWidget: 0, mapView: 0 };
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Watch for changes to the mapView and re-init the floor filter */
  async mapViewWatchHandler() {
    await this._initFloorFilter(this.mapView);
  }
  /** Watch for changes to the enabled property and re-init or destroy the floor filter */
  async enabledWatchHandler() {
    this.enabled ? await this._initFloorFilter(this.mapView) : this.enabled || this._destroyWidget();
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
    this._initModules();
  }
  /** Renders the component. */
  render() {
    return o`<div ${n(this._floorFilterElement)}></div>`;
  }
  /** Called once just after the component is first loaded. */
  /** TODO This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    this.mapView && !this.floorFilterWidget && await this._initFloorFilter(this.mapView);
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
    const [e, t] = await r([
      "esri/widgets/FloorFilter",
      "esri/core/reactiveUtils"
    ]);
    this.FloorFilter = e, this.reactiveUtils = t;
  }
  /**
   * Destroy the widget and remove the containing element if it exists
   *
   * @protected
   */
  _destroyWidget() {
    this.floorFilterWidget && (this.floorFilterWidget.destroy(), this.floorFilterWidget = void 0), this._floorFilterElement.value && this._floorFilterElement.value.remove();
  }
  /**
   * Destroy the widget and remove the containing element then re-create the container element
   *
   * @protected
   */
  _initContainer() {
    this._destroyWidget(), this._floorFilterElement && (this._floorFilterElement.value = document.createElement("div"));
  }
  /** Initialize the floor filter or reset the current view if it already exists */
  async _initFloorFilter(e) {
    const t = e?.map;
    t && await t.when(() => {
      e && this.enabled && this.FloorFilter && t?.floorInfo && (this._initContainer(), this.floorFilterWidget = new this.FloorFilter({
        container: this._floorFilterElement.value,
        view: e
      }), this._facilityHandle?.remove(), this._facilityHandle = this.reactiveUtils.watch(() => this.floorFilterWidget?.facility, (i) => {
        i && this.facilityChanged.emit(i);
      }), this._levelHandle?.remove(), this._levelHandle = this.reactiveUtils.watch(() => this.floorFilterWidget?.level, (i) => {
        i && this.levelChanged.emit(i);
      }), this._siteHandle?.remove(), this._siteHandle = this.reactiveUtils.watch(() => this.floorFilterWidget?.site, (i) => {
        i && this.siteChanged.emit(i);
      }));
    });
  }
  static {
    this.styles = c;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("mapView") && this.mapViewWatchHandler(), e.has("enabled") && this.enabledWatchHandler();
  }
}
s("floor-filter", f);
export {
  f as FloorFilter
};
