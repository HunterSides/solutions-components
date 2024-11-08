/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';
import { a as getAllLayers } from './mapViewUtils.js';

const editCardCss = ":host{display:block}.padding-bottom-1{padding-bottom:1rem}.font-bold{font-weight:var(--calcite-font-weight-bold)}.font-500{font-weight:var(--calcite-font-weight-medium)}.font-italic{font-style:italic}#feature-form{padding-top:0px}.padding-sides-bottom-1{padding:0 1rem 1rem 1rem}.position-relative{position:relative}.esri-editor__prompt--danger{position:relative !important;width:100% !important;background-color:var(--calcite-color-foreground-1) !important}.esri-feature__content-node{background-color:var(--calcite-color-foreground-1) !important}.esri-editor__panel-toolbar{display:none !important}.position-absolute{position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.esri-editor__panel-content{padding-block:10px !important}";
const EditCardStyle0 = editCardCss;

const EditCard = /*@__PURE__*/ proxyCustomElement(class EditCard extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.closeEdit = createEvent(this, "closeEdit", 7);
        this.graphics = undefined;
        this.mapView = undefined;
        this.open = false;
        this.graphicIndex = 0;
    }
    get el() { return this; }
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
    static get watchers() { return {
        "graphics": ["graphicsWatchHandler"],
        "open": ["openWatchHandler"]
    }; }
    static get style() { return EditCardStyle0; }
}, [0, "edit-card", {
        "graphics": [1040],
        "mapView": [16],
        "open": [1028],
        "graphicIndex": [2, "graphic-index"]
    }, undefined, {
        "graphics": ["graphicsWatchHandler"],
        "open": ["openWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["edit-card"];
    components.forEach(tagName => { switch (tagName) {
        case "edit-card":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, EditCard);
            }
            break;
    } });
}
defineCustomElement();

export { EditCard as E, defineCustomElement as d };
