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

import { getAllFeatureLayers, getFeatureLayerView, getMapLayerHash } from '../../utils/mapViewUtils';
import type T9nStrings from './assets/t9n/messages.en.json';
import { formatNumber } from '../../utils/languageUtil';
import { loadModules } from 'esri-loader';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './layer-list.css';

declare global {
  interface DeclareElements {
    'layer-list': LayerList;
  }
}

export interface ILayerItemsHash {
  [key: string]: ILayerDetailsHash;
}
interface ILayerDetailsHash {
  name: string;
  formattedFeatureCount: string;
  supportsUpdate: boolean;
  supportsAdd: boolean;
}

export class LayerList extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** string[]: If passed will show only these layers in the list if they are present in map and are editable */
  @property() layers: string[];

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** boolean: if true display's feature count for each layer */
  @property() showFeatureCount?: boolean = true;

  /** boolean: If true display's arrow icon on each layer item */
  @property() showNextIcon?: boolean = false;

  /** boolean: If true will consider the FeatureFilter applied on the layerview */
  @property() applyLayerViewFilter?: boolean = false;

  /** boolean: when true the features count from map view extent will shown */
  @property() filterByMapExtent = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true will display message no layers found */
  @state() _noLayersToDisplay = false;

  /** string[]: list of layer ids from the map which will be listed */
  @state() _mapLayerIds: string[] = [];

  /** boolean: When true display the loading indicator */
  @state() _isLoading = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({ name: "layer-list" });

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** ILayerItemHash: id/name lookup */
  protected _layerItemsHash: ILayerItemsHash;

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** __esri.Handle: Handle for filter by map extent */
  protected _filterByMapExtentHandle: __esri.Handle;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Watch for filterByMapExtent change and update the layer list */
  private filterByMapExtentWatchHandler(enabled: boolean): void {
    if (enabled) {
      this.initializeMapExtentFilter();
    } else if (this._filterByMapExtentHandle) {
      this._filterByMapExtentHandle.remove();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Refresh the layer list which will fetch the latest layer count and update the list
   *
   * @returns Promise that resolves when the operation is complete
   */
  @method()
  async refresh(): Promise<void> {
    await this.setLayers();
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when feature layer clicked with details layerId and layerName */
  layerSelect = createEvent<{ layerId: string; layerName: string }>();

  /**
   * Emitted on demand when list of layers to be listed are created.
   * When empty array received in this event means no valid layers are found to be listed
   */
  layersListLoaded = createEvent<string[]>();

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    await this.initModules();
    // /await this._getTranslations();
    if (this.filterByMapExtent) {
      this.initializeMapExtentFilter();
    }
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    await this.setLayers();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <>
        {this._isLoading && <calcite-loader label="" scale="m" />}
        {!this._isLoading && this.mapView && this._noLayersToDisplay && (
          <calcite-notice class="error-msg" icon="layers-reference" kind="danger" open>
            <div slot="title">{this._translations.error}</div>
            <div slot="message">{this._translations.noLayerToDisplayErrorMsg}</div>
          </calcite-notice>
        )}
        {!this._isLoading && this.mapView && (
          <calcite-list label="" selectionAppearance="border" selectionMode="none">
            {this.renderLayerList()}
          </calcite-list>
        )}
      </>
    );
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
  protected async initModules(): Promise<void> {
    const [reactiveUtils] = await loadModules(['esri/core/reactiveUtils']);
    this.reactiveUtils = reactiveUtils;
  }

  /**
   * Updates the layer list based on map view extent
   *
   * @protected
   */
  protected initializeMapExtentFilter(): void {
    this._filterByMapExtentHandle = this.reactiveUtils.when(
      () => this.mapView.stationary,
      () => {
        void this.setLayers();
      },
      {
        initial: true,
      },
    );
  }

  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  private async setLayers(): Promise<void> {
    if (this.mapView) {
      this._isLoading = true;
      await this.initLayerHash();
      this._isLoading = false;
    }
  }

  /**
   * Create a layer hash for layer name display
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  protected async initLayerHash(): Promise<void> {
    const def = [];
    this._layerItemsHash = (await getMapLayerHash(this.mapView, true)) as ILayerItemsHash;
    const allMapLayers = await getAllFeatureLayers(this.mapView);
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    for (const eachLayer of allMapLayers as __esri.FeatureLayer[]) {
      if (eachLayer?.type === 'feature') {
        if (this.showFeatureCount) {
          const q: any = eachLayer.createQuery();
          //if layer has definitionExpression append it to the where clause
          if (eachLayer?.definitionExpression) {
            q.where = q.where + ' AND ' + eachLayer.definitionExpression;
          }
          if (this.applyLayerViewFilter) {
            const featureLayerView = await getFeatureLayerView(this.mapView, eachLayer.id);
            if (featureLayerView?.filter?.where) {
              q.where = q.where ? q.where + ' AND ' + featureLayerView.filter.where : featureLayerView.filter.where;
            }
          }
          q.geometry = this.filterByMapExtent ? this.mapView.extent : null;
          const result = eachLayer.queryFeatureCount(q);
          def.push(result);
          void result.then(async resCount => {
            const formattedCount = !isNaN(resCount)
              ? await formatNumber(resCount, {
                  places: 0,
                  api: 4,
                  type: 'decimal',
                })
              : '';
            this._layerItemsHash[eachLayer.id].formattedFeatureCount = formattedCount;
          });
        }
      }
    }
    await Promise.all(def).then(
      () => {
        const editableLayerIds = this.getLayersToBeShownInList(this._layerItemsHash);
        this._mapLayerIds = editableLayerIds.reverse();
        this.handleNoLayersToDisplay();
      },
      () => {
        this._mapLayerIds = [];
        this.handleNoLayersToDisplay();
      },
    );
  }

  /** Set no layers to display state and emit event */
  protected handleNoLayersToDisplay(): void {
    this._noLayersToDisplay = !(this._mapLayerIds.length > 0);
    this.layersListLoaded.emit(this._mapLayerIds);
  }

  /**
   * Returns the ids of configured layers that needs to be shown in the list
   *
   * @param hash each layer item details
   * @returns array of layer ids
   */
  protected getLayersToBeShownInList(hash: ILayerItemsHash): string[] {
    const configuredLayers = this.layers?.length > 0 ? this.layers : [];
    return Object.keys(hash).reduce((prev, cur) => {
      if (configuredLayers.indexOf(cur) > -1) {
        prev.push(cur);
      }
      return prev;
    }, [] as string[]);
  }

  /**
   * Render feature layer list
   *
   * @returns layer list
   * @protected
   */
  protected renderLayerList(): JsxNode[] | undefined {
    return this._mapLayerIds.length > 0 ? (
      this._mapLayerIds.reduce((prev, layerId) => {
        if (this._layerItemsHash[layerId]) {
          const li: any = this.getLayerListItem(layerId);
          if (li) {
            prev.push(li);
          }
        }
        return prev;
      }, [] as any[])
    ) : undefined;
  }

  /**
   * Get each item
   *
   * @param layerId Layer id
   * @returns individual item
   * @protected
   */
  protected getLayerListItem(layerId: string): JsxNode {
    const layerName = this._layerItemsHash[layerId].name;
    const featureCount = this._layerItemsHash[layerId].formattedFeatureCount;
    return (
      <calcite-list-item
        oncalciteListItemSelect={() => {
          this.onLayerItemSelected(layerId);
        }}
      >
        {/* --TODO ellipsis--*/}
        <div class="layer-name" slot="content-start">
          {layerName}
        </div>
        {this.showFeatureCount && featureCount !== undefined && featureCount !== '' && (
          <div class="feature-count" slot="content-end">
            {'(' + featureCount + ')'}
          </div>
        )}
        {this.showNextIcon && <calcite-icon flipRtl icon="chevron-right" scale="s" slot="content-end" />}
      </calcite-list-item>
    );
  }

  /**
   * On click of layer list item emit the event along with the selected layerId and layerName
   *
   * @param layerId Layer id
   * @protected
   */
  protected onLayerItemSelected(layerId: string): void {
    this.layerSelect.emit({ layerId, layerName: this._layerItemsHash[layerId].name });
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof LayerList_T9n;
  // }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('filterByMapExtent') && (this.hasUpdated || this.filterByMapExtent !== false)) {
      this.filterByMapExtentWatchHandler(this.filterByMapExtent);
    }
  }
}
