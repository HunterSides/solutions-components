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
                const layers = await this.getAllLayers(this.mapView);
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
        // if (!v) {
        //   if (this._editor?.activeWorkflow) {
        //     this._editor.destroy();
        //   }
        //   this._editRecordOpen = false;
        //   this.open = false;
        // }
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
        return (h(Host, { key: 'b0dd1c3cf633d21d91d676f6989afc8b19a237c9' }, h("calcite-shell", { key: 'e8e38c9ac5c9294b3775f6a1188622d859e5a3db', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '42c25e390d9d916eabaa23687c91f6b735286ad8', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: 'de95783a90d9e0c5c9a69d8d87ab49a08cf42b62', class: "width-full height-full position-absolute" }, h("div", { key: '5bc4f8bfa3331454c55b13b58abed725ae822380', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '692c7b823b100c47fd628e698a8acb57e0839e2c', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'd49ba153a234319d6e04ef8de170f45a19562d49', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: '1375755a72a10387ee782764686ad21a79919449', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: 'e812ac882aa864c563bf73ac9337e314d742c9e5', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '3cae5a3a25ad2fdbdc2ba22823d67a0950e7a0f9' }, h("calcite-shell", { key: '1a962233ff27f0c6e2849a7e7121f90195533139', class: "position-relative " + featuresClass }, h("div", { key: 'a42053f3644d6ebcd2335c7770ffe759ef41f550', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: '20cf6b68f3f70c570c52a57e49dde3d7747a56b6', style: { position: 'absolute' } }, h("div", { key: '405c5e3ebedbcbd11dc2ce494708d66686a29930', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: 'c1139c1ccc42806379ae878e5d5c5e785ec34db0', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: 'be36c336b16d3fe0b4088aaa32b1b90cf0308609', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: '0dcd685e823a754a941c6a466c41aabb1293f35f', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } })))))))))))));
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
        this._graphics = ids.length > 0 ? await this.queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
    }
    async getAllLayers(mapView) {
        const layers = mapView.map.allLayers.toArray();
        let layerViewPromises;
        await mapView.when(() => {
            // eslint-disable-next-line @typescript-eslint/no-floating-promises
            layerViewPromises = layers.map(l => mapView.whenLayerView(l));
        });
        await Promise.allSettled(layerViewPromises);
        return layers;
    }
    async queryFeaturesByID(ids, layer, graphics, returnGeometry, outSpatialReference, fields) {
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
            this.queryFeaturesByID(remainingIds, layer, graphics, returnGeometry, outSpatialReference, fields) :
            Promise.resolve(graphics);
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
