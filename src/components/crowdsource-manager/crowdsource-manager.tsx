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

import type T9nStrings from './assets/t9n/messages.en.json';
import {
  AppLayout,
  ELayoutMode,
  IBasemapConfig,
  IMapChange,
  IMapInfo,
  ISearchConfiguration,
  theme
} from '../../utils/interfaces';
import { getLayerOrTable } from '../../utils/mapViewUtils';
import { LayerExpression } from '@arcgis/instant-apps-components';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './crowdsource-manager.css';
import type { MapCard } from '../map-card/map-card';
import type { LayerTable } from '../layer-table/layer-table';

declare global {
  interface DeclareElements {
    'crowdsource-manager': CrowdsourceManager;
  }
}

export class CrowdsourceManager extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listenOn<CustomEvent>(window, 'featureSelectionChange', this.featureSelectionChange);
    this.listenOn(window, 'popupClosed', this.popupClosed);
    this.listenOn<CustomEvent>(window, 'layoutChanged', this.layoutChanged);
    this.listenOn<CustomEvent>(window, 'mapChanged', this.mapChanged);
    this.listenOn<CustomEvent>(window, 'layerSelectionChange', this.layerSelectionChange);
    this.listenOn<CustomEvent>(window, 'showDelete', this.showDelete);
    this.listenOn<CustomEvent>(window, 'idsFound', this.idsFound);
  }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('appLayout')) {
      this.appLayoutWatchHandler(this.appLayout, changes.get('appLayout'));
    }

    if (changes.has('enableZoom') && (this.hasUpdated || this.enableZoom !== true)) {
      this.enableZoomWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /**
   * AppLayout: The type of layout the application should use.
   * Valid values: "mapView" or "tableView" or "splitView"
   */
  @property() appLayout: AppLayout;

  /** Array of objects containing proxy information for premium platform services. */
  @property() appProxies: any;

  /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
  @property() basemapConfig: IBasemapConfig;

  /**
   * boolean: When true a cover page has been enabled in the consuming application.
   * Also when true a floating button will be shown in the lower right of the window that
   * will emit an event when clicked that the consuming application can respond to that will open the cover page.
   */
  @property() coverPageEnabled: boolean;

  /** string: custom notification text to display in the card manager */
  @property() customInfoText: string;

  /** string: default layout the application should use */
  @property() defaultAppLayout: AppLayout;

  /**
   * string: default center point values for the map
   * ; delimited x;y pair
   */
  @property() defaultCenter = '';

  /** string: Global ID of the feature to select */
  @property() defaultGlobalId = '';

  /** string: when provided this layer ID will be used when the app loads */
  @property() defaultLayer = '';

  /** string: default zoom level */
  @property() defaultLevel = '';

  /** string: Object ID of feature to select */
  @property() defaultOid = '';

  /** string: Item ID of the web map that should be selected by default */
  @property() defaultWebmap = '';

  /**
   * boolean: when true we will honor field order and visibility that may have been defined
   * in the map viewer if no field order is defined in the mapInfo.
   *
   * Field order defined in the mapInfo as would be the case for Instant App configurations
   * will always override this map level setting.
   */
  @property() honorMapFieldSettings = false;

  /**
   * boolean: When true a introduction window has been enabled in the consuming application.
   * Also when true a floating button will be shown in the lower right of the window that
   * will emit an event when clicked that the consuming application can respond to that will open the introduction window.
   */
  @property() introductionWindowEnabled = false;

  /** boolean: when true the layer table will auto refresh the data */
  @property() enableAutoRefresh = false;

  /** boolean: when true the basemap widget will be available */
  @property() enableBasemap = true;

  /** boolean: when true the layer table will support drag/drop of columns to adjust order */
  @property() enableColumnReorder = true;

  /** boolean: when true the export to csv button will be available */
  @property() enableCSV = true;

  /** boolean: when true the fullscreen widget will be available */
  @property() enableFloorFilter = true;

  /** boolean: when true the fullscreen widget will be available */
  @property() enableFullscreen = true;

  /** boolean: when true the home widget will be available */
  @property() enableHome = true;

  /** boolean: when true the legend widget will be available */
  @property() enableLegend = true;

  /** boolean: when true the search widget will be available */
  @property() enableSearch = true;

  /** boolean: when true the share widget will be available */
  @property() enableShare = false;

  /** When true the snapping options will be exposed */
  @property() enableSnapping = true;

  /** boolean: when true the zoom widget will be available */
  @property() enableZoom = true;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** IMapInfo[]: array of map infos (name and id) */
  @property() mapInfos: IMapInfo[] = [];

  /** boolean: When true only editable layers that support the update capability will be available */
  @property() onlyShowUpdatableLayers = true;

  /** string: The background color to apply to the popup header */
  @property() popupHeaderColor: string;

  /** string: The color that will be displayed on hover when expanding the popup header */
  @property() popupHeaderHoverColor: string;

  /** string: The font color that will be displayed on hover when expanding the popup header */
  @property() popupHeaderHoverTextColor: string;

  /** string: The font color to apply to the popup header */
  @property() popupHeaderTextColor: string;

  /** ISearchConfiguration: Configuration details for the Search widget */
  @property() searchConfiguration: ISearchConfiguration;

  /** boolean: When true the share options will include embed option */
  @property() shareIncludeEmbed: boolean;

  /** boolean: When true the share options will include social media sharing */
  @property() shareIncludeSocial: boolean;

  /** boolean: when true the table will be sorted by objectid in descending order by default */
  @property() showNewestFirst = true;

  /** theme: "light" | "dark" theme to be used */
  @property() theme: theme = 'light';

  /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
  @property() zoomAndScrollToSelected = false;

  /** number: default scale to zoom to when zooming to a single point feature */
  @property() zoomToScale: number;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true the delete dialog will be shown */
  @state() _deleteDialogOpen = false;

  /** boolean: when true the users can have the option to create features */
  @state() _enableCreateFeatures = true;

  /** When true the mobile footer will be hidden */
  @state() _hideFooter = false;

  /** When true the table will be hidden */
  @state() _hideTable = false;

  /** When true the component will render an optimized view for mobile devices */
  @state() _isMobile = false;

  /** When true the component will render an optimized view for mobile devices */
  @state() _isPortraitMobile = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "crowdsource-manager"});

  /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @state() _layer: __esri.FeatureLayer;

  /** Controls the layout of the application */
  @state() _layoutMode: ELayoutMode = ELayoutMode.GRID;

  /** IMapInfo: The current map info stores configuration details */
  @state() _mapInfo: IMapInfo;

  /** Stores the current map view */
  @state() _mapView: __esri.MapView;

  /** Controls the layout of the application */
  @state() _panelOpen = true;

  /** Number of selected features in the table */
  @state() _numSelected = 0;

  /** boolean: When true the filter component will be displayed */
  @state() _filterOpen = false;

  /** boolean: When true information header will be displayed */
  @state() _showInformationHeader = true;

  /** boolean: list of layer ids */
  @state() _layerIds: string[];

  /** boolean: if true panel will be in loading state */
  @state() _isLoading: boolean = true;

  /** boolean: if true map extent filter is applied */
  @state() _mapExtentFilterChecked: boolean;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true the default appLayout has been applied and should no longer override */
  protected _defaultAppLayoutHonored = false;

  /**
   * boolean: When true the map view will be set after render due to popup obstructing the view
   * MapView.when is not fired when mapView is not currently visible
   */
  protected _defaultCenterHonored = false;

  /**
   * boolean: When true the map view will be set after render due to popup obstructing the view
   * MapView.when is not fired when mapView is not currently visible
   */
  protected _defaultLevelHonored = false;

  /** number[]: the ids to be deleted */
  protected _deleteIds: number[];

  /** HTMLLayerTableElement: The layer table element */
  protected _layerTable = createRef<LayerTable['el']>();

  /** IMapChange: The current map change details */
  protected _mapChange: IMapChange;

  /** ResizeObserver: The observer that watches for screen size changes */
  protected _resizeObserver: ResizeObserver;

  /**
   * boolean: When true the map view will be set after render due to popup obstructing the view
   * MapView.when is not fired when mapView is not currently visible
   */
  protected _shouldSetMapView = false;

  /** LayerExpression[]: All layer expressions from the current filter config for the currently selected layer */
  protected _layerExpressions: LayerExpression[];

  /** HTMLInstantAppsFilterListElement: Component from Instant Apps that supports interacting with the current filter config */
  protected _filterList = createRef<HTMLInstantAppsFilterListElement>();

  /** HTMLMapCardElement: Map card refrence element */
  protected _mapCard = createRef<MapCard['el']>();

  /** boolean: True when app is directly rendered to map view layout */
  protected _isMapViewOnLoad = false;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Adjust layout based on current appLayout value */
  private appLayoutWatchHandler(newAppLayout: AppLayout, oldAppLayout?: AppLayout): void {
    if (newAppLayout !== oldAppLayout) {
      void this._layerTable.value?.validateTableUpdate(newAppLayout === 'splitView');
      this._setActiveLayout(newAppLayout);
      // update the layer if table selected while switching to map view
      if (this.appLayout === 'mapView' && this._layer?.isTable) {
        this._mapCard.value && void this._mapCard.value.updateLayer();
      }
      if (this._isMapViewOnLoad) {
        this._layerTable.value && void this._layerTable.value.refresh();
        this._isMapViewOnLoad = false;
      }
    }
  }

  /** When true the map zoom tools will be available */
  private enableZoomWatchHandler(): void {
    this._initMapZoom();
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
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

  /** Emitted on demand when a info button is clicked */
  showIntroductionWindow = createEvent();

  /** Emitted on demand when a cover page button is clicked */
  showCoverPage = createEvent();

  /** Listen for changes in feature selection and show or hide the map, popup, and table */
  private async featureSelectionChange(evt: CustomEvent): Promise<void> {
    this._numSelected = evt.detail?.length;
  }

  /** Listen for when the popup is closed in mobile mode and hide the appropriate UI elements */
  private async popupClosed(): Promise<void> {
    if (this._isPortraitMobile) {
      this.showHideMapPopupAndTable(false);
    }
  }

  /** Listen for layoutChanged event to be fired so we can adjust the layout */
  private async layoutChanged(evt: CustomEvent): Promise<void> {
    this._layoutMode = evt.detail;
  }

  /** Listen for mapChanged event to be fired then store the new mapView so components will be updated */
  private async mapChanged(evt: CustomEvent): Promise<void> {
    this._mapChange = evt.detail;
    await this._mapChange.mapView.when(async () => {
      await this._setMapView();
    });
  }

  /** Get the layer for the provided layer id */
  private async layerSelectionChange(evt: CustomEvent): Promise<void> {
    const id: string = evt.detail[0];
    const layer = await getLayerOrTable(this._mapView, id);
    layer &&
      (await layer.when(() => {
        // on render if no layer is present and only one table is present in map and app is in map view layer then change it to split layout
        if (this._layerIds.length === 0 && this.appLayout === 'mapView' && layer.isTable) {
          this.appLayout = 'splitView';
        }
        this._layer = layer;
        this._initLayerExpressions();
        this._handleFilterListReset();
        this._isLoading = false;
      }));
  }

  /** Get the feature ids and open the delete dialog */
  private async showDelete(evt: CustomEvent): Promise<void> {
    this._deleteIds = evt.detail.ids;
    this._deleteDialogOpen = true;
  }

  /** Get the layer ids from the map */
  private async idsFound(evt: CustomEvent): Promise<void> {
    this._layerIds = evt.detail.layerIds;
  }

  /**
   * Called once just after the component is first connected to the DOM.
   */
  load(): void {
    //await this._getTranslations();
    this._resizeObserver = new ResizeObserver(() => this._onResize());
  }

  /** Renders the component. */
  override render(): JsxNode {
    // only avoid border when we have a header color that is not white
    const borderClass = this.popupHeaderColor && this.popupHeaderColor !== '#FFFFFF' ? 'border-width-0' : '';
    return (
      <>
        <calcite-shell class="position-relative">
          <calcite-panel class={`width-full height-full ${borderClass}`} loading={this._isLoading}>
            {this._getBody(this._layoutMode, this._panelOpen, this._hideTable)}
          </calcite-panel>
          {this._getFooter()}
        </calcite-shell>
        {/* create a filter modal from manager to keep a comman modal for both layer-table and map-card and maintain state while switchig from one component to other*/}
        {this._filterModal()}
        {this._deleteModal()}
      </>
    );
  }

  /**
   * Called after each render
   * Used to delay the setting of the mapView when the popup is expaneded and obstructs the view
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  override async updated(): Promise<void> {
    if (this._shouldSetMapView) {
      this._shouldSetMapView = false;
      if (this._mapChange) {
        await this._setMapView();
      }
    }
  }

  /** Called once after the component is loaded */
  loaded(): void {
    this._resizeObserver.observe(this.el);
    if (!this._defaultAppLayoutHonored && this.defaultAppLayout) {
      this._defaultAppLayoutHonored = true;
      this.appLayout = this.defaultAppLayout;
    } else if (!this.appLayout) {
      this.appLayout = 'splitView';
    }
    this._isMapViewOnLoad = this.appLayout === 'mapView';
    this._setActiveLayout(this.appLayout);
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Show View and Delete buttons in the footer when in isMobile is true
   *
   * @returns the footer node
   * @protected
   */
  protected _getFooter(): JsxNode {
    const hasSelectedFeatures = this._numSelected > 0;
    const deleteEnabled = this._layer?.editingEnabled && this._layer?.capabilities?.operations?.supportsDelete;
    return this._isPortraitMobile && hasSelectedFeatures && !this._hideFooter ? (
      <div class={`width-100`} slot="footer">
        <div class="display-flex padding-1-2">
          <calcite-button
            appearance="solid"
            id="solutions-show"
            onClick={() => this.showHideMapPopupAndTable(true)}
            width="full"
          >
            {(this._translations.view || "").replace('{{n}}', this._numSelected.toString())}
          </calcite-button>
          {deleteEnabled ? (
            <delete-button
              class="padding-inline-start-1 width-full"
              id="solutions-delete"
              ids={this._layerTable.value?.selectedIds}
              layer={this._layer}
              locale={this.locale}
            />
          ) : undefined}
        </div>
      </div>
    ) : undefined;
  }

  /**
   * sets the active layout to render
   *
   * @param appLayout new app layout
   * @protected
   */
  protected _setActiveLayout(appLayout: AppLayout): void {
    //When going to splitView layout the panel should be open
    if (appLayout === 'splitView' && !this._panelOpen) {
      this._toggleLayout();
    }
    //Move the map node based on the selected layout
    //for mapView layout show map in full view and or all other layout show in the card view
    //for tableView the map will be hidden using css
    if (appLayout === 'mapView') {
      this._showMapInFullView();
    } else {
      this._showMapInCardView();
    }
  }

  /**
   * Get the icon name to use for the divider icon based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the icon name
   * @protected
   */
  protected _getDividerIcon(layoutMode: ELayoutMode, panelOpen: boolean): string {
    let icon = '';
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        icon = panelOpen ? 'chevrons-up' : 'chevrons-down';
        break;
      case ELayoutMode.VERTICAL:
        icon = panelOpen ? 'chevrons-left' : 'chevrons-right';
        break;
      case ELayoutMode.GRID:
        icon = panelOpen ? 'chevrons-left' : 'chevrons-right';
        break;
    }
    return icon;
  }

  /**
   * Get the css selector names to use for the map based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @param hideTable boolean when true the layer table is hidden
   * @returns the css selectors
   * @protected
   */
  protected _getMapSizeClass(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): string {
    let sizeClass = '';
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        sizeClass = `${panelOpen && !hideTable ? 'height-1-2 display-grid' : panelOpen && hideTable ? 'height-full' : 'height-0'} width-full position-relative`;
        break;
      case ELayoutMode.GRID:
        sizeClass = `height-full position-relative ${panelOpen ? 'width-1-3' : 'width-0'}`;
        break;
      case ELayoutMode.VERTICAL:
        sizeClass = `height-full position-relative ${panelOpen ? 'width-1-2' : 'width-0'}`;
        break;
    }
    return sizeClass;
  }

  /**
   * Get the css selector names to use for the table based on the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the css selectors
   * @protected
   */
  protected _getTableSizeClass(layoutMode: ELayoutMode, panelOpen: boolean): string {
    let sizeClass = '';
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        sizeClass = `${panelOpen ? 'height-1-2' : 'height-full'} width-full display-flex flex-column`;
        break;
      case ELayoutMode.GRID:
        sizeClass = `${panelOpen ? 'width-2-3' : 'width-full'} height-full display-flex`;
        break;
      case ELayoutMode.VERTICAL:
        sizeClass = `${panelOpen ? 'width-1-2' : 'width-full'} height-full display-flex`;
        break;
    }
    return sizeClass;
  }

  /**
   * Get the table and map nodes based for the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the parent node that contains the table and map
   * @protected
   */
  protected _getBody(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): JsxNode {
    const contentClass = layoutMode === ELayoutMode.HORIZONTAL ? '' : 'display-flex';
    const themeClass = this.theme === 'dark' ? 'calcite-mode-dark' : 'calcite-mode-light';
    return (
      <calcite-panel class={'width-full height-full position-absolute'}>
        <div class={`width-full height-full overflow-hidden ${contentClass}`}>
          {this._getMapAndCard(layoutMode, panelOpen, hideTable)}
          {this._getTable(layoutMode, panelOpen, hideTable)}
        </div>
        {this.coverPageEnabled && (
          <div class="floating-container" onClick={this.coverPageButtonClick}>
            <calcite-button
              appearance="solid"
              class={`floating-button ${themeClass}`}
              iconStart="content-minimal"
              kind="neutral"
              label=""
              round
              scale="l"
              splitChild="primary"
              width="auto"
            />
          </div>
        )}
        {this.introductionWindowEnabled && (
          <div class="floating-container" onClick={this.infoButtonClick}>
            <calcite-button
              appearance="solid"
              class={`floating-button ${themeClass}`}
              iconStart="information-letter"
              kind="neutral"
              label=""
              round
              scale="l"
              splitChild="primary"
              width="auto"
            />
          </div>
        )}
      </calcite-panel>
    );
  }

  /** Emit the event when info button clicked */
  protected infoButtonClick(): void {
    this.showIntroductionWindow.emit();
  }

  /** Emit the event when cover page button clicked */
  protected coverPageButtonClick(): void {
    this.showCoverPage.emit();
  }

  /**
   * Get the map and card nodes based for the current layout options
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @param hideTable boolean when true the layer table is hidden
   * @returns the map node
   * @protected
   */
  protected _getMapAndCard(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): JsxNode {
    const mapSizeClass = this._getMapSizeClass(layoutMode, panelOpen, hideTable);
    const borderRight = !this._isPortraitMobile && this._isMobile ? 'border-right' : '';
    return (
      <div class={`${mapSizeClass} overflow-hidden z-index-1 ${borderRight}`}>
        {this._getMapNode(panelOpen)}
        {this._getPopupExpandNode()}
      </div>
    );
  }

  /**
   * Get the map node based for the current layout options
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the map node
   * @protected
   */
  protected _getMapNode(panelOpen: boolean): JsxNode {
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const mapContainerClass =
      isMapLayout || isTableLayout ? 'position-absolute-0' : this._layoutMode === ELayoutMode.HORIZONTAL && (!this._isPortraitMobile || panelOpen) ? '' : 'adjusted-height-50';
    const hasMapAndLayer = this.defaultWebmap && this.defaultLayer;
    return (
      <div class={`${mapContainerClass} overflow-hidden`} id="card-mapView">
        <map-card
          appLayout={this.appLayout}
          appProxies={this.appProxies}
          basemapConfig={this.basemapConfig}
          class="width-full"
          defaultLayerId={hasMapAndLayer ? this.defaultLayer : ''}
          defaultWebmapId={this.defaultWebmap}
          enableBasemap={this.enableBasemap}
          enableFloorFilter={this.enableFloorFilter}
          enableFullscreen={this.enableFullscreen}
          enableHome={this.enableHome}
          enableLegend={this.enableLegend}
          enableSearch={this.enableSearch}
          enableShare={this.enableShare}
          enableSingleExpand={true}
          hidden={!this._isPortraitMobile && isTableLayout}
          homeZoomIndex={3}
          homeZoomPosition={'top-left'}
          homeZoomToolsSize={'s'}
          isMapLayout={isMapLayout}
          isMobile={this._isMobile}
          locale={this.locale}
          mapInfo={this._mapInfo}
          mapInfos={this.mapInfos?.filter(mapInfo => mapInfo.visible !== false)}
          mapWidgetsIndex={0}
          mapWidgetsPosition={'top-right'}
          mapWidgetsSize={'m'}
          onlyShowUpdatableLayers={this.onlyShowUpdatableLayers}
          ontoggleFilter={this._toggleFilter}
          ref={this._mapCard}
          selectedFeaturesIds={this._layerTable.value?.selectedIds}
          selectedLayer={this._layer}
          shareIncludeEmbed={this.shareIncludeEmbed}
          shareIncludeSocial={this.shareIncludeSocial}
          stackTools={true}
          theme={this.theme}
          toolOrder={['legend', 'search', 'fullscreen', 'basemap', 'floorfilter']}
          zoomToScale={this.zoomToScale}
        />
      </div>
    );
  }

  /**
   * Get the expand node for the popup information
   *
   * @returns the expand node
   * @protected
   */
  protected _getPopupExpandNode(): JsxNode {
    const popupNodeClass = this._isMobile ? 'height-full' : 'height-full position-relative';
    const headerClass = this._isPortraitMobile && this._showInformationHeader ? 'display-none height-0' : '';
    const headerTheme = this.popupHeaderColor ? '' : !this._isPortraitMobile ? 'calcite-mode-dark' : 'calcite-mode-light';
    const containerClass = this._isPortraitMobile && this._hideTable ? 'position-absolute-0 width-full height-full' : this._isPortraitMobile ? 'display-none height-0' : '';
    const tableViewClass = this.mapInfos?.length > 1 && this.appLayout === 'tableView' ? 'position-relative top-51' : '';
    // position-sticky added to avoid an issue where this dialog would overlap the delete message modal in some small screens
    // position-sticky not set when in tableView as it will cause the map-picker to not be visible
    const stickyClass = this.appLayout !== 'tableView' ? 'position-sticky' : '';
    return (
      <div
        class={`${headerTheme} ${popupNodeClass} ${containerClass} ${tableViewClass} ${stickyClass}`}
        style={{
          '--calcite-color-foreground-1': this.popupHeaderColor /* background color that will be displayed on the popup header */,
          '--calcite-color-foreground-2': this.popupHeaderHoverColor /* background color that will be displayed on button when hovered */,
          '--calcite-color-text-3': this.popupHeaderTextColor /* font color that will be displayed on button */,
          '--calcite-color-text-2': this.popupHeaderTextColor /* font color that will be displayed on popup header text*/,
        }}
      >
        <calcite-panel>
          {(!this._isPortraitMobile && this._showInformationHeader) || (this._numSelected > 0 && !this._isPortraitMobile) ? (
            <div class={`display-flex align-items-center ${headerClass}`} slot="header-content">
              <calcite-icon icon="information" scale="s" />
              <div class="padding-inline-start-75">{this._translations.information}</div>
            </div>
          ) : (
            <div />
          )}
          {this._getCardNode()}
        </calcite-panel>
      </div>
    );
  }

  /**
   * Get the card node
   *
   * @returns the card node
   * @protected
   */
  protected _getCardNode(): JsxNode {
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const cardManagerHeight =
      isTableLayout && this.mapInfos?.length > 1
        ? 'adjusted-height-100-51'
        : isMapLayout || isTableLayout
          ? 'height-full'
          : this._numSelected > 0 && !this._isMobile
            ? 'height-50'
            : !this._showInformationHeader
              ? 'adjusted-height-50_25'
              : !this._isPortraitMobile
                ? 'height-50'
                : 'height-full';
    const themeClass = this.theme === 'dark' ? 'calcite-mode-dark' : 'calcite-mode-light';
    return (
      <div class={`width-50 height-full ${themeClass}`}>
        <card-manager
          class={`${cardManagerHeight} width-full`}
          customInfoText={this.customInfoText}
          enableCreateFeatures={this._enableCreateFeatures && !this._isMobile}
          enableEditGeometry={this?._mapInfo?.enableEditGeometry}
          enableSnapping={this.enableSnapping}
          isMobile={this._isPortraitMobile}
          layer={this._layer}
          locale={this.locale}
          mapView={this?._mapView}
          onbackFromCreateWorkFlow={() => {
            this._showInformationHeader = true;
          }}
          oncreateWorkFlowStarted={() => {
            this.appLayout = this._layer.isTable ? 'tableView' : 'mapView';
            this._showInformationHeader = false;
          }}
          onfeatureOrRecordSubmitted={() => this._layerTable.value && void this._layerTable.value.refresh()}
          selectedFeaturesIds={this._layerTable.value?.selectedIds}
          selectingFeatureFromMap={this.appLayout === 'mapView'}
          zoomAndScrollToSelected={this.zoomAndScrollToSelected}
        />
      </div>
    );
  }

  /**
   * Get the table node based for the current layout
   *
   * @param layoutMode ELayoutMode the current layout mode
   * @param panelOpen boolean indicates if all panels are open
   * @returns the table node
   * @protected
   */
  protected _getTable(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): JsxNode {
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const tableClass = hideTable && this._isPortraitMobile ? 'visibility-hidden' : isMapLayout ? 'display-none' : '';
    const mapClass = isMapLayout ? 'height-full width-full z-index-0' : 'display-none';
    const tableSizeClass = this._getTableSizeClass(layoutMode, panelOpen);
    const toggleLayout = layoutMode === ELayoutMode.HORIZONTAL ? 'horizontal' : 'vertical';
    const toggleSlot = layoutMode === ELayoutMode.HORIZONTAL ? 'header' : 'panel-start';
    const hasMapAndLayer = this.defaultWebmap && this.defaultLayer;
    const globalId = !this.defaultGlobalId ? undefined : this.defaultGlobalId?.indexOf(',') > -1 ? this.defaultGlobalId.split(',') : [this.defaultGlobalId];
    const defaultOid = !this.defaultOid ? undefined : this.defaultOid?.indexOf(',') > -1 ? this.defaultOid.split(',').map(o => parseInt(o, 10)) : [parseInt(this.defaultOid, 10)];
    return (
      <calcite-shell class={`${tableSizeClass} border-bottom`}>
        {!this._isMobile ? (
          <calcite-action-bar
            class="border-sides"
            expandDisabled={true}
            layout={toggleLayout}
            slot={toggleSlot}
          >
            {this.getActions(layoutMode, panelOpen)}
          </calcite-action-bar>
        ) : undefined}
        <div class={`width-full height-full position-relative z-index-0 ${tableClass}`}>
          <layer-table
            appLayout={this.appLayout}
            createFilterModal={false}
            defaultGlobalId={hasMapAndLayer ? globalId : undefined}
            defaultLayerId={hasMapAndLayer ? this.defaultLayer : ''}
            defaultOid={hasMapAndLayer && !globalId ? defaultOid : undefined}
            enableAutoRefresh={this.enableAutoRefresh}
            enableCSV={this.enableCSV}
            enableColumnReorder={this.enableColumnReorder}
            enableInlineEdit={this?._mapInfo?.enableInlineEdit}
            enableShare={this.enableShare}
            honorMapFieldSettings={this.honorMapFieldSettings}
            isMobile={this._isPortraitMobile}
            locale={this.locale}
            mapHidden={isTableLayout}
            mapInfo={this._mapInfo}
            mapView={this?._mapView}
            onlyShowUpdatableLayers={this.onlyShowUpdatableLayers}
            ontoggleFilter={this._toggleFilter}
            ref={this._layerTable}
            shareIncludeEmbed={this.shareIncludeEmbed}
            shareIncludeSocial={this.shareIncludeSocial}
            showNewestFirst={this.showNewestFirst}
            zoomAndScrollToSelected={this.zoomAndScrollToSelected}
            zoomToScale={this.zoomToScale}
          />
        </div>
        <div class={mapClass} id="full-map-view" />
      </calcite-shell>
    );
  }

  /**
   * Returns the Actions for table's node
   *
   * @returns Node
   * @protected
   */
  protected getActions(layoutMode: ELayoutMode, panelOpen: boolean): JsxNode {
    const icon = this._getDividerIcon(layoutMode, panelOpen);
    const tooltip = panelOpen ? this._translations.close : this._translations.open;
    const id = 'toggle-layout';
    return (
      <>
        <calcite-action
          active={this.appLayout === 'splitView'}
          class="toggle-node"
          icon={'browser'}
          id={'browser-action'}
          onClick={() => {
            this.appLayout = 'splitView';
          }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          referenceElement={'browser-action'}
        >
          <span>
            {this._translations.splitView}
          </span>
        </calcite-tooltip>

        <calcite-action
          active={this.appLayout === 'tableView'}
          class="toggle-node"
          icon={'dock-left'}
          id={'dock-left-action'}
          onClick={() => {
            this.appLayout = 'tableView';
          }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          referenceElement={'dock-left-action'}
        >
          <span>
            {this._translations.tableView}
          </span>
        </calcite-tooltip>

        <calcite-action
          active={this.appLayout === 'mapView'}
          class="toggle-node"
          disabled={this._layerIds?.length === 0}
          icon={'browser-map'}
          id={'browser-map-action'}
          onClick={() => {
            this.appLayout = 'mapView';
          }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          referenceElement={'browser-map-action'}
        >
          <span>
            {this._translations.mapView}
          </span>
        </calcite-tooltip>

        <calcite-action
          class="toggle-node"
          icon={icon}
          id={id}
          onClick={() => this._toggleLayout()}
          slot="actions-end"
          text=""
        />
        <calcite-tooltip
          placement="bottom"
          referenceElement={id}
        >
          <span>{tooltip}</span>
        </calcite-tooltip>
      </>
    );
  }

  /**
   * Show delete dialog
   *
   * @returns node that will support delete or keep of the features
   * @protected
   */
  protected _deleteModal(): JsxNode {
    return (
      <delete-dialog
        id={'deleteDialogId'}
        ids={this._deleteIds}
        layer={this._layer}
        locale={this.locale}
        ondeleteDialogClose={() => (this._deleteDialogOpen = false)}
        open={this._deleteDialogOpen}
      />
    );
  }

  /**
   * Shows the map extent filter
   *
   * @returns map extent filter
   * @protected
   */
  protected _mapExtentFilter(): JsxNode {
    const showButtons = this._layerExpressions?.length === 0;
    return (
      <calcite-panel>
        <div>
          <calcite-block
            class={this.theme === 'dark' ? 'background-dark' : ''}
            heading={''}
            menuPlacement={'bottom-end'}
            open
          >
            <div class="filter-extent-container">
              <div class="filter-extent-message">
                <span>
                  {this._translations.filterByExtentMsg}
                </span>
                <calcite-icon
                  icon="information"
                  id="filter-message-info"
                  scale="s"
                />
                <calcite-tooltip
                  overlayPositioning="fixed"
                  placement="top"
                  referenceElement="filter-message-info"
                >
                  {this._translations.filterByExtentTooltipMsg}
                </calcite-tooltip>
              </div>
              <calcite-switch
                checked={this._mapExtentFilterChecked}
                oncalciteSwitchChange={e => {
                  const active = e.target.checked ||
                    (this._filterList.value?.filterCount && this._filterList.value?.filterCount > 0);
                  const _active = active ? true : false;
                  this._layerTable.value && void this._layerTable.value.filterUpdate(_active, e.target.checked);
                  this._mapCard.value &&void this._mapCard.value.updateFilterState(_active);
                  this._mapExtentFilterChecked = e.target.checked;
                }}
                scale="m"
              />
            </div>
          </calcite-block>
          {showButtons && (
            <div
              class="filter-modal-buttons"
              slot="footer"
            >
              <calcite-button
                appearance="outline"
                onClick={this._handleFilterListReset}
                width="full"
              >
                {this._translations.Resetfilter}
              </calcite-button>
              <calcite-button
                onClick={this._closeFilter}
                width="full"
              >
                {this._translations.close}
              </calcite-button>
            </div>
          )}
        </div>
      </calcite-panel>
    );
  }

  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   * @protected
   */
  protected _filterModal(): JsxNode {
    //const showFilterModal = this._layerExpressions?.length > 0;
    return (
      <calcite-dialog
        class="filter-content-space"
        heading={this._translations?.filter?.replace('{{title}}', this._layer?.title || "")}
        id="solutions-filter-dialog"
        kind="brand"
        modal={true}
        oncalciteDialogClose={() => void this._closeFilter()}
        open={this._filterOpen}
        width="s"
      >
        {!this._layer?.isTable && this._mapExtentFilter()}
        {/* {showFilterModal && (
          <instant-apps-filter-list
            autoUpdateUrl={false}
            closeBtn={true}
            closeBtnOnClick={() => void this._closeFilter()}
            comboboxOverlayPositioning="fixed"
            layerExpressions={this._layerExpressions}
            onfilterListReset={this._handleFilterListReset}
            onfilterUpdate={() => void this._updateFilter()}
            ref={this._filterList}
            view={this._mapView}
            zoomBtn={false}
          />
        )} */}
      </calcite-dialog>
    );
  }

  /**
   * Update the filter state
   *
   * @protected
   */
  protected async _updateFilter(): Promise<void> {
    const active = (this._filterList?.value?.filterCount && this._filterList.value.filterCount > 0) ||
      this._mapExtentFilterChecked;
    this._layerTable.value && await this._layerTable.value?.filterUpdate(active);
    this._mapCard.value && await this._mapCard.value.updateFilterState(active);
  }

  /**
   * Store any filters for the current layer.
   * Should only occur on layer change
   *
   * @protected
   */
  protected _initLayerExpressions(): void {
    const layerExpressions = this._mapInfo?.filterConfig?.layerExpressions;
    this._layerExpressions = layerExpressions ? layerExpressions.filter(exp => exp.id === this._layer?.id) : [];
    this._layerExpressions.filter(lyrExp => {
      return lyrExp.expressions.filter(exp => exp.active).length > 0;
    }).length > 0;
  }

  /**
   * Toggle the filter modal
   *
   * @protected
   */
  protected _toggleFilter(): void {
    this._filterOpen = !this._filterOpen;
  }

  /**
   * Reset the applied filters
   *
   * @protected
   */
  protected _handleFilterListReset(): void {
    this._mapExtentFilterChecked = false;
    this._mapCard.value && void this._mapCard.value.resetFilter();
    this._layerTable.value && void this._layerTable.value.filterReset();
  }

  /**
   * Close the filter modal
   *
   * @protected
   */
  protected async _closeFilter(): Promise<void> {
    if (this._filterOpen) {
      this._filterOpen = false;
      this._layerTable.value && void this._layerTable.value.closeFilter();
    }
  }

  /**
   * Update the component layout when its size changes
   *
   * @protected
   */
  protected _onResize(): void {
    const isMobile = this.el.offsetWidth < 1024;
    const forceOpen = !this._isMobile && isMobile;
    this._isMobile = isMobile;
    if (forceOpen) {
      this._panelOpen = true;
    }
    if (this._isMobile) {
      this.showHideMapPopupAndTable(!this._isMobile);
      this._isPortraitMobile = !!window.matchMedia('(orientation: portrait)').matches;
      this.appLayout = 'splitView';
    } else {
      this._isPortraitMobile = false;
    }
    this._layoutMode = this._isPortraitMobile ? ELayoutMode.HORIZONTAL : ELayoutMode.GRID;
  }

  /**
   * Open/Close the appropriate panel.
   * The panel that is toggled is dependent upon the layout mode and if using classic grid or not
   *
   * @protected
   */
  protected _toggleLayout(): void {
    this._panelOpen = !this._panelOpen;
  }

  /**
   * shows the map in card view
   *
   * @protected
   */
  protected _showMapInCardView(): void {
    if (this.appLayout !== 'mapView') {
      const fullMapView = document.getElementById('full-map-view')?.childNodes[0];
      const splitMapClass = document.getElementById('card-mapView');
      if (fullMapView && splitMapClass) {
        splitMapClass.appendChild(fullMapView);
      }
    }
  }

  /**
   * Shows the map in full view
   *
   * @protected
   */
  protected _showMapInFullView(): void {
    const childNodes = document.getElementById('card-mapView')?.childNodes;
    let splitMap: any;
    childNodes?.forEach(n => {
      if (!splitMap && (n as any).mapView) {
        splitMap = n;
      }
    });
    const fullMapViewClass = document.getElementById('full-map-view');
    if (splitMap && fullMapViewClass) {
      fullMapViewClass.appendChild(splitMap);
    }
  }

  /**
   * Show/Hide the map, popup, and table
   *
   * @param show when true the map, popup, and table will be displayed
   * @protected
   */
  protected showHideMapPopupAndTable(show: boolean): void {
    this._hideTable = show;
    this._hideFooter = show;
  }

  /**
   * Get the current map info (configuration details) when maps change
   *
   * @param id map changed id
   * @returns IMapInfo for the provided id
   * @protected
   */
  protected _getMapInfo(id: string): IMapInfo | undefined {
    let mapInfo: IMapInfo | undefined = undefined;
    this.mapInfos.some(mi => {
      if (mi.id === id) {
        mapInfo = { ...mi };
        return true;
      } else {
        return false;
      }
    });
    return mapInfo;
  }

  /**
   * Set the current map info when maps change
   *
   * @protected
   */
  protected async _setMapView(): Promise<void> {
    const mapInfo = this._getMapInfo(this._mapChange.id);
    if (mapInfo) {
      this._mapInfo = mapInfo;
        this._enableCreateFeatures = this._mapInfo.enableCreateFeatures;
      this._mapView = this._mapChange.mapView;
      this._initMapZoom();
      this._mapView.popupEnabled = false;
      const center = !this.defaultCenter || this._defaultCenterHonored ?
        undefined : this.defaultCenter?.split(';').map(v => parseFloat(v));
      const zoom = !this.defaultLevel || this._defaultLevelHonored ?
        undefined : parseInt(this.defaultLevel, 10);
      if (center && zoom) {
        await this._mapView.goTo({
          center,
          zoom,
        });
        this._defaultCenterHonored = true;
        this._defaultLevelHonored = true;
      }
    }
  }

  /**
   * Add/remove zoom tools based on enableZoom prop
   *
   * @protected
   */
  protected _initMapZoom(): void {
    if (!this.enableZoom) {
      this._mapView.ui.remove('zoom');
    } else if (this.enableZoom) {
      this._mapView.ui.add({
        component: 'zoom',
        position: 'top-left',
        index: 0,
      });
    }
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof CrowdsourceManager_T9n;
  // }
}
