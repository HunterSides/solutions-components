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
        if (v && this._graphics?.length > 0) {
            if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                const layerInfos = [{
                        layer: this._layer,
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
        return (h(Host, { key: '12e9ba258a9624adc8229a01b87fd681b6471a2f' }, h("calcite-shell", { key: '6797af36fc0218e560ca56647cc181f705e4fb91', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '9b0902d92cbbc24286bf1c6d34706d95f4259225', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '5c17afcda23d373a8a45ee7961d4b71b9cf9e183', class: "width-full height-full position-absolute" }, h("div", { key: '5ddd75cd3ebc7f4f9dbb6688a68de947fb6c60e6', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '95833176c505c6a1ba24a29810317fbd3e77647b', class: `height-full position-relative width-1-3 overflow-hidden` }, h("div", { key: 'bc283f25b137fa0dbd991ab11de939cb4585dc99', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: '374bac7a70ecad6786dfc5f8cbf4523fbec437fc', class: `${mapHeightClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: 'f526222887f56aca114895979b04470f64672ed1', class: `height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '086f23c7a5d12a00038a907e82db88443565fa38' }, h("calcite-shell", { key: '7f808e288d01e5bd7b0129b948e4415233d1b86b', class: "position-relative " + featuresClass }, h("div", { key: '373299f7e6e5f6b4f74ea3ba7d290199493737f3', class: "position-static z-index-500 s-500" }, h("calcite-shell", { key: 'ce1715f375f0b3b9b054ae771d22de36454666cb', style: { position: 'absolute' } }, h("div", { key: '5a14f31f52dd38f95fe9d43e80096f582d063c55', class: "esri-widget feature-node height-full position-absolute", id: this._featuresNodeId }), h("div", { key: '3d995fe2681b542711b378e950d00f690b5792e2', class: `${editButtonClass} width-100`, slot: "footer" }, h("calcite-button", { key: '09363f6ab5ec38486066ea938637aca22b050a5e', appearance: "solid", id: "solutions-edit", onClick: () => {
                this._editRecordOpen = true;
                this.open = true;
            }, width: "full" }, "EDIT")), h("div", { key: '06af522287fb7de20b1825a0ca78de6996c4136d', id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } })))))))))))));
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
                        void this._what(open);
                    }, 500);
                });
                this.mapView.map.allLayers.toArray().some((l) => {
                    if (l.id === "b5826bf43c46464685510f3ae5722aa0") {
                        this._layer = l;
                        return true;
                    }
                });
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
    async _what(open) {
        this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
        if (open) {
            const q = this._layer.createQuery();
            q.returnGeometry = true;
            q.objectIds = this.selectedIds;
            const result = await this._layer.queryFeatures(q);
            this._graphics = result.features;
        }
        else {
            this._graphics = [];
        }
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        this._editRecordOpen = false;
        this.open = false;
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
