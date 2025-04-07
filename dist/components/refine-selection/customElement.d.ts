/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ESelectionMode, IRefineOperation, ISelectionSet } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { MapLayerPicker } from '../map-layer-picker/customElement.js';
import { MapDrawTools } from '../map-draw-tools/customElement.js';

export declare class RefineSelection extends LitElement {
    /** esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html */
    addresseeLayer: __esri.FeatureLayerView;
    /**
     * string[]: Optional list of enabled layer ids
     *  If empty all layers will be available
     */
    enabledLayerIds: string[];
    /** string: The current user locale. */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** utils/interfaces/ISelectionSet: An array of user defined selection sets */
    selectionSets: ISelectionSet[];
    /** esri/symbols/SimpleLineSymbol | JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html */
    sketchLineSymbol: __esri.SimpleLineSymbol;
    /** esri/symbols/SimpleMarkerSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html */
    sketchPointSymbol: __esri.SimpleMarkerSymbol;
    /** esri/symbols/SimpleFillSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html */
    sketchPolygonSymbol: __esri.SimpleFillSymbol;
    /** Emitted on demand when selection starts or ends. */
    readonly selectionLoadingChange: TargetedEvent<this, boolean>;
    /** Emitted on demand when selection sets change. */
    readonly selectionSetsChanged: TargetedEvent<this, ISelectionSet[]>;
}
