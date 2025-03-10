// TODO: [MIGRATION] manually remove this Stencil import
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
import { styles } from './floor-filter.css';

declare global {
  interface DeclareElements {
    'floor-filter': FloorFilter;
  }
}

export class FloorFilter extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** boolean: when true the Floor Filter widget will be available */
  @property() enabled: boolean;

  /**
   * esri/widgets/FloorFilter: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FloorFilter.html
   *
   * FloorFilter instance
   */
  @property() floorFilterWidget: __esri.FloorFilter | undefined;

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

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
   * esri/widgets/FloorFilter: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FloorFilter.html
   *
   * FloorFilter constructor
   */
  protected FloorFilter: typeof import('esri/widgets/FloorFilter');

  /** HTMLElement: The container div for the floor filter widget */
  protected _floorFilterElement = createRef<HTMLDivElement>();

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _facilityHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _levelHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _siteHandle: __esri.WatchHandle;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Watch for changes to the mapView and re-init the floor filter */
  private async mapViewWatchHandler(): Promise<void> {
    await this._initFloorFilter(this.mapView);
  }

  /** Watch for changes to the enabled property and re-init or destroy the floor filter */
  private async enabledWatchHandler(): Promise<void> {
    if (this.enabled) {
      await this._initFloorFilter(this.mapView);
    } else if (!this.enabled) {
      this._destroyWidget();
    }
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

  /** Emitted on demand when the Facility is changed */
  facilityChanged = createEvent<string>();

  /** Emitted on demand when the Level is changed */
  levelChanged = createEvent<string>();

  /** Emitted on demand when the Site is changed */
  siteChanged = createEvent<string>();

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  load(): void {
    void this._initModules();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <div ref={this._floorFilterElement} />;
  }

  /** StencilJS: Called once just after the component is first loaded. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    if (this.mapView && !this.floorFilterWidget) {
      await this._initFloorFilter(this.mapView);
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
    const [FloorFilter, reactiveUtils] = await loadModules([
      'esri/widgets/FloorFilter',
      'esri/core/reactiveUtils'
    ]);
    this.FloorFilter = FloorFilter;
    this.reactiveUtils = reactiveUtils;
  }

  /**
   * Destroy the widget and remove the containing element if it exists
   *
   * @protected
   */
  protected _destroyWidget(): void {
    if (this.floorFilterWidget) {
      this.floorFilterWidget.destroy();
      this.floorFilterWidget = undefined;
    }
    if (this._floorFilterElement.value) {
      this._floorFilterElement.value.remove();
    }
  }

  /**
   * Destroy the widget and remove the containing element then re-create the container element
   *
   * @protected
   */
  protected _initContainer(): void {
    this._destroyWidget();
    if (this._floorFilterElement) {
      (this._floorFilterElement as any).value = document.createElement('div');
    }
  }

  /** Initialize the floor filter or reset the current view if it already exists */
  protected async _initFloorFilter(view: __esri.MapView): Promise<void> {
    const webMap = view?.map as __esri.WebMap;
    await webMap.when(() => {
      if (view && this.enabled && this.FloorFilter && webMap?.floorInfo) {
        this._initContainer();
        this.floorFilterWidget = new this.FloorFilter({
          container: this._floorFilterElement.value,
          view,
        });
        this._facilityHandle?.remove();
        this._facilityHandle = this.reactiveUtils.watch(
          () => this.floorFilterWidget?.facility,
          facility => {
            if (facility) {
              this.facilityChanged.emit(facility);
            }
          },
        );

        this._levelHandle?.remove();
        this._levelHandle = this.reactiveUtils.watch(
          () => this.floorFilterWidget?.level,
          level => {
            if (level) {
              this.levelChanged.emit(level);
            }
          },
        );

        this._siteHandle?.remove();
        this._siteHandle = this.reactiveUtils.watch(
          () => this.floorFilterWidget?.site,
          site => {
            if (site) {
              this.siteChanged.emit(site);
            }
          },
        );
      }
    });
  }

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }

    if (changes.has('enabled')) {
      this.enabledWatchHandler();
    }
  }
}
