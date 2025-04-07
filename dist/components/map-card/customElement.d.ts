/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { AppLayout, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, IToolInfo, IToolSizeInfo, theme, TooltipPlacement } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapLayerPicker } from '../map-layer-picker/customElement.js';
import { MapTools } from '../map-tools/customElement.js';
import { MapPicker } from '../map-picker/customElement.js';

export declare class MapCard extends LitElement {
    /** AppLayout: the current app layout */
    appLayout: AppLayout;
    /** Array of objects containing proxy information for premium platform services. */
    appProxies: any;
    /** string: Item ID of the web map that should be selected by default when the app loads */
    defaultWebmapId: string;
    /** string: when provided this layer ID will be used when the app loads */
    defaultLayerId: string;
    /** boolean: when true the home widget will be available */
    enableHome: boolean;
    /** boolean: when true the legend widget will be available */
    enableLegend: boolean;
    /** boolean: when true the floor filter widget will be available */
    enableFloorFilter: boolean;
    /** boolean: when true the fullscreen widget will be available */
    enableFullscreen: boolean;
    /** boolean: when true the share widget will be available */
    enableShare: boolean;
    /**
     * boolean: when true map tools will be displayed within a single expand/collapse widget
     * when false widgets will be loaded individually into expand widgets
     */
    enableSingleExpand: boolean;
    /** boolean: when true the search widget will be available */
    enableSearch: boolean;
    /** boolean: when true the basemap widget will be available */
    enableBasemap: boolean;
    /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
    basemapConfig: IBasemapConfig;
    /** boolean: When true the map display will be hidden */
    hide: boolean;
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
    /** "s" | "m" | "l": Used for Zoom and Home tools */
    homeZoomToolsSize: 's' | 'm' | 'l';
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** IMapInfo[]: array of map infos (name and id) */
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
    /** "s" | "m" | "l": Used for optional map tool widget */
    mapWidgetsSize: 's' | 'm' | 'l';
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /**
     * boolean: When true the map widget tools will have no margin between them.
     * When false the map widget tools will have a margin between them.
     */
    stackTools: boolean;
    /** theme: "light" | "dark" theme to be used */
    theme: theme;
    /** Valid tools: "legend", "search", "fullscreen", "basemap", "floorfilter" */
    toolOrder: string[];
    /** boolean: When true map will shown is full screen */
    isMapLayout: boolean;
    /** boolean: When true the share options will include embed option */
    shareIncludeEmbed: boolean;
    /** boolean: When true the share options will include social media sharing */
    shareIncludeSocial: boolean;
    /** number[]: A list of ids that are currently selected */
    selectedFeaturesIds: number[];
    /** __esri.FeatureLayer: Selected layer */
    selectedLayer: __esri.FeatureLayer | nullish;
    /** number: default scale to zoom to when zooming to a single point feature */
    zoomToScale: number;
    /** boolean: When true only editable layers that support the update capability will be available */
    onlyShowUpdatableLayers: boolean;
    /** When true the component will render an optimized view for mobile devices */
    isMobile: boolean;
    /** IMapInfo: key configuration details about the current map */
    mapInfo: IMapInfo;
    /** Reset the filter */
    resetFilter(): Promise<void>;
    /** updates the filter */
    updateFilterState(active: boolean): Promise<void>;
    /** updates the layer in map layer picker */
    updateLayer(): Promise<void>;
    /** Emitted when a new map is loaded */
    readonly mapChanged: TargetedEvent<this, IMapChange>;
    /** Emitted before a new map is loaded */
    readonly beforeMapChanged: TargetedEvent<this, undefined>;
    /** Emitted on demand when filter action is clicked */
    readonly toggleFilter: TargetedEvent<this, undefined>;
    /** Emitted on demand when clear selection button is clicked */
    readonly clearSelection: TargetedEvent<this, undefined>;
}
