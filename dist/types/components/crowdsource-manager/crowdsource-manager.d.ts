export declare class CrowdsourceManager {
    el: HTMLCrowdsourceManagerElement;
    mapView: __esri.MapView;
    protected Editor: typeof import("esri/widgets/Editor");
    protected MapView: typeof import("esri/views/MapView");
    protected WebMap: typeof import("esri/WebMap");
    protected _editor: __esri.Editor;
    protected _layers: __esri.FeatureLayer[];
    protected _mapDiv: HTMLDivElement;
    componentWillLoad(): Promise<void>;
    render(): any;
    componentDidLoad(): Promise<void>;
    _initEditorWidget(layers: __esri.FeatureLayer[]): void;
}
