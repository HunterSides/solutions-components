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
import { getFeatureLayerView, goToSelection } from '../../utils/mapViewUtils';
import { getQueryGeoms, queryFeaturesByGeometry, queryObjectIds } from '../../utils/queryUtils';
import { DistanceUnit, EWorkflowType, ILocatorSourceConfigItem, ISearchConfiguration, ISelectionSet } from '../../utils/interfaces';
//import state from '../../utils/publicNotificationStore';
import type T9nStrings from './assets/t9n/messages.en.json';
//import { getComponentClosestLanguage, getLocaleComponentStrings } from '../../utils/locale';
import { getComponentClosestLanguage } from '../../utils/locale';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  noShadowRoot,
  state,
  useContextProvider,
  useContextConsumer,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './map-select-tools.css';
import type { MapDrawTools } from '../map-draw-tools/map-draw-tools';
import type { BufferTools } from '../buffer-tools/buffer-tools';
import { managedLayersContext } from '../../utils/publicNotificationContext';

declare global {
  interface DeclareElements {
    'map-select-tools': MapSelectTools;
  }
}

export class MapSelectTools extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    console.log("MST")
    super();
    this.listenOn<CustomEvent>(window, 'searchConfigurationChange', this.searchConfigurationChangeChanged);
    this.listenOn<CustomEvent>(window, 'distanceChanged', this.distanceChanged);
    this.listenOn<CustomEvent>(window, 'unitChanged', this.unitChanged);

    this._managedLayersProvider = useContextProvider({context: managedLayersContext});
    this._managedLayersProvider.setValue(["MST"])
    this._managedLayersProvider.updateObservers();

    this._c = useContextConsumer({context: managedLayersContext, subscribe: true});

    this._c.value && this._managedLayersProvider.setValue([...Array(this._c.value), "MST"])
  }

@state() _managedLayersProvider: any;

