/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { DistanceUnit, EExportType, EPageType, IExportInfo, IExportInfos, ISearchConfiguration, ISelectionSet } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapSelectTools } from '../map-select-tools/customElement.js';
import { PdfDownload } from '../pdf-download/customElement.js';

export declare class PublicNotification extends LitElement {
    /** string[]: List of layer ids that should be shown as potential addressee layers */
    addresseeLayerIds: string[];
    /** string | number[] |  object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
    bufferColor: any;
    /** string | number[] | object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html */
    bufferOutlineColor: any;
    /** boolean: When true the user can define a name for each notification list */
    customLabelEnabled: boolean;
    /** number: The default value to show for the buffer distance */
    defaultBufferDistance: number;
    /** number: The default value to show for the buffer unit ("feet"|"meters"|"miles"|"kilometers") */
    defaultBufferUnit: DistanceUnit;
    /** string: The default value to use for the export title */
    defaultExportTitle: string;
    /** number: The default number of labels per page to export */
    defaultNumLabelsPerPage: number;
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
    /**
     * The effect that will be applied when featureHighlightEnabled is true
     *
     * esri/layers/support/FeatureEffect: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureEffect.html
     */
    featureEffect: __esri.FeatureEffect;
    /** boolean: When enabled features will be highlighted when their notification list item is clicked. */
    featureHighlightEnabled: boolean;
    /** string: The current user locale. */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /**
     * string: The value to show for no results
     * when left empty the default text "0 selected features from {layerTitle}" will be shown
     */
    noResultText: string;
    /**
     * string: The value to show in the initial notice to help with on boarding the user.
     * When left empty the selectLayerAndAdd text from the nls will be used.
     */
    initialNotice: string;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /**
     * string[]: List of layer ids that should be shown as potential selection layers
     * when skectching with "Use layer features" option
     */
    selectionLayerIds: string[];
    /** boolean: When true the refine selection workflow will be included in the UI */
    showRefineSelection: boolean;
    /** boolean: When false no buffer distance or unit controls will be exposed */
    showSearchSettings: boolean;
    /**
     * esri/symbols/SimpleLineSymbol | JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html
     *
     * A JSON representation of the instance in the ArcGIS format.
     * See the ArcGIS REST API documentation for examples of the structure of various input JSON objects.
     * https://developers.arcgis.com/documentation/common-data-types/symbol-objects.htm
     */
    sketchLineSymbol: __esri.SimpleLineSymbol | any;
    /**
     * esri/symbols/SimpleMarkerSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html
     *
     * A JSON representation of the instance in the ArcGIS format.
     * See the ArcGIS REST API documentation for examples of the structure of various input JSON objects.
     * https://developers.arcgis.com/documentation/common-data-types/symbol-objects.htm
     */
    sketchPointSymbol: __esri.SimpleMarkerSymbol | any;
    /**
     * esri/symbols/SimpleFillSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html
     *
     * A JSON representation of the instance in the ArcGIS format.
     * See the ArcGIS REST API documentation for examples of the structure of various input JSON objects.
     * https://developers.arcgis.com/documentation/common-data-types/symbol-objects.htm
     */
    sketchPolygonSymbol: __esri.SimpleFillSymbol | any;
    /** Emitted on demand when searchConfiguration gets a new value */
    readonly searchConfigurationChange: TargetedEvent<this, ISearchConfiguration>;
}
