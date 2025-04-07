/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { AppLayout, IColumnsInfo, IDeleteIds, IMapClick, IMapInfo, IToolInfo, IToolSizeInfo, TooltipPlacement } from '../../utils/interfaces';
import { LayerExpression } from '@arcgis/instant-apps-components';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class LayerTable extends LitElement {
    /** AppLayout: the current app layout */
    appLayout: AppLayout;
    /** string: Global ID of the feature to select */
    defaultGlobalId: string[] | undefined;
    /** string: when provided this layer ID will be used when the app loads */
    defaultLayerId: string;
    /** number: when provided this will be used to select a feature in the table by default */
    defaultOid: number[] | undefined;
    /** boolean: when true the layer table will auto refresh the data */
    enableAutoRefresh: boolean;
    /** boolean: when true the layer table will support drag/drop of columns to adjust order */
    enableColumnReorder: boolean;
    /** boolean: when true the export to csv button will be available */
    enableCSV: boolean;
    /** boolean: when true edits can be applied directly within the table */
    enableInlineEdit: boolean;
    /** boolean: when true the share widget will be available */
    enableShare: boolean;
    /**
     * boolean: when true we will honor field order and visibility that may have been defined
     * in the map viewer if no field order is defined in the mapInfo.
     *
     * Field order defined in the mapInfo as would be the case for Instant App configurations
     * will always override this map level setting.
     */
    honorMapFieldSettings: boolean;
    /** When true the component will render an optimized view for mobile devices */
    isMobile: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** boolean: when true the map is hidden and map specific controls should be hidden */
    mapHidden: boolean;
    /** IMapInfo: key configuration details about the current map */
    mapInfo: IMapInfo;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** boolean: When true only editable layers that support the update capability will be available */
    onlyShowUpdatableLayers: boolean;
    /** number[]: A list of ids that are currently selected */
    selectedIds: number[];
    /** boolean: When true the share options will include embed option */
    shareIncludeEmbed: boolean;
    /** boolean: When true the share options will include social media sharing */
    shareIncludeSocial: boolean;
    /** boolean: when true the table will be sorted by objectid in descending order by default */
    showNewestFirst: boolean;
    /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
    zoomAndScrollToSelected: boolean;
    /** number: default scale to zoom to when zooming to a single point feature */
    zoomToScale: number;
    /** boolean: create filter modal optional (default true) boolean value to create filter modal in layer table */
    createFilterModal: boolean;
    /** Closes the filter */
    closeFilter(): Promise<void>;
    /** Reset the filter */
    filterReset(): Promise<void>;
    /** Updates the filter */
    filterUpdate(filterActive: boolean, keepTableUpdatingOnMapExtentChange?: boolean): Promise<void>;
    /** Validate if the table should update */
    validateTableUpdate(shouldUpdateTableOnExtentChange: boolean): Promise<void>;
    /** Validate if the editor has any pending edits */
    validateActiveEdits(): Promise<boolean>;
    /** refresh the feature table */
    refresh(): Promise<void>;
    /** Emitted on demand when a layer is selected */
    readonly featureSelectionChange: TargetedEvent<this, number[]>;
    /** Emitted on demand when filter action is clicked */
    readonly toggleFilter: TargetedEvent<this, undefined>;
    /** Emitted on demand when when the delete dialog should be shown */
    readonly showDelete: TargetedEvent<this, IDeleteIds>;
}
