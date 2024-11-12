/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { getAllLayers } from "../../utils/mapViewUtils";
export class CrowdsourceManager {
    constructor() {
        this.mapInfos = [];
        this.open = false;
        this.graphicIndex = 0;
        this.mapView = undefined;
        this.selectedLayerIds = [];
        this.ids = [];
        this.selectedName = "";
        this._webMapInfo = undefined;
        this._graphics = undefined;
        this._layer = undefined;
        this._numSelected = 0;
        this._layerIds = undefined;
        this._editRecordOpen = false;
        this.selectedIds = [];
    }
    el;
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
    async mapViewWatchHandler() {
        this.ids = ["b5826bf43c46464685510f3ae5722aa0"];
        this._layerIds = ["b5826bf43c46464685510f3ae5722aa0"];
        if (this.ids.length > 0) {
            await this._setSelectedLayer();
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
    async featureSelectionChange(ids) {
        console.log("featureSelectionChange");
        this._graphics = await this._getFeaturesByIds(ids);
        this._numSelected = ids?.length;
    }
    async componentWillLoad() {
        console.log("componentWillLoad");
        await this._initModules();
    }
    async componentWillRender() {
        console.log("componentWillRender");
        if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
            const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
            if (id !== this.selectedLayerIds[0]) {
                await this._setSelectedLayer();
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
        const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
        // const nextBackDisabled = this._features?.features?.length < 2;
        // const nextBackClass = "";
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        return (h(Host, { key: '29fd7e4db84bf00efc134fbfc20db0172210e370' }, h("calcite-shell", { key: 'a86926f30521287a8cec0fc453669443baf2df13', class: "position-relative height-full width-full" }, h("calcite-panel", { key: 'd46d01a0ef88bd07152683a22eac103236f4b512', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '8fac9cca237e6a957745ccc79ba010abdfd219ce', class: "width-full height-full position-absolute" }, h("div", { key: '5cfa66675b0f311c77855be206ce899feeb415bc', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: 'cfefb5a39acf32c63aa7386fc75ce0d1950feacb', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: '45d166b58da2834df1e881bc4a4adbda64dea073', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: '662e96d5427496f7537fc0af934ad70d22464f19', class: "width-full" }), h("div", { key: '69e5ae59928306d81c992259a628f317a8c1ebb1', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '5bff922e7181ecb75a61aae3832705def7134361', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '263e2a5549abc3c90d207399a2bbf8b1fdcda38a' }, h("div", { key: 'f3cccd788156b5c4098deefc57c3b78e823bd6fd', class: `width-50 height-full calcite-mode-light` }, h("div", { key: 'c37ecee494b1f80dff2cda42ebdc3e47850f27a9', class: `height-50 width-full` }, h("div", { key: 'd6950dd4a80d0289c0e2c97b9e2b26ee72d6b728', class: "overflow-auto height-full" }, h("calcite-shell", { key: 'e932a02e6c7d531cf7b7f9486c6f0430f43bfaae', class: "position-relative " + featuresClass }, h("div", { key: 'db34ab4b4dd7e4ad536b2990e104b30cea6be2cd', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: '0bd5298766609ec3c05c344339d124debd12171a', style: { position: 'absolute' } }, h("div", { key: 'f8705fcea078d3e022a98fed270e94c17aa26f7f', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: 'e30c7e982dfe34313fd4c403770a19fbe72a42f4', class: `${editButtonClass} width-100`, slot: "footer" }, h("div", { key: '4eb94e5d9b2a9675b817787b2ad2da3d78036d2d', class: "display-flex top-border padding-1-2" }, h("calcite-button", { key: 'afc64731961dbd712012b5d9219373c26ae6a5a9', appearance: "solid", id: "solutions-edit", onClick: () => {
                if (this._editEnabled) {
                    this._editRecordOpen = true;
                    this.open = true;
                }
            }, width: "full" }, "EDIT"))), h("div", { key: '5d5072eb7190658125b0eaf93925ccb5438c1ccd', class: "position-absolute", style: { 'width': "500", "height": "500", "margin-left": "100px" } }, h("div", { key: '00359edade1e21bfbfb628cc7ae220ebb7904205', class: "position-absolute" }, h("div", { key: '8bff1bccece3b9eadd968e766affe5615739417c', class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } }))))))))))))))))));
    }
    async componentDidLoad() {
        console.log("componentDidLoad");
        const webMapInfo = {
            id: "fb0ad517392a4e2a8a57f6d5256a6e3d",
            name: "Structures"
        };
        this._webMapInfo = webMapInfo;
        const id = this._webMapInfo.id;
        if (!this.mapView) {
            const webMap = new this.WebMap({
                portalItem: { id }
            });
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            await this.mapView.when(async () => {
                this._mapChange = {
                    id: id,
                    mapView: this.mapView
                };
                await this._mapChange.mapView.when(async () => {
                    this.mapInfos.some(mi => {
                        if (mi.id === this._mapChange.id) {
                            return true;
                        }
                    });
                    this.mapView = this._mapChange.mapView;
                    this.mapView.popupEnabled = true;
                    this.ids = ["b5826bf43c46464685510f3ae5722aa0"];
                    this._layerIds = ["b5826bf43c46464685510f3ae5722aa0"];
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
                });
            });
        }
        if (this._graphics?.length > 0) {
            await this.setGraphics();
        }
    }
    async _getFeaturesByIds(ids) {
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        this._editRecordOpen = false;
        this.open = false;
    }
    async setGraphics() {
        if (!this._features) {
            await this._initFeaturesWidget();
        }
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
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
                console.log("-------------------------------------------------------------------------------------");
                this._features.view = this.mapView;
                this._features.visibleElements.actionBar = false;
                this._features.visibleElements.closeButton = false;
                this._features.visibleElements.heading = true;
            }
        });
    }
    async _setSelectedLayer() {
        this.selectedName = "School";
        this.selectedLayerIds = ["b5826bf43c46464685510f3ae5722aa0"];
        const id = this.selectedLayerIds[0];
        this._layer = await getLayerOrTable(this.mapView, id);
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
        }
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
            "ids": {},
            "selectedName": {},
            "_webMapInfo": {},
            "_graphics": {},
            "_layer": {},
            "_numSelected": {},
            "_layerIds": {},
            "_editRecordOpen": {},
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
}
