import { EventEmitter } from "../../stencil-public-runtime";
import EditCard_T9n from "../../assets/t9n/edit-card/resources.json";
export declare class EditCard {
    el: HTMLEditCardElement;
    enableEditGeometry: boolean;
    graphics: __esri.Graphic[];
    locale: string;
    mapView: __esri.MapView;
    open: boolean;
    graphicIndex: number;
    _translations: typeof EditCard_T9n;
    protected Editor: typeof import("esri/widgets/Editor");
    protected _editor: __esri.Editor;
    protected _layer: __esri.FeatureLayer | __esri.SubtypeSublayer;
    protected _editContainer: HTMLDivElement;
    protected reactiveUtils: typeof import("esri/core/reactiveUtils");
    graphicsWatchHandler(): Promise<void>;
    openWatchHandler(v: boolean): Promise<void>;
    closeEdit: EventEmitter<void>;
    featureSelectionChange(): Promise<void>;
    componentWillLoad(): Promise<void>;
    componentWillRender(): Promise<void>;
    render(): any;
    protected _initEditorWidget(): Promise<void>;
    protected _closeEdit(destroyOnClose: boolean): Promise<void>;
}
