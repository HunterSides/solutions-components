/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IBasemapConfig, ISearchConfiguration } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapSearch } from '../map-search/customElement.js';
import { MapLegend } from '../map-legend/customElement.js';
import { MapFullscreen } from '../map-fullscreen/customElement.js';
import { FloorFilter } from '../floor-filter/customElement.js';
import { BasemapGallery } from '../basemap-gallery/customElement.js';

export declare class MapTools extends LitElement {
    /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
    basemapConfig: IBasemapConfig;
    /** boolean: when true the legend widget will be available */
    enableLegend: boolean;
    /** boolean: when true the floor filter widget will be available */
    enableFloorFilter: boolean;
    /** boolean: when true the fullscreen widget will be available */
    enableFullscreen: boolean;
    /** boolean: when true the search widget will be available */
    enableSearch: boolean;
    /** boolean: when true the basemap widget will be available */
    enableBasemap: boolean;
    /** boolean: when true the home widget will be available */
    enableHome: boolean;
    /**
     * boolean: when true map tools will be displayed within a single expand/collapse widget
     * when false widgets will be loaded individually into expand widgets
     */
    enableSingleExpand: boolean;
    /** "s" | "m" | "l": Used for Zoom and Home tools */
    homeZoomToolsSize: 's' | 'm' | 'l';
    /** "horizontal" | "vertical": used to control the orientation of the tools */
    layout: 'horizontal' | 'vertical';
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** "s" | "m" | "l": Used for optional map tool widget */
    mapWidgetsSize: 's' | 'm' | 'l';
    /**
     * __esri.UIPosition: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-ui-UI.html#UIPosition
     * The position details for the tools
     */
    position: __esri.UIPosition;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /**
     * boolean: When true the map widget tools will have no margin between them.
     * When false the map widget tools will have a margin between them.
     */
    stackTools: boolean;
    /** Valid tools: "legend", "search", "fullscreen", "basemap", "floorfilter" */
    toolOrder: string[];
}
