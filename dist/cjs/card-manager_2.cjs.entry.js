/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-4b68e4b4.js');
const mapViewUtils = require('./mapViewUtils-18c46b84.js');
const loadModules = require('./loadModules-9937e8ae.js');
require('./interfaces-09c4c40e.js');
require('./esri-loader-08dc41bd.js');
require('./_commonjsHelpers-baf43783.js');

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
    _createFeature;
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
        return (index.h(index.Host, { key: '4f8a421b5909ae3181122aec8d84df327bb22db1' }, index.h("div", { key: '4e25f78342220ec5bc8220246a8634f8959ef1b6', class: "overflow-auto height-full" }, index.h("calcite-shell", { key: 'c765d4bf56011f2bfd1029c575e0e1f26ffb0d00', class: "position-relative " + featuresClass }, index.h("div", { key: '8db55f08522641674657fde1e7b96cd139339e0e', class: "position-static z-index-500" }, index.h("info-card", { key: '631db21164b6d2700931ab645eaee667181d9bc1', graphics: this._graphics, isLoading: this._cardLoading, mapView: this.mapView }))), index.h("calcite-shell", { key: 'c81ffe473104af3c994269d1af15370dbee88378', class: "position-relative " + messageClass }, index.h("calcite-flow-item", { key: '8cbed5d425741ea04a6141042b27859e9bcc2496' }, index.h("calcite-panel", { key: '73fc05cde5463243ad15f9209be0d65d4d52f24e' }, index.h("div", { key: '0463f75d42c24d28b71ffdcae93d5f8cbe4cf7c2', class: "padding-1" }, index.h("calcite-notice", { key: 'ad6af006b434bc1782ed8e85a60f9a0ab73f6e46', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, index.h("div", { key: 'e08d1530364ab56594b5c8749e1475969e1418d8', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && index.h("calcite-button", { key: 'cf2a58545d53f2c5c1b1b71617d0fae248a92ca8', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, "createFeature")))), index.h("calcite-shell", { key: '9bdee98d41d9d75d9582147b3d27c9a0a0e773fd', class: "position-relative " + createFeatureClass }, index.h("calcite-flow-item", { key: 'f1c5f1c87f8baa3d3908745eeb9343eaa64c1b5f' }, index.h("calcite-panel", { key: '980a0c1624b4b44603b22e68aff0e88fcfaf943a', heading: heading }, index.h("calcite-action", { key: '60cf0b88f0f2442a752b3a4f2700cc7790f6175d', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" }), this.getEditorComponent(), this._showSubmitBtn && index.h("calcite-button", { key: 'b59ecb14cf9c72353b2f610a29d5252ed8d12543', appearance: "solid", class: "footer-top-button footer-button", onClick: () => void this._createFeature.submit(), slot: "footer", width: "full" }, "create")))))));
    }
    getEditorComponent() {
        console.log("getEditorComponent");
        return (index.h("div", null, this._showCreateFeatureComponent && index.h("create-feature", { customizeSubmit: true, locale: this.locale, mapView: this.mapView, onDrawComplete: () => { this._showSubmitBtn = true; }, onEditingAttachment: (evt) => { this._showSubmitBtn = !evt.detail; }, onProgressStatus: () => {
                setTimeout(() => {
                    this._isFeatureCreated = false;
                }, 2000);
            }, onSuccess: this._featureCreated.bind(this), ref: el => this._createFeature = el, selectedLayerId: this.layer?.id, showGuidingMsgWhileDrawing: false })));
    }
    async _getFeaturesByIds(ids) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = ids.length > 0 ? await mapViewUtils.queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
        // https://github.com/Esri/solutions-components/issues/365
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    _createFeatureBtnClicked() {
        this._showCreateFeatureComponent = true;
        this.createWorkFlowStarted.emit();
    }
    async _backFromCreateFeature() {
        if (this._createFeature) {
            this._showCreateFeatureComponent = false;
            this.backFromCreateWorkFlow.emit();
        }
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
        return (index.h(index.Host, { key: 'dc26d6005001582c682a50c556d6f190e4a3c819' }, index.h("div", { key: '348b81457781a40c9335e624b3f599517cfba8e3', class: `${mapContainerClass} width-full` }, index.h("map-picker", { key: 'f3b069b7267c16435a1b4c5ed1da5da4843e3902', isMapLayout: false, mapInfos: this.mapInfos, ref: (el) => this._mapPicker = el }), index.h("div", { key: '0648f939f3a95d322f2a0b9f1a7d845c9984f452', class: `mapView-header display-flex display-none` }, index.h("div", { key: '95421dc13aa7b174d64f1ed694468a86e7b550a5', class: `border-end display-block`, id: "solutions-map-layer-picker-container" }, this.mapView && index.h("map-layer-picker", { key: 'e7260fa8743b774e999b7f64883caa4cea2cfd18', appearance: "transparent", defaultLayerId: this.defaultLayerId, display: "inline-flex", height: 50, mapView: this.mapView, onlyShowUpdatableLayers: this.onlyShowUpdatableLayers, placeholderIcon: "layers", ref: (el) => this._mapLayerPicker = el, scale: "l", selectedIds: this.selectedLayer ? [this.selectedLayer.id] : [], showSingleLayerAsLabel: true, showTables: true, showTablesDisabled: true, type: "dropdown" })))), index.h("calcite-progress", { key: 'c60ebdbc2b12a09e21f447923dc15734486c4e78', class: progressClass, value: 0 }), index.h("div", { key: 'bdeef8240a81daa8ca0c0d1513deb0b5f76f741d', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) })));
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
