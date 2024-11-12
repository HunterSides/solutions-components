import { EventEmitter, VNode } from '../../stencil-public-runtime';
import { IMapInfo } from "../../utils/interfaces";
export declare class MapPicker {
    el: HTMLMapPickerElement;
    locale: string;
    mapInfos: IMapInfo[];
    isMapLayout?: boolean;
    _mapListExpanded: boolean;
    _webMapInfo: IMapInfo;
    protected _loadedId: string;
    _webMapInfoWatchHandler(v: IMapInfo, oldV: IMapInfo): void;
    mapInfosWatchHandler(v: IMapInfo[], oldV: IMapInfo[]): Promise<void>;
    setMapByID(id: string): Promise<void>;
    close(): Promise<void>;
    toggle(mapListExpanded: boolean): Promise<void>;
    mapInfoChange: EventEmitter<IMapInfo>;
    render(): any;
    componentDidLoad(): Promise<void>;
    protected _getMapPicker(): VNode;
    protected _getToolbar(): VNode;
    protected _getMapNameList(show: boolean): VNode;
    protected _webMapSelected(webMapInfo: IMapInfo): void;
    protected _chooseMap(): void;
}
