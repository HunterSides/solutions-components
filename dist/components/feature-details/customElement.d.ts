/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ILayerItemsHash, IReportingOptions } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { FeatureList } from '../feature-list/customElement.js';
import { InfoCard } from '../info-card/customElement.js';

export declare class FeatureDetails extends LitElement {
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
    graphics: __esri.Graphic[];
    /** IReportingOptions: Key options for reporting */
    reportingOptions: IReportingOptions;
    /** ILayerItemsHash: LayerDetailsHash for each layer in the map */
    layerItemsHash: ILayerItemsHash;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** boolean: When true the profile image of the comment creator will be shown in the comments list */
    showUserImageInCommentsList: boolean;
    /** boolean: When false comment will shown in single line in the comments list */
    showFullCommentTitle: boolean;
    /**
     * Refresh the features comments which will fetch like, dislike and update the component
     *
     * @returns Promise that resolves when the operation is complete
     */
    refresh(graphic?: __esri.Graphic): Promise<void>;
    /** Go to the previous feature in the features widget */
    back(): Promise<void>;
    /** Go to the next feature in the features widget */
    next(): Promise<void>;
    /** Toggle the visibility of the features list view */
    toggleListView(): Promise<void>;
    /** Emitted on demand when like or dislike button is clicked */
    readonly loadingStatus: TargetedEvent<this, boolean>;
    /** Emitted on demand when comment is selected using the feature-list */
    readonly commentSelect: TargetedEvent<this, __esri.Graphic>;
    /** Emitted on demand when comment icon is clicked */
    readonly addComment: TargetedEvent<this, undefined>;
    /** Emitted on demand when like or dislike button is clicked */
    readonly likeOrDislikeClicked: TargetedEvent<this, undefined>;
    /** Emitted on demand when the selected index changes */
    readonly featureSelectionChange: TargetedEvent<this, {
        selectedFeature: __esri.Graphic[];
        selectedFeatureIndex: number;
    }>;
}
