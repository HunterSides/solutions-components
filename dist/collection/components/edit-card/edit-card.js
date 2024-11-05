/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
import { getLocaleComponentStrings } from "../../utils/locale";
import { getAllLayers } from "../../utils/mapViewUtils";
export class EditCard {
    constructor() {
        this.enableEditGeometry = false;
        this.graphics = undefined;
        this.locale = undefined;
        this.mapView = undefined;
        this.open = false;
        this.graphicIndex = 0;
        this._translations = undefined;
    }
    el;
    _layerEditHandle;
    Editor;
    _editor;
    _layer;
    _editContainer;
    _editControlElements;
    _editingDisabled;
    _shouldClose = false;
    reactiveUtils;
    async graphicsWatchHandler() {
        console.log("graphicsWatchHandler");
        if (this.graphics.length === 0 && this.open) {
            await this._closeEdit(true);
        }
    }
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this.graphics?.length > 0 && this.graphicIndex > -1) {
            await this._initEditorWidget();
            if (this.graphicIndex > -1 && this.graphics.length > 0 && this.open && !this._shouldClose) {
                await this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]);
                this._shouldClose = true;
            }
        }
        if (!v) {
            await this._closeEdit(true);
        }
    }
    closeEdit;
    async featureSelectionChange() {
        console.log("featureSelectionChange");
        if (this.open) {
            await this._closeEdit(false);
        }
    }
    async componentWillLoad() {
        console.log("componentWillLoad");
        const [Editor, reactiveUtils] = await loadModules([
            "esri/widgets/Editor",
            "esri/core/reactiveUtils"
        ]);
        this.Editor = Editor;
        this.reactiveUtils = reactiveUtils;
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    async componentWillRender() {
        console.log("componentWillRender");
        if (this.graphics?.length > 0 && this.graphics[0]?.layer) {
            this._layer = this.graphics[0].layer;
        }
    }
    render() {
        console.log("render");
        return (h(Host, { key: '0d9c71c7dcf07a7ea67e77e34055815de21a4fb7' }, h("div", { key: '0c45ecee683a55c41d12a4c80882c2c64729e66d', class: "position-absolute" }, h("div", { key: '761bdfeb5276dadd521f1446726665f34de704af', class: "position-absolute" }, h("div", { key: 'f2b2bf871a07c3d6545d6ab5c3903e466b589dc4', class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el })))));
    }
    async _initEditorWidget() {
        console.log("_initEditorWidget");
        if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
            if (this._editor) {
                this._editor.destroy();
            }
            const container = document.createElement("div");
            const layers = await getAllLayers(this.mapView);
            const layerInfos = layers.map(layer => {
                return {
                    layer,
                    geometryUpdatesEnabled: this.enableEditGeometry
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
            // had issues with destroy before adding like this
            this._editContainer.appendChild(container);
        }
    }
    async _closeEdit(destroyOnClose) {
        console.log("_closeEdit");
        this._shouldClose = true;
        if (destroyOnClose && this._editor?.activeWorkflow) {
            if (this._editor.activeWorkflow?.activeWorkflow?.hasPendingEdits) {
                await this._editor.activeWorkflow.reset();
                await this._editor.cancelWorkflow();
            }
            this._editor.destroy();
        }
        this._shouldClose = false;
        this.closeEdit.emit();
    }
    static get is() { return "edit-card"; }
    static get originalStyleUrls() {
        return {
            "$": ["edit-card.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["edit-card.css"]
        };
    }
    static get properties() {
        return {
            "enableEditGeometry": {
                "type": "boolean",
                "mutable": false,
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
                "attribute": "enable-edit-geometry",
                "reflect": false,
                "defaultValue": "false"
            },
            "graphics": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "__esri.Graphic[]",
                    "resolved": "Graphic[]",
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
            "locale": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "locale",
                "reflect": false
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
            }
        };
    }
    static get states() {
        return {
            "_translations": {}
        };
    }
    static get events() {
        return [{
                "method": "closeEdit",
                "name": "closeEdit",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "graphics",
                "methodName": "graphicsWatchHandler"
            }, {
                "propName": "open",
                "methodName": "openWatchHandler"
            }];
    }
    static get listeners() {
        return [{
                "name": "featureSelectionChange",
                "method": "featureSelectionChange",
                "target": "window",
                "capture": false,
                "passive": false
            }];
    }
}
