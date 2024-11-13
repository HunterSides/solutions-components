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
    MapView;
    WebMap;
    _editor;
    _layers;
    _mapDiv;
    async componentWillLoad() {
        const [Editor, WebMap, MapView] = await loadModules([
            "esri/widgets/Editor",
            "esri/WebMap",
            "esri/views/MapView"
        ]);
        this.Editor = Editor;
        this.WebMap = WebMap;
        this.MapView = MapView;
    }
    render() {
        return (h(Host, { key: '232b609edb2e1adcea13e5b80e32e0db1d0a45a1' }, h("div", { key: '1e8cdf87480ae002889c17d31c5219f284c7c3c1', class: "width-full height-full display-flex flex-column" }, h("div", { key: '020195ad0b8aa17772e1f8223a29255f0440560d', class: "width-full height-full", ref: (el) => this._mapDiv = el }))));
    }
    async componentDidLoad() {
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
        });
    }
    _initEditorWidget(layers) {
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
