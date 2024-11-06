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
import { EventEmitter } from "../../stencil-public-runtime";
import MapCard_T9n from "../../assets/t9n/map-card/resources.json";
import { AppLayout, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, IToolInfo, IToolSizeInfo, theme } from "../../utils/interfaces";
import "@esri/instant-apps-components/dist/components/instant-apps-social-share";
export declare class MapCard {
    el: HTMLMapCardElement;
    /**
     * AppLayout: the current app layout
     */
    appLayout: AppLayout;
    /**
     * Array of objects containing proxy information for premium platform services.
     */
    appProxies: any;
    /**
     * string: Item ID of the web map that should be selected by default when the app loads
     */
    defaultWebmapId: string;
    /**
     * string: when provided this layer ID will be used when the app loads
     */
    defaultLayerId: string;
    /**
     * boolean: when true the home widget will be available
     */
    enableHome: boolean;
    /**
     * boolean: when true the legend widget will be available
     */
    enableLegend: boolean;
    /**
     * boolean: when true the floor filter widget will be available
     */
    enableFloorFilter: boolean;
    /**
     * boolean: when true the fullscreen widget will be available
     */
    enableFullscreen: boolean;
    /**
     * boolean: when true the share widget will be available
     */
    enableShare: boolean;
    /**
     * boolean: when true map tools will be displayed within a single expand/collapse widget
     * when false widgets will be loaded individually into expand widgets
     */
    enableSingleExpand: boolean;
    /**
     * boolean: when true the search widget will be available
     */
    enableSearch: boolean;
    /**
     * boolean: when true the basemap widget will be available
     */
    enableBasemap: boolean;
    /**
     * IBasemapConfig: List of any basemaps to filter out from the basemap widget
     */
    basemapConfig: IBasemapConfig;
    /**
     * boolean: When true the map display will be hidden
     */
    hidden: boolean;
    /**
     * number: The placement index of the home and zoom components. This index shows where to place the component relative to other components.
     * For example a value of 0 would place it topmost when position is top-*, leftmost for bottom-left and right most for bottom-right.
     */
    homeZoomIndex: number;
    /**
     * __esri.UIPosition: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-ui-UI.html#UIPosition
     * The position details for the Home and Zoom tools
     */
    homeZoomPosition: __esri.UIPosition;
    /**
     * "s" | "m" | "l": Used for Zoom and Home tools
     */
    homeZoomToolsSize: "s" | "m" | "l";
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale: string;
    /**
     * IMapInfo[]: array of map infos (name and id)
     */
    mapInfos: IMapInfo[];
    /**
     * number: The placement index of the map widgets (legend, basemap, fullscreen etc). This index shows where to place the component relative to other components.
     * For example a value of 0 would place it topmost when position is top-*, leftmost for bottom-left and right most for bottom-right.
     */
    mapWidgetsIndex: number;
    /**
     * __esri.UIPosition: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-ui-UI.html#UIPosition
     * The position details for the Home and Zoom tools
     */
    mapWidgetsPosition: __esri.UIPosition;
    /**
     * "s" | "m" | "l": Used for optional map tool widget
     */
    mapWidgetsSize: "s" | "m" | "l";
    /**
     * esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
     */
    mapView: __esri.MapView;
    /**
     * boolean: When true the map widget tools will have no margin between them.
     * When false the map widget tools will have a margin between them.
     */
    stackTools: boolean;
    /**
     * theme: "light" | "dark" theme to be used
     */
    theme: theme;
    /**
     *
     * Valid tools: "legend", "search", "fullscreen", "basemap", "floorfilter"
     */
    toolOrder: string[];
    /**
     * boolean: When true the share options will include embed option
     */
    shareIncludeEmbed: boolean;
    /**
     * boolean: When true the share options will include social media sharing
     */
    shareIncludeSocial: boolean;
    /**
     * number[]: A list of ids that are currently selected
     */
    selectedFeaturesIds: number[];
    /**
     * __esri.FeatureLayer: Selected layer
     */
    selectedLayer: __esri.FeatureLayer;
    /**
     * number: default scale to zoom to when zooming to a single point feature
     */
    zoomToScale: number;
    /**
     * boolean: When true only editable layers that support the update capability will be available
     */
    onlyShowUpdatableLayers: boolean;
    /**
     * When true the component will render an optimized view for mobile devices
     */
    isMobile: boolean;
    /**
     * IMapInfo: key configuration details about the current map
     */
    mapInfo: IMapInfo;
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations: typeof MapCard_T9n;
    /**
     * ISearchConfiguration: Configuration details for the Search widget
     */
    _searchConfiguration: ISearchConfiguration;
    /**
     * IMapInfo: id and name of the map to display
     */
    _webMapInfo: IMapInfo;
    /**
     * boolean: When true the show/hide fields list is forced open
     */
    _showHideOpen: boolean;
    /**
     * IToolInfo[]: Key details used for creating the tools
     */
    _toolInfos: IToolInfo[];
    /**
     * IToolSizeInfo[]: The controls that currently fit based on toolbar size
     */
    _controlsThatFit: IToolSizeInfo[];
    /**
     * esri/config: https://developers.arcgis.com/javascript/latest/api-reference/esri-config.html
     */
    protected esriConfig: typeof import("esri/config");
    /**
     * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
     */
    protected Home: typeof import("esri/widgets/Home");
    /**
     * esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
     */
    protected MapView: typeof import("esri/views/MapView");
    /**
     * esri/WebMap: https://developers.arcgis.com/javascript/latest/api-reference/esri-WebMap.html
     */
    protected WebMap: typeof import("esri/WebMap");
    /**
     * boolean: When true the default map provided via url params has been loaded and should no longer override other maps
     */
    protected _defaultWebmapHonored: boolean;
    /**
     * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
     */
    protected _homeWidget: __esri.Home;
    /**
     * string: the id of map currently displayed
     */
    protected _loadedId: string;
    /**
     * HTMLDivElement: the container div for the map
     */
    protected _mapDiv: HTMLDivElement;
    /**
     * HTMLMapPickerElement: map layer picker element
     */
    protected _mapPicker: HTMLMapPickerElement;
    /**
     * HTMLMapToolsElement: the container div for the map tools
     */
    protected _mapTools: HTMLMapToolsElement;
    /**
     * HTMLCalciteDropdownElement: Dropdown the will support overflow tools that won't fit in the current display
     */
    protected _moreDropdown: HTMLCalciteDropdownElement;
    /**
     * boolean: When true the show/hide fields list is forced open
     */
    protected _mapListExpanded: boolean;
    /**
     * boolean: When true an indicator will be shown on the action
     */
    protected _filterActive: boolean;
    /**
     * string: The current layers definition expression
     */
    protected _definitionExpression: string;
    /**
     * HTMLMapLayerPickerElement: The Map layer picker refrence element
     */
    protected _mapLayerPicker: HTMLMapLayerPickerElement;
    /**
     * ResizeObserver: The observer that watches for toolbar size changes
     */
    protected _resizeObserver: ResizeObserver;
    /**
     * HTMLInstantAppsSocialShareElement: Element to support app sharing to social media
     */
    protected _shareNode: HTMLInstantAppsSocialShareElement;
    /**
     * HTMLCalciteDropdownElement: Dropdown the will support show/hide of table columns
     */
    protected _showHideDropdown: HTMLCalciteDropdownElement;
    /**
     * HTMLDivElement: The toolbars containing node
     */
    protected _toolbar: HTMLDivElement;
    /**
     * any: Timeout used to limit redundancy for toolbar resizing
     */
    protected _timeout: any;
    /**
     * IToolSizeInfo[]: Id and Width for the current tools
     */
    protected _toolbarSizeInfos: IToolSizeInfo[];
    /**
     * IToolSizeInfo[]: The default list of tool size info for tools that should display outside of the dropdown
     */
    protected _defaultVisibleToolSizeInfos: IToolSizeInfo[];
    /**
     * boolean: When true the observer has been set and we don't need to set it again
     */
    protected _observerSet: boolean;
    /**
     * Fetch translations when the locale is updated
     */
    localeWatchHandler(): Promise<void>;
    /**
     * watch for changes in layer view and verify if it has editing enabled
     */
    selectedLayerWatchHandler(): Promise<void>;
    /**
     * watch for changes to the list of controls that will currently fit in the display
     */
    _controlsThatFitWatchHandler(): void;
    /**
     * Reset the filter
     */
    resetFilter(): Promise<void>;
    /**
     * updates the filter
     */
    updateFilterState(active: boolean): Promise<void>;
    /**
     * updates the layer in map layer picker
     */
    updateLayer(): Promise<void>;
    /**
     * Emitted when a new map is loaded
     */
    mapChanged: EventEmitter<IMapChange>;
    /**
     * Emitted before a new map is loaded
     */
    beforeMapChanged: EventEmitter<void>;
    /**
     * Emitted on demand when filter action is clicked
     */
    toggleFilter: EventEmitter<void>;
    /**
     * Emitted on demand when clear selection button is clicked
     */
    clearSelection: EventEmitter<void>;
    /**
     * Listen for changes to map info and load the appropriate map
     */
    mapInfoChange(evt: CustomEvent): Promise<void>;
    /**
     * Listen for change when mapview doesn't contain any layer
     */
    noLayersFound(): void;
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    componentWillLoad(): Promise<void>;
    /**
     * Renders the component.
     */
    render(): any;
    /**
     * Called each time after the component is loaded
     */
    componentDidRender(): Promise<void>;
    /**
     * Called once after the component is loaded
     */
    componentDidLoad(): Promise<void>;
    /**
     * Load esri javascript api modules
     *
     * @returns Promise resolving when function is done
     *
     * @protected
     */
    protected _initModules(): Promise<void>;
    /**
     * Load the webmap for the provided webMapInfo
     *
     * @param webMapInfo the webmap id and name to load
     */
    protected _loadMap(webMapInfo: IMapInfo): Promise<void>;
    /**
     * Close show/hide dropdown when the user clicks outside of it
     */
    protected _handleDocumentClick(e: MouseEvent): void;
    protected _getId(id: string): string;
    /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
    protected _getTranslations(): Promise<void>;
}
