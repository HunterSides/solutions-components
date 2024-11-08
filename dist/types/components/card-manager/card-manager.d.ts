/** @license
 * Copyright 2022 Esri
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
import { EventEmitter } from "../../stencil-public-runtime";
import CardManager_T9n from "../../assets/t9n/card-manager/resources.json";
export declare class CardManager {
    el: HTMLCardManagerElement;
    customInfoText: string;
    enableEditGeometry: boolean;
    isMobile: boolean;
    layer: __esri.FeatureLayer;
    locale: string;
    mapView: __esri.MapView;
    zoomAndScrollToSelected: boolean;
    selectedFeaturesIds: number[];
    enableCreateFeatures: boolean;
    selectingFeatureFromMap: boolean;
    _cardLoading: boolean;
    _graphics: __esri.Graphic[];
    _showCreateFeatureComponent: boolean;
    _showSubmitBtn: boolean;
    _translations: typeof CardManager_T9n;
    protected _isFeatureCreated: boolean;
    protected _createFeature: HTMLCreateFeatureElement;
    createWorkFlowStarted: EventEmitter<void>;
    backFromCreateWorkFlow: EventEmitter<void>;
    featureOrRecordSubmitted: EventEmitter<void>;
    featureSelectionChange(evt: CustomEvent): Promise<void>;
    layerSelectionChange(evt: CustomEvent): Promise<void>;
    componentWillLoad(): Promise<void>;
    render(): any;
    protected getEditorComponent(): Node;
    protected _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]>;
    protected _createFeatureBtnClicked(): void;
    protected _backFromCreateFeature(): Promise<void>;
    protected _featureCreated(): void;
    protected _getTranslations(): Promise<void>;
}
