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
        if (!this._features) {
            console.log("how about this");
            await this._initFeaturesWidget();
        }
        else {
            console.log("ORthis");
        }
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._features.open({
                features: this._graphics
            });
        }
        else {
            this._features.clear();
            this._features.close();
        }
        if (this._graphics.length === 0 && this.open) {
            await this._closeEdit();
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
        return (h(Host, { key: '25e0b93260f45a7cde77cde63422ebb261bcfa4e' }, h("calcite-shell", { key: 'b18fb0a2a660abdd41201d4cf11a1194474a0fc5', class: "position-relative height-full width-full" }, h("calcite-panel", { key: 'b3b0667fcd3c5b837399a2b414241f735802e722', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: 'fcc1287822323eaba30a45d3aadd8f76e32d3a97', class: "width-full height-full position-absolute" }, h("div", { key: '1641d8128024d0e5d02b08981517ac76d60c4038', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '85c936a7a7568a2407ec893cc4102393c1b3c0e0', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: '0f30bc795c1c29c7c0738065d4e4d67b2fd2c7b2', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: 'ecacfc5aadf5a531f60fe6f27d88f18efd1fea76', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: 'fa1a0058d2a6af1f841314eca55226251460a08d', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '7121bb7e5abf4ff267658652dcd4d76aac03a23b' }, h("div", { key: 'e8bfd34cfcc21cad8bc40939a7177c9163ebc9d2', class: `width-50 height-full calcite-mode-light` }, h("div", { key: '3b072c68871ca07cd20762a88b207d6adcb995cc', class: `height-50 width-full` }, h("div", { key: '756596a6e9063ffe685dacd1e299b2192cbd6d7b', class: "overflow-auto height-full" }, h("calcite-shell", { key: 'af84a1a265951d13194853263412ec5cdb309527', class: "position-relative " + featuresClass }, h("div", { key: '3b67ce9380884ca6a97a73287bb14adeb808b022', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: 'cfda6d7cd44387fae5ad7a25f88c16a35a9777cb', style: { position: 'absolute' } }, h("div", { key: '9d7b94f55b41a71f64c3fe7b874cf6c1c15070aa', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: '4be02f0e04fb9bb16c7827ac18fce9238eb45aa2', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: '8c8cd6e733acf31193a4a37b4c7620f37f981501', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: '1369254bdd933ed515d71763086124f1932f17fd', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } }))))))))))))))));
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
                this._layer = await getLayerOrTable(this.mapView, "b5826bf43c46464685510f3ae5722aa0");
                if (this._features?.viewModel) {
                    this._features.viewModel.featureMenuOpen = false;
                    this._features.close();
                }
                return await this._initFeaturesWidget();
            });
        }
    }
    async _what() {
        const ids = this.selectedIds;
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
        this._graphics = featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        this._editRecordOpen = false;
        this.open = false;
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
            }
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
