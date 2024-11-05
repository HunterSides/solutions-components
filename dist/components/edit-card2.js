/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';
import { g as getLocaleComponentStrings } from './locale.js';
import { a as getAllLayers } from './mapViewUtils.js';

const editCardCss = ":host{display:block}.padding-bottom-1{padding-bottom:1rem}.font-bold{font-weight:var(--calcite-font-weight-bold)}.font-500{font-weight:var(--calcite-font-weight-medium)}.font-italic{font-style:italic}#feature-form{padding-top:0px}.padding-sides-bottom-1{padding:0 1rem 1rem 1rem}.position-relative{position:relative}.esri-editor__prompt--danger{position:relative !important;width:100% !important;background-color:var(--calcite-color-foreground-1) !important}.esri-feature__content-node{background-color:var(--calcite-color-foreground-1) !important}.esri-editor__panel-toolbar{display:none !important}.position-absolute{position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.esri-editor__panel-content{padding-block:10px !important}";
const EditCardStyle0 = editCardCss;

const EditCard = /*@__PURE__*/ proxyCustomElement(class EditCard extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.closeEdit = createEvent(this, "closeEdit", 7);
        this.enableEditGeometry = false;
        this.graphics = undefined;
        this.locale = undefined;
        this.mapView = undefined;
        this.open = false;
        this.graphicIndex = 0;
        this._translations = undefined;
    }
    get el() { return this; }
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
    static get watchers() { return {
        "graphics": ["graphicsWatchHandler"],
        "open": ["openWatchHandler"]
    }; }
    static get style() { return EditCardStyle0; }
}, [0, "edit-card", {
        "enableEditGeometry": [4, "enable-edit-geometry"],
        "graphics": [1040],
        "locale": [1],
        "mapView": [16],
        "open": [1028],
        "graphicIndex": [2, "graphic-index"],
        "_translations": [32]
    }, [[8, "featureSelectionChange", "featureSelectionChange"]], {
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
