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
        this.selectedLayerIds = [];
        this._graphics = undefined;
        this._layer = undefined;
        this._numSelected = 0;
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
    _popupUtils;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    _editor;
    _editContainer;
    _mapDiv;
    async mapViewWatchHandler() {
        const id = this.selectedLayerIds[0];
        this._layer = await getLayerOrTable(this.mapView, id);
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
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
        return (h(Host, { key: 'bf98e97e4b5b6824c4d886d54ddd463a209278f1' }, h("calcite-shell", { key: '2630c80aac5e74b7da9c1fa00ae2087863db8784', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '0c40460d667f538074d2a8386bb8d41f534ecdff', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '202b43404a13bc125855b9adcbe346773cbc0098', class: "width-full height-full position-absolute" }, h("div", { key: '21a3448a4075581d6c40837a3026b9165f04e599', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: 'd075fa6554136bb7bd3a3aaabaf1da867bbc3c13', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'b3d7cae4e6ff3a6e3aeb712417104904d34f2474', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: '2de83ac1606713473460238d1f272d9b8596621c', class: "width-full" }), h("div", { key: '88697577d7aa5789601466baf6c85cb086e96366', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '6765ad506a9354d9c90e2d2174a133578dde41dc', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '71667cecb48c66e7f55e69a49fb07bb089b48ef4' }, h("div", { key: '40083d30174eb22307ccafec765ebc332a49231c', class: `width-50 height-full calcite-mode-light` }, h("div", { key: 'b0ca4103a3d726bedd6b3eaa4fc0fa8fe1841840', class: `height-50 width-full` }, h("div", { key: 'a7da5f4c746df124d3969c0dc2d5fbc02cf0066e', class: "overflow-auto height-full" }, h("calcite-shell", { key: '542d5e770cc08cc95781455b9b63bac44964780e', class: "position-relative " + featuresClass }, h("div", { key: 'f7e81f2f252cb092b286850cfa604ab8ac630b85', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: '2236d9791c0b31b83f2848c7d2bbbe784742a613', style: { position: 'absolute' } }, h("div", { key: 'b80117e29b1435a678cd169fa9c33ff1ddb60fd8', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: '0a9dd1041cd69fc9b7b400bdb7a0447a51626942', class: `${editButtonClass} width-100`, slot: "footer" }, h("div", { key: '85528969a6f5b3f8515a36a1f35be28bdd43dc31', class: "display-flex top-border padding-1-2" }, h("calcite-button", { key: '6b19bfcee7e5369eeacdd9b04f98a4718d0fe1ad', appearance: "solid", id: "solutions-edit", onClick: () => {
                if (this._editEnabled) {
                    this._editRecordOpen = true;
                    this.open = true;
                }
            }, width: "full" }, "EDIT"))), h("div", { key: '32ffc11963626f678ef21b510703229f1e30fcbb', class: "position-absolute", style: { 'width': "500", "height": "500", "margin-left": "100px" } }, h("div", { key: '2cb670c8d8a597fd5de8b014c3619f76c64b0647', class: "position-absolute" }, h("div", { key: 'ab46e599aa2d1008a2e0868d1fc0331a28186658', class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } }))))))))))))))))));
    }
    async componentDidLoad() {
        console.log("componentDidLoad");
        const webMapInfo = {
            id: "fb0ad517392a4e2a8a57f6d5256a6e3d",
            name: "Structures"
        };
        this.selectedLayerIds = ["b5826bf43c46464685510f3ae5722aa0"];
        const id = webMapInfo.id;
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
                this.mapView.popupEnabled = true;
                if (this.selectedIds?.length > 0) {
                    this._graphics = await this._getFeaturesByIds(this.selectedIds);
                }
                this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                    setTimeout(() => {
                        this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
                        void this._what();
                    }, 500);
                });
            });
        }
    }
    async _what() {
        this._graphics = await this._getFeaturesByIds(this.selectedIds);
        this._numSelected = this.selectedIds?.length;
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
            "_graphics": {},
            "_layer": {},
            "_numSelected": {},
            "_editRecordOpen": {},
            "selectedIds": {}
        };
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
