/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
export class CrowdsourceManager {
    constructor() {
        this.view = undefined;
        this.editord = undefined;
    }
    el;
    Editor;
    MapView;
    WebMap;
    TextContent;
    reactiveUtils;
    layers;
    _mapDiv;
    async componentWillLoad() {
        const [Editor, WebMap, MapView, TextContent, reactiveUtils] = await loadModules([
            "esri/widgets/Editor",
            "esri/WebMap",
            "esri/views/MapView",
            "esri/popup/content/TextContent",
            "esri/core/reactiveUtils"
        ]);
        this.Editor = Editor;
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.TextContent = TextContent;
        this.reactiveUtils = reactiveUtils;
    }
    render() {
        return (h(Host, { key: '650658165bfd22b1611a26c148585aa5c2404111' }, h("div", { key: '0d814ed47bc268830742512e27b0fbe1e13a6acf', class: "width-full height-full display-flex flex-column" }, h("div", { key: '43d982b029d5bf63bd6803f30559560c9d339ca2', class: "width-full height-full", ref: (el) => this._mapDiv = el }))));
    }
    async componentDidLoad() {
        const map = new this.WebMap({
            portalItem: { id: "fb0ad517392a4e2a8a57f6d5256a6e3d" }
        });
        let _editor, features, featureLayer;
        const editThisAction = {
            title: "Edit feature",
            id: "edit-this",
            className: "esri-icon-edit"
        };
        const template = {
            title: "Test",
            content: difficultyLevel,
            fieldInfos: [],
            actions: [editThisAction]
        };
        function difficultyLevel() {
            const textElement = new this.TextContent();
            textElement.text = "Not the point";
            return [textElement];
        }
        const view = new this.MapView({
            container: this._mapDiv,
            map: map
        });
        await view.when(async () => {
            const layers = view.map.allLayers.toArray();
            const layerViewPromises = layers.map((l) => view.whenLayerView(l));
            await Promise.allSettled(layerViewPromises);
            const layerInfos = layers.map((layer) => {
                if (layer.title === "School") {
                    featureLayer = layer;
                    layer.popupTemplate = template;
                }
                return {
                    layer,
                    geometryUpdatesEnabled: true,
                    enabled: true,
                    updateEnabled: true,
                    deleteEnabled: true,
                    attributeUpdatesEnabled: true,
                    attachmentsOnUpdateEnabled: true
                };
            });
            _editor = new this.Editor({
                view: view,
                visibleElements: { snappingControls: false },
                container: document.createElement("div"),
                layerInfos
            });
            function editThis() {
                if (!_editor.activeWorkFlow) {
                    view.popup.visible = false;
                    _editor.startUpdateWorkflowAtFeatureEdit(view.popup.selectedFeature);
                    view.ui.add(_editor, "top-right");
                }
                this.reactiveUtils.when(() => _editor.viewModel.state === "ready", async () => {
                    view.ui.remove(_editor);
                    await view.openPopup({
                        fetchFeatures: true,
                        shouldFocus: true
                    });
                });
            }
            this.reactiveUtils.on(() => view.popup, "trigger-action", (event) => {
                if (event.action.id === "edit-this") {
                    editThis();
                }
            });
            featureLayer.on("apply-edits", () => {
                view.ui.remove(_editor);
                features.forEach((feature) => {
                    feature.popupTemplate = template;
                });
                if (features) {
                    void view.openPopup({
                        features: features
                    });
                }
                _editor.viewModel.cancelWorkflow();
            });
        });
        this.reactiveUtils.watch(() => view.popup?.visible, () => {
            if (_editor.viewModel.state === "editing-existing-feature") {
                view.closePopup();
            }
            else {
                features = view.popup.features;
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
            "view": {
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
            "editord": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "any",
                    "resolved": "any",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "editord",
                "reflect": false
            }
        };
    }
    static get elementRef() { return "el"; }
}
