/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { EDrawMode, ESelectionType, ISketchGraphicsChange } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class MapDrawTools extends LitElement {
    /** boolean: sketch is used by multiple components...need a way to know who should respond... */
    active: boolean;
    /**
     * utils/interfaces: Controls how the draw tools are rendered
     *
     * SKETCH mode supports snapping
     * REFINE mode supports undo/redo
     */
    drawMode: EDrawMode;
    /** boolean: when true you will be able to make additional modifications to the sketched geometry */
    editGraphicsEnabled: boolean;
    /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
    graphics: __esri.Graphic[];
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** esri/symbols/SimpleMarkerSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html */
    pointSymbol: __esri.SimpleMarkerSymbol;
    /** esri/symbols/SimpleLineSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html */
    polylineSymbol: __esri.SimpleLineSymbol;
    /** esri/symbols/SimpleFillSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html */
    polygonSymbol: __esri.SimpleFillSymbol;
    /** boolean: when eanbled the user can redo the previous operation */
    redoEnabled: boolean;
    /** boolean: when eanbled the user can undo the previous operation */
    undoEnabled: boolean;
    /**
     * Clears the user drawn graphics
     *
     * @returns Promise that resolves when the operation is complete
     */
    clear(): Promise<void>;
    /**
     * Set the sketch widget to update mode with the current graphic
     *
     * @returns Promise that resolves when the operation is complete
     */
    updateGraphics(): Promise<void>;
    /** Emitted on demand when selection starts or ends. */
    readonly selectionLoadingChange: TargetedEvent<this, boolean>;
    /** Emitted on demand when the sketch graphics change. */
    readonly sketchGraphicsChange: TargetedEvent<this, ISketchGraphicsChange>;
    /** Emitted on demand when the undo action is clicked. */
    readonly drawUndo: TargetedEvent<this, undefined>;
    /** Emitted on demand when the redo action is clicked. */
    readonly drawRedo: TargetedEvent<this, undefined>;
}
