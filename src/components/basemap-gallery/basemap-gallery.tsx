/**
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
 */

import { loadModules } from '../../utils/loadModules';
import { IBasemapConfig } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  h,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './basemap-gallery.css';

declare global {
  interface DeclareElements {
    'basemap-gallery': BasemapGallery;
  }
}

export class BasemapGallery extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
  @property() basemapConfig: IBasemapConfig;

  /**
   * esri/widgets/BasemapGallery: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery.html
   *
   * BasemapGallery instance
   */
  @property() basemapWidget: __esri.BasemapGallery;

  /**
   * esri/widgets/BasemapGallery: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery.html
   *
   * BasemapGallery constructor
   */

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //

  //--------------------------------------------------------------------------
  protected BasemapGallery: typeof import('esri/widgets/BasemapGallery');

  /**
   * esri/widgets/BasemapGallery/support/PortalBasemapsSource: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery-support-PortalBasemapsSource.html
   *
   * PortalBasemapsSource constructor
   */
  protected PortalBasemapsSource: typeof import('esri/widgets/BasemapGallery/support/PortalBasemapsSource');

  /** HTMLElement: The container div for the basemap gallery widget */
  protected _basemapElement = createRef<HTMLDivElement>();

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  private async basemapConfigWatchHandler(): Promise<void> {
    if (this.basemapWidget?.source) {
      const portalBasemapsSource = this.basemapWidget?.source as __esri.PortalBasemapsSource;
      portalBasemapsSource.query = this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null;
      await portalBasemapsSource.refresh();
    }
  }

  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(() => {
      void this._initBaseMapGallery(this.mapView);
    });
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  load(): void {
    void this._initModules();
  }

  /** StencilJS: Renders the component. */
  override render(): JsxNode {
    return <div class="display-block" ref={this._basemapElement} />;
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    if (this.mapView) {
      await this.mapViewWatchHandler();
    }
  }

  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  protected async _initModules(): Promise<void> {
    const [BasemapGallery, PortalBasemapsSource] = await loadModules([
      'esri/widgets/BasemapGallery',
      'esri/widgets/BasemapGallery/support/PortalBasemapsSource'
    ]);
    this.BasemapGallery = BasemapGallery;
    this.PortalBasemapsSource = PortalBasemapsSource;
  }

  /**
   * Initialize the basemap gallery or reset the current view if it already exists
   *
   * @protected
   */
  protected async _initBaseMapGallery(view: __esri.MapView): Promise<void> {
    if (this.BasemapGallery) {
      const source = new this.PortalBasemapsSource({
        query: this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null,
        filterFunction: this.basemapConfig
          ? (basemap: __esri.Basemap) => {
              return basemap?.portalItem?.id ?
                !this.basemapConfig.basemapIdsToFilter.includes(basemap?.portalItem?.id) : true;
            }
          : () => true,
      });
      await source.refresh();

      // Don't destroy and re-create this widget as it leads to a duplication
      // of the basemaps listed
      if (!this.basemapWidget) {
        this.basemapWidget = new this.BasemapGallery({
          container: this._basemapElement.value,
          view,
          source,
        });
      } else {
        this.basemapWidget.view = view;
        this.basemapWidget.source = source;
      }
    }
  }

  static override styles = styles;

  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('basemapConfig')) {
      this.basemapConfigWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }
  }
}
