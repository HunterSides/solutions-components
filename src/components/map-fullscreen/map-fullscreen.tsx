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
  createEvent,
  h,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './map-fullscreen.css';

declare global {
  interface DeclareElements {
    'map-fullscreen': MapFullscreen;
  }
}

export class MapFullscreen extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Host element access
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** esri/widgets/Fullscreen: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Fullscreen.html */
  @property() fullscreenWidget: __esri.Fullscreen;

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

  /** esri/widgets/Fullscreen: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Fullscreen.html */
  protected Fullscreen: typeof import('esri/widgets/Fullscreen');

  /** HTMLElement: The container div for the Fullscreen widget */
  protected _fullscreenElement = createRef<HTMLDivElement>();

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _fullscreenStateChangeHandle: __esri.WatchHandle;

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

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
  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(async () => {
      await this._initFullscreenWidget();
    });
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the fullscreen widget state has changed */
  fullscreenStateChange = createEvent<string>();

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    await this._initModules();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <div class="fullscreen-widget" ref={this._fullscreenElement} />;
  }

  /**
   * StencilJS: Called just after the component updates.
   * It's never called during the first render().
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  override async updated(): Promise<void> {
    if (!this.hasUpdated) {
      await this._initFullscreenWidget();
    }
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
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
  protected async _initModules(): Promise<void> {
    const [Fullscreen, reactiveUtils] = await loadModules(['esri/widgets/Fullscreen', 'esri/core/reactiveUtils']);
    this.Fullscreen = Fullscreen;
    this.reactiveUtils = reactiveUtils;
  }

  /**
   * Initialize the search widget
   *
   * @protected
   */
  protected async _initFullscreenWidget(): Promise<void> {
    if (this.mapView && this._fullscreenElement.value && !this.fullscreenWidget) {
      this.fullscreenWidget = new this.Fullscreen({
        view: this.mapView,
      });
      await this.fullscreenWidget.when(() => {
        if (this._fullscreenStateChangeHandle) {
          this._fullscreenStateChangeHandle.remove();
        }
        this._fullscreenStateChangeHandle = this.reactiveUtils.watch(
          () => this.fullscreenWidget.viewModel.state,
          state => this.fullscreenStateChange.emit(state),
        );
      });
    } else if (this.fullscreenWidget) {
      this.fullscreenWidget.view = this.mapView;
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
