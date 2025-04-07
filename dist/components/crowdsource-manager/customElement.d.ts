/// <reference types="../../index.d.ts" />
import { AppLayout, ELayoutMode, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, theme } from '../../utils/interfaces';
import { LayerExpression } from '@arcgis/instant-apps-components';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapCard } from '../map-card/customElement.js';
import { LayerTable } from '../layer-table/customElement.js';

export declare class CrowdsourceManager extends LitElement {
    /**
     * AppLayout: The type of layout the application should use.
     * Valid values: "mapView" or "tableView" or "splitView"
     */
    appLayout: AppLayout;
    /** Array of objects containing proxy information for premium platform services. */
    appProxies: any;
    /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
    basemapConfig: IBasemapConfig;
    /**
     * boolean: When true a cover page has been enabled in the consuming application.
     * Also when true a floating button will be shown in the lower right of the window that
     * will emit an event when clicked that the consuming application can respond to that will open the cover page.
     */
    coverPageEnabled: boolean;
    /** string: custom notification text to display in the card manager */
    customInfoText: string;
    /** string: default layout the application should use */
    defaultAppLayout: AppLayout;
    /**
     * string: default center point values for the map
     * ; delimited x;y pair
     */
    defaultCenter: string;
    /** string: Global ID of the feature to select */
    defaultGlobalId: string;
    /** string: when provided this layer ID will be used when the app loads */
    defaultLayer: string;
    /** string: default zoom level */
    defaultLevel: string;
    /** string: Object ID of feature to select */
    defaultOid: string;
    /** string: Item ID of the web map that should be selected by default */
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
    /** boolean: when true the layer table will auto refresh the data */
    enableAutoRefresh: boolean;
    /** boolean: when true the basemap widget will be available */
    enableBasemap: boolean;
    /** boolean: when true the layer table will support drag/drop of columns to adjust order */
    enableColumnReorder: boolean;
    /** boolean: when true the export to csv button will be available */
    enableCSV: boolean;
    /** boolean: when true the fullscreen widget will be available */
    enableFloorFilter: boolean;
    /** boolean: when true the fullscreen widget will be available */
    enableFullscreen: boolean;
    /** boolean: when true the home widget will be available */
    enableHome: boolean;
    /** boolean: when true the legend widget will be available */
    enableLegend: boolean;
    /** boolean: when true the search widget will be available */
    enableSearch: boolean;
    /** boolean: when true the share widget will be available */
    enableShare: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** boolean: when true the zoom widget will be available */
    enableZoom: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** IMapInfo[]: array of map infos (name and id) */
    mapInfos: IMapInfo[];
    /** boolean: When true only editable layers that support the update capability will be available */
    onlyShowUpdatableLayers: boolean;
    /** string: The background color to apply to the popup header */
    popupHeaderColor: string;
    /** string: The color that will be displayed on hover when expanding the popup header */
    popupHeaderHoverColor: string;
    /** string: The font color that will be displayed on hover when expanding the popup header */
    popupHeaderHoverTextColor: string;
    /** string: The font color to apply to the popup header */
    popupHeaderTextColor: string;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /** boolean: When true the share options will include embed option */
    shareIncludeEmbed: boolean;
    /** boolean: When true the share options will include social media sharing */
    shareIncludeSocial: boolean;
    /** boolean: when true the table will be sorted by objectid in descending order by default */
    showNewestFirst: boolean;
    /** theme: "light" | "dark" theme to be used */
    theme: theme;
    /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
    zoomAndScrollToSelected: boolean;
    /** number: default scale to zoom to when zooming to a single point feature */
    zoomToScale: number;
    /** Emitted on demand when a info button is clicked */
    readonly showIntroductionWindow: TargetedEvent<this, undefined>;
    /** Emitted on demand when a cover page button is clicked */
    readonly showCoverPage: TargetedEvent<this, undefined>;
}
