/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-7cbf3c88.js');
const mapViewUtils = require('./mapViewUtils-8abce493.js');
const loadModules = require('./loadModules-f89914cc.js');
require('./esri-loader-fce6a9cb.js');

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
/**
 * Query the layer for features that have the provided OIDs
 * If no ids are provided all features will be returned
 *
 * @param ids array of ObjectIDs to be used to query for features in a layer
 * @param layer the layer to retrieve features from
 * @param graphics the result graphics array
 * @param returnGeometry returns the geometry
 * @param outSpatialReference out spatial reference of the geometries
 * @param fields out fields
 *
 * @returns Promise with the featureSet from the layer that match the provided ids
 */
async function queryFeaturesByID(ids, layer, graphics, returnGeometry, outSpatialReference, fields) {
    const num = layer.capabilities?.query.maxRecordCount;
    const start = 0;
    if (ids.length === 0) {
        ids = await layer.queryObjectIds();
    }
    const q = layer.createQuery();
    q.returnGeometry = returnGeometry;
    q.objectIds = ids.slice(start, num);
    if (outSpatialReference) {
        q.outSpatialReference = outSpatialReference;
    }
    if (fields) {
        q.outFields = fields;
    }
    const result = await layer.queryFeatures(q);
    graphics = graphics.concat(result.features);
    const remainingIds = ids.slice(num, ids.length);
    return remainingIds.length > 0 ?
        queryFeaturesByID(remainingIds, layer, graphics, returnGeometry, outSpatialReference, fields) :
        Promise.resolve(graphics);
}

const cardManagerCss = ":host{display:block !important}.display-flex{display:flex}.display-none{display:none}.w-100{width:100%}.padding-bottom-1{padding-bottom:1rem}.padding-1{padding:1rem}.position-relative{position:relative}.focus-margin{margin:1px 1px 0px 1px}.overflow-auto{overflow:auto}.height-full{height:100%}.position-static{position:static !important}.z-index-500{z-index:500 !important}card-manager{display:block}";
const CardManagerStyle0 = cardManagerCss;

