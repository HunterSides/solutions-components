/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
export class CrowdsourceManager {
    constructor() {
        this.open = false;
        this.graphicIndex = 0;
        this.mapView = undefined;
        this._graphics = undefined;
        this._layer = undefined;
        this._editRecordOpen = false;
        this.selectedIds = [];
    }
    el;
    Features;
    Editor;
    Home;
    MapView;
    WebMap;
    reactiveUtils;
    _editEnabled = true;
    _features;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    _editor;
    _editContainer;
    _mapDiv;
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
            if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                const layers = this.mapView.map.allLayers.toArray();
                let layerViewPromises;
                await this.mapView.when(() => {
                    // eslint-disable-next-line @typescript-eslint/no-floating-promises
                    layerViewPromises = layers.map(l => this.mapView.whenLayerView(l));
                });
                await Promise.allSettled(layerViewPromises);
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
                this._editContainer.appendChild(container);
            }
            if (this.graphicIndex > -1 && this._graphics.length > 0 && this.open) {
                void this._editor.startUpdateWorkflowAtFeatureEdit(this._graphics[this.graphicIndex]);
            }
        }
    }
    async _graphicsWatchHandler() {
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._features.open({
                features: this._graphics
            });
        }
        else {
            this._features.clear();
            this._features.close();
            if (this.open) {
                if (this._editor?.activeWorkflow) {
                    this._editor.destroy();
                }
                this._editRecordOpen = false;
                this.open = false;
            }
        }
    }
    async componentWillLoad() {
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
    render() {
        const mapHeightClass = "height-full";
        let style = 50 > 0 ? { "height": `${"50"}px` } : {};
        style = { ...style, "display": "inline-flex" };
        const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
        ;
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        return (h(Host, { key: '4a4949e3c1535a51f6463d7d55efc3658159c78b' }, h("calcite-shell", { key: 'c2ab7562bd492c911f7ea98855c70b5434e1431a', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '1504ab7fbcc3e1269787e225fd50ffb4c4a5da62', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '9bf7545ab06a2a4f4af24b649fe67c4d17662c29', class: "width-full height-full position-absolute" }, h("div", { key: '64daad6a4d66583f7b460f81fc6f3696b6d5ee5f', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '877389991c658cdfe850a1337afb0264b2b50724', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'ee4f9dd843ea1ff5511fc99b4dcb2c30cebea177', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: '7fd8c180a441377ca8fb304010b5e1d7c1e261c8', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '36060ff2ee17905596ab1bd488f9a08ee9b74bfe', class: `height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: 'd1ab1c4f6f2d86894d799eebc85d56c9338145bd' }, h("calcite-shell", { key: 'd2888f6d6d958a97d605e6e80f540d8c1d3c8533', class: "position-relative " + featuresClass }, h("div", { key: '3f2714e72b9c42ffce2adf76e780ee91fd08b8e4', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: 'a0b6c29ed4e3ccaa19420eac63d7bd5fd82f8ecf', style: { position: 'absolute' } }, h("div", { key: '5421aa3130a9c512ae4b005d854ddc45ade5aa79', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: 'd1ecb691f2e28d9c8a7dd66884992e2c7d0156af', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: 'd858f0cf432c0faecf8600bfb1008cd3e508a8ba', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: '10d97af25e505b8db31b323943d54bcaa652794f', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } })))))))))))));
    }
    async componentDidLoad() {
        if (!this.mapView) {
            const webMap = new this.WebMap({
                portalItem: { id: "fb0ad517392a4e2a8a57f6d5256a6e3d" }
            });
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            await this.mapView.when(async () => {
                this.mapView.popupEnabled = true;
                const layers = [
                    ...this.mapView.map.allLayers.toArray()
                ].filter((l) => l.id === "b5826bf43c46464685510f3ae5722aa0");
                this._layer = layers[0];
                this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                    setTimeout(() => {
                        this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
                        void this._what();
                    }, 500);
                });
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
            });
        }
    }
    async _what() {
        const ids = this.selectedIds;
        const q = this._layer.createQuery();
        q.returnGeometry = true;
        q.objectIds = ids;
        q.outSpatialReference = this.mapView?.spatialReference;
        const result = await this._layer.queryFeatures(q);
        this._graphics = result.features;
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
            }
        };
    }
    static get states() {
        return {
            "_graphics": {},
            "_layer": {},
            "_editRecordOpen": {},
            "selectedIds": {}
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "open",
                "methodName": "openWatchHandler"
            }, {
                "propName": "_graphics",
                "methodName": "_graphicsWatchHandler"
            }];
    }
}
