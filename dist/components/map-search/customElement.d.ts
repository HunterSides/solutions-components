/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ISearchConfiguration } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class MapSearch extends LitElement {
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** boolean: When true the selected feature popup will be shown when serach result is found */
    popupEnabled: boolean;
    /** boolean: When true a graphic will be added for the search result */
    resultGraphicEnabled: boolean;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /**
     * string: Text entered by the end user.
     * Used to search against the locator.
     */
    searchTerm: string;
    /** esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html */
    searchWidget: __esri.widgetsSearch;
}
