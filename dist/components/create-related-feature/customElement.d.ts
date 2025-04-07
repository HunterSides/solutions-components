/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class CreateRelatedFeature extends LitElement {
    /**
     * boolean: Set this to true when have a custom submit button in the app.
     * This will hide the header and footer elements of the editor and user needs to execute the submit method manually.
     */
    customizeSubmit?: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** __esri.Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
    selectedFeature: __esri.Graphic;
    /** boolean: When true the notice message should be shown */
    showGuidingMsg?: boolean;
    /** __esri.FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
    table: __esri.FeatureLayer;
    /** Submit the comment */
    submit(): Promise<void>;
    /** Emitted on demand when the comment is submitted successfully */
    readonly success: TargetedEvent<this, undefined>;
    /** Emitted on demand when the comment submission is failed */
    readonly fail: TargetedEvent<this, Error>;
    /** Emitted on demand when any action is pending or completed */
    readonly isActionPending: TargetedEvent<this, boolean>;
    /** Emitted on demand when form is ready */
    readonly formReady: TargetedEvent<this, undefined>;
}
