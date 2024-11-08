/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';
import { P as PopupUtils } from './popupUtils.js';
import { d as defineCustomElement$5 } from './button.js';
import { d as defineCustomElement$4 } from './icon.js';
import { d as defineCustomElement$3 } from './loader.js';
import { d as defineCustomElement$2 } from './shell.js';
import { d as defineCustomElement$1 } from './edit-card2.js';

const infoCardCss = ":host{display:block;--calcite-label-margin-bottom:0}.padding-1-2{padding:0.5rem}.display-none{display:none !important}.display-flex{display:flex}.position-absolute{position:absolute;top:0;right:0;bottom:0;left:0;overflow:auto}.feature-node{position:relative !important}.feature-node .esri-features__footer{display:none !important}.button-container{justify-content:center;align-items:center}.top-border{border-top:1px solid var(--calcite-color-border-1)}.width-100{width:100%}.esri-features__container{padding:0.5rem !important;background-color:var(--calcite-color-foreground-1) !important;height:100% !important}.overflow-hidden{overflow:hidden}.height-40{height:40px}.end-border{border-inline-end:1px solid var(--calcite-color-border-1)}.font-bold{font-weight:bold}.visibility-hidden{visibility:hidden;height:0px}.padding-inline-start-1{padding-inline-start:1rem}.border-width-0{border-width:0px}.pagination-action{position:relative;left:3px}.pagination-count{color:var(--calcite-color-brand);border-bottom:1px solid var(--calcite-color-brand);font-weight:bold}";
const InfoCardStyle0 = infoCardCss;

const InfoCard = /*@__PURE__*/ proxyCustomElement(class InfoCard extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.popupClosed = createEvent(this, "popupClosed", 7);
        this.selectionChanged = createEvent(this, "selectionChanged", 7);
        this.graphics = undefined;
        this.mapView = undefined;
        this.allowEditing = true;
        this.highlightEnabled = true;
        this.paginationEnabled = true;
        this.position = 'absolute';
        this._alertOpen = false;
        this._editRecordOpen = false;
        this._mobileTitle = "";
        this._showListView = false;
        this.isLoading = undefined;
    }
    Features;
    _editEnabled;
    _features;
    _layer;
    _popupUtils;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    reactiveUtils;
    async graphicsWatchHandler() {
        await this.setGraphics();
    }
    async mapViewWatchHandler() {
        return await this._initFeaturesWidget();
    }
    popupClosed;
    selectionChanged;
    async closeEdit() {
        this._editRecordOpen = false;
    }
    async layerSelectionChange() {
        this._showListView = false;
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
        }
    }
    async componentWillLoad() {
        await this._initModules();
        this._popupUtils = new PopupUtils();
    }
    async componentDidLoad() {
        if (this.graphics?.length > 0) {
            await this.setGraphics();
        }
    }
    render() {
        console.log(`=================${this.allowEditing}=================`);
        console.log(`=================${this.isLoading}=================`);
        console.log(`=================${this.paginationEnabled}=================`);
        const featureNodeClass = this.isLoading || this._editRecordOpen ? "visibility-hidden" : "position-absolute";
        const editClass = !this.isLoading && this._editRecordOpen ? "position-absolute" : "display-none";
        const editButtonClass = (!this.isLoading && this._editRecordOpen) || this._showListView ? "display-none" : "";
        const nextBackDisabled = this._features?.features?.length < 2;
        const nextBackClass = "";
        return (h(Host, { key: '3ef9ea48fedb8f9ade962fae4f029084c6bd073d' }, h("calcite-shell", { key: 'f03fba9bd191e68f7332b6e54d22edadc2310eea', style: { position: this.position } }, h("div", { key: '44db3eade4f66c2b5003ce926e7a1ad0b4976ff6', class: "esri-widget feature-node " + featureNodeClass, id: this._featuresNodeId }), h("div", { key: '309897e269f09fb423e62bfc2cc2ec38763fd1a6', class: `${editButtonClass} width-100`, slot: "footer" }, this.allowEditing &&
            h("div", { key: '99bfe892d2253f261693c41452048379a00168cc', class: "display-flex top-border padding-1-2" }, h("calcite-button", { key: 'a2426ec2306eaa8d3dcdb73c55f670504384b48f', appearance: "solid", id: "solutions-edit", onClick: () => this._openEditRecord(), width: "full" }, "edit")), this.paginationEnabled && !nextBackDisabled && h("div", { key: 'eec7a9b3d759dd2702725126ec7a83aad9191bd8', class: `display-flex padding-1-2 button-container top-border ${nextBackClass}` })), h("edit-card", { key: '120f622af44eb85683a2ed9c74e3d0cb5de380f2', class: editClass, graphicIndex: this._features?.selectedFeatureIndex, graphics: this.graphics, mapView: this.mapView, open: this._editRecordOpen }))));
    }
    async _initModules() {
        const [Features, reactiveUtils] = await loadModules([
            "esri/widgets/Features",
            "esri/core/reactiveUtils"
        ]);
        this.Features = Features;
        this.reactiveUtils = reactiveUtils;
    }
    async setGraphics() {
        if (!this._features) {
            await this._initFeaturesWidget();
        }
        if (this.graphics.length > 0) {
            this._layer = this.graphics[0]?.layer;
            this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
            this._mobileTitle = await this._popupUtils.getPopupTitle(this.graphics[0], this.mapView.map);
            this._features.open({
                features: this.graphics
            });
        }
        else {
            this._features.clear();
            this._features.close();
        }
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
                this._features.viewModel.highlightEnabled = this.highlightEnabled;
                this.reactiveUtils.watch(() => this._features.selectedFeatureIndex, (i) => {
                    if (i > -1) {
                        this.selectionChanged.emit({ selectedFeature: [this._features.selectedFeature], selectedFeatureIndex: this._features.selectedFeatureIndex });
                    }
                });
            }
            else {
                this._features.view = this.mapView;
                this._features.visibleElements.actionBar = false;
                this._features.visibleElements.closeButton = false;
                this._features.visibleElements.heading = true;
            }
        });
    }
    _openEditRecord() {
        if (this._editEnabled) {
            this._editRecordOpen = true;
        }
        else {
            this._alertOpen = true;
        }
    }
    static get watchers() { return {
        "graphics": ["graphicsWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
    static get style() { return InfoCardStyle0; }
}, [0, "info-card", {
        "graphics": [16],
        "mapView": [16],
        "allowEditing": [4, "allow-editing"],
        "highlightEnabled": [4, "highlight-enabled"],
        "paginationEnabled": [4, "pagination-enabled"],
        "position": [1],
        "isLoading": [4, "is-loading"],
        "_alertOpen": [32],
        "_editRecordOpen": [32],
        "_mobileTitle": [32],
        "_showListView": [32]
    }, [[8, "closeEdit", "closeEdit"], [8, "layerSelectionChange", "layerSelectionChange"]], {
        "graphics": ["graphicsWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["info-card", "calcite-button", "calcite-icon", "calcite-loader", "calcite-shell", "edit-card"];
    components.forEach(tagName => { switch (tagName) {
        case "info-card":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, InfoCard);
            }
            break;
        case "calcite-button":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "calcite-icon":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "calcite-loader":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "calcite-shell":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
        case "edit-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}
defineCustomElement();

export { InfoCard as I, defineCustomElement as d };
