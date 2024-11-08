/** @license
 * Copyright 2023 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { EventEmitter, VNode } from '../../stencil-public-runtime';
import { IMapInfo } from "../../utils/interfaces";
import MapPicker_T9n from "../../assets/t9n/map-picker/resources.json";
export declare class MapPicker {
    el: HTMLMapPickerElement;
    locale: string;
    mapInfos: IMapInfo[];
    isMapLayout?: boolean;
    _mapListExpanded: boolean;
    _translations: typeof MapPicker_T9n;
    _webMapInfo: IMapInfo;
    protected _loadedId: string;
    _webMapInfoWatchHandler(v: IMapInfo, oldV: IMapInfo): void;
    localeWatchHandler(): Promise<void>;
    mapInfosWatchHandler(v: IMapInfo[], oldV: IMapInfo[]): Promise<void>;
    setMapByID(id: string): Promise<void>;
    close(): Promise<void>;
    toggle(mapListExpanded: boolean): Promise<void>;
    mapInfoChange: EventEmitter<IMapInfo>;
    componentWillLoad(): Promise<void>;
    render(): any;
    componentDidLoad(): Promise<void>;
    protected _getMapPicker(): VNode;
    protected _getToolbar(): VNode;
    protected _getMapNameList(show: boolean): VNode;
    protected _webMapSelected(webMapInfo: IMapInfo): void;
    protected _chooseMap(): void;
    protected _getTranslations(): Promise<void>;
}
