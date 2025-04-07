/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { DistanceUnit, EWorkflowType, ISearchConfiguration, ISelectionSet } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapDrawTools } from '../map-draw-tools/customElement.js';
import { BufferTools } from '../buffer-tools/customElement.js';

export declare class MapSelectTools extends LitElement {
    /** string | number[] |  object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
    bufferColor: any;
    /** string | number[] | object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
    bufferOutlineColor: any;
    /** boolean: When true the user can define a name for each notification list */
    customLabelEnabled: boolean;
    /**
     * string[]: Optional list of enabled layer ids
     *  If empty all layers will be available
     */
    enabledLayerIds: string[];
    /** boolean: When true users will be allowed to optionally use features from a layer as the selection geometry */
    enableLayerFeatures: boolean;
    /** boolean: When true the use features from a layer options will be enabled when the component loads */
    enableLayerFeaturesOnLoad: boolean;
    /** boolean: When true users will be allowed to optionally create a buffer around the selection geometry */
    enableSearchDistance: boolean;
    /** boolean: When true the serach distance options will be enabled when the component loads */
    enableSearchDistanceOnLoad: boolean;
    /** boolean: When true sketch tools will be provided to allow users to draw a selection geometry */
    enableSketchTools: boolean;
    /** number: The default value to show for the buffer distance */
    defaultBufferDistance: number;
    /** number: The default value to show for the buffer unit */
    defaultBufferUnit: DistanceUnit;
    /** esri/geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry.html */
    geometries: __esri.Geometry[];
    /** boolean: When true a new label is not generated for the stored selection set */
    isUpdate: boolean;
    /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
    layerViews: __esri.FeatureLayerView[];
    /** string: The current user locale. */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /**
     * string: The value to show for no results
     * when left empty the default text "0 selected features from {layerTitle}" will be shown
     */
    noResultText: string;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /** utils/interfaces/ISelectionSet: Used to store key details about any selections that have been made. */
    selectionSet: ISelectionSet;
    /**
     * string[]: List of layer ids that should be shown as potential selection layers
     * when skectching with "Use layer features" option
     */
    selectionLayerIds: string[];
    /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
    selectLayerView: __esri.FeatureLayerView | undefined;
    /** esri/symbols/SimpleLineSymbol | JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html */
    sketchLineSymbol: __esri.SimpleLineSymbol;
    /** esri/symbols/SimpleMarkerSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html */
    sketchPointSymbol: __esri.SimpleMarkerSymbol;
    /** esri/symbols/SimpleFillSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html */
    sketchPolygonSymbol: __esri.SimpleFillSymbol;
    /** boolean: when true buffer tools controls are enabled */
    searchDistanceEnabled: boolean;
    /** boolean: when true drawn graphics will be used to select features */
    useLayerFeaturesEnabled: boolean;
    /**
     * Clear any selection results
     *
     * @returns Promise when the results have been cleared
     */
    clearSelection(): Promise<void>;
    /**
     * Get the new selection set
     *
     * @returns Promise with the new selection set
     */
    getSelection(): Promise<ISelectionSet>;
    /** Emitted on demand when the selection set changes. */
    readonly selectionSetChange: TargetedEvent<this, number>;
}