const CardManager = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.createWorkFlowStarted = index.createEvent(this, "createWorkFlowStarted", 7);
        this.backFromCreateWorkFlow = index.createEvent(this, "backFromCreateWorkFlow", 7);
        this.featureOrRecordSubmitted = index.createEvent(this, "featureOrRecordSubmitted", 7);
        this.customInfoText = undefined;
        this.enableEditGeometry = false;
        this.isMobile = undefined;
        this.layer = undefined;
        this.locale = undefined;
        this.mapView = undefined;
        this.zoomAndScrollToSelected = undefined;
        this.selectedFeaturesIds = undefined;
        this.enableCreateFeatures = true;
        this.selectingFeatureFromMap = undefined;
        this._cardLoading = false;
        this._graphics = undefined;
        this._showCreateFeatureComponent = false;
        this._showSubmitBtn = false;
    }
    get el() { return index.getElement(this); }
    _isFeatureCreated = false;
    createWorkFlowStarted;
    backFromCreateWorkFlow;
    featureOrRecordSubmitted;
    async featureSelectionChange(evt) {
        console.log("featureSelectionChange");
        if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
            void this._backFromCreateFeature();
        }
        const ids = evt.detail;
        this._graphics = await this._getFeaturesByIds(ids);
    }
    async layerSelectionChange(evt) {
        if (this._showCreateFeatureComponent) {
            void this._backFromCreateFeature();
        }
        const id = evt.detail[0];
        this.layer = await mapViewUtils.getLayerOrTable(this.mapView, id);
    }
    async componentWillLoad() {
        if (this.selectedFeaturesIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
    }
    render() {
        console.log(`this._showSubmitBtn: ${this._showSubmitBtn}`);
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none";
        const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "";
        const heading = "createFeature";
        const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? "selectFeaturesFromMapToStart" : "selectFeaturesToStart";
        const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
        return (index.h(index.Host, { key: 'cc5e2b41669c7b94960156dc4a438e6a690ab4e5' }, index.h("div", { key: '92e4769c9b5dae6b82f7b85ddd209dc3c7eb50fe', class: "overflow-auto height-full" }, index.h("calcite-shell", { key: '3fb98f315c8b55774260ef99b836c1ccc7c134e9', class: "position-relative " + featuresClass }, index.h("div", { key: '33efd6656a23a70f36918d43ba28c86efd15fdc1', class: "position-static z-index-500" }, index.h("info-card", { key: '9af0310b96e124742f37caf3f2fa4668694367a6', graphics: this._graphics, isLoading: this._cardLoading, mapView: this.mapView }))), index.h("calcite-shell", { key: '3a06fb69004f33d820ceeca1ac140ed9d0279d2d', class: "position-relative " + messageClass }, index.h("calcite-flow-item", { key: '03e95f71a6e59eed175c349445c66c507e8aa76f' }, index.h("calcite-panel", { key: '19b75c2b7c70d5891c340da07b06d667bc9c3786' }, index.h("div", { key: '9f722698a052ad818ed93d407a290b3990f2a9fa', class: "padding-1" }, index.h("calcite-notice", { key: '3baf6d8b8a6c0123a295f5c59fe88254d12173fb', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, index.h("div", { key: 'cbf6c3a5694e39bb0a85e25a5fd9094a48397282', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && index.h("calcite-button", { key: '6205e2f8702f574796b9874f8fb05d857dc06bea', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, "createFeature")))), index.h("calcite-shell", { key: 'ddc4bb006829459a8a129716ed61503806f884c8', class: "position-relative " + createFeatureClass }, index.h("calcite-flow-item", { key: '393a40c8a4e9cb87132a43e4d6e2f608fc0589f2' }, index.h("calcite-panel", { key: '951beab597b5f508ef8a530b12d3a8a4e2e33568', heading: heading }, index.h("calcite-action", { key: '8e5ebc9e97a3fcc3229daf7200618f7ed1b24c3f', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" })))))));
    }
    async _getFeaturesByIds(ids) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
        // https://github.com/Esri/solutions-components/issues/365
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    _createFeatureBtnClicked() {
        this._showCreateFeatureComponent = true;
        this.createWorkFlowStarted.emit();
    }
    async _backFromCreateFeature() {
        this._showSubmitBtn = false;
    }
    _featureCreated() {
        this._showCreateFeatureComponent = false;
        this._showSubmitBtn = false;
        this._isFeatureCreated = true;
        this.featureOrRecordSubmitted.emit();
        setTimeout(() => {
            this._showCreateFeatureComponent = true;
        }, 50);
    }
};
CardManager.style = CardManagerStyle0;

const mapCardCss = ":host{display:block;--calcite-label-margin-bottom:0;--calcite-block-padding:0}.map-height{height:calc(100% - 53px)}.height-full{height:100%}.height-49-px{height:49px}.box-shadow{box-shadow:none !important}.visibility-hidden-1{visibility:hidden;height:1px;}.display-none{display:none}.display-block{display:block}";
const MapCardStyle0 = mapCardCss;

const MapCard = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.mapChanged = index.createEvent(this, "mapChanged", 7);
        this.beforeMapChanged = index.createEvent(this, "beforeMapChanged", 7);
        this.appProxies = undefined;
        this.defaultWebmapId = "";
        this.defaultLayerId = undefined;
        this.hidden = undefined;
        this.mapInfos = [];
        this.mapWidgetsIndex = 0;
        this.mapView = undefined;
        this.selectedFeaturesIds = undefined;
        this.selectedLayer = undefined;
        this.onlyShowUpdatableLayers = undefined;
        this.mapInfo = undefined;
        this._webMapInfo = undefined;
    }
    get el() { return index.getElement(this); }
    esriConfig;
    Home;
    MapView;
    WebMap;
    _defaultWebmapHonored = false;
    _loadedId = "";
    _mapDiv;
    _mapPicker;
    _mapListExpanded = false;
    _definitionExpression;
    _mapLayerPicker;
    _timeout;
    _defaultVisibleToolSizeInfos;
    async selectedLayerWatchHandler() {
        await this.selectedLayer?.when(async () => {
            this._definitionExpression = this.selectedLayer.definitionExpression;
        });
    }
    async updateLayer() {
        void this._mapLayerPicker.updateLayer();
    }
    mapChanged;
    beforeMapChanged;
    async mapInfoChange(evt) {
        const webMapInfo = evt.detail;
        // on the first render use the default webmap id if provided otherwise use the first child of the provided mapInfos
        const loadDefaultMap = !this._defaultWebmapHonored && this.defaultWebmapId;
        const defaultMap = this.mapInfos?.filter(i => i.id === this.defaultWebmapId);
        //const mapConfigChanged = JSON.stringify(webMapInfo) !== JSON.stringify(this._webMapInfo);
        this._webMapInfo = loadDefaultMap && defaultMap ? defaultMap[0] :
            !webMapInfo?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : webMapInfo;
        const id = this._webMapInfo.id;
        const isDefaultMap = loadDefaultMap && webMapInfo?.id === this.defaultWebmapId;
        if ((this._loadedId !== id && !loadDefaultMap) || isDefaultMap) {
            const webMap = new this.WebMap({
                portalItem: { id }
            });
            // if (this.appProxies) {
            //   await webMap.load();
            //   await joinAppProxies(webMap, this.esriConfig, this.appProxies);
            // }
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            this._loadedId = id;
            this.beforeMapChanged.emit();
            await this.mapView.when(() => {
                this._defaultWebmapHonored = isDefaultMap ? true : this._defaultWebmapHonored;
                this.mapChanged.emit({
                    id: id,
                    mapView: this.mapView
                });
            });
        }
        // else if (loadDefaultMap) {
        //   this._defaultWebmapHonored = true;
        //   void this._mapPicker.setMapByID(id);
        // } else if (mapConfigChanged) {
        //   this.beforeMapChanged.emit();
        //   this.mapChanged.emit({
        //     id: id,
        //     mapView: this.mapView
        //   });
        // }
    }
    noLayersFound() {
        this.selectedLayer = undefined;
        this.selectedFeaturesIds = [];
    }
    async componentWillLoad() {
        await this._initModules();
    }
    render() {
        const mapContainerClass = "";
        const mapClass = this.hidden ? "visibility-hidden-1" : "";
        const mapHeightClass = this.mapInfos?.length > 1 ? "map-height" : "height-full";
        const progressClass = "display-none";
        return (index.h(index.Host, { key: '843ed821e052455f9dca499e70fe4c8fc274a6c4' }, index.h("div", { key: '6aae9cd51e327ee3136900e1450d74fcb13ef1ae', class: `${mapContainerClass} width-full` }, index.h("map-picker", { key: '81fdcd580666152d80a6a129671a0f96c2356763', isMapLayout: false, mapInfos: this.mapInfos, ref: (el) => this._mapPicker = el }), index.h("div", { key: 'f954c41ca41473360e31137a91fd4e04f61cb609', class: `mapView-header display-flex display-none` }, index.h("div", { key: '551603f3577eac9e2a511333d469e529867e103b', class: `border-end display-block`, id: "solutions-map-layer-picker-container" }, this.mapView && index.h("map-layer-picker", { key: '7e75618abeef4c4bd974d9f475574fb3a4ba24ba', appearance: "transparent", defaultLayerId: this.defaultLayerId, display: "inline-flex", height: 50, mapView: this.mapView, onlyShowUpdatableLayers: this.onlyShowUpdatableLayers, placeholderIcon: "layers", ref: (el) => this._mapLayerPicker = el, scale: "l", selectedIds: this.selectedLayer ? [this.selectedLayer.id] : [], showSingleLayerAsLabel: true, showTables: true, showTablesDisabled: true, type: "dropdown" })))), index.h("calcite-progress", { key: '41ec3e819c80142e814100a532546b6c8d05ad95', class: progressClass, value: 0 }), index.h("div", { key: '6a95b2c68f28a6da29ea4c38b786f9c771ee1e77', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) })));
    }
    async _initModules() {
        const [WebMap, MapView, Home, esriConfig] = await loadModules.loadModules([
            "esri/WebMap",
            "esri/views/MapView",
            "esri/widgets/Home",
            "esri/config"
        ]);
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.Home = Home;
        this.esriConfig = esriConfig;
    }
    static get watchers() { return {
        "selectedLayer": ["selectedLayerWatchHandler"]
    }; }
};
MapCard.style = MapCardStyle0;

exports.card_manager = CardManager;
exports.map_card = MapCard;
