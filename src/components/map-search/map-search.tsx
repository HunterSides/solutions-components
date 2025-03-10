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
import { ILocatorSourceConfigItem, ISearchConfiguration } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  h,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './map-search.css';

declare global {
  interface DeclareElements {
    'map-search': MapSearch;
  }
}

export class MapSearch extends LitElement {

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

  /** boolean: When true the selected feature popup will be shown when serach result is found */
  @property() popupEnabled = false;

  /** boolean: When true a graphic will be added for the search result */
  @property() resultGraphicEnabled = false;

  /** ISearchConfiguration: Configuration details for the Search widget */
  @property() searchConfiguration: ISearchConfiguration;

  /**
   * string: Text entered by the end user.
   * Used to search against the locator.
   */
  @property() searchTerm: string;

  /** esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html */
  @property() searchWidget: __esri.widgetsSearch;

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

  /** esri/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  protected FeatureLayer: typeof import('esri/layers/FeatureLayer');

  /** esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html */
  protected Search: typeof import('esri/widgets/Search');

  /** HTMLElement: The container div for the search widget */
  protected _searchElement = createRef<HTMLDivElement>();

  /** An array of objects representing the results of search */
  protected _searchResult: any;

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
  private async watchSearchConfigurationHandler(): Promise<void> {
    this._initSearchWidget();
  }

  /**
   * Called each time the mapView prop is changed.
   *
   * @returns Promise when complete
   */

  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(() => {
      this._initSearchWidget();
    });
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    await this._initModules();
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  loaded(): void {
    return this._initSearchWidget();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <div class="search-widget" ref={this._searchElement} />;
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
    const [Search, FeatureLayer] = await loadModules([
      'esri/widgets/Search',
      'esri/layers/FeatureLayer'
    ]);
    this.Search = Search;
    this.FeatureLayer = FeatureLayer;
  }

  /**
   * Initialize the search widget
   *
   * @protected
   */
  protected _initSearchWidget(): void {
    if (this.mapView && this._searchElement.value && !this.searchWidget) {
      let searchOptions: __esri.widgetsSearchProperties = {
        view: this.mapView,
        container: this._searchElement.value,
        searchTerm: this.searchTerm,
      };

      if (this.searchConfiguration) {
        const searchConfiguration = this._getSearchConfig(this.searchConfiguration, this.mapView);
        searchOptions = {
          ...searchConfiguration,
        };
      }
      this.searchWidget = new this.Search(searchOptions);
      this.searchWidget.popupEnabled = this.popupEnabled;
      this.searchWidget.resultGraphicEnabled = this.resultGraphicEnabled;
    } else {
      if (this.searchWidget) {
        this.searchWidget.view = this.mapView;
      }
    }
  }

  /**
   * Initialize the search widget based on user defined configuration
   *
   * @param searchConfiguration search configuration defined by the user
   * @param view the current map view
   * @protected
   */
  protected _getSearchConfig(searchConfiguration: ISearchConfiguration, view: __esri.MapView): ISearchConfiguration {
    const INCLUDE_DEFAULT_SOURCES = 'includeDefaultSources';
    const sources = searchConfiguration.sources;

    if (sources && sources?.length > 0) {
      searchConfiguration[INCLUDE_DEFAULT_SOURCES] = false;

      sources.forEach(source => {
        const isLayerSource = source.hasOwnProperty('layer');
        if (isLayerSource) {
          const layerSource = source as any;
          const layerId = layerSource.layer?.id;
          const layerFromMap = layerId ? view.map.findLayerById(layerId) : null;
          const layerUrl = layerSource?.layer?.url;
          if (layerFromMap as __esri.FeatureLayer) {
            layerSource.layer = layerFromMap as __esri.FeatureLayer;
          } else if (layerUrl) {
            layerSource.layer = new this.FeatureLayer(layerUrl as any);
          }
        }
      });

      sources?.forEach(source => {
        const isLocatorSource = source.hasOwnProperty('locator');
        if (isLocatorSource) {
          const locatorSource = source as ILocatorSourceConfigItem;
          if (locatorSource?.name === 'ArcGIS World Geocoding Service') {
            const outFields = locatorSource.outFields || ['Addr_type', 'Match_addr', 'StAddr', 'City'];
            locatorSource.outFields = outFields;
            locatorSource.singleLineFieldName = 'SingleLine';
          }

          locatorSource.url = locatorSource.url;
          delete locatorSource.url;
        }
      });
    } else {
      searchConfiguration = {
        ...searchConfiguration,
        includeDefaultSources: true,
      };
    }
    return searchConfiguration;
  }

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('searchConfiguration')) {
      this.watchSearchConfigurationHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }
  }
}
