/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-4b68e4b4.js');
const locale = require('./locale-0de58457.js');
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
        this._translations = undefined;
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
        await this._getTranslations();
        if (this.selectedFeaturesIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
    }
    render() {
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none";
        const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "";
        const isTable = this.layer?.isTable;
        const heading = isTable ? this._translations.createRecord : this._translations.createFeature;
        const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? this._translations.selectFeaturesFromMapToStart : this._translations.selectFeaturesToStart;
        const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
        return (index.h(index.Host, { key: 'efcde9777a0bb3975adba29f705ab68313135601' }, index.h("div", { key: '04cb9f817ed35118bb9814be798dd9fd59de73d5', class: "overflow-auto height-full" }, index.h("calcite-shell", { key: 'dd08246c9cd431900fb005fc951e4179288739b7', class: "position-relative " + featuresClass }, index.h("div", { key: 'e25aefb290166e6ef0893cbe85fa49b07e3cfdd3', class: "position-static z-index-500" }, index.h("info-card", { key: '281cef638b8b0523986ec3db38b6006fd466e2bf', enableEditGeometry: this.enableEditGeometry, graphics: this._graphics, isLoading: this._cardLoading, isMobile: this.isMobile, locale: this.locale, mapView: this.mapView }))), index.h("calcite-shell", { key: 'e64e5974d8d88f195a26c4d23d357fc85a571238', class: "position-relative " + messageClass }, index.h("calcite-flow-item", { key: '5493ddf7f631b306340f926cac94f80d3f125e12' }, index.h("calcite-panel", { key: '95f5184bb86572121b73db793baf31aae0628916' }, index.h("div", { key: 'cac1ca5cd3b4d7d52a52bb074bf5413336ffeefd', class: "padding-1" }, index.h("calcite-notice", { key: 'e3457e83166ce148fd555d8df676221fac23a31b', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, index.h("div", { key: 'e4fd861a2f3458282017c51f8ba167b257858606', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && index.h("calcite-button", { key: '74e41242f9319efedc9ee2ee7064bce8e7bb2965', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, isTable ? this._translations.createRecord : this._translations.createFeature)))), index.h("calcite-shell", { key: 'a8769c8acbd568ba888f1494526ddd2bcd7dd4dc', class: "position-relative " + createFeatureClass }, index.h("calcite-flow-item", { key: 'd74a9a9f5503790cfdceaa1bcf078e25bc67305f' }, index.h("calcite-panel", { key: '632ac8fc4b12c0fa430c6bf85ee4fa76387470ec', heading: heading }, index.h("calcite-action", { key: '00d88adc7d2db2654750d62a1b25afbcf25e05d3', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" }), this.getEditorComponent(), this._showSubmitBtn && index.h("calcite-button", { key: '08a296287390e5bbba4bb566b882c6f20cb4765e', appearance: "solid", class: "footer-top-button footer-button", onClick: () => void this._createFeature.submit(), slot: "footer", width: "full" }, this._translations.create)))))));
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
    async _getTranslations() {
        const messages = await locale.getLocaleComponentStrings(this.el);
        this._translations = messages[0];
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
        return (index.h(index.Host, { key: '0711b24e100016366357202c097c057415e5c4ad' }, index.h("div", { key: '366fdec3d4d4f10aab3c5b9ef7a5b93ad6c27c99', class: `${mapContainerClass} width-full` }, index.h("map-picker", { key: '88a03ba432aa20a5c793a0fb32f6514081c157ba', isMapLayout: false, mapInfos: this.mapInfos, ref: (el) => this._mapPicker = el }), index.h("div", { key: 'a8ed3b451149ea0e4d6733205bd1c71296028d1e', class: `mapView-header display-flex display-none` }, index.h("div", { key: 'b058801366f0650937d659ace9508d3ff352a4d7', class: `border-end display-block`, id: "solutions-map-layer-picker-container" }, this.mapView && index.h("map-layer-picker", { key: 'bf5f479a36c107f5159fff62dda342c23353edfc', appearance: "transparent", defaultLayerId: this.defaultLayerId, display: "inline-flex", height: 50, mapView: this.mapView, onlyShowUpdatableLayers: this.onlyShowUpdatableLayers, placeholderIcon: "layers", ref: (el) => this._mapLayerPicker = el, scale: "l", selectedIds: this.selectedLayer ? [this.selectedLayer.id] : [], showSingleLayerAsLabel: true, showTables: true, showTablesDisabled: true, type: "dropdown" })))), index.h("calcite-progress", { key: 'f681438af5400942e09730ed4b7c721eccbb6e3c', class: progressClass, value: 0 }), index.h("div", { key: '98897912a79293c61fc3b6d6de2ab60d67bef03d', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) })));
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
