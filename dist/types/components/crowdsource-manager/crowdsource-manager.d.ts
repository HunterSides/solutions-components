/** @license
 * Copyright 2022 Esri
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
import { VNode, EventEmitter } from "../../stencil-public-runtime";
import CrowdsourceManager_T9n from "../../assets/t9n/crowdsource-manager/resources.json";
import { AppLayout, ELayoutMode, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, theme } from "../../utils/interfaces";
import { LayerExpression } from "@arcgis/instant-apps-components";
export declare class CrowdsourceManager {
    el: HTMLCrowdsourceManagerElement;
    /**
     * AppLayout: The type of layout the application should use.
     * Valid values: "mapView" or "tableView" or "splitView"
     */
    appLayout: AppLayout;
    /**
     * Array of objects containing proxy information for premium platform services.
     */
    appProxies: any;
    /**
     * IBasemapConfig: List of any basemaps to filter out from the basemap widget
     */
    basemapConfig: IBasemapConfig;
    /**
     * boolean: When true a cover page has been enabled in the consuming application.
     * Also when true a floating button will be shown in the lower right of the window that
     * will emit an event when clicked that the consuming application can respond to that will open the cover page.
     */
    coverPageEnabled: boolean;
    /**
     * string: custom notification text to display in the card manager
     */
    customInfoText: string;
    /**
     * string: default layout the application should use
     */
    defaultAppLayout: AppLayout;
    /**
     * string: default center point values for the map
     * ; delimited x;y pair
     */
    defaultCenter: string;
    /**
     * string: Global ID of the feature to select
     */
    defaultGlobalId: string;
    /**
     * string: when provided this layer ID will be used when the app loads
     */
    defaultLayer: string;
    /**
     * string: default zoom level
     */
    defaultLevel: string;
    /**
     * string: Object ID of feature to select
     */
    defaultOid: string;
    /**
     * string: Item ID of the web map that should be selected by default
     */
    defaultWebmap: string;
    /**
     * boolean: when true we will honor field order and visibility that may have been defined
     * in the map viewer if no field order is defined in the mapInfo.
     *
     * Field order defined in the mapInfo as would be the case for Instant App configurations
     * will always override this map level setting.
     */
    honorMapFieldSettings: boolean;
    /**
     * boolean: When true a introduction window has been enabled in the consuming application.
     * Also when true a floating button will be shown in the lower right of the window that
     * will emit an event when clicked that the consuming application can respond to that will open the introduction window.
     */
    introductionWindowEnabled: boolean;
    /**
     * boolean: when true the layer table will auto refresh the data
     */
    enableAutoRefresh: boolean;
    /**
     * boolean: when true the basemap widget will be available
     */
    enableBasemap: boolean;
    /**
     * boolean: when true the layer table will support drag/drop of columns to adjust order
     */
    enableColumnReorder: boolean;
    /**
     * boolean: when true the export to csv button will be available
     */
    enableCSV: boolean;
    /**
     * boolean: when true the fullscreen widget will be available
     */
    enableFloorFilter: boolean;
    /**
     * boolean: when true the fullscreen widget will be available
     */
    enableFullscreen: boolean;
    /**
     * boolean: when true the home widget will be available
     */
    enableHome: boolean;
    /**
     * boolean: when true the legend widget will be available
     */
    enableLegend: boolean;
    /**
     * boolean: when true the search widget will be available
     */
    enableSearch: boolean;
    /**
     * boolean: when true the share widget will be available
     */
    enableShare: boolean;
    /**
     * When true the snapping options will be exposed
     */
    enableSnapping: boolean;
    /**
     * boolean: when true the zoom widget will be available
     */
    enableZoom: boolean;
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale: string;
    /**
     * IMapInfo[]: array of map infos (name and id)
     */
    mapInfos: IMapInfo[];
    /**
     * boolean: When true only editable layers that support the update capability will be available
     */
    onlyShowUpdatableLayers: boolean;
    /**
     * string: The background color to apply to the popup header
     */
    popupHeaderColor: string;
    /**
     * string: The color that will be displayed on hover when expanding the popup header
     */
    popupHeaderHoverColor: string;
    /**
     * string: The font color that will be displayed on hover when expanding the popup header
     */
    popupHeaderHoverTextColor: string;
    /**
     * string: The font color to apply to the popup header
     */
    popupHeaderTextColor: string;
    /**
     * ISearchConfiguration: Configuration details for the Search widget
     */
    searchConfiguration: ISearchConfiguration;
    /**
     * boolean: When true the share options will include embed option
     */
    shareIncludeEmbed: boolean;
    /**
     * boolean: When true the share options will include social media sharing
     */
    shareIncludeSocial: boolean;
    /**
     * boolean: when true the table will be sorted by objectid in descending order by default
     */
    showNewestFirst: boolean;
    /**
     * theme: "light" | "dark" theme to be used
     */
    theme: theme;
    /**
     * boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table
     */
    zoomAndScrollToSelected: boolean;
    /**
     * number: default scale to zoom to when zooming to a single point feature
     */
    zoomToScale: number;
    /**
     * boolean: When true the delete dialog will be shown
     */
    _deleteDialogOpen: boolean;
    /**
     * boolean: when true the users can have the option to create features
     */
    _enableCreateFeatures: boolean;
    /**
     * When true the mobile footer will be hidden
     */
    _hideFooter: boolean;
    /**
     * When true the table will be hidden
     */
    _hideTable: boolean;
    /**
     * When true the component will render an optimized view for mobile devices
     */
    _isMobile: boolean;
    /**
     * When true the component will render an optimized view for mobile devices
     */
    _isPortraitMobile: boolean;
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations: typeof CrowdsourceManager_T9n;
    /**
     * esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html
     */
    _layer: __esri.FeatureLayer;
    /**
     * Controls the layout of the application
     */
    _layoutMode: ELayoutMode;
    /**
     * IMapInfo: The current map info stores configuration details
     */
    _mapInfo: IMapInfo;
    /**
     * Stores the current map view
     */
    _mapView: __esri.MapView;
    /**
     * Controls the layout of the application
     */
    _panelOpen: boolean;
    /**
     * Number of selected features in the table
     */
    _numSelected: number;
    /**
     * boolean: When true the filter component will be displayed
     */
    _filterOpen: boolean;
    /**
     * boolean: When true information header will be displayed
     */
    _showInformationHeader: boolean;
    /**
     * boolean: list of layer ids
     */
    _layerIds: string[];
    /**
     * boolean: if true panel will be in loading state
     */
    _isLoading: boolean;
    /**
     * boolean: if true map extent filter is applied
     */
    _mapExtentFilterChecked: boolean;
    /**
     * boolean: When true the default appLayout has been applied and should no longer override
     */
    protected _defaultAppLayoutHonored: boolean;
    /**
     * boolean: When true the map view will be set after render due to popup obstructing the view
     * MapView.when is not fired when mapView is not currently visible
     */
    protected _defaultCenterHonored: boolean;
    /**
     * boolean: When true the map view will be set after render due to popup obstructing the view
     * MapView.when is not fired when mapView is not currently visible
     */
    protected _defaultLevelHonored: boolean;
    /**
     * number[]: the ids to be deleted
     */
    protected _deleteIds: number[];
    /**
     * HTMLLayerTableElement: The layer table element
     */
    protected _layerTable: HTMLLayerTableElement;
    /**
     * IMapChange: The current map change details
     */
    protected _mapChange: IMapChange;
    /**
     * ResizeObserver: The observer that watches for screen size changes
     */
    protected _resizeObserver: ResizeObserver;
    /**
     * boolean: When true the map view will be set after render due to popup obstructing the view
     * MapView.when is not fired when mapView is not currently visible
     */
    protected _shouldSetMapView: boolean;
    /**
     * LayerExpression[]: All layer expressions from the current filter config for the currently selected layer
     */
    protected _layerExpressions: LayerExpression[];
    /**
     * HTMLInstantAppsFilterListElement: Component from Instant Apps that supports interacting with the current filter config
     */
    protected _filterList: HTMLInstantAppsFilterListElement;
    /**
     * HTMLMapCardElement: Map card refrence element
     */
    protected _mapCard: HTMLMapCardElement;
    /**
     * boolean: True when app is directly rendered to map view layout
     */
    protected _isMapViewOnLoad: boolean;
    /**
     * Adjust layout based on current appLayout value
     */
    appLayoutWatchHandler(newAppLayout: AppLayout, oldAppLayout: AppLayout): void;
    /**
     * When true the map zoom tools will be available
     */
    enableZoomWatchHandler(): void;
    /**
     * Fetch translations when the locale is updated
     */
    localeWatchHandler(): Promise<void>;
    /**
     * Emitted on demand when a info button is clicked
     */
    showIntroductionWindow: EventEmitter<void>;
    /**
     * Emitted on demand when a cover page button is clicked
     */
    showCoverPage: EventEmitter<void>;
    /**
     * Listen for changes in feature selection and show or hide the map, popup, and table
     */
    featureSelectionChange(evt: CustomEvent): Promise<void>;
    /**
     * Listen for when the popup is closed in mobile mode and hide the appropriate UI elements
     */
    popupClosed(): Promise<void>;
    /**
     * Listen for layoutChanged event to be fired so we can adjust the layout
     */
    layoutChanged(evt: CustomEvent): Promise<void>;
    /**
     * Listen for mapChanged event to be fired then store the new mapView so components will be updated
     */
    mapChanged(evt: CustomEvent): Promise<void>;
    /**
     * Get the layer for the provided layer id
     */
    layerSelectionChange(evt: CustomEvent): Promise<void>;
    /**
     * Get the feature ids and open the delete dialog
     */
    showDelete(evt: CustomEvent): Promise<void>;
    /**
     * Get the layer ids from the map
     */
    idsFound(evt: CustomEvent): Promise<void>;
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     *
     * @returns Promise when complete
     */
    componentWillLoad(): Promise<void>;
    /**
     * Renders the component.
     */
    render(): any;
    /**
     * Called after each render
     * Used to delay the setting of the mapView when the popup is expaneded and obstructs the view
     */
    componentDidRender(): Promise<void>;
    /**
     * Called once after the component is loaded
     */
    componentDidLoad(): Promise<void>;
    /**
     * Show View and Delete buttons in the footer when in isMobile is true
     *
     * @returns the footer node
     * @protected
     */
    protected _getFooter(): VNode;
    /**
     * sets the active layout to render
     * @param appLayout new app layout
     *
     * @protected
     */
    protected _setActiveLayout(appLayout: AppLayout): void;
    /**
     * Get the icon name to use for the divider icon based on the current layout
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     *
     * @returns the icon name
     * @protected
     */
    protected _getDividerIcon(layoutMode: ELayoutMode, panelOpen: boolean): string;
    /**
     * Get the css selector names to use for the map based on the current layout
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     * @param hideTable boolean when true the layer table is hidden
     *
     * @returns the css selectors
     * @protected
     */
    protected _getMapSizeClass(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): string;
    /**
     * Get the css selector names to use for the table based on the current layout
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     *
     * @returns the css selectors
     * @protected
     */
    protected _getTableSizeClass(layoutMode: ELayoutMode, panelOpen: boolean): string;
    /**
     * Get the table and map nodes based for the current layout
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     *
     * @returns the parent node that contains the table and map
     * @protected
     */
    protected _getBody(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): VNode;
    /**
     * Emit the event when info button clicked
     */
    protected infoButtonClick(): void;
    /**
   * Emit the event when cover page button clicked
   */
    protected coverPageButtonClick(): void;
    /**
     * Get the map and card nodes based for the current layout options
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     * @param hideTable boolean when true the layer table is hidden
     *
     * @returns the map node
     * @protected
     */
    protected _getMapAndCard(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): VNode;
    /**
     * Get the map node based for the current layout options
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     *
     * @returns the map node
     * @protected
     */
    protected _getMapNode(panelOpen: boolean): VNode;
    /**
     * Get the expand node for the popup information
     *
     * @returns the expand node
     * @protected
     */
    protected _getPopupExpandNode(): VNode;
    /**
     * Get the card node
     *
     * @returns the card node
     * @protected
     */
    protected _getCardNode(): VNode;
    /**
     * Get the table node based for the current layout
     *
     * @param layoutMode ELayoutMode the current layout mode
     * @param panelOpen boolean indicates if all panels are open
     *
     * @returns the table node
     * @protected
     */
    protected _getTable(layoutMode: ELayoutMode, panelOpen: boolean, hideTable: boolean): VNode;
    /**
     * Returns the Actions for table's node
     *
     * @returns Node
     * @protected
     */
    protected getActions(layoutMode: ELayoutMode, panelOpen: boolean): Node;
    /**
     * Show delete dialog
     *
     * @returns node that will support delete or keep of the features
     * @protected
     */
    protected _deleteModal(): VNode;
    /**
     * Shows the map extent filter
     * @returns map extent filter
     * @protected
     */
    protected _mapExtentFilter(): VNode;
    /**
     * Show filter component in modal
     *
     * @returns node to interact with any configured filters for the current layer
     * @protected
     */
    protected _filterModal(): VNode;
    /**
     * Update the filter state
     *
     * @protected
     */
    protected _updateFilter(): Promise<void>;
    /**
     * Store any filters for the current layer.
     * Should only occur on layer change
     *
     * @protected
     */
    protected _initLayerExpressions(): void;
    /**
     * Toggle the filter modal
     *
     * @protected
     */
    protected _toggleFilter(): void;
    /**
     * Reset the applied filters
     *
     * @protected
     */
    protected _handleFilterListReset(): void;
    /**
     * Close the filter modal
     *
     * @protected
     */
    protected _closeFilter(): Promise<void>;
    /**
     * Update the component layout when its size changes
     *
     * @protected
     */
    protected _onResize(): void;
    /**
     * Open/Close the appropriate panel.
     * The panel that is toggled is dependent upon the layout mode and if using classic grid or not
     *
     * @protected
     */
    protected _toggleLayout(): void;
    /**
      * shows the map in card view
      *
      * @protected
      */
    protected _showMapInCardView(): void;
    /**
     * Shows the map in full view
     *
     * @protected
     */
    protected _showMapInFullView(): void;
    /**
     * Show/Hide the map, popup, and table
     *
     * @param show when true the map, popup, and table will be displayed
     * @protected
     */
    protected showHideMapPopupAndTable(show: boolean): void;
    /**
     * Get the current map info (configuration details) when maps change
     * @param id map changed id
     *
     * @returns IMapInfo for the provided id
     * @protected
     */
    protected _getMapInfo(id: string): IMapInfo;
    /**
     * Set the current map info when maps change
     *
     * @protected
     */
    protected _setMapView(): Promise<void>;
    /**
     * Add/remove zoom tools based on enableZoom prop
     *
     * @protected
     */
    protected _initMapZoom(): void;
    /**
     * Fetches the component's translations
     *
     * @returns Promise when complete
     * @protected
     */
    protected _getTranslations(): Promise<void>;
}
