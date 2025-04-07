/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IPopupUtils, IReportingOptions, ISortingInfo } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class FeatureList extends LitElement {
    /** string: Layer id of the feature layer to show the list */
    selectedLayerId: string;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** string: Message to be displayed when features are not found */
    noFeaturesFoundMsg?: string;
    /** number: Number features to be fetched per page, by default 100 features will be fetched */
    pageSize?: number;
    /** boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight and zoom to the extent of the feature geometry */
    highlightOnMap?: boolean;
    /** boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight when hover on Feature in list */
    highlightOnHover?: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** ISortingInfo: Sorting field and order using which features list will be sorted */
    sortingInfo?: ISortingInfo;
    /** string: where clause to filter the features list */
    whereClause?: string;
    /** string(small/large): Controls the font size of the title */
    textSize?: 'small' | 'large';
    /** boolean: Show initial loading indicator when creating list */
    showInitialLoading?: boolean;
    /** boolean: If true will show error msg when features are not present */
    showErrorWhenNoFeatures?: boolean;
    /** boolean: If true display's profile img on each feature item */
    showUserImageInList?: boolean;
    /** boolean: If true display's feature symbol on each feature item */
    showFeatureSymbol?: boolean;
    /** boolean: If true will consider the FeatureFilter applied on the layerview */
    applyLayerViewFilter?: boolean;
    /** IReportingOptions: Key options for reporting */
    reportingOptions: IReportingOptions;
    /** boolean: When false popup title will shown in single line */
    showFullTitle: boolean;
    /** boolean: when true the feature from map view extent will shown */
    filterByMapExtent: boolean;
    /**
     * Refresh the feature list which will fetch the latest features and update the features list
     *
     * @param maintainPageState If true feature list page state will be maintained
     * @returns Promise that resolves when the operation is complete
     */
    refresh(maintainPageState?: boolean): Promise<void>;
    /** Emitted on demand when feature is selected using the list */
    readonly featureSelect: TargetedEvent<this, __esri.Graphic>;
}
