/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { PopupUtils } from "../../utils/popupUtils";
import { getAllLayers } from "../../utils/mapViewUtils";
export class CrowdsourceManager {
    constructor() {
        this.mapInfos = [];
        this.open = false;
        this.graphicIndex = 0;
        this.enabledLayerIds = [];
        this.enabledTableIds = [];
        this.mapView = undefined;
        this.selectedLayerIds = [];
        this._hasValidLayers = true;
        this._isDropdownOpen = undefined;
        this.ids = [];
        this.selectedName = "";
        this._webMapInfo = undefined;
        this._graphics = undefined;
        this._layer = undefined;
        this._mapInfo = undefined;
        this._numSelected = 0;
        this._layerIds = undefined;
        this._alertOpen = false;
        this._editRecordOpen = false;
        this._mobileTitle = "";
        this.selectedIds = [];
    }
    el;
    defaultLayerHonored = false;
    _loadedId = "";
    Features;
    _editEnabled = true;
    _features;
    _popupUtils;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    reactiveUtils;
    _mapChange;
    Editor;
    _editor;
    _editContainer;
    Home;
    MapView;
    WebMap;
    _mapDiv;
    selectionChanged;
    async closeEdit() {
        this._editRecordOpen = false;
    }
    _webMapInfoWatchHandler(v, oldV) {
        console.log("_webMapInfoWatchHandler");
        if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
            this._loadedId = v?.id;
            void this.mapInfoChange(v);
        }
    }
    async mapViewWatchHandler() {
        await this._setLayers();
        if (this.ids.length > 0) {
            this._hasValidLayers = true;
            this._setSelectedLayer();
        }
        return await this._initFeaturesWidget();
    }
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
            if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                const layers = await getAllLayers(this.mapView);
                const layerInfos = layers.map(layer => {
                    return {
                        layer,
                        geometryUpdatesEnabled: true
                    };
                });
                this._editor = new this.Editor({
                    allowedWorkflows: "update",
                    view: this.mapView,
                    layerInfos,
                    visibleElements: {
                        snappingControls: false
                    },
                    container
                });
                // had issues with destroy before adding like this
                this._editContainer.appendChild(container);
            }
            if (this.graphicIndex > -1 && this._graphics.length > 0 && this.open) {
                void this._editor.startUpdateWorkflowAtFeatureEdit(this._graphics[this.graphicIndex]);
            }
        }
        if (!v) {
            await this._closeEdit();
        }
    }
    async _graphicsWatchHandler() {
        await this.setGraphics();
        if (this._graphics.length === 0 && this.open) {
            await this._closeEdit();
        }
    }
    async _initModules() {
        const [Features, reactiveUtils, Editor, WebMap, MapView, Home] = await loadModules([
            "esri/widgets/Features",
            "esri/core/reactiveUtils",
            "esri/widgets/Editor",
            "esri/WebMap",
            "esri/views/MapView",
            "esri/widgets/Home"
        ]);
        this.Features = Features;
        this.reactiveUtils = reactiveUtils;
        this.Editor = Editor;
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.Home = Home;
    }
    async mapChanged(evt) {
        console.log("mapChanged");
        this._mapChange = evt;
        await this._mapChange.mapView.when(async () => {
            await this._setMapView();
        });
    }
    async featureSelectionChange(ids) {
        console.log("featureSelectionChange");
        this._graphics = await this._getFeaturesByIds(ids);
        this._numSelected = ids?.length;
    }
    async layerSelectionChange(evt) {
        console.log("layerSelectionChange");
        const id = evt[0];
        this._layer = await getLayerOrTable(this.mapView, id);
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
        }
    }
    async componentWillLoad() {
        console.log("componentWillLoad");
        await this._initModules();
        this._popupUtils = new PopupUtils();
    }
    async componentWillRender() {
        console.log("componentWillRender");
        if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
            const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
            if (id !== this.selectedLayerIds[0]) {
                this._setSelectedLayer();
            }
            else {
                const layer = await getLayerOrTable(this.mapView, this.selectedLayerIds[0]);
                this.selectedName = layer?.title;
            }
        }
    }
    render() {
        const mapHeightClass = this.mapInfos?.length > 1 ? "map-height" : "height-full";
        let style = 50 > 0 ? { "height": `${"50"}px` } : {};
        style = { ...style, "display": "inline-flex" };
        return (h(Host, { key: '8603319dbe87e8e855dc5f17b90381021d1f5caa' }, h("calcite-shell", { key: 'd5eb78171ebb8eb097065fdc66f49d1abfe7d0fd', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '0db38fa550ba14219a5fbb08820ba3e8dbc8f21b', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '91873d65b1290eb7cfdb076f1c52d5e3c970d323', class: "width-full height-full position-absolute" }, h("div", { key: 'f6b26bd7c69b52858d05d25a7d35610e14abed4f', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: 'd3b3ed0f2fcc0b9f0c89bf1e8b249f1420d71668', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: '6cc0a93307125cf8519c925d8980f53535a93303', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: 'e990d4b4ff844b4a367d2a932d8d4934fd3cfe31', class: "width-full" }), h("div", { key: 'bcf4add7d46612dc78cd2f4d1d00d66e56cdddc4', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '0ff3f23725c75dbc79dfb6d48b93e5a24905a214', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '764a04ffc008a7fa4042cee81cdab782a4507775' }, h("div", { key: 'f74083d72269e904825d4b126ed6a65dd1983f57', class: `display-flex align-items-center`, slot: "header-content" }, h("calcite-icon", { key: '4f6f99be3555ae938a0791312a6667d93306fa4c', icon: "information", scale: "s" }), h("div", { key: '0fb08e8738922c4ca3eb8838b6b267f1c6c0e8b5', class: "padding-inline-start-75" }, "information")), this._getCardNode())))))))));
    }
    async componentDidLoad() {
        console.log("componentDidLoad");
        const webMapInfo = {
            id: "fb0ad517392a4e2a8a57f6d5256a6e3d",
            name: "Structures"
        };
        this._webMapInfo = webMapInfo;
        if (this._graphics?.length > 0) {
            await this.setGraphics();
        }
    }
    _getCardNode() {
        console.log("_getCardNode");
        const cardManagerHeight = "height-50";
        const themeClass = "calcite-mode-light";
        const featureNodeClass = "position-absolute";
        const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
        const nextBackDisabled = this._features?.features?.length < 2;
        const nextBackClass = "";
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        return (h("div", { class: `width-50 height-full ${themeClass}` }, h("div", { class: `${cardManagerHeight} width-full` }, h("div", { class: "overflow-auto height-full" }, h("calcite-shell", { class: "position-relative " + featuresClass }, h("div", { class: "position-static z-index-500 s-500" }, h("calcite-shell", { style: { position: 'absolute' } }, h("div", { class: "esri-widget feature-node height-full" + featureNodeClass, id: this._featuresNodeId }), h("div", { class: `${editButtonClass} width-100`, slot: "footer" }, h("div", { class: "display-flex top-border padding-1-2" }, h("calcite-button", { appearance: "solid", id: "solutions-edit", onClick: () => {
                this._openEditRecord();
            }, width: "full" }, "EDIT")), !nextBackDisabled && h("div", { class: `display-flex padding-1-2 button-container top-border ${nextBackClass}` })), h("div", { class: "position-absolute", style: { 'width': "500", "height": "500", "margin-left": "100px" } }, h("div", { class: "position-absolute" }, h("div", { class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } }))))))))));
    }
    async _getFeaturesByIds(ids) {
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        await this.closeEdit();
    }
    async setGraphics() {
        if (!this._features) {
            await this._initFeaturesWidget();
        }
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
            this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this.mapView.map);
            this._features.open({
                features: this._graphics
            });
        }
        else {
            this._features.clear();
            this._features.close();
        }
    }
    async _initFeaturesWidget() {
        return await this.mapView?.when(() => {
            if (!this._features) {
                this._features = new this.Features({
                    view: this.mapView,
                    container: this._featuresNodeId,
                    visibleElements: {
                        actionBar: false,
                        closeButton: false,
                        heading: true
                    }
                });
                this._features.viewModel.highlightEnabled = true;
                this.reactiveUtils.watch(() => this._features.selectedFeatureIndex, (i) => {
                    if (i > -1) {
                        this.selectionChanged.emit({ selectedFeature: [this._features.selectedFeature], selectedFeatureIndex: this._features.selectedFeatureIndex });
                    }
                });
            }
            else {
                this._features.view = this.mapView;
                this._features.visibleElements.actionBar = false;
                this._features.visibleElements.closeButton = false;
                this._features.visibleElements.heading = true;
            }
        });
    }
    _openEditRecord() {
        console.log("_openEditRecord");
        if (this._editEnabled) {
            this._editRecordOpen = true;
            this.open = true;
        }
        else {
            this._alertOpen = true;
        }
    }
    async mapInfoChange(evt) {
        const webMapInfo = evt;
        const loadDefaultMap = false;
        const defaultMap = [];
        this._webMapInfo = loadDefaultMap && defaultMap ? defaultMap[0] :
            !webMapInfo?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : webMapInfo;
        const id = this._webMapInfo.id;
        const isDefaultMap = false;
        if ((this._loadedId !== id && !loadDefaultMap) || isDefaultMap || !this.mapView) {
            const webMap = new this.WebMap({
                portalItem: { id }
            });
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            this._loadedId = id;
            await this.mapView.when(() => {
                void this.mapChanged({
                    id: id,
                    mapView: this.mapView
                });
            });
        }
    }
    _setSelectedLayer() {
        this.selectedName = "School";
        this.selectedLayerIds = ["b5826bf43c46464685510f3ae5722aa0"];
        void this.layerSelectionChange(this.selectedLayerIds);
    }
    async _setLayers() {
        if (this.mapView) {
            this.ids = ["b5826bf43c46464685510f3ae5722aa0"];
            this._layerIds = ["b5826bf43c46464685510f3ae5722aa0"];
        }
    }
    async _setMapView() {
        let mapInfo;
        this.mapInfos.some(mi => {
            if (mi.id === this._mapChange.id) {
                mapInfo = mi;
                return true;
            }
        });
        this._mapInfo = { ...mapInfo };
        this.mapView = this._mapChange.mapView;
        this.mapView.popupEnabled = true;
        await this._setLayers();
        if (this.selectedIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedIds);
        }
        await this.mapView.when(() => {
            this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                setTimeout(() => {
                    this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
                    void this.featureSelectionChange(this.selectedIds);
                }, 500);
            });
        });
    }
    static get is() { return "crowdsource-manager"; }
    static get originalStyleUrls() {
        return {
            "$": ["crowdsource-manager.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["crowdsource-manager.css"]
        };
    }
    static get properties() {
        return {
            "mapInfos": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "IMapInfo[]",
                    "resolved": "IMapInfo[]",
                    "references": {
                        "IMapInfo": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::IMapInfo"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "open": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "open",
                "reflect": false,
                "defaultValue": "false"
            },
            "graphicIndex": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "graphic-index",
                "reflect": false,
                "defaultValue": "0"
            },
            "enabledLayerIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "enabledTableIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "mapView": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.MapView",
                    "resolved": "MapView",
                    "references": {
                        "___esri": {
                            "location": "global",
                            "id": "global::___esri"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                }
            },
            "selectedLayerIds": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "_hasValidLayers": {},
            "_isDropdownOpen": {},
            "ids": {},
            "selectedName": {},
            "_webMapInfo": {},
            "_graphics": {},
            "_layer": {},
            "_mapInfo": {},
            "_numSelected": {},
            "_layerIds": {},
            "_alertOpen": {},
            "_editRecordOpen": {},
            "_mobileTitle": {},
            "selectedIds": {}
        };
    }
    static get events() {
        return [{
                "method": "selectionChanged",
                "name": "selectionChanged",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }",
                    "resolved": "{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }",
                    "references": {
                        "___esri": {
                            "location": "global",
                            "id": "global::___esri"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "_webMapInfo",
                "methodName": "_webMapInfoWatchHandler"
            }, {
                "propName": "mapView",
                "methodName": "mapViewWatchHandler"
            }, {
                "propName": "open",
                "methodName": "openWatchHandler"
            }, {
                "propName": "_graphics",
                "methodName": "_graphicsWatchHandler"
            }];
    }
    static get listeners() {
        return [{
                "name": "closeEdit",
                "method": "closeEdit",
                "target": "window",
                "capture": false,
                "passive": false
            }];
    }
}
