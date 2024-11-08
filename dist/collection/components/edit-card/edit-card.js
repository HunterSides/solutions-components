/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
import { getAllLayers } from "../../utils/mapViewUtils";
export class EditCard {
    constructor() {
        this.graphics = undefined;
        this.mapView = undefined;
        this.open = false;
        this.graphicIndex = 0;
    }
    el;
    Editor;
    _editor;
    _layer;
    _editContainer;
    async graphicsWatchHandler() {
        console.log("graphicsWatchHandler");
        if (this.graphics.length === 0 && this.open) {
            await this._closeEdit(true);
        }
        if (this.graphics?.length > 0 && this.graphics[0]?.layer) {
            this._layer = this.graphics[0].layer;
        }
    }
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this.graphics?.length > 0 && this.graphicIndex > -1) {
            if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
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
                // had issues with destroy before adding like this
                this._editContainer.appendChild(container);
            }
            if (this.graphicIndex > -1 && this.graphics.length > 0 && this.open) {
                void this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]);
            }
        }
        if (!v) {
            await this._closeEdit(true);
        }
    }
    closeEdit;
    async componentWillLoad() {
        console.log("componentWillLoad");
        const [Editor] = await loadModules([
            "esri/widgets/Editor"
        ]);
        this.Editor = Editor;
    }
    render() {
        console.log("render");
        return (h(Host, { key: 'fe0d6d344547014d375dcbce6e59d39e391fc05f' }, h("div", { key: 'a2b7dcbd031e10691da35c19f2b7fb9bccf29c30', class: "position-absolute" }, h("div", { key: '9085488f2c5c9f4fa0cbd49f2bfc04b48d348c8f', class: "position-absolute" }, h("div", { key: '8e51aea49b5213c96a967d67ec06bdef0f84bc09', class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el })))));
    }
    async _closeEdit(destroyOnClose) {
        console.log(`_closeEdit: ${destroyOnClose}`);
        if (destroyOnClose && this._editor?.activeWorkflow) {
            console.log("DESTROY");
            this._editor.destroy();
        }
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
}
