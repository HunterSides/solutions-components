/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IBasemapConfig } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class BasemapGallery extends LitElement {
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** IBasemapConfig: List of any basemaps to filter out from the basemap widget */
    basemapConfig: IBasemapConfig;
    /**
     * esri/widgets/BasemapGallery: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery.html
     *
     * BasemapGallery instance
     */
    basemapWidget: __esri.BasemapGallery;
}
