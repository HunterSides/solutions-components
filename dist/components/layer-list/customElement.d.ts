/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ILayerItemsHash } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class LayerList extends LitElement {
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** string[]: If passed will show only these layers in the list if they are present in map and are editable */
    layers: string[];
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** boolean: if true display's feature count for each layer */
    showFeatureCount?: boolean;
    /** boolean: If true display's arrow icon on each layer item */
    showNextIcon?: boolean;
    /** boolean: If true will consider the FeatureFilter applied on the layerview */
    applyLayerViewFilter?: boolean;
    /** boolean: when true the features count from map view extent will shown */
    filterByMapExtent: boolean;
    /**
     * Refresh the layer list which will fetch the latest layer count and update the list
     *
     * @returns Promise that resolves when the operation is complete
     */
    refresh(): Promise<void>;
    /** Emitted on demand when feature layer clicked with details layerId and layerName */
    readonly layerSelect: TargetedEvent<this, {
        layerId: string;
        layerName: string;
    }>;
    /**
     * Emitted on demand when list of layers to be listed are created.
     * When empty array received in this event means no valid layers are found to be listed
     */
    readonly layersListLoaded: TargetedEvent<this, string[]>;
}