@state() _c;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('geometries') && (this.hasUpdated || this.geometries?.length > 0)) {
      this.watchGeometriesHandler(this.geometries, changes.get('geometries'));
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler(this.mapView, changes.get('mapView'));
    }

    if (changes.has('searchConfiguration')) {
      this.watchSearchConfigurationHandler(this.searchConfiguration, changes.get('searchConfiguration'));
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string | number[] |  object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
  @property() bufferColor: any = [227, 139, 79, 0.8];

  /** string | number[] | object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
  @property() bufferOutlineColor: any = [255, 255, 255];

  /** boolean: When true the user can define a name for each notification list */
  @property() customLabelEnabled: boolean;

  /**
   * string[]: Optional list of enabled layer ids
   *  If empty all layers will be available
   */
  @property() enabledLayerIds: string[] = [];

  /** boolean: When true users will be allowed to optionally use features from a layer as the selection geometry */
  @property() enableLayerFeatures = true;

  /** boolean: When true the use features from a layer options will be enabled when the component loads */
  @property() enableLayerFeaturesOnLoad = false;

  /** boolean: When true users will be allowed to optionally create a buffer around the selection geometry */
  @property() enableSearchDistance = true;

  /** boolean: When true the serach distance options will be enabled when the component loads */
  @property() enableSearchDistanceOnLoad = false;

  /** boolean: When true sketch tools will be provided to allow users to draw a selection geometry */
  @property() enableSketchTools = true;

  /** number: The default value to show for the buffer distance */
  @property() defaultBufferDistance: number;

  /** number: The default value to show for the buffer unit */
  @property() defaultBufferUnit: DistanceUnit;

  /** esri/geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry.html */
  @property() geometries: __esri.Geometry[] = [];

  /** boolean: When true a new label is not generated for the stored selection set */
  @property() isUpdate = false;

  /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
  @property() layerViews: __esri.FeatureLayerView[] = [];

  /** string: The current user locale. */
  @property() locale: string;

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /**
   * string: The value to show for no results
   * when left empty the default text "0 selected features from {layerTitle}" will be shown
   */
  @property() noResultText: string;

  /** ISearchConfiguration: Configuration details for the Search widget */
  @property() searchConfiguration: ISearchConfiguration;

  /** utils/interfaces/ISelectionSet: Used to store key details about any selections that have been made. */
  @property({ reflect: false }) selectionSet: ISelectionSet;

  /**
   * string[]: List of layer ids that should be shown as potential selection layers
   * when skectching with "Use layer features" option
   */
  @property() selectionLayerIds: string[] = [];

  /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
  @property() selectLayerView: __esri.FeatureLayerView | undefined;

  /** esri/symbols/SimpleLineSymbol | JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html */
  @property() sketchLineSymbol: __esri.SimpleLineSymbol;

  /** esri/symbols/SimpleMarkerSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html */
  @property() sketchPointSymbol: __esri.SimpleMarkerSymbol;

  /** esri/symbols/SimpleFillSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html */
  @property() sketchPolygonSymbol: __esri.SimpleFillSymbol;

  /** boolean: when true buffer tools controls are enabled */
  @property() searchDistanceEnabled = false;

  /** boolean: when true drawn graphics will be used to select features */
  @property() useLayerFeaturesEnabled = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** number: The number of selected features */
  @state() _numSelected = 0;

  /**
   * string: Text entered by the end user.
   * Used to search against the locator.
   */
  @state() _searchTerm: string;

  /** boolean: When true a loading indicator will be shown in place of the number of selected features */
  @state() _selectionLoading = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "map-select-tools"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** esri/request: https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html */
  protected _esriRequest: typeof import('esri/request');

  /** esri/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  protected FeatureLayer: typeof import('esri/layers/FeatureLayer');

  /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  protected Graphic: typeof import('esri/Graphic');

  /** esri/layers/GraphicsLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html */
  protected GraphicsLayer: typeof import('esri/layers/GraphicsLayer');

  /** esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html */
  protected Search: typeof import('esri/widgets/Search');

  /** esri/geometry/geometryEngine: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-geometryEngine.html */
  protected _geometryEngine: __esri.geometryEngine;

  /** esri/geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry.html */
  protected _bufferGeometry: __esri.Geometry;

  /** esri/layers/GraphicsLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html */
  protected _bufferGraphicsLayer: __esri.GraphicsLayer;

  /** HTMLBufferToolsElement: The container div for the buffer tools */
  protected _bufferTools = createRef<BufferTools['el']>();

  /** number: The current buffer distance */
  protected _distance: number | undefined;

  /** HTMLMapDrawToolsElement: The container div for the sketch widget */
  protected _drawTools = createRef<MapDrawTools['el']>();

  /** CustomEvent: Used to prevent default behavior of layer selection change */
  protected _labelName = createRef<HTMLCalciteInputElement>();

  /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
  protected _selectLayers: __esri.FeatureLayerView[];

  /** HTMLElement: The container div for the search widget */
  protected _searchElement = createRef<HTMLDivElement>();

  /** An array of objects representing the results of search */
  protected _searchResult: any;

  /** esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html */
  protected _searchWidget: __esri.widgetsSearch;

  /** number[]: the oids of the selected features */
  protected _selectedIds: number[] = [];

  /** string: A label to help uniquely identify the selection set */
  protected _selectionLabel = '';

  /**
   * number[]: When empty or undefined the geometries will be used for selection
   *          When it has values they will be used directly when no buffer is provided
   *          see https://github.com/Esri/solutions-components/issues/148
   */
  protected _skipGeomOIDs: number[] | undefined;

  /**
   * esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html
   * Added to support https://github.com/Esri/solutions-components/issues/208
   */
  protected _sketchGraphic: __esri.Graphic | undefined;

  /** esri/Graphic[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  protected _graphics: __esri.Graphic[] = [];

  /** string: The current buffer unit */
  protected _unit: string | undefined;

  /** EWorkflowType: The current workflow type "SEARCH" | "SELECT" | "SKETCH" */
  protected _workflowType: EWorkflowType;

  /** {<layer id>: Graphic[]}: Collection of graphics returned from queries to the layer */
  protected _featuresCollection: { [key: string]: __esri.Graphic[] } = {};

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /**
   * Called each time the geometries prop is changed.
   *
   * @returns Promise when complete
   */
  private async watchGeometriesHandler(newValue: __esri.Geometry[], oldValue?: __esri.Geometry[]): Promise<void> {
    if (newValue !== oldValue) {
      const isEmpty = newValue.length === 0;
      await this._clearResults(isEmpty, isEmpty);
      if (newValue.length > 0) {
        return this._highlightWithOIDsOrGeoms();
      }
    }
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Called each time the mapView prop is changed. */
  private async mapViewWatchHandler(v: __esri.MapView, oldV?: __esri.MapView): Promise<void> {
    if (v && v !== oldV) {
      await this._init();
    }
  }

  /**
   * Called each time the searchConfiguration prop is changed.
   *
   * @returns Promise when complete
   */
  private async watchSearchConfigurationHandler(newValue: ISearchConfiguration, oldValue?: ISearchConfiguration): Promise<void> {
    if (JSON.stringify(newValue) !== JSON.stringify(oldValue)) {
      await this._initSearchWidget();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Clear any selection results
   *
   * @returns Promise when the results have been cleared
   */
  @method()
  async clearSelection(): Promise<void> {
    return this._clearResults(true, true);
  }

  /**
   * Get the new selection set
   *
   * @returns Promise with the new selection set
   */
  @method()
  async getSelection(): Promise<ISelectionSet> {
    // Allow any non whitespace
    if (!/\S+/gm.test(this._selectionLabel)) {
      await this._updateLabel();
    }
    return {
      id: this.isUpdate ? this.selectionSet.id : Date.now(),
      searchResult: this._searchResult,
      buffer: this._bufferGeometry,
      distance: this._bufferTools.value?.distance,
      download: true,
      unit: this._bufferTools.value?.unit,
      label: this._selectionLabel,
      selectedIds: this._selectedIds,
      layerView: this.selectLayerView,
      geometries: this.geometries,
      graphics: this._graphics,
      selectLayers: this.layerViews,
      skipGeomOIDs: this._skipGeomOIDs,
      searchDistanceEnabled: this.searchDistanceEnabled,
      workflowType: this._workflowType,
      useLayerFeaturesEnabled: this.useLayerFeaturesEnabled,
      sketchGraphic: this._sketchGraphic,
    } as ISelectionSet;
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the selection set changes. */
  selectionSetChange = createEvent<number>();

  /** Handle changes to the search configuration */
  private searchConfigurationChangeChanged(event: CustomEvent): void {
    this.searchConfiguration = event.detail;
  }

  /** Handle changes to the buffer distance value */
  private async distanceChanged(event: CustomEvent): Promise<void> {
    await this._distanceChanged(event.detail);
  }

  /** Handle changes to the buffer unit */
  private async unitChanged(event: CustomEvent): Promise<void> {
    if (event.detail.newValue !== event.detail.oldValue) {
      this._unit = event.detail.newValue;
      await this._updateLabel();
    }
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    //await this._getTranslations();
    await this._initModules();
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    await this._init();
  }

  /** Renders the component. */
  override render(): JsxNode {
    console.log(`MST consumer: ${this._c.value}`)
    console.log(`MST provider: ${this._managedLayersProvider.value}`)
    const mapToolsClass = this.enableSketchTools ? '' : 'display-none';
    const mapToolsContainerClass = this.enableSketchTools ? 'padding-top-1' : '';
    return (
      <>
        {this._getMapLayerPicker()}
        <div class="border-bottom" />
        <div class="padding-top-sides-1">
          <div class="search-widget" ref={this._searchElement} />
          <div class={mapToolsContainerClass}>
            <map-draw-tools
              active={true}
              class={mapToolsClass}
              editGraphicsEnabled={!this.useLayerFeaturesEnabled}
              graphics={this._graphics}
              locale={this.locale}
              mapView={this.mapView}
              onsketchGraphicsChange={evt => void this._sketchGraphicsChanged(evt)}
              pointSymbol={this.sketchPointSymbol}
              polygonSymbol={this.sketchPolygonSymbol}
              polylineSymbol={this.sketchLineSymbol}
              ref={this._drawTools}
            />
          </div>
          {this.enableSearchDistance ? this._getBufferOptions() : undefined}
          {this.enableLayerFeatures ? this._getUseLayerFeaturesOptions() : undefined}
          {this._getNumSelected()}
        </div>
        <div class="border-bottom" />
        {this._getNameInput()}
      </>
    );
  }

  /** Renders the buffer tools component. */
  protected _getBufferOptions(): JsxNode {
    if (this.enableSearchDistanceOnLoad) {
      this.searchDistanceEnabled = true;
      this.enableSearchDistanceOnLoad = false;
    }
    const showBufferToolsClass = this.searchDistanceEnabled ? 'search-distance' : 'div-not-visible';
    const bufferDistance = typeof this.selectionSet?.distance === 'number' ?
      this.selectionSet.distance : this.defaultBufferDistance;
    return (
      <div>
        <div class="padding-top-1 display-flex">
          <calcite-label
            class="label-margin-0 w-100"
            layout="inline-space-between"
          >
            <div class="tooltip-container">
              {this._translations.searchDistance}
              <calcite-icon
                class="padding-start-1-2 icon"
                flipRtl={!(this.locale?.toLowerCase() === 'he')}
                icon="question"
                id="search-distance-icon"
                scale="s"
              />
            </div>
          </calcite-label>
          <calcite-popover
            closable={true}
            label=""
            overlayPositioning="fixed"
            referenceElement="search-distance-icon"
          >
            <span class="tooltip-message">
              {this._translations.useSearchDistanceTootip}
            </span>
          </calcite-popover>
          <calcite-switch
            checked={this.searchDistanceEnabled}
            oncalciteSwitchChange={() => (this.searchDistanceEnabled = !this.searchDistanceEnabled)}
          />
        </div>
        <div class={showBufferToolsClass}>
          <buffer-tools
            disabled={!this.searchDistanceEnabled}
            distance={bufferDistance}
            geometries={this.geometries}
            locale={this.locale}
            onbufferComplete={evt => void this._bufferComplete(evt)}
            ref={this._bufferTools}
            unit={this.selectionSet?.unit || this.defaultBufferUnit}
          />
        </div>
      </div>
    );
  }

  /** Renders the map layer picker component. */
  protected _getUseLayerFeaturesOptions(): JsxNode {
    if (this.enableLayerFeaturesOnLoad) {
      this.useLayerFeaturesEnabled = true;
      this.enableLayerFeaturesOnLoad = false;
    }
    const useLayerFeaturesClass = this.useLayerFeaturesEnabled ? 'div-visible' : 'div-not-visible';
    return (
      <div>
        <div class="padding-top-1 display-flex">
          <calcite-label class="label-margin-0 w-100" layout="inline-space-between">
            <div class="tooltip-container">
              {this._translations.useLayerFeatures}
              <calcite-icon class="padding-start-1-2 icon" flipRtl={!(this.locale?.toLowerCase() === 'he')} icon="question" id="use-layer-features-icon" scale="s" />
            </div>
          </calcite-label>
          <calcite-popover closable={true} label="" overlayPositioning="fixed" referenceElement="use-layer-features-icon">
            <span class="tooltip-message">{this._translations.useLayerFeaturesTooltip}</span>
          </calcite-popover>
          <calcite-switch
            checked={this.useLayerFeaturesEnabled}
            oncalciteSwitchChange={() => {
              this._useLayerFeaturesEnabledChanged();
            }}
          />
        </div>
        <div class={useLayerFeaturesClass + ' padding-top-1'}>
          <map-layer-picker
            enabledLayerIds={this.selectionLayerIds}
            locale={this.locale}
            mapView={this.mapView}
            onlayerSelectionChange={evt => {
              void this._layerSelectionChange(evt);
            }}
            selectedIds={this.layerViews.map(l => l.layer.id)}
            showTables={false}
          />
        </div>
      </div>
    );
  }

  /** Renders the number of selected features */
  protected _getNumSelected(): JsxNode {
    const locale = getComponentClosestLanguage(this.el);
    const selectionLoading = locale && locale === 'en' ? `${this._translations.selectionLoading}...` : this._translations.selectionLoading;
    return (
      <div class="padding-top-1 padding-bottom-1" style={{ 'align-items': 'end', 'display': 'flex' }}>
        {this._selectionLoading ? (
          <div>
            <calcite-loader
              class="info-blue"
              inline={true}
              label={selectionLoading || ""}
              scale="m"
              type="indeterminate"
            />
          </div>
        ) : (
          <calcite-icon class="info-blue padding-end-1-2" icon="feature-layer" scale="s" />
        )}
        <calcite-input-message class="info-blue" scale="m">
          {this._selectionLoading
            ? selectionLoading
            : this.noResultText && this._numSelected === 0
              ? this.noResultText
              : (this._translations.selectedFeatures || "").replace('{{n}}', this._numSelected.toString())}
        </calcite-input-message>
      </div>
    );
  }

  /** Renders the custom label input */
  protected _getNameInput(): JsxNode {
    const nameLabelClass = this.customLabelEnabled ? '' : 'display-none';
    return (
      <div class={'padding-sides-1 padding-top-1 ' + nameLabelClass}>
        <calcite-label class="font-bold">
          {this._translations.listName}
          <calcite-input
            onInput={() => {
              this._selectionLabel = this._labelName.value ? this._labelName.value.value : "";
            }}
            placeholder={this._translations.listNamePlaceholder}
            ref={this._labelName}
            value={this._selectionLabel || ''}
          />
        </calcite-label>
      </div>
    );
  }

  /**
   * Create the UI element that will expose the addressee layers
   *
   * @returns addressee layer list node
   * @protected
   */
  protected _getMapLayerPicker(): JsxNode {
    const id = this.selectionSet?.layerView?.layer.id;
    return (
      <div class="display-flex padding-sides-1 padding-bottom-1">
        <calcite-label class="font-bold width-full label-margin-0">
          {this._translations.inputLayer}
          <map-layer-picker
            enabledLayerIds={this.enabledLayerIds}
            locale={this.locale}
            mapView={this.mapView}
            onlayerSelectionChange={evt => void this._inputLayerSelectionChange(evt)}
            selectedIds={this.selectLayerView ?
              [this.selectLayerView.layer.id] : this.selectionSet && id !== undefined ? [id] : []}
            showTables={false}
          />
        </calcite-label>
      </div>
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
  protected async _initModules(): Promise<void> {
    const [esriRequest, GraphicsLayer, Graphic, Search, geometryEngine, FeatureLayer] = await loadModules([
      'esri/request',
      'esri/layers/GraphicsLayer',
      'esri/Graphic',
      'esri/widgets/Search',
      'esri/geometry/geometryEngine',
      'esri/layers/FeatureLayer',
    ]);
    this._esriRequest = esriRequest;
    this.GraphicsLayer = GraphicsLayer;
    this.Graphic = Graphic;
    this.Search = Search;
    this._geometryEngine = geometryEngine;
    this.FeatureLayer = FeatureLayer;
  }

  /**
   * Initialize the graphics layer, selection set, and search widget
   *
   * @returns Promise when the operation has completed
   */
  protected async _init(): Promise<void> {
    this._initGraphicsLayer();
    await this._initSelectionSet();
    await this._initSearchWidget();
  }

  /**
   * Initialize the state of the component with any stored values in a selection set
   *
   * @protected
   */
  protected async _initSelectionSet(): Promise<void> {
    if (this.selectionSet) {
      this._searchTerm = this.selectionSet.searchResult?.name;
      this._searchResult = this.selectionSet.searchResult;
      this._selectLayers = this.selectionSet.selectLayers;
      this._selectedIds = this.selectionSet.selectedIds;
      this._skipGeomOIDs = this.selectionSet.skipGeomOIDs || [];
      this.searchDistanceEnabled = this.selectionSet.searchDistanceEnabled;
      this.useLayerFeaturesEnabled = this.selectionSet.useLayerFeaturesEnabled;
      this._distance = this.selectionSet.searchDistanceEnabled ? this.selectionSet.distance : 0;
      this._unit = this.selectionSet.unit;
      this._workflowType = this.selectionSet.workflowType;
      this.selectLayerView = this.selectionSet.layerView;
      this._sketchGraphic = this.selectionSet.sketchGraphic;

      this.geometries = [...(this.selectionSet?.geometries || [])];

      // restore graphics from geometries to avoid issues with temp modifications to graphics that were aborted
      this._graphics = this.geometries.map(geometry => {
        const symbol = geometry.type === 'point' ?
          this.sketchPointSymbol : geometry.type === 'polyline' ? this.sketchLineSymbol : this.sketchPolygonSymbol;
        return new this.Graphic({
          geometry,
          symbol,
        });
      });

      this._selectionLabel = this.selectionSet?.label;

      if (!this.useLayerFeaturesEnabled) {
        await this._drawTools.value?.updateGraphics();
      }

      this.selectionSet.layerView && await goToSelection(
        this.selectionSet.selectedIds, this.selectionSet.layerView, this.mapView, false);
    }
  }

  /**
   * Initialize the search widget
   *
   * @protected
   */
  protected async _initSearchWidget(): Promise<void> {
    if (this.mapView && this._searchElement.value) {
      const searchConfiguration = this._getSearchConfig(this.searchConfiguration, this.mapView);

      const searchOptions: __esri.widgetsSearchProperties = {
        view: this.mapView,
        container: this._searchElement.value,
        searchTerm: this._searchTerm,
        ...searchConfiguration,
      };

      this._searchWidget = new this.Search(searchOptions);
      this._searchWidget.popupEnabled = false;
      this._searchWidget.resultGraphicEnabled = false;

      this._searchWidget.on('search-clear', () => {
        const clearLabel = this._searchClearLabel();
        void this._clearResults(false, clearLabel);
      });

      this._searchWidget.on('select-result', searchResults => {
        void this._selectResult(searchResults.result);
      });

      await this._searchWidget.when(() => {
        this._searchWidget.allPlaceholder =
          this.searchConfiguration?.allPlaceholder && this.searchConfiguration.allPlaceholder.toLowerCase() !== 'find address or place'
            ? this.searchConfiguration.allPlaceholder
            : this._translations.placeholder;
      });
    }
  }

  /**
   * Handle the result from the search widget.
   *
   * @param url the url of the layer view
   * @returns the url of the views source
   * @protected
   */
  protected async _selectResult(result: __esri.SearchSelectResultEventResult): Promise<void> {
    if (result) {
      this._searchResult = result;

      const resultFeature = result.feature;
      const resultLayer = resultFeature?.layer as any;
      const selectLayer = this.selectLayerView?.layer;
      const oid = Number(resultFeature?.getObjectId());

      let resultLayerSourceUrl;
      if (resultLayer?.sourceJSON?.isView && resultLayer.url) {
        resultLayerSourceUrl = await this._getViewSourceUrl(resultLayer.url);
      }

      let selectLayerSourceUrl;
      if (selectLayer?.sourceJSON?.isView && selectLayer.url) {
        selectLayerSourceUrl = await this._getViewSourceUrl(selectLayer.url);
      }

      const rUrl = resultLayer?.url?.toLowerCase();
      const rSourceUrl = resultLayerSourceUrl?.toLowerCase();

      const sUrl = selectLayer?.url?.toLowerCase();
      const sSourceUrl = selectLayerSourceUrl?.toLowerCase();

      const useOIDs = rUrl && sUrl &&
        (rUrl === sUrl || rUrl === sSourceUrl || rSourceUrl === sUrl || rSourceUrl === sSourceUrl) &&
        !isNaN(oid);

      const oids = useOIDs ? [oid] : undefined;
      this._workflowType = EWorkflowType.SEARCH;
      void this._updateLabel();

      const graphics = [result.feature];
      this._updateSelection(graphics, useOIDs, oids);
      if (this._drawTools.value) {
        this._drawTools.value.graphics = graphics;
      }
      if (this._searchWidget.resultGraphic) {
        this._searchWidget.resultGraphic.visible = false;
      }
    } else {
      const clearLabel = this._searchClearLabel();
      void this._clearResults(false, clearLabel);
    }
  }

  /**
   * Get the source url for a view. This function supports single source views only.
   *
   * @param url the url of the layer view
   * @returns the url of the views source
   * @protected
   */
  protected async _getViewSourceUrl(url: string): Promise<string> {
    let sourceUrl = '';
    const resultLayerSourcesUrl = `${url}/sources?f=json`;
    try {
      const request = await this._esriRequest(resultLayerSourcesUrl, {
        query: {
          f: 'json',
        },
      });

      if (request?.data?.services?.length === 1) {
        sourceUrl = request.data.services[0].url;
      }
    } catch (error) {
      console.log(error);
    }
    return sourceUrl;
  }

  /**
   * Check if the current label should be cleared
   *
   * @returns true when the current label is based on search result
   * @protected
   */
  protected _searchClearLabel(): boolean {
    return this._searchResult?.name && this._labelName.value &&
      this._labelName.value.value.indexOf(this._searchResult.name) > -1;
  }

  /**
   * Initialize the search widget based on user defined configuration
   *
   * @param searchConfiguration search configuration defined by the user
   * @param view the current map view
   * @protected
   */
  protected _getSearchConfig(searchConfiguration: ISearchConfiguration, view: __esri.MapView): ISearchConfiguration {
    const sources = searchConfiguration?.sources;
    if (sources && sources?.length > 0) {
      searchConfiguration = {
        ...searchConfiguration,
        includeDefaultSources: false,
      };

      sources.forEach(source => {
        const isLayerSource = source.hasOwnProperty('layer');
        if (isLayerSource) {
          const layerSource = source as any; //as ILayerSourceConfigItem;
          const layerId = layerSource.layer?.id;
          const layerFromMap = layerId ? view.map.findLayerById(layerId) : null;
          const layerUrl = layerSource?.layer?.url;
          if (layerFromMap && layerSource) {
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

  /**
   * Initialize the graphics layer used to store any buffer grapghics
   *
   * @protected
   */
  protected _initGraphicsLayer(): void {
    const title = this._translations.bufferLayer;

    if (this.mapView) {
      const bufferIndex = this.mapView.map.layers.findIndex(l => l.title === title);
      if (bufferIndex > -1) {
        this._bufferGraphicsLayer = this.mapView.map.layers.getItemAt(bufferIndex) as __esri.GraphicsLayer;
      } else {
        this._bufferGraphicsLayer = new this.GraphicsLayer({ title, listMode: 'hide' });
    //console.log(`PN _managedLayersProvider: ${this._c.value}`)
        //this._c
        // TODO state
        //state.managedLayers[title] = 'buffer';
        const sketchIndex = this.mapView.map.layers.findIndex(l => l.title === this._translations.sketchLayer);
        if (sketchIndex > -1) {
          this.mapView.map.layers.add(this._bufferGraphicsLayer, sketchIndex);
        } else {
          this.mapView.map.layers.add(this._bufferGraphicsLayer);
        }
      }
    }
  }

  /**
   * Handle changes in the sketch graphics
   *
   * @param event stores the graphics that will be used to select features
   * @param forceUpdate when true the drawn graphic will be used to select features from
   * use layer features layer...then the selected layer features will be used to select from the main input layer
   */
  protected async _sketchGraphicsChanged(event: CustomEvent, forceUpdate = false): Promise<void> {
    const graphics = event.detail.graphics;
    if (graphics.length > 0 && graphics[0]) {
      if (!forceUpdate) {
        this._sketchGraphic = graphics[0];
      }

      this._workflowType = this.useLayerFeaturesEnabled ? EWorkflowType.SELECT : EWorkflowType.SKETCH;

      if (this._workflowType === EWorkflowType.SKETCH) {
        this._drawTools.value && await this._drawTools.value.updateGraphics();
      }

      await this._updateLabel();
      this._clearSearchWidget();
      if (this.useLayerFeaturesEnabled && !forceUpdate) {
        // Will only ever be a single graphic
        const geometries = Array.isArray(graphics) ? graphics.map(g => g.geometry) : this.geometries;
        await this._selectLayerFeatures(geometries[0]);
      } else {
        const oids = graphics.reduce((prev: any, cur: any) => {
          if (cur?.layer?.objectIdField) {
            prev.push(Number(cur.attributes[cur.layer.objectIdField]));
          } else if (cur.getObjectId) {
            prev.push(Number(cur.getObjectId()));
          }
          return prev;
        }, []);

        const useOIDs = event.detail.useOIDs && oids.length > 0;
        this._updateSelection(graphics, useOIDs, oids);

        if (useOIDs) {
          await this._highlightFeatures(oids);
        }
      }
    } else {
      await this._clearResults(true, true);
    }
  }

  /**
   * Highlight the features in the map based on OIDs when skipOIDs have been defined
   *
   * @protected
   */
  protected async _highlightWithOIDsOrGeoms(): Promise<void> {
    if (this._skipGeomOIDs && this._skipGeomOIDs?.length > 0) {
      this._selectedIds = this._skipGeomOIDs;
      return this._highlightFeatures(this._selectedIds);
    } else {
      return this._geomQuery(this.geometries);
    }
  }

  /**
   * Highlight the features in the map
   *
   * @param ids the ids that should be highlighted
   * @protected
   */
  protected async _highlightFeatures(ids: number[]): Promise<void> {
    // TODO state
    //state.removeHandles();
    if (ids.length > 0) {
      console.log("todo state")
      // TODO state
      //state.highlightHandles.push(await highlightFeatures(ids, this.selectLayerView, this.mapView));
    }
    this._numSelected = ids.length;
    this.selectionSetChange.emit(ids.length);
  }

  /**
   * Query the selectLayerView based on any user drawn geometries or buffers
   *
   * @param geometries Array of geometries used for the selection of ids from the select layer view
   * @returns Promise when the selection is complete and the graphics have been highlighted
   */
  protected async _selectFeatures(geometries: __esri.Geometry[]): Promise<void> {
    this._selectionLoading = true;
    this._selectedIds = (this.selectLayerView && await queryObjectIds(geometries, this.selectLayerView.layer)) || [];
    this._selectionLoading = false;

    if (this._drawTools.value) {
      // stored as graphics now in addition to the geoms
      this._drawTools.value.graphics = this._graphics;
    }

    await this._highlightFeatures(this._selectedIds);
  }

  /**
   * Query the selectLayerView based on any user drawn geometries or buffers
   *
   * @param evt CustomEvent that contains the result of the buffer
   * @protected
   */
  protected async _bufferComplete(evt: CustomEvent): Promise<void> {
    this._bufferGeometry = Array.isArray(evt.detail) ? evt.detail[0] : evt.detail;

    let oldValue = this._bufferTools.value && Number(this._bufferTools.value.distance);
    let newValue: number | undefined = 0;

    if (this._bufferGeometry) {
      // Create a symbol for rendering the graphic
      const symbol = {
        type: 'simple-fill',
        color: this.bufferColor,
        outline: {
          color: this.bufferOutlineColor,
          width: 1,
        },
      };

      // Add the geometry and symbol to a new graphic
      const polygonGraphic = new this.Graphic({
        geometry: this._bufferGeometry,
        symbol: symbol as any,
      });

      this._bufferGraphicsLayer.removeAll();
      this._bufferGraphicsLayer.add(polygonGraphic);
      await this._selectFeatures([this._bufferGeometry]);
      await this.mapView.goTo(polygonGraphic.geometry?.extent);

      // We need to swap the values again if they were previously
      // set based on disable of buffer tools when the tools have a value
      newValue = oldValue;
      oldValue = 0;
    } else {
      if (this._bufferGraphicsLayer) {
        this._bufferGraphicsLayer.removeAll();
      }
      await this._highlightWithOIDsOrGeoms();
    }

    // mock this b/c the tools can store a value that is different than what is shown in the map
    // this occurs when a distance is set but then buffer is disabled
    await this._distanceChanged({
      oldValue,
      newValue,
    });
  }

  /**
   * Fetch a single geometry for each potential geometry type
   *
   * @param geometries All current selection geometries
   * @protected
   */
  protected _geomQuery(geometries: __esri.Geometry[]): Promise<void> {
    const queryGeoms = getQueryGeoms(geometries, this._geometryEngine);
    return this._selectFeatures(queryGeoms);
  }

  /**
   * Clear all stored values and general state for the component
   *
   * @param clearSearchWidget Optional boolean for clearing the search widget (default is true)
   * @param clearLabel Optional boolean for clearing the search label (default is true)
   * @protected
   */
  protected async _clearResults(clearSearchWidget = true, clearLabel = false): Promise<void> {
    this._selectedIds = [];
    this._distance = undefined;
    this._unit = undefined;

    if (clearLabel) {
      this._selectionLabel = '';
      if (this._labelName.value) {
        this._labelName.value.value = '';
      }
    }

    if (this._bufferGraphicsLayer) {
      this._bufferGraphicsLayer.removeAll();
    }

    if (clearSearchWidget && this._searchWidget) {
      this._clearSearchWidget();
    }

    // TODO state
    //state.removeHandles();

    // checking for clear as it would throw off tests
    if (this._drawTools.value?.clear) {
      this._graphics = [];
      await this._drawTools.value.clear();
    }
    this._numSelected = this._selectedIds.length;
    this.selectionSetChange.emit(this._numSelected);
  }

  /**
   * Clear all the search widget and any stored search result
   *
   * @protected
   */
  protected _clearSearchWidget(): void {
    this._searchWidget.clear();
    this._searchResult = undefined;
  }

  /**
   * Fetch a single geometry for the current geometry type
   *
   * @param type worflow type
   * @param graphics graphics to be used for selection
   * @param label selection label
   * @param useOIDs indicates if the OIDs should override the geometry for selection
   * @param oids list of IDs to select when useOIDs is true
   * @protected
   */
  protected _updateSelection(graphics: __esri.Graphic[], useOIDs: boolean, oids?: number[] | undefined): void {
    this._selectedIds = useOIDs && oids ? oids : this._selectedIds;
    // see https://github.com/Esri/solutions-components/issues/148
    this._skipGeomOIDs = useOIDs ? oids : undefined;
    this.geometries = Array.isArray(graphics) ? graphics.reduce((prev: any, cur: any) => {
      if (cur.geometry) {
        prev.push(cur.geometry)
      }
  }, [] as any) : this.geometries;
    this._graphics = graphics;
  }

  /**
   * Updates the label for the selection set
   *
   * @protected
   */
  protected async _updateLabel(): Promise<void> {
    if (this.enableSearchDistance) {
      const hasSketch = this._translations.sketch && this._selectionLabel.indexOf(this._translations.sketch) > -1;
      const hasSelect = this._translations.select && this._selectionLabel.indexOf(this._translations.select) > -1;
      const hasSearch = this._selectionLabel.indexOf(this._searchResult?.name) > -1;

      const label =
        this._workflowType === EWorkflowType.SEARCH
          ? this._searchResult?.name
          : this._workflowType === EWorkflowType.SELECT
            ? this._translations.select
            : this._translations.sketch;

      const _unit = !this._unit && this._bufferTools.value ? this._bufferTools.value.unit : this._unit;
      const unit = this._bufferTools.value && _unit && await this._bufferTools.value.getTranslatedUnit(_unit);
      // TODO not sure about this swap
      const distance = isNaN(Number(this._distance)) && this._bufferTools.value ?
        this._bufferTools.value.distance : this._distance;

      this._selectionLabel = hasSketch || hasSelect || hasSearch || !this._selectionLabel ?
        `${label} ${distance} ${unit}` : this._selectionLabel;
      if (this._labelName.value) {
        this._labelName.value.value = this._selectionLabel;
      }
    }
  }

  /**
   * Gets the layer views from the map when the layer selection changes
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async _layerSelectionChange(evt: CustomEvent): Promise<void> {
    if (Array.isArray(evt.detail) && evt.detail.length > 0) {
      const layerPromises = evt.detail.map(id => {
        return getFeatureLayerView(this.mapView, id);
      });

      return Promise.all(layerPromises).then(layerViews => {
        this.layerViews = layerViews.reduce((prev: any, cur: any) => {
          if (cur) {
            prev.push(cur);
          }
        }, [] as __esri.FeatureLayerView[]);
        this._featuresCollection = {};

        if (this._sketchGraphic) {
          void this._sketchGraphicsChanged({
            detail: {
              graphics: [this._sketchGraphic],
              useOIDs: false,
            },
          } as CustomEvent);
        }
      });
    }
  }

  /**
   * Fetch the layer from the map
   *
   * @param evt layer selection change event
   * @returns Promise when the function has completed
   * @protected
   */
  protected async _inputLayerSelectionChange(evt: CustomEvent): Promise<void> {
    const id: string = evt?.detail?.length > 0 ? evt.detail[0] : '';
    if (!this.selectLayerView || id !== this.selectLayerView.layer.id) {
      this.selectLayerView = await getFeatureLayerView(this.mapView, id);
      await this._updateLabel();

      this._bufferGeometry ? await this._selectFeatures([this._bufferGeometry]) : await this._highlightWithOIDsOrGeoms();
    }
  }

  /** Handle changes to the buffer distance value */
  protected async _distanceChanged(detail: any): Promise<void> {
    if (detail.newValue !== detail.oldValue) {
      this._distance = detail.newValue;
      await this._updateLabel();
    }
  }

  /**
   * Select features based on the input geometry
   *
   * @param geom the geometry used for selection
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async _selectLayerFeatures(geom: __esri.Geometry): Promise<void> {
    this._selectionLoading = true;
    const queryFeaturePromises = this.layerViews.map(layerView => {
      this._featuresCollection[layerView.layer.id] = [];
      return queryFeaturesByGeometry(0, layerView.layer, geom, this._featuresCollection);
    });

    return Promise.all(queryFeaturePromises).then(async response => {
      this._selectionLoading = false;
      let graphics = [] as any[];
      response.forEach(r => {
        Object.keys(r).forEach(k => {
          graphics = graphics.concat(r[k]);
        });
      });

      let hasOID = false;

      graphics.forEach((g: __esri.Graphic) => {
        const geom = g.geometry;
        g.symbol =
          geom && geom.type === 'point' ? this.sketchPointSymbol :
          geom && geom.type === 'polyline' ? this.sketchLineSymbol :
          geom && geom.type === 'polygon' ? this.sketchPolygonSymbol : undefined;
        hasOID = g?.layer?.hasOwnProperty('objectIdField') || g.hasOwnProperty('getObjectId');
      });

      // OIDs are used when the addressee layer and the current "use layer features" layer are the same
      const layerViewLayer = this.layerViews[0].layer;
      const selectLayerViewLayer = this.selectLayerView?.layer;
      const useOIDs = hasOID && layerViewLayer.url === selectLayerViewLayer?.url &&
        selectLayerViewLayer?.layerId === layerViewLayer.layerId;

      await this._sketchGraphicsChanged(
        {
          detail: {
            graphics,
            useOIDs,
          },
        } as CustomEvent,
        true,
      );
    });
  }

  /**
   * Store use layer features value and re-select features based on the original sketch graphic
   *
   * @protected
   */
  protected _useLayerFeaturesEnabledChanged(): void {
    this.useLayerFeaturesEnabled = !this.useLayerFeaturesEnabled;
    if (this._sketchGraphic) {
      void this._sketchGraphicsChanged({
        detail: {
          graphics: [this._sketchGraphic],
          useOIDs: false,
        },
      } as CustomEvent);
    }
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof MapSelectTools_T9n;
  // }
}
