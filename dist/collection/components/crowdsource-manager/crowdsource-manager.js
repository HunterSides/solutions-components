/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
export class CrowdsourceManager {
    constructor() {
        this.mapView = undefined;
    }
    el;
    Editor;
    Home;
    MapView;
    WebMap;
    reactiveUtils;
    _editor;
    _layers;
    _btn;
    _mapDiv;
    async componentWillLoad() {
        console.log("componentWillLoad");
        const [reactiveUtils, Editor, WebMap, MapView, Home] = await loadModules([
            "esri/core/reactiveUtils",
            "esri/widgets/Editor",
            "esri/WebMap",
            "esri/views/MapView",
            "esri/widgets/Home"
        ]);
        this.reactiveUtils = reactiveUtils;
        this.Editor = Editor;
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.Home = Home;
    }
    render() {
        return (h(Host, { key: 'b59574eb246bd4bd8c83b5484cb07a6b10b8ca00' }, h("div", { key: '736c2d20e79d776f785cfa91213e70889d06c665', class: "width-full height-full display-flex flex-column" }, h("div", { key: 'ce64df9a71a5a3a72bdc8837a47a1f00c333b129', class: "width-full height-full", ref: (el) => this._mapDiv = el }), h("calcite-button", { key: 'c0320e44010bfc85ba1ce4d8e7543a97a075a210', class: "width-100px height-50px", disabled: true, id: "btn", onClick: () => void this._btnClick(), ref: (el) => this._btn = el }, "Start Update Workflow"))));
    }
    async componentDidLoad() {
        console.log("componentDidLoad");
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
            this._layers = this.mapView.map.allLayers.toArray();
            const layerViewPromises = this._layers.map((l) => this.mapView.whenLayerView(l));
            await Promise.allSettled(layerViewPromises);
            this._initEditorWidget(this._layers);
            this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                setTimeout(() => {
                    this._btn.disabled = !open;
                }, 500);
            });
        });
    }
    _initEditorWidget(layers) {
        console.log("_initEditorWidget");
        if (this._editor) {
            this._editor.destroy();
        }
        const layerInfos = layers.map((layer) => {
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
            }
        });
        this.mapView.ui.add(this._editor, "top-right");
    }
    async _btnClick() {
        console.log(this.mapView.popup.selectedFeature);
        this._initEditorWidget(this._layers);
        await this._editor.startUpdateWorkflowAtFeatureEdit(this.mapView.popup.selectedFeature);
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
    static get elementRef() { return "el"; }
}
