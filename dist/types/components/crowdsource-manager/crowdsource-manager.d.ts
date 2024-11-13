export declare class CrowdsourceManager {
    el: HTMLCrowdsourceManagerElement;
    mapView: __esri.MapView;
    protected Editor: typeof import("esri/widgets/Editor");
    protected Home: typeof import("esri/widgets/Home");
    protected MapView: typeof import("esri/views/MapView");
    protected WebMap: typeof import("esri/WebMap");
    protected reactiveUtils: typeof import("esri/core/reactiveUtils");
    protected _editor: __esri.Editor;
    protected _layers: __esri.FeatureLayer[];
    protected _btn: any;
    protected _mapDiv: HTMLDivElement;
    componentWillLoad(): Promise<void>;
    render(): any;
    componentDidLoad(): Promise<void>;
    _initEditorWidget(layers: __esri.FeatureLayer[]): void;
    _btnClick(): Promise<void>;
}
