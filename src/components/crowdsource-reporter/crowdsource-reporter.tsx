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

import {
  ILayerExpression,
  ILayerItemsHash,
  IMapChange,
  IMapClick,
  IMapInfo,
  IReportingOption,
  IReportingOptions,
  ISearchConfiguration,
  ISortingInfo,
  theme
} from '../../utils/interfaces';
import { loadModules } from '../../utils/loadModules';
import type T9nStrings from './assets/t9n/messages.en.json';
import {
  getAllFeatureLayers,
  getAllTables,
  getFeatureLayerView,
  getLayerOrTable,
  getMapLayerHash,
  highlightFeatures
} from '../../utils/mapViewUtils';
import { queryFeaturesByID } from '../../utils/queryUtils';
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
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './crowdsource-reporter.css';
import type { CreateRelatedFeature } from '../create-related-feature/create-related-feature';
import type { LayerList } from '../layer-list/layer-list';
import type { FeatureList } from '../feature-list/feature-list';
import type { FeatureDetails } from '../feature-details/feature-details';
import type { CreateFeature } from '../create-feature/create-feature';

import "@arcgis/instant-apps-components";

declare global {
  interface DeclareElements {
    'crowdsource-reporter': CrowdsourceReporter;
  }
}

export class CrowdsourceReporter extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  /**
   * Called before every render().
   * Update the filter list's initial definition expressions when the filter list component is available
   */
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
     To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
     Please refactor your code to reduce the need for this check.
     Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('isMobile')) {
      this.isMobileWatchHandler(this.isMobile);
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }

    if (changes.has('floorLevel')) {
      this.floorLevelWatchHandler();
    }

    if (changes.has('showMyReportsOnly') && (this.hasUpdated || this.showMyReportsOnly !== false)) {
      this.showMyReportsOnlyWatchHandler();
    }

    if (changes.has('sortOption') && (this.hasUpdated || this.sortOption !== 'newest')) {
      this.sortOptionWatchHandler();
    }

    if (changes.has('filterByMapExtent') && (this.hasUpdated || this.filterByMapExtent !== false)) {
      this.filterByMapExtentChangeWatchHandler();
    }

    if (changes.has('layerExpressions') && (this.hasUpdated || this.layerExpressions?.length > 0)) {
      this.layerExpressionsWatchHandler();
    }

    if (changes.has('showFeatureSymbol') && (this.hasUpdated || this.showFeatureSymbol !== false)) {
      this.showFeatureSymbolWatchHandler();
    }

    if (this._flowItems.includes('filter-panel') || this._filterOpen) {
      void this._filterList.value?.updateInitDefExpressions({ initDefExpressions: this._initDefExpressions });
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: Semicolon delimited numbers that will be used as the maps center point from URL params */
  @property() center: string;

  /** string: User configurable text to display for the comment button */
  @property() commentButtonText: string;

  /** string: User configurable nessage to display when a comment is submitted */
  @property() commentSubmittedMessage: string;

  /** string: Item ID of the web map that should be selected by default */
  @property() defaultWebmap = '';

  /** string: The text that will display under the title on the landing page */
  @property() description: string;

  /** boolean: When true the anonymous users will be allowed to submit reports and comments */
  @property() enableAnonymousAccess: boolean;

  /** boolean: When true the anonymous users will be allowed to submit comments */
  @property() enableAnonymousComments: boolean;

  /** boolean: When true the user will be allowed to submit comments */
  @property() enableComments: boolean;

  /** boolean: when true the home widget will be available */
  @property() enableHome = true;

  /** boolean: When true the user will be provided a login page */
  @property() enableLogin: boolean;

  /** boolean: When true the user will be allowed to submit new reports */
  @property() enableNewReports: boolean;

  /** boolean: when true the search widget will be available */
  @property() enableSearch = true;

  /** When true the snapping options will be exposed */
  @property() enableSnapping = false;

  /** boolean: when true the zoom widget will be available */
  @property() enableZoom = true;

  /** boolean: When true the application will be in mobile mode, controls the mobile or desktop view */
  @property() isMobile: boolean;

  /** ILayerExpression[]: Array of layer expressions for layers (filter configuration) */
  @property() layerExpressions: ILayerExpression[] = [];

  /** string: Layer id of the feature from URL params */
  @property() layerId: string;

  /** string: Id of the zoom level from URL params */
  @property() level: string;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** string: The text that will display at the top of the landing page */
  @property() loginTitle: string;

  /** IMapInfo[]: array of map infos (name and id) */
  @property() mapInfos: IMapInfo[] = [];

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** string: Object id of the feature from URL params */
  @property() objectId: string;

  /** string: The word(s) to display in the reports submit button */
  @property() reportButtonText: string;

  /** IReportingOptions: Key options for reporting */
  @property() reportingOptions: IReportingOptions;

  /** string: The word(s) to display in the reports header */
  @property() reportsHeader: string;

  /** string: The message to display when the report has been submitted */
  @property() reportSubmittedMessage: string;

  /** ISearchConfiguration: Configuration details for the Search widget */
  @property() searchConfiguration: ISearchConfiguration;

  /** boolean: When true the comments from all users will be visible */
  @property() showComments: boolean;

  /** boolean: When true the profile image of the comment creator will be shown in the comments list */
  @property() showUserImageInCommentsList: boolean = false;

  /** boolean: When true the feature symbology of the feature will shown in the features list */
  @property() showFeatureSymbol: boolean = false;

  /** boolean: To show only those features which are created by the logged in user */
  @property() showMyReportsOnly?: boolean = false;

  /** string: Text to be displayed that will allow user to know they can submit new reports */
  @property() submitNewReportsMessage: string;

  /** theme: "light" | "dark" theme to be used */
  @property() theme: theme = 'light';

  /** number: default scale to zoom to when zooming to a single point feature */
  @property() zoomToScale: number;

  /** string: selected floor level */
  @property() floorLevel: string;

  /** boolean: When false comment will shown in single line in the comments list */
  @property() showFullCommentTitle: boolean = true;

  /** boolean: When true only the features from current extent will be shown */
  @property() filterByMapExtent: boolean = false;

  /** string: sorting option to show the feature list */
  @property() sortOption: string = 'newest';

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** string: Error message when feature creation fails */
  @state() _featureCreationFailedErrorMsg: string;

  /** boolean: When true an indicator will be shown on the action */
  @state() _filterActive = false;

  /** string[]: Reporter flow items list */
  @state() _flowItems: string[] = [];

  /** boolean: Will be true when has valid reporting layers (This will be used to show the create report button on layer list) */
  @state() _hasValidLayers = false;

  /** IMapInfo: The current map info stores configuration details */
  @state() _mapInfo: IMapInfo;

  /** boolean: When true show the success message in the panel */
  @state() _reportSubmitted = false;

  /** string: The selected feature layer's name from the layer's list */
  @state() _selectedLayerName: string;

  /** boolean: When true show the submit and cancel button */
  @state() _showSubmitCancelButton = false;

  /** boolean: show loading indicator in the reporter component */
  @state() _showLoadingIndicator = false;

  /** boolean: Controls the state for panel in mobile view */
  @state() _sidePanelCollapsed = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({ blocking: true, name: "crowdsource-reporter", });

  /** number: Show the updated progress bar status */
  @state() _updatedProgressBarStatus = 25;

  /** ISortingInfo: Sort the feature list depending on the sort field and order */
  @state() _updatedSorting: ISortingInfo;

  /** string: Selected sort option */
  @state() _updatedSortOption = 'newest';

  /** boolean: When true show the success message in the panel */
  @state() _commentSubmitted = false;

  /** string: Error message when feature creation fails */
  @state() _addingCommentFailed = false;

  /** boolean: When true the filter modal will be displayed */
  @state() _filterOpen = false;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** HTMLCreateFeatureElement: Create Feature component instance */
  protected _createFeature = createRef<CreateFeature['el']>();

  /** ObjectId of the feature currently shown in the details */
  protected _currentFeatureId: string;

  /** number[]: X,Y pair used to center the map */
  protected _defaultCenter: number[] | undefined;

  /** number: zoom level the map should go to */
  protected _defaultLevel: number | undefined;

  /** string[]: Configured/all layers id from current map which can be used for reporting */
  protected _editableLayerIds: string[];

  /** HTMLCreateFeatureElement: features details component instance */
  protected _featureDetails = createRef<FeatureDetails['el']>();

  /** HTMLFeatureListElement: Create feature list component instance */
  protected _featureList = createRef<FeatureList['el']>();

  /** __esri.Graphic: The current selected feature */
  protected _currentFeature: __esri.Graphic | undefined;

  /** __esri.Graphic: The selected related feature from layer table */
  protected _selectedRelatedFeature: __esri.Graphic[];

  /** __esri.FeatureLayer: The related table from map */
  protected _relatedTable: __esri.FeatureLayer;

  /** HTMLInstantAppsFilterListElement: Component from Instant Apps that supports interacting with the current filter config */
  protected _filterList = createRef<HTMLInstantAppsFilterListElement>();

  /** __esri.Handle: Highlight handles of the selections */
  protected _highlightHandle: __esri.Handle;

  /** HTMLLayerListElement: Create Layer list component instance */
  protected _layerList = createRef<LayerList['el']>();

  /** HTMLCreateFeatureElement: Create Feature component instance */
  protected _createRelatedFeature = createRef<CreateRelatedFeature['el']>();

  /** string[]: list of configured reporting layer ids */
  protected _layers: string[];

  /** IMapChange: The current map change details */
  protected _mapChange: IMapChange;

  /** IHandle: The map click handle */
  protected _mapClickHandle: IHandle;

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /**
   * "esri/layers/support/FeatureFilter": https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureFilter.html
   * Esri FeatureFilter
   */
  protected FeatureFilter: typeof import('esri/layers/support/FeatureFilter');

  /** __esri.Graphic: The selected feature */
  protected _selectedFeature: __esri.Graphic[];

  /** number: selected feature index */
  protected _selectedFeatureIndex: number;

  /** string: The selected feature layer's id from the layer's list */
  protected _selectedLayerId: string;

  /** HTMLInstantAppsSocialShareElement: Share element */
  protected _shareNode = createRef<HTMLInstantAppsSocialShareElement>();

  /** boolean: Maintains a flag to know if urls params are loaded or not */
  protected _urlParamsLoaded: boolean;

  /** __esri.FeatureLayer[]: Valid layers from the current map */
  protected _validLayers: __esri.FeatureLayer[];

  /** __esri.FeatureLayer[]: layer from map whom visibility is disabled */
  protected _nonVisibleValidLayers: __esri.FeatureLayer[];

  /** __esri.FeatureLayer: Selected feature layer from the layer list */
  protected _selectedLayer: __esri.FeatureLayer | undefined;

  /** ILayerItemsHash: LayerDetailsHash for each layer in the map */
  protected _layerItemsHash: ILayerItemsHash;

  /** boolean: when true allow panel to show in full height */
  protected _showFullPanel: boolean;

  /** string: The current floor expression */
  protected _floorExpression: string;

  /** _esri.Element: form elements of the selected layer */
  protected _formElements: any[] = [];

  /** string: Previous selected layer id */
  protected _prevSelectedLayerId: string;

  /** ILayerExpression[]: current LayerExpressions based on the selected layer */
  protected _currentLayerExpressions: ILayerExpression[] | undefined;

  /** { [key: string]: string }: definitionExpressions for each layer */
  protected _initDefExpressions: { [key: string]: string };

  /** ILayerExpression[]: translated values for layerExpressions */
  protected _t9nLayerExpressions: ILayerExpression[];

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Called each time the mapView prop is changed. */
  private async isMobileWatchHandler(isMobile: boolean): Promise<void> {
    this.updatePanelState(false, this._showFullPanel);
    if (isMobile && this._flowItems[this._flowItems.length - 1] === 'filter-panel') {
      // while switching always first take back from filter panel to store currentLayerExpressions to restore the filter applied
      await this.backFromFilterPanel();
      this._filterOpen = true;
    } else if (!isMobile && this._filterOpen) {
      await this._closeFilter();
      this._flowItems = [...this._flowItems, 'filter-panel'];
    }
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Called each time the mapView prop is changed. */
  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(async () => {
      this.setInitExpressions();
      await this.setMapView();
    });
  }

  /** Called each time the floorLevel prop is changed. */
  private async floorLevelWatchHandler(): Promise<void> {
    if (this._editableLayerIds) {
      // updates all layer's defination expression when floorLevel is changed
      // then refresh the components to update features
      for (const layerId of this._editableLayerIds) {
        const layer = await getLayerOrTable(this.mapView, layerId);
        if (layer && layer.floorInfo?.floorField) {
          this._updateFloorDefinitionExpression(layer);
        }
      }
    }
    // refresh layer list when user is on layer list panel
    if (this._flowItems[this._flowItems.length - 1] === 'layer-list' && this._layerList.value) {
      await this._layerList.value.refresh();
    }
    if (this._featureList.value) {
      void this._featureList.value.refresh();
    }
    if (this._createFeature.value) {
      void this._createFeature.value.refresh(this.floorLevel);
    }
  }

  /** Called each time the my reports toggle is changed */
  private async showMyReportsOnlyWatchHandler(): Promise<void> {
    if (this._editableLayerIds) {
      await this._updateFeatures();
      this.refreshLists();
    }
  }

  /** Update sorting options when the sortOption prop is changed */
  private async sortOptionWatchHandler(): Promise<void> {
    this.updateSortingOptions();
  }

  /** Called each time the filterByMapExtent prop is changed */
  private filterByMapExtentChangeWatchHandler(): void {
    this.refreshLists();
  }

  /** Called each time the layerExpressions prop is changed */
  private async layerExpressionsWatchHandler(): Promise<void> {
    this.resetFilterList();
    await this.handleSelectedLayersFilter();
    await this._featureList.value?.refresh();
  }

  /** Called each time the showFeatureSymbol prop is changed */
  private async showFeatureSymbolWatchHandler(): Promise<void> {
    await this._featureList.value?.refresh();
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /** Method to update layerExpressions with the translated values */
  @method()
  async updateLayerExpressionsT9n(t9nLayerExpressions: ILayerExpression[]): Promise<void> {
    this._t9nLayerExpressions = t9nLayerExpressions ? t9nLayerExpressions : this.layerExpressions;
    if (this._filterList.value != null) {
      await this._filterList.value.handleUpdatingT9nData(this._t9nLayerExpressions);
    } else if (this._currentLayerExpressions != null) {
      const currentLayerExpressions = structuredClone(this._currentLayerExpressions);
      this.handleLayerExpressionsT9n(currentLayerExpressions, this._t9nLayerExpressions);
      this._currentLayerExpressions = currentLayerExpressions;
    }
    return Promise.resolve();
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted when toggle panel button is clicked in reporter */
  togglePanel = createEvent<{ panelState: boolean; isFormOpen: boolean }>();

  /**
   * Called once just after the component is first connected to the DOM.
   * Create component translations and monitor the mediaQuery change to detect mobile/desktop mode
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    this._urlParamsLoaded = false;
    await this._initModules();
    //await this._getTranslations();
    await this.mapView?.when(async () => {
      //set configured layers array which are enabled for data collection
      this._layers = this.reportingOptions
        ? Object.keys(this.reportingOptions).filter((layerId: string) => {
            return this.reportingOptions[layerId].visible;
          })
        : [];
      this.setInitExpressions();
      await this.setMapView();
    });
  }

  /** Renders the component. */
  override render(): JsxNode {
    const themeClass = this.theme === 'dark' ? 'calcite-mode-dark' : 'calcite-mode-light';
    return (
      <>
        {this._reportSubmitted && (
          <calcite-alert
            autoClose
            class={themeClass + ' report-submitted-msg'}
            icon="check-circle"
            kind="success"
            label=""
            oncalciteAlertClose={() => {
              this._reportSubmitted = false;
            }}
            open
            placement={'top'}
          >
            <div slot="message">
              {this.reportSubmittedMessage ? this.reportSubmittedMessage : this._translations.submitMsg}
            </div>
          </calcite-alert>
        )}
        {this._featureCreationFailedErrorMsg && (
          <calcite-alert
            autoClose
            class={themeClass}
            icon="x-octagon"
            kind="danger"
            label=""
            oncalciteAlertClose={() => {
              this._featureCreationFailedErrorMsg = '';
            }}
            open
            placement={'top'}
          >
            <div slot="title">
              {this._translations.error}
            </div>
            <div slot="message">
              {this._featureCreationFailedErrorMsg}
            </div>
          </calcite-alert>
        )}
        {this._commentSubmitted && (
          <calcite-alert
            autoClose
            class={'report-submitted ' + themeClass}
            icon="check-circle"
            kind="success"
            label=""
            oncalciteAlertClose={() => {
              this._commentSubmitted = false;
            }}
            open
            placement={'top'}
          >
            <div slot="message">
              {this.commentSubmittedMessage || this._translations.commentSubmittedMsg}
            </div>
          </calcite-alert>
        )}
        {this._addingCommentFailed && (
          <calcite-alert
            autoClose
            class={themeClass}
            icon="x-octagon"
            kind="danger"
            label=""
            oncalciteAlertClose={() => {
              this._addingCommentFailed = false;
            }}
            open
            placement={'top'}
          >
            <div slot="title">
              {this._translations.error}
            </div>
            <div slot="message">
              {this._translations.addingCommentFailedMsg}
            </div>
          </calcite-alert>
        )}
        <div>
          <calcite-shell contentBehind>
            {this._getReporter()}
          </calcite-shell>
        </div>
        {this.isMobile && this.filterModal()}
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
  protected async _initModules(): Promise<void> {
    const [reactiveUtils, FeatureFilter] = await loadModules([
      'esri/core/reactiveUtils',
      'esri/layers/support/FeatureFilter'
    ]);
    this.reactiveUtils = reactiveUtils;
    this.FeatureFilter = FeatureFilter;
  }

  /**
   * Set the selected layer id and layer name
   *
   * @param layerId string layerId of the selected layer
   * @param layerName string layerName of the selected layer
   */
  protected async setSelectedLayer(layerId: string, layerName: string): Promise<void> {
    this._selectedLayerId = layerId;
    this._selectedLayer = await getLayerOrTable(this.mapView, layerId);
    this._selectedLayerName = layerName;
    //show only current layer on map and hide other valid editable layers
    //if layerId is empty then show all the layers on map
    this._validLayers.forEach(layer => {
      const nonVisibileValidLayer = this._nonVisibleValidLayers.find(l => l.id === layer.id);
      if (!nonVisibileValidLayer) {
        layer.set('visible', !layerId || layer.id === layerId);
      }
    });
  }

  /**
   * Returns the layers configuration
   *
   * @param layerId string layerId of the selected layer
   * @returns Configuration for the layerId
   */
  protected _getLayersConfig(layerId: string): IReportingOption | null {
    return this.reportingOptions && this.reportingOptions[layerId] ? this.reportingOptions[layerId] : null;
  }

  /**
   * Get the reporter app functionality
   *
   * @protected
   */
  protected _getReporter(): JsxNode {
    const renderLists: JsxNode[] = [];
    this._flowItems.forEach(item => {
      switch (item) {
        case 'layer-list':
          renderLists.push(this.getLayerListFlowItem());
          break;
        case 'feature-list':
          renderLists.push(this.getFeatureListFlowItem(this._selectedLayerId, this._selectedLayerName));
          break;
        case 'filter-panel':
          renderLists.push(this.getFilterPanel());
          break;
        case 'feature-details':
          renderLists.push(this.getFeatureDetailsFlowItem());
          break;
        case 'reporting-layer-list':
          renderLists.push(this.getChooseCategoryFlowItem());
          break;
        case 'feature-create':
          renderLists.push(this.getFeatureCreateFlowItem());
          break;
        case 'comment-details':
          renderLists.push(this.getCommentDetailsFlowItem());
          break;
        case 'add-comment':
          renderLists.push(this.getAddCommentFlowItem());
          break;
      }
    });
    const themeClass = this.theme === 'dark' ? 'calcite-mode-dark' : 'calcite-mode-light';
    return (
      <calcite-panel class={'width-full ' + themeClass}>
        {this.mapView ? <calcite-flow>{renderLists?.length > 0 && renderLists}</calcite-flow> :
          <calcite-loader label="" scale="m" />}
      </calcite-panel>
    );
  }

  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   */
  protected filterModal(): JsxNode {
    //get layer expression for current selected layer
    const currentLayersExpressions = this.layerExpressions ?
      this.layerExpressions.filter(exp => exp.id === this._selectedLayerId) : [];
    return (
      currentLayersExpressions.length > 0 && (
        <calcite-modal
          aria-labelledby="modal-title"
          class="modal"
          kind="brand"
          oncalciteModalClose={() => void this._closeFilter()}
          open={this._filterOpen}
          widthScale="s"
        >
          <div
            class="display-flex align-center"
            id="modal-title"
            slot="header"
          >
            {this._translations?.filterLayerTitle?.replace('{{title}}', this._selectedLayerName)}
          </div>
          <div slot="content">
            {/* <instant-apps-filter-list
              autoUpdateUrl={false}
              closeBtn={true}
              closeBtnOnClick={() => void this._closeFilter()}
              comboboxOverlayPositioning="fixed"
              layerExpressions={this._currentLayerExpressions}
              onfilterListReset={() => {
                this._filterActive = false;
                this._featureList.value && void this._featureList.value.refresh();
              }}
              onfilterUpdate={() => {
                if (this._filterList.value?.filterCount !== undefined) {
                  void this._handleFilterUpdate(this._filterList.value?.filterCount > 0)
                }
              }}
              ref={this._filterList}
              resetBtn={true}
              resetFiltersOnDisconnect={false}
              view={this.mapView}
              zoomBtn={false}
            /> */}
          </div>
        </calcite-modal>
      )
    );
  }

  /**
   * When true the filter modal will be displayed
   *
   * @protected
   */
  protected _toggleFilter(): void {
    this._filterOpen = !this._filterOpen;
  }

  /**
   * Close the filter modal
   *
   * @protected
   */
  protected async _closeFilter(): Promise<void> {
    this._filterOpen = false;
    if (this._filterList.value != null) {
      this._currentLayerExpressions = await this._filterList.value.getCurrentLayerExpressions();
    }
  }

  /**
   * On sort option click update the sort field and sort order
   *
   * @param sortField sort field
   * @param sortOrder sort order
   * @param sortOption selected sort option (Newest/Oldest/Highest Voted/Lowest Voted)
   */
  protected async sortOptionClick(sortField: string, sortOrder: 'asc' | 'desc', sortOption: string): Promise<void> {
    this._updatedSorting = {
      field: sortField,
      order: sortOrder,
    };
    this._updatedSortOption = sortOption;
  }

  /**
   * On sort button click, display the sorting options
   *
   * @returns Sort options list
   */
  protected _toggleSort(): JsxNode {
    const canSortByVotes =
      this.reportingOptions &&
      this.reportingOptions[this._selectedLayerId] &&
      this.reportingOptions[this._selectedLayerId].like &&
      this.reportingOptions[this._selectedLayerId].likeField;
    return (
      <calcite-popover autoClose label="" offsetDistance={0} placement={this.isMobile ? 'leading-start' : 'bottom-start'} pointerDisabled referenceElement="sort-popover">
        <calcite-list label="" selectionMode="single-persist">
          <calcite-list-item
            label={this._translations.sortNewest}
            oncalciteListItemSelect={() => {
              if (this._selectedLayer) {
                void this.sortOptionClick(this._selectedLayer.objectIdField, 'desc', 'newest');
              }
            }}
            selected={this._updatedSortOption === 'newest'}
            value="newest"
          />
          <calcite-list-item
            label={this._translations.sortOldest}
            oncalciteListItemSelect={() => {
              if (this._selectedLayer) {
                void this.sortOptionClick(this._selectedLayer.objectIdField, 'asc', 'oldest');
              }
            }}
            selected={this._updatedSortOption === 'oldest'}
            value="oldest"
          />
          {canSortByVotes && (
            <>
              <calcite-list-item
                label={this._translations.sortHighestVoted}
                oncalciteListItemSelect={() => {
                  const likeField = this.reportingOptions[this._selectedLayerId].likeField;
                  if (likeField !== undefined) {
                    void this.sortOptionClick(likeField, 'desc', 'highestVoted');
                  }
                }}
                selected={this._updatedSortOption === 'highestVoted'}
                value="highestVoted"
              />
              <calcite-list-item
                label={this._translations.sortLowestVoted}
                oncalciteListItemSelect={() => {
                  const likeField = this.reportingOptions[this._selectedLayerId].likeField;
                  if (likeField) {
                    void this.sortOptionClick(likeField, 'asc', 'lowestVoted');
                  }
                }}
                selected={this._updatedSortOption === 'lowestVoted'}
                value="lowestVoted"
              />
            </>
          )}
        </calcite-list>
      </calcite-popover>
    );
  }

  /**
   * Reset the filter
   *
   * @protected
   */
  protected async _handleFilterListReset(): Promise<void> {
    //on reset filter list reset the filter states
    this._filterActive = false;
  }

  /**
   * Check if the layers definitionExpression has been modified and update the feature list depending on the applied filters
   *
   * @protected
   */
  protected async _handleFilterUpdate(active: boolean): Promise<void> {
    this._showLoadingIndicator = true;
    this._filterActive = active;
    this._featureList.value && await this._featureList.value.refresh();
    this._showLoadingIndicator = false;
  }

  /**
   * Get the feature layer list
   *
   * @returns the layer list items
   * @protected
   */
  protected getLayerListFlowItem(): JsxNode {
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this.reportsHeader}
        selected={this._flowItems[this._flowItems.length - 1] === 'layer-list'}
      >
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        {this._hasValidLayers && this.enableNewReports && (
          <calcite-button
            appearance="solid"
            onClick={this.navigateToChooseCategory}
            slot="footer"
            width="full"
          >
            {this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText}
          </calcite-button>
        )}
        {/* TODO removed fullHeight fullWidth*/}
        <calcite-panel>
          <layer-list
            applyLayerViewFilter={this.showMyReportsOnly}
            class="height-full"
            filterByMapExtent={this.filterByMapExtent}
            layers={this._editableLayerIds?.length > 0 ? this._editableLayerIds : this._layers}
            locale={this.locale}
            mapView={this.mapView}
            onlayerSelect={this.displayFeaturesList}
            onlayersListLoaded={this.layerListLoaded}
            ref={this._layerList}
            showFeatureCount
            showNextIcon
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Get the layer list for creating a report
   *
   * @returns Choose category flow item
   * @protected
   */
  protected getChooseCategoryFlowItem(): JsxNode {
    const onlyReportingLayers = this.reportingOptions
      ? Object.keys(this.reportingOptions).filter((layerId: string) => {
          return this.reportingOptions[layerId].visible &&
            this.reportingOptions[layerId].reporting &&
            this._layerItemsHash[layerId] &&
            this._layerItemsHash[layerId].supportsAdd;
        })
      : [];
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText}
        oncalciteFlowItemBack={this.backFromSelectedPanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'reporting-layer-list'}
      >
        {/* TODO removed fullHeight fullWidth*/}
        <calcite-panel>
          <div class="progress-bar">
            <calcite-progress
              type="determinate"
              value={this._updatedProgressBarStatus}
            />
          </div>
          <calcite-notice
            class="notice-msg"
            icon="lightbulb"
            kind="success"
            open
          >
            <div slot="message">
              {this._translations.chooseCategoryMsg}
            </div>
          </calcite-notice>
          <layer-list
            class="height-full"
            layers={onlyReportingLayers}
            locale={this.locale}
            mapView={this.mapView}
            onlayerSelect={this.navigateToCreateFeature}
            showFeatureCount={false}
            showNextIcon={false}
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Get Feature create form of the selected feature layer
   *
   * @returns feature create form
   * @protected
   */
  protected getFeatureCreateFlowItem(): JsxNode {
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this._selectedLayerName}
        oncalciteFlowItemBack={this.backFromCreateFeaturePanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'feature-create'}
      >
        {this._showSubmitCancelButton && (
          <div class={'width-full'} slot="footer">
            <calcite-button
              appearance="solid"
              class={'footer-top-button footer-button'}
              onClick={this.onCreateFeatureSubmitButtonClick}
              width="full"
            >
              {this._translations.submit}
            </calcite-button>
            <calcite-button
              appearance="outline"
              class={'footer-button'}
              onClick={this.backFromCreateFeaturePanel}
              width="full"
            >
              {this._translations.cancel}
            </calcite-button>
          </div>
        )}
        {/* TODO removed fullHeight fullWidth*/}
        <calcite-panel>
          <div class="progress-bar">
            <calcite-progress
              type="determinate"
              value={this._updatedProgressBarStatus}
            />
          </div>
          <create-feature
            customizeSubmit
            enableSearch
            enableSnapping={this.enableSnapping}
            floorLevel={this.floorLevel}
            formElements={this._formElements.find((elm: any) => elm.id === this._selectedLayerId)}
            isMobile={this.isMobile}
            locale={this.locale}
            mapView={this.mapView}
            ondrawComplete={this.onFormReady}
            oneditingAttachment={this.showSubmitCancelButton}
            onfail={this.createFeatureFailed}
            onmodeChanged={this.backFromCreateFeaturePanel}
            onprogressStatus={this.updatedProgressStatus}
            onsuccess={this.onReportSubmitted}
            ref={this._createFeature}
            searchConfiguration={this.searchConfiguration}
            selectedLayerId={this._selectedLayerId}
            submitNewReportsMessage={this.submitNewReportsMessage}
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Update the progress bar status when editor panel changes
   *
   * @param evt Event which has progress bar status
   * @protected
   */
  protected updatedProgressStatus(evt: CustomEvent): void {
    this._updatedProgressBarStatus = evt.detail;
  }

  /**
   * When form is ready then show submit and cancel button
   *
   * @protected
   */
  protected onFormReady(): void {
    this._showSubmitCancelButton = true;
  }

  /**
   * When Add attachment panel is enabled hide the submit and cancel button
   *
   * @protected
   */
  protected showSubmitCancelButton(evt: CustomEvent): void {
    this._showSubmitCancelButton = !evt.detail;
  }

  /**
   * On back from create feature, call submit editor to destroy the Editor widget instance
   *
   * @protected
   */
  protected onCreateFeatureSubmitButtonClick(): void {
    if (this._createFeature.value) {
      void this._createFeature.value.submit();
    }
  }

  /**
   * On back from create feature, call close editor to destroy the Editor widget instance
   *
   * @protected
   */
  protected backFromCreateFeaturePanel(): void {
    if (this._createFeature.value) {
      void this.updateNonVisibleLayersOnMap(false);
    }
    //on back form will be closed, so update the form state
    this.backFromSelectedPanel();
  }

  /**
   * On back from create realated feature, call submit editor to destroy the Editor widget instance
   *
   * @protected
   */
  protected onCreateRelatedFeatureSubmitButtonClick(): void {
    if (this._createRelatedFeature.value) {
      void this._createRelatedFeature.value.submit();
    }
  }

  /**
   * On back from create related feature, call close editor to destroy the Editor widget instance
   *
   * @protected
   */
  protected backFromCreateRelatedFeaturePanel(): void {
    if (this._createRelatedFeature.value) {
      this._showSubmitCancelButton = false;
    }
    //on back form will be closed, so update the form state
    this.backFromSelectedPanel();
  }

  /**
   * On creating the feature is failed, show the error message
   *
   * @param evt Event which has feature failed message
   * @protected
   */
  protected createFeatureFailed(evt: CustomEvent): void {
    console.error(evt.detail);
    this._featureCreationFailedErrorMsg = evt.detail.message;
  }

  /**
   * On submit report navigate to the layer list home page and refresh the layer list
   *
   * @protected
   */
  protected async onReportSubmitted(): Promise<void> {
    void this.updateNonVisibleLayersOnMap(false);
    await this.navigateToHomePage();
    this._reportSubmitted = true;
    this._updatedProgressBarStatus = 25;
    //on report submit form will be closed, so update the form state
    if (this._showFullPanel) {
      this.updatePanelState(this._sidePanelCollapsed, false);
    }
  }

  /**
   * On adding the is failed, show the error message
   *
   * @param evt Event which has comment failed message
   * @protected
   */
  protected addCommentFailed(evt: CustomEvent): void {
    console.error(evt.detail);
    this._addingCommentFailed = true;
  }

  /**
   * On submit comment navigate to the feature list and refresh the feature details
   *
   * @protected
   */
  protected async onCommentSubmitted(): Promise<void> {
    this._commentSubmitted = true;
    this.backFromSelectedPanel();
    this._showLoadingIndicator = true;
    //update the feature details to reflect the like, dislike and comment values
    this._featureDetails.value && await this._featureDetails.value.refresh(this._currentFeature);
    setTimeout(() => {
      this._showLoadingIndicator = false;
    }, 300);
  }

  /**
   * Navigates to layer-list
   *
   * @protected
   */
  protected async navigateToHomePage(): Promise<void> {
    // set the selected features and then refresh the layer list to maintain the layer's visibility state
    await this.setSelectedFeatures([]);
    if (this._layerList.value) {
      await this._layerList.value.refresh();
    }
    if (this._editableLayerIds.length === 1) {
      this._featureList.value && await this._featureList.value.refresh();
      this._flowItems = ['feature-list'];
    } else {
      this._flowItems = ['layer-list'];
    }
  }

  /**
   * On layer select open the feature create flow item
   *
   * @param evt Event which has details of selected layerId and layerName
   * @protected
   */
  protected async navigateToCreateFeature(evt: any): Promise<void> {
    if (evt.detail.layerId && evt.detail.layerName) {
      await this.setSelectedLayer(evt.detail.layerId, evt.detail.layerName);
    }

    void this.updateNonVisibleLayersOnMap(true);
    // get the form template elements to pass in create-feature to create a LEVELID field in feature-form
    this._getFormElements();
    this._showSubmitCancelButton = false;
    this.updatePanelState(false, true);
    this._flowItems = [...this._flowItems, 'feature-create'];
  }

  /**
   * On report an incident button click open the create a report panel with the layer list
   *
   * @protected
   */
  protected navigateToChooseCategory(): void {
    this.updatePanelState(false, true);
    this._flowItems = [...this._flowItems, 'reporting-layer-list'];
  }

  /**
   * updates the non visible layer visibility
   *
   * @param visible boolean value to set the layers visibility
   */
  protected updateNonVisibleLayersOnMap(visible: boolean): void {
    const isNonVisibleValidLayerSelected = this._nonVisibleValidLayers.find(layer => layer.id === this._selectedLayerId);
    if (isNonVisibleValidLayerSelected && this._selectedLayer) {
      this._selectedLayer.set('visible', visible);
    }
  }

  /**
   * When layer list is loaded, we will receive the list of layers, if its  means we don't have any valid layer to be listed
   *
   * @param evt Event which has list of layers
   * @protected
   */
  protected async layerListLoaded(evt: CustomEvent): Promise<void> {
    // Check if user is present on the layer panel or if first component is feature list
    // then only allow to store the non-reporting valid layers to avoid the feature visbility issue on map
    const presentOnLayerListPanel = (this._layerList.value &&
      this._flowItems[this._flowItems.length - 1] === 'layer-list') || this._flowItems[0] === 'feature-list';
    if (presentOnLayerListPanel) {
      const layersListed = evt.detail;
      //consider only the layers listed in the layer-list component
      const allMapLayers = await getAllFeatureLayers(this.mapView);
      const reportingEnabledLayerIds = [];
      this._validLayers = [];
      this._nonVisibleValidLayers = [];
      allMapLayers.forEach((eachLayer: __esri.FeatureLayer) => {
        if (layersListed.includes(eachLayer.id)) {
          this._validLayers.push(eachLayer);
          if (!eachLayer.visible) {
            this._nonVisibleValidLayers.push(eachLayer);
          }
          //create list of reporting enabled layers
          if (this._getLayersConfig(eachLayer.id)?.reporting &&
            this._layerItemsHash[eachLayer.id] && this._layerItemsHash[eachLayer.id].supportsAdd) {
            reportingEnabledLayerIds.push(eachLayer.id);
          }
        }
      });
      //handleMap click on layer list loaded
      this.handleMapClick();
      //When we have any reporting layer then only show the create report button on layerList
      this._hasValidLayers = reportingEnabledLayerIds.length > 0;
      //navigate to the feature details if URL params found
      if (!this._urlParamsLoaded) {
        this._urlParamsLoaded = true;
        await this.loadFeatureFromURLParams();
      }
    }
  }

  /**
   * On click of layer list item show feature list
   *
   * @param evt Event which has details of selected layerId and layerName
   * @protected
   */
  protected async displayFeaturesList(evt: CustomEvent): Promise<void> {
    await this.setSelectedLayer(evt.detail.layerId, evt.detail.layerName);
    void this.updateSortingOptions();
    void this.handleSelectedLayersFilter();
    this._flowItems = [...this._flowItems, 'feature-list'];
    this._prevSelectedLayerId = this._selectedLayerId;
  }

  /**
   * Updates the sorting options based on the selected sort preference.
   *
   * @protected
   */
  protected updateSortingOptions(): void {
    const sortingOption = this.sortOption === '' ? 'newest' : this.sortOption;
    const sortOrder = sortingOption === 'oldest' || sortingOption === 'lowestVoted' ? 'asc' : 'desc';
    const likeField = this.reportingOptions?.[this._selectedLayerId]?.like ?
      this.reportingOptions?.[this._selectedLayerId]?.likeField : '';
    const sortField = (this._selectedLayer && (sortingOption === 'newest' || sortingOption === 'oldest')) ?
      this._selectedLayer.objectIdField : likeField;
    this._updatedSorting = {
      field: sortField || "",
      order: sortOrder,
    };
    this._updatedSortOption = !likeField && (sortingOption === 'highestVoted' || sortingOption === 'lowestVoted') ?
      'newest' : sortingOption;
  }

  /**
   * On back from filter panel get the filter's init state
   *
   * @protected
   */
  protected async backFromFilterPanel(): Promise<void> {
    if (this._filterList.value != null) {
      this._currentLayerExpressions = await this._filterList.value.getCurrentLayerExpressions();
    }
    this._featureList.value && await this._featureList.value.refresh();
    this.backFromSelectedPanel();
  }

  /**
   * On back from selected panel navigate to the previous panel
   *
   * @protected
   */
  protected backFromSelectedPanel(): void {
    this._updatedProgressBarStatus = 25;
    const updatedFlowItems = [...this._flowItems];
    // when back from comment details or add comment page don't clear the highlighted feature of map
    if (!(updatedFlowItems[updatedFlowItems.length - 1] === 'comment-details' ||
        updatedFlowItems[updatedFlowItems.length - 1] === 'add-comment')) {
      this.clearHighlights();
    }

    // update the panel to the default state while coming back from Reports creation
    if (
      updatedFlowItems[updatedFlowItems.length - 1] === 'reporting-layer-list' ||
      (updatedFlowItems[updatedFlowItems.length - 1] === 'feature-create' &&
        (updatedFlowItems[0] === 'feature-list' || updatedFlowItems[updatedFlowItems.length - 2] === 'feature-list'))
    ) {
      this.updatePanelState(this._sidePanelCollapsed, false);
    }
    updatedFlowItems.pop();
    //Back to layer list, and return as the flowItems will be reset in navigateToHomePage
    if (updatedFlowItems.length === 1 && updatedFlowItems[0] === 'layer-list') {
      void this.navigateToHomePage();
      return;
    }
    this._flowItems = [...updatedFlowItems];
  }

  /**
   * Toggle side panel in case of mobile mode
   *
   * @protected
   */
  protected toggleSidePanel(): void {
    this._sidePanelCollapsed = !this._sidePanelCollapsed;
    this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
  }

  /**
   * Updates the Panel state
   *
   * @param sidePanelCollapsed side panel collapsed state
   * @param showFullPanel updated panel state
   * @protected
   */
  protected updatePanelState(sidePanelCollapsed: boolean, showFullPanel: boolean): void {
    this._sidePanelCollapsed = sidePanelCollapsed;
    this._showFullPanel = showFullPanel;
    this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
  }

  /**
   * When feature is selected from list store that and show feature details
   *
   * @param evt Event which has details of selected feature
   */
  protected async onFeatureSelectFromList(evt: CustomEvent): Promise<void> {
    this._showLoadingIndicator = true;
    await this.setSelectedFeatures([evt.detail]);
    this._flowItems = [...this._flowItems, 'feature-details'];
  }

  /**
   * Gets related table id of the selected feature's layer
   *
   * @protected
   */
  protected async getRelatedTable(): Promise<void> {
    const selectedLayer = this._currentFeature?.layer as __esri.FeatureLayer;
    const allTables = await getAllTables(this.mapView);
    selectedLayer.relationships?.some(relationship => {
      const relatedTables = allTables.filter(
        table => selectedLayer.url === (table as __esri.FeatureLayer).url &&
          (table as __esri.FeatureLayer).layerId === relationship.relatedTableId,
      );
      if (relatedTables && relatedTables.length > 0) {
        this._relatedTable = relatedTables[0] as __esri.FeatureLayer;
        return true;
      } else {
        return false;
      }
    });
  }

  /**
   * Show loading indicator while updating the feature details component
   *
   * @param isLoading is feature detail component loading
   */
  protected async updatingFeatureDetails(isLoading: boolean): Promise<void> {
    this._showLoadingIndicator = isLoading;
  }

  /**
   * On Feature details change update the Layer title and the current selected layer id
   *
   * @param evt Event hold the details of current feature graphic from the feature-details
   * @protected
   */
  protected async selectionChanged(evt: CustomEvent): Promise<void> {
    void this.updatingFeatureDetails(true);
    await this.setCurrentFeature(evt.detail.selectedFeature[0]);
    void this.highlightOnMap(evt.detail.selectedFeature[0]);
    this._selectedFeatureIndex = evt.detail.selectedFeatureIndex;
    //update the feature details to reflect the like, dislike and comment values
    this._featureDetails.value && await this._featureDetails.value.refresh(evt.detail.selectedFeature[0]);
  }

  /** Shows the add comments panel */
  protected showAddCommentsPanel(): void {
    this._flowItems = [...this._flowItems, 'add-comment'];
  }

  /**
   * When comment is selected from list store that and show comment details
   *
   * @param evt Event which has details of selected feature
   * @protected
   */
  protected async onCommentSelectFromList(evt: CustomEvent): Promise<void> {
    this._selectedRelatedFeature = [evt.detail];
    this._flowItems = [...this._flowItems, 'comment-details'];
  }

  /**
   * Get feature list of the selected feature layer
   *
   * @param layerId Layer id
   * @param layerName Layer name
   * @returns feature list node
   * @protected
   */
  protected getFeatureListFlowItem(layerId: string, layerName: string): JsxNode {
    const canCreateReports = this._getLayersConfig(this._selectedLayerId)?.reporting &&
      this._layerItemsHash[this._selectedLayerId].supportsAdd;
    const showFilterIcon = this._currentLayerExpressions?.length;
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={layerName}
        loading={!this.isMobile && this._showLoadingIndicator}
        oncalciteFlowItemBack={this.backFromSelectedPanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'feature-list'}
      >
        {this._toggleSort()}
        <calcite-action
          icon="sort-ascending-arrow"
          id="sort-popover"
          slot={'header-actions-end'}
          text={this._translations.sort || ""}
          title={this._translations.sort}
        />
        {showFilterIcon && (
          <calcite-action
            icon="filter"
            indicator={this._filterActive}
            onClick={() => {
              this.isMobile ? this._toggleFilter() : (this._flowItems = [...this._flowItems, 'filter-panel']);
            }}
            slot={'header-actions-end'}
            text={this._translations.filter || ""}
            title={this._translations.filter}
          />
        )}
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        {this.enableNewReports && canCreateReports && (
          <calcite-button
            appearance="solid"
            onClick={this.navigateToCreateFeature}
            slot="footer"
            width="full"
          >
            {this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText}
          </calcite-button>
        )}
        {/* TODO removed fullHeight*/}
        <calcite-panel>
          {
            <feature-list
              applyLayerViewFilter={this.showMyReportsOnly}
              class="height-full"
              filterByMapExtent={this.filterByMapExtent}
              highlightOnHover
              locale={this.locale}
              mapView={this.mapView}
              noFeaturesFoundMsg={this._translations.featureErrorMsg}
              onfeatureSelect={this.onFeatureSelectFromList}
              pageSize={30}
              ref={this._featureList}
              reportingOptions={this.reportingOptions}
              selectedLayerId={layerId}
              showFeatureSymbol={this.showFeatureSymbol}
              sortingInfo={this._updatedSorting}
            />
          }
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Returns the calcite-flow item for filter
   *
   * @returns Node
   * @protected
   */
  protected getFilterPanel(): JsxNode {
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this._translations?.filterLayerTitle?.replace('{{title}}', this._selectedLayerName)}
        loading={this._showLoadingIndicator}
        oncalciteFlowItemBack={this.backFromFilterPanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'filter-panel'}
      >
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        <div class={'width-full'} slot="footer">
          <div class={'width-full'} slot="footer">
            <calcite-button
              appearance="solid"
              class={'footer-top-button footer-button'}
              disabled={!this._filterActive}
              onClick={this.resetFilterList}
              width="full"
            >
              {this._translations.resetFilter}
            </calcite-button>
            <calcite-button
              appearance="outline"
              class={'footer-button'}
              onClick={this.backFromFilterPanel}
              width="full"
            >
              {this._translations.close}
            </calcite-button>
          </div>
        </div>
        {/* TODO removed fullHeight*/}
        <calcite-panel>
          <instant-apps-filter-list
            autoUpdateUrl={false}
            closeBtnOnClick={() => undefined}
            comboboxOverlayPositioning="fixed"
            layerExpressions={this._currentLayerExpressions}
            onfilterListReset={() => void this._handleFilterListReset()}
            onfilterUpdate={() => {
              const filterCount = this._filterList.value?.filterCount;
              if (filterCount !== undefined) {
                void this._handleFilterUpdate(filterCount > 0)
              }
            }}
            ref={this._filterList}
            resetBtn={false}
            resetFiltersOnDisconnect={false}
            view={this.mapView}
            zoomBtn={false}
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Returns the calcite-flow item for feature details
   *
   * @returns Node
   */
  protected getFeatureDetailsFlowItem(): JsxNode {
    const relationships = this._selectedLayer?.relationships;
    const showCommentBtn = this._getLayersConfig(
      this._selectedLayerId)?.comment && relationships && relationships.length > 0 && this._relatedTable;
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this._selectedLayerName}
        loading={this._showLoadingIndicator}
        oncalciteFlowItemBack={this.backFromSelectedPanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'feature-details'}
      >
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        {/* Create share button */}
        <instant-apps-social-share
          autoUpdateShareUrl={false}
          class={'share-node'}
          embed={false}
          flipRtl={true}
          popoverButtonIconScale="s"
          ref={this._shareNode}
          removePopoverOffset={true}
          scale="m"
          shareButtonColor="neutral"
          shareButtonType="action"
          slot={'header-actions-end'}
          socialMedia={true}
          view={this.mapView}
        />
        {this._selectedFeature.length > 1 && this.getFeaturesPagination()}
        <calcite-panel>
          <feature-details
            class={'full-height'}
            enableSnapping={this.enableSnapping}
            graphics={this._selectedFeature}
            layerItemsHash={this._layerItemsHash}
            locale={this.locale}
            mapView={this.mapView}
            onaddComment={this.showAddCommentsPanel}
            oncommentSelect={this.onCommentSelectFromList}
            onfeatureSelectionChange={this.selectionChanged}
            onlikeOrDislikeClicked={() => {
              this._featureList.value && void this._featureList.value.refresh(true);
            }}
            onloadingStatus={evt => void this.updatingFeatureDetails(evt.detail)}
            ref={this._featureDetails}
            reportingOptions={this.reportingOptions}
            showFullCommentTitle={this.showFullCommentTitle}
            showUserImageInCommentsList={this.showUserImageInCommentsList}
          />
          {showCommentBtn && (
            <calcite-button
              appearance="solid"
              onClick={this.showAddCommentsPanel}
              slot="footer"
              width="full"
            >
              {this.commentButtonText || this._translations.comment}
            </calcite-button>
          )}
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Returns the pagination for the multiple features
   * Create pagination to avoid the overlap of like, dislike and comment section
   *
   * @returns Node
   */
  protected getFeaturesPagination(): JsxNode {
    return (
      <div class="feature-pagination">
        <div>
          <calcite-button
            appearance="transparent"
            disabled={false}
            iconStart="chevron-left"
            id="solutions-back"
            onClick={() => this._featureDetails.value && void this._featureDetails.value.back()}
            scale="s"
            width="full"
          />
          <calcite-tooltip
            placement="top"
            referenceElement="solutions-back"
          >
            <span>{this._translations.back}</span>
          </calcite-tooltip>
        </div>
        <calcite-button
          appearance="transparent"
          onClick={() => this._featureDetails.value && void this._featureDetails.value.toggleListView()}
          scale="s"
        >
          <span class="pagination-count">
            {this._getCount()}
          </span>
        </calcite-button>
        <div>
          <calcite-button
            appearance="transparent"
            disabled={false}
            iconStart="chevron-right"
            id="solutions-next"
            onClick={() => this._featureDetails.value && void this._featureDetails.value.next()}
            scale="s"
            width="full"
          />
          <calcite-tooltip
            placement="top"
            referenceElement="solutions-next"
          >
            <span>
              {this._translations.next}
            </span>
          </calcite-tooltip>
        </div>
      </div>
    );
  }

  /**
   * Returns the calcite-flow item for comment details
   *
   * @returns Node
   */
  protected getCommentDetailsFlowItem(): JsxNode {
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this._relatedTable.title || ""}
        oncalciteFlowItemBack={this.backFromSelectedPanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'comment-details'}
      >
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        {/* TODO removed fullHeight*/}
        <calcite-panel>
          <info-card
            allowEditing={false}
            enableSnapping={this.enableSnapping}
            graphics={this._selectedRelatedFeature}
            highlightEnabled={false}
            isLoading={false}
            isMobile={false}
            locale={this.locale}
            mapView={this.mapView}
            paginationEnabled={false}
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Returns the calcite-flow item for add comment
   *
   * @returns Node
   */
  protected getAddCommentFlowItem(): JsxNode {
    return (
      <calcite-flow-item
        collapsed={this.isMobile && this._sidePanelCollapsed}
        heading={this._relatedTable.title || ""}
        oncalciteFlowItemBack={this.backFromCreateRelatedFeaturePanel}
        selected={this._flowItems[this._flowItems.length - 1] === 'add-comment'}
      >
        {this.isMobile && this.getActionToExpandCollapsePanel()}
        <div class={'width-full'} slot="footer">
          {this._showSubmitCancelButton && (
            <div class={'width-full'} slot="footer">
              <calcite-button
                appearance="solid"
                class={'footer-top-button footer-button'}
                onClick={this.onCreateRelatedFeatureSubmitButtonClick}
                width="full"
              >
                {this._translations.submit}
              </calcite-button>
              <calcite-button
                appearance="outline"
                class={'footer-button'}
                onClick={this.backFromCreateRelatedFeaturePanel}
                width="full"
              >
                {this._translations.cancel}
              </calcite-button>
            </div>
          )}
        </div>
        <calcite-panel>
          <create-related-feature
            customizeSubmit
            enableSnapping={this.enableSnapping}
            locale={this.locale}
            mapView={this.mapView}
            onfail={this.addCommentFailed}
            onformReady={this.onFormReady}
            onisActionPending={this.showSubmitCancelButton}
            onsuccess={this.onCommentSubmitted}
            ref={this._createRelatedFeature}
            selectedFeature={this._currentFeature}
            table={this._relatedTable}
          />
        </calcite-panel>
      </calcite-flow-item>
    );
  }

  /**
   * Sets the selected features and updates the first feature as the current selected feature
   *
   * @param features Graphics array of the features selected
   */
  protected async setSelectedFeatures(features: __esri.Graphic[]): Promise<void> {
    this._selectedFeature = features;
    await this.setCurrentFeature(this._selectedFeature.length ? this._selectedFeature[0] : undefined);
  }

  /**
   * Set the object id of the current selected feature, and also updates the current selected layer details
   *
   * @param selectedFeature Graphic currently shown in feature details
   */
  protected async setCurrentFeature(selectedFeature?: __esri.Graphic | undefined): Promise<void> {
    this._currentFeature = selectedFeature;
    if (selectedFeature && selectedFeature.layer) {
      const layer = selectedFeature.layer as __esri.FeatureLayer;
      layer.title && void this.setSelectedLayer(layer.id, layer.title);
      this._currentFeatureId = selectedFeature.attributes[layer.objectIdField];
      // check if comments are configured and relationship is present then only get the related table
      const isCommentTablePresent = this._getLayersConfig(layer.id)?.comment && layer.relationships &&
        layer.relationships.length > 0;
      if (isCommentTablePresent) {
        await this.getRelatedTable();
      }
    } else {
      if (this._editableLayerIds.length > 1) {
        void this.setSelectedLayer('', '');
        void this.handlePrevLayersFilter();
      }
      this._currentFeatureId = '';
    }
    this._updateShareURL();
  }

  /**
   * Highlights the feature on map
   *
   * @param selectedFeature Graphic currently shown in feature details
   */
  protected async highlightOnMap(selectedFeature?: __esri.Graphic): Promise<void> {
    // if a feature is already highlighted, remove the previous highlight
    this.clearHighlights();
    // highlight the newly selected feature only when it has valid geometry
    if (selectedFeature && selectedFeature.geometry && selectedFeature.layer && selectedFeature.layer.id !== undefined) {
      const selectedLayerView = await getFeatureLayerView(this.mapView, selectedFeature.layer.id.toString());
      if (selectedLayerView) {
        // remove previous highlight options (if any) to highlight the feature by default color
        selectedLayerView.highlightOptions = null;
        const oid = Number(selectedFeature.getObjectId());
        this._highlightHandle = await highlightFeatures([oid], selectedLayerView, this.mapView, true, this.zoomToScale);
      }
    }
    void this.updatingFeatureDetails(false);
  }

  /**
   * Clears the highlight
   *
   * @protected
   */
  protected clearHighlights(): void {
    //if a feature is already highlighted, then remove the highlight
    if (this._highlightHandle) {
      this._highlightHandle.remove();
    }
  }

  /**
   * Returns the action button to Expand/Collapse side panel in mobile mode
   *
   * @protected
   */
  protected getActionToExpandCollapsePanel(): JsxNode {
    return (
      <calcite-action
        icon={this._sidePanelCollapsed ? 'chevrons-up' : 'chevrons-down'}
        onClick={this.toggleSidePanel}
        slot="header-actions-end"
        text={(this._sidePanelCollapsed ? this._translations.expand : this._translations.collapse) || ""}
      />
    );
  }

  /**
   * Set the current map info when maps change
   *
   * @protected
   */
  protected async setMapView(): Promise<void> {
    await this.getLayersToShowInList();
    // filter/update the feature(s) if any filter/condition is already applied
    await this._updateFeatures();
    // if only one valid layer is present then directly render features list
    if (this._editableLayerIds?.length === 1) {
      await this.renderFeaturesList();
    } else {
      this._flowItems = ['layer-list'];
    }

    this.mapView.popupEnabled = false;
    if (this._defaultCenter && this._defaultLevel) {
      await this.mapView.goTo({
        center: this._defaultCenter,
        zoom: this._defaultLevel,
      });
      this._defaultCenter = undefined;
      this._defaultLevel = undefined;
    }
  }

  /**
   * Handle map click event
   *
   * @param layers Array of layerIds
   * @protected
   */
  protected handleMapClick(): void {
    if (this._mapClickHandle) {
      this._mapClickHandle.remove();
    }
    this._mapClickHandle = this.reactiveUtils.on(() => this.mapView, 'click', this.onMapClick.bind(this));
  }

  /**
   * On map click do hitTest and get the clicked graphics from both reporting and non-reporting layers, and show feature details
   *
   * @param event IMapClick map click event details
   * @protected
   */
  protected async onMapClick(event: IMapClick): Promise<void> {
    //disable map popup
    this.mapView.popupEnabled = false;
    // Perform a hitTest on the View
    const hitTest = await this.mapView.hitTest(event);
    if (hitTest.results.length > 0) {
      const clickedGraphics: __esri.Graphic[] = [];
      hitTest.results.forEach(function (result) {
        // check if the result type is graphic
        if (result.type === 'graphic') {
          clickedGraphics.push(result.graphic);
        }
      });
      const reportingLayerGraphics = clickedGraphics.filter(graphic => {
        if (graphic.layer?.type === "feature") {
          const layer = graphic.layer as __esri.FeatureLayer;
          return this._validLayers.includes(layer);
        } else {
          return false;
        }
      });
      const nonReportingLayerGraphics = clickedGraphics.filter(graphic => {
        if (graphic.layer?.type === "feature") {
          const layer = graphic.layer as __esri.FeatureLayer;
          return !this._validLayers.includes(layer) && layer?.popupEnabled && layer?.id;
        } else {
          return false;
        }
      });

      // if clicked graphic's layer is one of the reporting layers then show details in layer panel
      if (reportingLayerGraphics.length > 0) {
        //update the selectedFeature
        await this.setSelectedFeatures(reportingLayerGraphics);
        //if featureDetails not open then add it to the list else just reInit flowItems which will update details with newly selected features
        // eslint-disable-next-line unicorn/prefer-ternary
        if (this._flowItems.length && this._flowItems.includes('feature-details')) {
          this._flowItems = [...this._flowItems.slice(0, this._flowItems.indexOf('feature-details') + 1)];
          await this.highlightOnMap(clickedGraphics[0]);
        } else {
          this._flowItems = [...this._flowItems, 'feature-details'];
        }
      }

      // if clicked graphic's layer is from non reporting layers then show popup on map
      if (nonReportingLayerGraphics.length > 0) {
        this.mapView.popupEnabled = true;
        const options = {
          features: nonReportingLayerGraphics,
          updateLocationEnabled: true,
        };
        await this.mapView.openPopup(options);
      }
    }
  }

  /**
   * Get the current index of total string
   *
   * @returns the index of total string
   * @protected
   */
  protected _getCount(): string {
    const index = (this._selectedFeatureIndex + 1).toString();
    const total = this._selectedFeature.length.toString();
    return (this._translations.indexOfTotal || "").replace('{{index}}', index).replace('{{total}}', total);
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof CrowdsourceReporter_T9n;
  // }

  /**
   * Applies a definition expression when floor field and level are available
   *
   * @param layer FeatureLayer on which the definitionExpression should be updated
   * @protected
   */
  protected _updateFloorDefinitionExpression(layer: __esri.FeatureLayer): void {
    const floorField = layer?.floorInfo?.floorField;
    // update the layer definition expression
    const floorExp = `${floorField} = '${this.floorLevel}'`;
    const defExp = layer.definitionExpression;
    layer.definitionExpression = defExp && defExp?.indexOf(this._floorExpression) > -1 ?
      defExp.replace(this._floorExpression, floorExp) : floorExp;
    this._floorExpression = floorExp;
  }

  /**
   * Gets the form template elements
   *
   * @protected
   */
  protected _getFormElements(): void {
    const layer = this._selectedLayer;
    const floorField = layer?.floorInfo?.floorField;
    if (floorField && this.floorLevel && layer?.formTemplate) {
      const formElement = this._formElements.find((elm: any) => elm.id === layer.id);
      if (this._formElements.length === 0 || !formElement) {
        this._formElements.push({
          id: layer.id,
          orgElements: layer.formTemplate.elements,
          orgExpressionInfos: layer.formTemplate.expressionInfos,
        });
      }
    }
  }

  /**
   * Returns the ids of all OR configured layers that support edits with the update capability
   *
   * @param hash each layer item details
   * @param layersEditingDisabled list layer ids for which editing is disabled
   * @returns array of editable layer ids
   */
  protected reduceToConfiguredLayers(
    hash: ILayerItemsHash,
    layersEditingDisabled: string[]
  ): string[] {
    return Object.keys(hash).reduce((prev, cur) => {
      // check if reporting options exists consider the visible prop if else just check the supports Add
      const showLayer = this.reportingOptions ? this._getLayersConfig(cur)?.visible : hash[cur].supportsAdd;
      //show layer only when editing is enabled
      if (!layersEditingDisabled.includes(cur) && showLayer) {
        prev.push(cur);
      }
      return prev;
    }, [] as string[]);
  }

  /**
   * Refreshes the layer and feature list
   *
   * @protected
   */
  protected refreshLists(): void {
    // added setTimeout for when the value of prop is updated then refresh the lists
    setTimeout(() => {
      // refresh layer list when user is on layer list panel
      if (this._layerList.value && this._flowItems[this._flowItems.length - 1] === 'layer-list') {
        void this._layerList.value.refresh();
      }
      if (this._featureList.value) {
        void this._featureList.value.refresh();
      }
    }, 50);
  }

  /**
   * updates the features for layer/feature list
   *
   * @protected
   */
  protected async _updateFeatures(): Promise<void> {
    for (const eachLayerId of this._editableLayerIds) {
      const featureLayerView = await getFeatureLayerView(this.mapView, eachLayerId);
      if (featureLayerView) {
        // In case of show my features add filter for Featurelayerview
        await this._showMyFeaturesOnly(featureLayerView);
        const floorField = featureLayerView.layer?.floorInfo?.floorField;
        if (floorField && this.floorLevel) {
          // Update the layer's definition as per selected floor level from map for all editable layers
          this._updateFloorDefinitionExpression(featureLayerView.layer);
        }
      }
    }
  }

  /**
   * Show only loggedIn user's features
   *
   * @param featureLayerView on which the filter should be applied
   * @protected
   */
  protected async _showMyFeaturesOnly(featureLayerView: __esri.FeatureLayerView): Promise<void> {
    const loggedInUserName = (this.mapView.map as any).portalItem.portal?.credential?.userId;
    if (loggedInUserName && featureLayerView) {
      const creatorField = featureLayerView.layer.editFieldsInfo?.creatorField.toLowerCase();
      featureLayerView.filter =
        this.showMyReportsOnly && creatorField
          ? new this.FeatureFilter({
              where: creatorField + "='" + loggedInUserName + "'",
            }) as any
          : null;
    }
  }

  /**
   * Creates the list of layers to be listed in layer list
   *
   * @protected
   */
  protected async getLayersToShowInList(): Promise<void> {
    const layerItemsHash = (await getMapLayerHash(this.mapView, true)) as ILayerItemsHash;
    const allMapLayers = await getAllFeatureLayers(this.mapView);
    const layersEditingDisabled: string[] = [];
    allMapLayers.forEach((eachLayer: __esri.FeatureLayer) => {
      if (eachLayer?.type === 'feature' && eachLayer?.editingEnabled && eachLayer?.capabilities?.operations?.supportsAdd) {
        layerItemsHash[eachLayer.id].supportsAdd = true;
      }
      if (!eachLayer?.editingEnabled) {
        layersEditingDisabled.push(eachLayer.id);
      }
    });
    this._editableLayerIds = this.reduceToConfiguredLayers(layerItemsHash, layersEditingDisabled);
    this._layerItemsHash = layerItemsHash;
  }

  /**
   * renders feature list
   *
   * @protected
   */
  protected async renderFeaturesList(): Promise<void> {
    this._flowItems = ['feature-list'];
    const evt = {
      detail: this._editableLayerIds,
    } as CustomEvent;
    await this.layerListLoaded(evt);
    await this.setSelectedLayer(this._validLayers[0].id, this._validLayers[0]?.title || "");
    void this.updateSortingOptions();
    void this.handleSelectedLayersFilter();
  }

  /**
   * Updates the share url for current selected feature
   *
   * @protected
   */
  protected _updateShareURL(): void {
    const url = this._shareNode.value?.shareUrl;
    if (!url) {
      return;
    }
    const urlObj = new URL(url);
    //set the selected layers id
    if (this._selectedLayerId) {
      urlObj.searchParams.set('layerid', this._selectedLayerId);
    } else {
      urlObj.searchParams.delete('layerid');
    }
    //Set the selected features objectid
    if (this._selectedFeature?.length) {
      urlObj.searchParams.set('oid', this._currentFeatureId);
    } else {
      urlObj.searchParams.delete('oid');
    }
    if (this._shareNode.value) {
      //update the url in share component
      this._shareNode.value.shareUrl = urlObj.href;
    }
  }

  /**
   * Navigates to selected features detail based on the URL params
   *
   * @protected
   */
  protected async loadFeatureFromURLParams(): Promise<void> {
    if (this.center && this.level) {
      await this.mapView.goTo({
        center: this.center.split(';').map(Number),
        zoom: this.level,
      });
    }
    if (this.layerId && this.objectId) {
      const layer = await getLayerOrTable(this.mapView, this.layerId);
      if (layer) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = await queryFeaturesByID([Number(this.objectId)], layer, [], true, this.mapView.spatialReference);
        if (featureSet.length) {
          //update the selectedFeature
          await this.setSelectedFeatures(featureSet);
          //if featureDetails not open then add it to the list else just reInit flowItems
          // which will update details with newly selected features
          // eslint-disable-next-line unicorn/prefer-ternary
          if (this._flowItems.length && this._flowItems[this._flowItems.length - 1] !== 'feature-details') {
            this._flowItems = [...this._flowItems, 'feature-details'];
          } else {
            this._flowItems = [...this._flowItems];
          }
        }
      }
    }
  }

  /**
   * Handles updating the current layer expressions and definition expression for the selected layer
   *
   * @protected
   */
  protected async handleSelectedLayersFilter(): Promise<void> {
    if (this._selectedLayer) {
      const currentLayerExpressions = this.layerExpressions ?
        structuredClone(this.layerExpressions.filter(exp => exp.id === this._selectedLayerId)) : [];
      if (this._t9nLayerExpressions != null) {
        this.handleLayerExpressionsT9n(currentLayerExpressions, this._t9nLayerExpressions);
      }
      this._currentLayerExpressions = currentLayerExpressions;
      this.setActiveDefinitionExpressions();
    }
  }

  /**
   * Handles updating the previous layer's definition expression to it's initial definition expression
   *
   * @protected
   */
  protected async handlePrevLayersFilter(): Promise<void> {
    if (this._prevSelectedLayerId) {
      const prevLayer = await getLayerOrTable(this.mapView, this._prevSelectedLayerId);
      if (prevLayer) {
        prevLayer.definitionExpression = this._initDefExpressions[this._prevSelectedLayerId];
      }
    }
  }

  /**
   * Resets the selected layer's definition expression with the initial definition expression
   *
   * @protected
   */
  protected resetFilterList(): void {
    void this._filterList.value?.forceReset();
    if (this._selectedLayer != null) {
      this._selectedLayer.definitionExpression = this._initDefExpressions[this._selectedLayerId];
      this._filterActive = false;
    }
  }

  /**
   * Sets the active definition expressions for the selected layer
   *
   * @protected
   */
  protected setActiveDefinitionExpressions(): void {
    if (this._selectedLayer == null) {
      return;
    }
    const defExpressions: string[] = [];
    if (this._currentLayerExpressions && this._currentLayerExpressions?.length > 0) {
      const layerExpression = this._currentLayerExpressions[0];
      for (const expression of layerExpression.expressions) {
        const { active, definitionExpression } = expression;
        if (active && definitionExpression) {
          defExpressions.push(`(${definitionExpression})`);
        }
      }
      this._filterActive = defExpressions.length > 0;
      this.updateFilterLayerDefExpression(defExpressions, layerExpression.operator);
    }
  }

  /**
   * Updates the selected layer's definition expression based on the active expressions
   *
   * @protected
   */
  protected updateFilterLayerDefExpression(defExpressions: string[], operator: string): void {
    const initDefExpression = this._initDefExpressions[this._selectedLayerId];
    const combinedExpressions =
      defExpressions?.length > 0 && initDefExpression
        ? `(${defExpressions.join(operator)}) AND (${initDefExpression})`
        : defExpressions.length > 0
          ? defExpressions.join(operator)
          : initDefExpression;
    if (this._selectedLayer) {
      this._selectedLayer.definitionExpression = combinedExpressions;
    }
  }

  /**
   * Sets the initial definition expressions for all the feature layers
   *
   * @protected
   */
  protected setInitExpressions(): void {
    this._initDefExpressions = {};
    if (this.mapView == null) {
      return;
    }

    const map = this.mapView.map as __esri.WebMap | __esri.WebScene;

    map.allLayers.concat(map.allTables).forEach(layer => {
      if (layer.type !== 'feature') {
        return;
      }

      const fl = layer as __esri.FeatureLayer;
      this._initDefExpressions[fl.id] = fl.definitionExpression || "";
    });
  }

  /**
   * Handles updating the layer expressions with the translated strings
   *
   * @protected
   */
  protected handleLayerExpressionsT9n(layerExpressions: ILayerExpression[], layerExpressionsT9n: ILayerExpression[]): void {
    layerExpressions?.forEach(layerExpression => {
      const t9nLayerExpression = layerExpressionsT9n?.find(t9nLayerExpression => t9nLayerExpression.id === layerExpression.id);
      if (t9nLayerExpression != null) {
        layerExpression.title = t9nLayerExpression.title;
        layerExpression.expressions?.forEach(expression => {
          const t9nExpression = t9nLayerExpression.expressions?.find(t9nExpression => t9nExpression.id === expression.id);
          if (t9nExpression != null) {
            expression.name = t9nExpression.name;
          }
        });
      }
    });
  }
}
