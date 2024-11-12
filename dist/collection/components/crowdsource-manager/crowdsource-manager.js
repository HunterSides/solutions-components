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
        if (!v) {
            await this._closeEdit();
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
                await this._closeEdit();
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
        return (h(Host, { key: 'a60e56ca5b53c2978d56d9d3698f6151db948fb9' }, h("calcite-shell", { key: 'd6962da9e292c3e06faf7d7a3bfbff3f8e1e2d07', class: "position-relative height-full width-full" }, h("calcite-panel", { key: 'b274b712db1b4340a8440e973a03a67a27715178', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '266e1d043bf7ece9bd45715a52cd8c2ee155b35b', class: "width-full height-full position-absolute" }, h("div", { key: '5b3e569af2ce7e5b0087e20dd52b40d5c2dcce84', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '42bd7817131a80cb599628d610c73c705531d8a2', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'f477138a1eb239cdd8f713947a70ca48faa4f737', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: 'c357933804a5ac759c0df8d920cebb0cec85f7cd', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '8dc92fa0506ca71f1e78dd3a7d6d8e3bdbb5eb92', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: 'ec7dcb732583593805162624f7beb4178ff093a8' }, h("calcite-shell", { key: '8f8591826d65b9f1a3ab786c6cca71921335086d', class: "position-relative " + featuresClass }, h("div", { key: '5ca735ba10f8563e24d50f94ffa5176c435f569c', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: '599cb9f1b97cb3c217b5421472f48f1421b23b59', style: { position: 'absolute' } }, h("div", { key: '0fe2f31150441109a0366891d8d99df80bcd3af8', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: '2cb6689c1f82c3f0df65a23198e1ca2e618f1b3a', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: '7c0a3bf39c6fee4377c1f01a27b0136fbb40d053', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: 'a16c53c2fa3c619714e7bc34850c8ac9f2ff0a01', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } })))))))))))));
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
                this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                    setTimeout(() => {
                        this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
                        void this._what();
                    }, 500);
                });
                this._layer = await this.getLayerOrTable(this.mapView, "b5826bf43c46464685510f3ae5722aa0");
                // if (this._features?.viewModel) {
                //   (this._features.viewModel as any).featureMenuOpen = false;
                //   this._features.close();
                // }
                //if (!this._features) {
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
                //}
            });
        }
    }
    async _what() {
        const ids = this.selectedIds;
        const featureSet = ids.length > 0 ? await this.queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
        this._graphics = featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        this._editRecordOpen = false;
        this.open = false;
    }
    async getLayerOrTable(mapView, id) {
        let layers = [];
        await mapView.when(() => {
            layers = [
                ...mapView.map.allLayers.toArray(),
                ...mapView.map.allTables.toArray()
            ].filter((l) => {
                return l.id === id;
            });
        });
        return layers.length > 0 ? layers[0] : undefined;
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
