export declare class CrowdsourceManager {
    el: HTMLCrowdsourceManagerElement;
    open: boolean;
    mapView: __esri.MapView;
    _graphics: __esri.Graphic[];
    _layer: __esri.FeatureLayer;
    _editRecordOpen: boolean;
    selectedIds: any[];
    protected Features: typeof import("esri/widgets/Features");
    protected Editor: typeof import("esri/widgets/Editor");
    protected Home: typeof import("esri/widgets/Home");
    protected MapView: typeof import("esri/views/MapView");
    protected WebMap: typeof import("esri/WebMap");
    protected reactiveUtils: typeof import("esri/core/reactiveUtils");
    protected _editEnabled: boolean;
    protected _features: __esri.Features;
    protected _featuresNodeId: string;
    protected _editor: __esri.Editor;
    protected _editContainer: HTMLDivElement;
    protected _mapDiv: HTMLDivElement;
    openWatchHandler(v: boolean): Promise<void>;
    _graphicsWatchHandler(): Promise<void>;
    componentWillLoad(): Promise<void>;
    render(): any;
    componentDidLoad(): Promise<void>;
    _what(open: boolean): Promise<void>;
    protected _closeEdit(): Promise<void>;
}
