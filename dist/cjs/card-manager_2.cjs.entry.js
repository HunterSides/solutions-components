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
        return (index.h(index.Host, { key: '34845a77d89a24fad231f25bb84c9526b267c399' }, index.h("div", { key: '7272b6618a5ac3d7606bb41a53328633b26644f3', class: "overflow-auto height-full" }, index.h("calcite-shell", { key: '8618057f875306ffdcad880d7ea34493506c83e0', class: "position-relative " + featuresClass }, index.h("div", { key: 'd374c692aad1b1c50f97593e15c35772a815f597', class: "position-static z-index-500" }, index.h("info-card", { key: '042457fbe22a3d4bb6fd43b1a049b59ba5dd2956', graphics: this._graphics, isLoading: this._cardLoading, mapView: this.mapView }))))));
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
        return (index.h(index.Host, { key: 'fd2f22e4ebccf6721da2ffc385cc722c8eb01020' }, index.h("div", { key: 'cd05bef5e23de2080fa76924ab202108c4cb02a8', class: `${mapContainerClass} width-full` }, index.h("map-picker", { key: '8ad80b49810eafd8cf0a8281d42a987b280826fa', isMapLayout: false, mapInfos: this.mapInfos, ref: (el) => this._mapPicker = el }), index.h("div", { key: '400584db390a6aea6a7a72593e7dc3227e6fbb86', class: `mapView-header display-flex display-none` }, index.h("div", { key: '8b95044da018ebd02e7f0e7e7edd863f55189ddd', class: `border-end display-block`, id: "solutions-map-layer-picker-container" }, this.mapView && index.h("map-layer-picker", { key: '638223a085150a4d8769e302669cb40144146275', appearance: "transparent", defaultLayerId: this.defaultLayerId, display: "inline-flex", height: 50, mapView: this.mapView, onlyShowUpdatableLayers: this.onlyShowUpdatableLayers, placeholderIcon: "layers", ref: (el) => this._mapLayerPicker = el, scale: "l", selectedIds: this.selectedLayer ? [this.selectedLayer.id] : [], showSingleLayerAsLabel: true, showTables: true, showTablesDisabled: true, type: "dropdown" })))), index.h("calcite-progress", { key: 'e04f01204862d13d6f1acfe8d5924bfa89cde6db', class: progressClass, value: 0 }), index.h("div", { key: 'af95f218b1bb6576e4055fecafe434fdac562ca7', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) })));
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
