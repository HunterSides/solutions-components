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
        if (v && this._graphics?.length > 0) {
            if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                //const layers = await this.getAllLayers(this.mapView);
                // const layerInfos = layers.map(layer => {
                //   return {
                //     layer,
                //     geometryUpdatesEnabled: true
                //   } as __esri.LayerInfo
                // });
                const l = this.getLayerOrTable(this.mapView, "b5826bf43c46464685510f3ae5722aa0");
                const layerInfos = [{
                        layer: l,
                        geometryUpdatesEnabled: true
                    }];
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
            if (this._graphics.length > 0 && this.open) {
                void this._editor.startUpdateWorkflowAtFeatureEdit(this._graphics[0]);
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
        return (h(Host, { key: 'db52ece4f10e7564427607ab049705eebcc51a5e' }, h("calcite-shell", { key: '85ec07d47268955e0be349fe420396c8c89f9a44', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '1ef4bf21316543e8d6d9de4c734231d69936c1e0', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '9fd9ed1b3ed87a9db99c8dcbfc66ad29cf11d014', class: "width-full height-full position-absolute" }, h("div", { key: '71f395ace4f9941b98cbf001bb16954a8d39ef99', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '9a144e62d40bdc91c67d36d3358165992f17dc1f', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'c06fb53defecf29493b33db77606c33c01641ee1', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: 'd24e8776d3893f92ef0c6436cc1083efb5b12ad0', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: 'ad6e1b5e7ad05aab9a9411ed22af9d98e1738142', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '868fdd017794fab75f2554b27586ae4fae2bbcd9' }, h("calcite-shell", { key: '6fd8c74e9663eb790955185685b0eaca03c12773', class: "position-relative " + featuresClass }, h("div", { key: '41b3e2dc1bcb7714aba7e37a1c666650f81b04e8', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: '430949799c1b01fb6dbeb45a1fb03bf31dd964d3', style: { position: 'absolute' } }, h("div", { key: 'a9d48ab03a7bb00f28633a7f58a9e5f3da575e7a', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: '67c430edb8fed70123dc2f36f64c90ae43a43ce2', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: '727439f9e6a341f8b938d222825d734433518c82', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: '4ab547a430f5eff382db4c4027ebd72f5f778a78', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } })))))))))))));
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
                if (this._features?.viewModel) {
                    this._features.viewModel.featureMenuOpen = false;
                    this._features.close();
                }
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
                }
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
