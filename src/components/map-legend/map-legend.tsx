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
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  h,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './map-legend.css';

declare global {
  interface DeclareElements {
    'map-legend': MapLegend;
  }
}

export class MapLegend extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /**
   * esri/widgets/Legend: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Legend.html
   *
   * Legend instance
   */
  @property() legendWidget: __esri.Legend;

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

  /**
   * esri/widgets/Legend: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Legend.html
   *
   * Legend constructor
   */
  protected Legend: typeof import('esri/widgets/Legend');

  /** HTMLElement: The container div for the legend widget */
  protected _legendElement = createRef<HTMLDivElement>();

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  // TODO add doc
  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(() => {
      this._initLegend(this.mapView);
    });
  }

  // TODO remove StencilJS
  // TODO check all load...for async
  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    return this._initModules();
  }

  /** StencilJS: Renders the component. */
  override render(): JsxNode {
    return <div ref={this._legendElement} />;
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    if (this.mapView) {
      await this.mapViewWatchHandler();
    }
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
  protected async _initModules(): Promise<void> {
    const [Legend] = await loadModules(['esri/widgets/Legend']);
    this.Legend = Legend;
  }

  /** Initialize the basemap gallery or reset the current view if it already exists */
  protected _initLegend(view: __esri.MapView): void {
    if (view && this.Legend) {
      if (!this.legendWidget) {
        this.legendWidget = new this.Legend({
          container: this._legendElement.value,
          respectLayerDefinitionExpression: true,
          view,
        });
      } else {
        this.legendWidget.view = view;
      }
    }
  }

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }
  }
}
