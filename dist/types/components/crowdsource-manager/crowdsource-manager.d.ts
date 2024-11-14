export declare class CrowdsourceManager {
    el: HTMLCrowdsourceManagerElement;
    view: __esri.MapView;
    protected Editor: typeof import("esri/widgets/Editor");
    protected MapView: typeof import("esri/views/MapView");
    protected WebMap: typeof import("esri/WebMap");
    protected TextContent: typeof import("esri/popup/content/TextContent");
    protected reactiveUtils: typeof import("esri/core/reactiveUtils");
    protected editor: __esri.Editor;
    protected layers: __esri.FeatureLayer[];
    protected _mapDiv: HTMLDivElement;
    componentWillLoad(): Promise<void>;
    render(): any;
    componentDidLoad(): Promise<void>;
}
