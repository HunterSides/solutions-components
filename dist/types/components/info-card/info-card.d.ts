import { EventEmitter } from "../../stencil-public-runtime";
import { IPopupUtils } from "../../utils/interfaces";
export declare class InfoCard {
    graphics: __esri.Graphic[];
    mapView: __esri.MapView;
    allowEditing?: boolean;
    highlightEnabled?: boolean;
    paginationEnabled?: boolean;
    position?: string;
    _alertOpen: boolean;
    _editRecordOpen: boolean;
    _mobileTitle: string;
    _showListView: boolean;
    isLoading: boolean;
    protected Features: typeof import("esri/widgets/Features");
    protected _editEnabled: boolean;
    protected _features: __esri.Features;
    protected _layer: __esri.FeatureLayer;
    protected _popupUtils: IPopupUtils;
    protected _featuresNodeId: string;
    protected reactiveUtils: typeof import("esri/core/reactiveUtils");
    graphicsWatchHandler(): Promise<void>;
    mapViewWatchHandler(): Promise<void>;
    popupClosed: EventEmitter<void>;
    selectionChanged: EventEmitter<{
        selectedFeature: __esri.Graphic[];
        selectedFeatureIndex: number;
    }>;
    closeEdit(): Promise<void>;
    layerSelectionChange(): Promise<void>;
    componentWillLoad(): Promise<void>;
    componentDidLoad(): Promise<void>;
    render(): any;
    protected _initModules(): Promise<void>;
    protected setGraphics(): Promise<void>;
    protected _initFeaturesWidget(): Promise<void>;
    protected _openEditRecord(): void;
}
