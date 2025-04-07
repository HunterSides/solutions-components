import { c as i } from "../../chunks/runtime.js";
import { l as t } from "../../chunks/loadModules.js";
import { html as r } from "lit";
import { createRef as o, ref as p } from "lit-html/directives/ref.js";
import { LitElement as l } from "@arcgis/lumina";
import { css as n } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const m = n`/** @license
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
 */.display-block{display:block}`;
class c extends l {
  constructor() {
    super(...arguments), this._basemapElement = o();
  }
  static {
    this.properties = { mapView: 0, basemapConfig: 0, basemapWidget: 0 };
  }
  static {
    this.styles = m;
  }
  willUpdate(e) {
    e.has("basemapConfig") && this.basemapConfigWatchHandler(), e.has("mapView") && this.mapViewWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  async basemapConfigWatchHandler() {
    if (this.basemapWidget?.source) {
      const e = this.basemapWidget?.source;
      e.query = this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null, await e.refresh();
    }
  }
  async mapViewWatchHandler() {
    await this.mapView.when(() => {
      this._initBaseMapGallery(this.mapView);
    });
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
    this._initModules();
  }
  /** Renders the component. */
  render() {
    return r`<div class="display-block" ${p(this._basemapElement)}></div>`;
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  loaded() {
    this.mapView && this.mapViewWatchHandler();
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
    const [e, a] = await t([
      "esri/widgets/BasemapGallery",
      "esri/widgets/BasemapGallery/support/PortalBasemapsSource"
    ]);
    this.BasemapGallery = e, this.PortalBasemapsSource = a;
  }
  /**
   * Initialize the basemap gallery or reset the current view if it already exists
   *
   * @protected
   */
  async _initBaseMapGallery(e) {
    if (this.BasemapGallery) {
      const a = new this.PortalBasemapsSource({
        query: this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null,
        filterFunction: this.basemapConfig ? (s) => s?.portalItem?.id ? !this.basemapConfig.basemapIdsToFilter.includes(s?.portalItem?.id) : !0 : () => !0
      });
      await a.refresh(), this.basemapWidget ? (this.basemapWidget.view = e, this.basemapWidget.source = a) : this.basemapWidget = new this.BasemapGallery({
        container: this._basemapElement.value,
        view: e,
        source: a
      });
    }
  }
}
i("basemap-gallery", c);
export {
  c as BasemapGallery
};
