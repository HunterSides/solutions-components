/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class FloorFilter extends LitElement {
    /** boolean: when true the Floor Filter widget will be available */
    enabled: boolean;
    /**
     * esri/widgets/FloorFilter: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FloorFilter.html
     *
     * FloorFilter instance
     */
    floorFilterWidget: __esri.FloorFilter | undefined;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** Emitted on demand when the Facility is changed */
    readonly facilityChanged: TargetedEvent<this, string>;
    /** Emitted on demand when the Level is changed */
    readonly levelChanged: TargetedEvent<this, string>;
    /** Emitted on demand when the Site is changed */
    readonly siteChanged: TargetedEvent<this, string>;
}
