/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IPopupUtils } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class InfoCard extends LitElement {
    /** When true the geometry of the current feature will be editable */
    enableEditGeometry: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
    graphics: __esri.Graphic[];
    /** boolean: when true a loading indicator will be shown */
    isLoading: boolean;
    /** When true the component will render an optimized view for mobile devices */
    isMobile: boolean;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** boolean: If true will show edit button */
    allowEditing?: boolean;
    /** boolean: If true will highlights the features on map using Features Widget */
    highlightEnabled?: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** boolean: If true will show the pagination for multiple features */
    paginationEnabled?: boolean;
    /** string: Set the position of the feature info */
    position?: string | undefined;
    /** boolean: If true show close button on the feature info */
    showCloseBtn?: boolean;
    /**
     * Get the current selected feature from the Features widget
     *
     * @returns Promise resolving with the current feature
     */
    getSelectedFeature(): Promise<any>;
    /**
     * Refresh the feature info
     *
     * @returns Promise when complete
     */
    refresh(): Promise<any>;
    /** Go to the previous feature in the features widget */
    back(): Promise<void>;
    /** Go to the next feature in the features widget */
    next(): Promise<void>;
    /** Toggle the visibility of the features list view */
    toggleListView(): Promise<void>;
    /** update the current graphics to the features widget */
    updateCurrentGraphic(selectedGraphic: __esri.Graphic): Promise<void>;
    /** Emitted on demand when the popup is closed */
    readonly popupClosed: TargetedEvent<this, undefined>;
    /** Emitted on demand when close button is clicked */
    readonly clearSelection: TargetedEvent<this, undefined>;
    /** Emitted on demand when the selected index changes */
    readonly selectionChanged: TargetedEvent<this, {
        selectedFeature: __esri.Graphic[];
        selectedFeatureIndex: number;
    }>;
}
