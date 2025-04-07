/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { CreateFeature } from '../create-feature/customElement.js';

export declare class CardManager extends LitElement {
    /** string: custom notice text to display */
    customInfoText: string;
    /** When true the geometry of the current feature will be editable */
    enableEditGeometry: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** When true the component will render an optimized view for mobile devices */
    isMobile: boolean;
    /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
    layer: __esri.FeatureLayer | undefined;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
    zoomAndScrollToSelected: boolean;
    /** A list of ids that are currently selected */
    selectedFeaturesIds: number[];
    /** boolean: when true the users can have the option to create features */
    enableCreateFeatures: boolean;
    /** boolean: When select feature from map message will shown */
    selectingFeatureFromMap: boolean;
    /** Emits when create work flow started */
    readonly createWorkFlowStarted: TargetedEvent<this, undefined>;
    /** Emits when back from create work flow */
    readonly backFromCreateWorkFlow: TargetedEvent<this, undefined>;
    /** Emits when feature/record is submitted */
    readonly featureOrRecordSubmitted: TargetedEvent<this, undefined>;
}
