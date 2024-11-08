import { EventEmitter } from "../../stencil-public-runtime";
export declare class EditCard {
    graphics: __esri.Graphic[];
    mapView: __esri.MapView;
    open: boolean;
    graphicIndex: number;
    protected Editor: typeof import("esri/widgets/Editor");
    protected _editor: __esri.Editor;
    protected _editContainer: HTMLDivElement;
    graphicsWatchHandler(): Promise<void>;
    openWatchHandler(v: boolean): Promise<void>;
    closeEdit: EventEmitter<void>;
    componentWillLoad(): Promise<void>;
    render(): any;
    protected _closeEdit(): Promise<void>;
}
