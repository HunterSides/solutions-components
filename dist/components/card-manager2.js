/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { g as getLayerOrTable } from './mapViewUtils.js';
import { d as defineCustomElement$2 } from './edit-card2.js';
import { d as defineCustomElement$1 } from './info-card2.js';

/** @license
 * Copyright 2022 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * Query the layer for features that have the provided OIDs
 * If no ids are provided all features will be returned
 *
 * @param ids array of ObjectIDs to be used to query for features in a layer
 * @param layer the layer to retrieve features from
 * @param graphics the result graphics array
 * @param returnGeometry returns the geometry
 * @param outSpatialReference out spatial reference of the geometries
 * @param fields out fields
 *
 * @returns Promise with the featureSet from the layer that match the provided ids
 */
async function queryFeaturesByID(ids, layer, graphics, returnGeometry, outSpatialReference, fields) {
    const num = layer.capabilities?.query.maxRecordCount;
    const start = 0;
    if (ids.length === 0) {
        ids = await layer.queryObjectIds();
    }
    const q = layer.createQuery();
    q.returnGeometry = returnGeometry;
    q.objectIds = ids.slice(start, num);
    if (outSpatialReference) {
        q.outSpatialReference = outSpatialReference;
    }
    if (fields) {
        q.outFields = fields;
    }
    const result = await layer.queryFeatures(q);
    graphics = graphics.concat(result.features);
    const remainingIds = ids.slice(num, ids.length);
    return remainingIds.length > 0 ?
        queryFeaturesByID(remainingIds, layer, graphics, returnGeometry, outSpatialReference, fields) :
        Promise.resolve(graphics);
}

const cardManagerCss = ":host{display:block !important}.display-flex{display:flex}.display-none{display:none}.w-100{width:100%}.padding-bottom-1{padding-bottom:1rem}.padding-1{padding:1rem}.position-relative{position:relative}.focus-margin{margin:1px 1px 0px 1px}.overflow-auto{overflow:auto}.height-full{height:100%}.position-static{position:static !important}.z-index-500{z-index:500 !important}card-manager{display:block}";
const CardManagerStyle0 = cardManagerCss;

const CardManager = /*@__PURE__*/ proxyCustomElement(class CardManager extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.createWorkFlowStarted = createEvent(this, "createWorkFlowStarted", 7);
        this.backFromCreateWorkFlow = createEvent(this, "backFromCreateWorkFlow", 7);
        this.featureOrRecordSubmitted = createEvent(this, "featureOrRecordSubmitted", 7);
        this.customInfoText = undefined;
        this.enableEditGeometry = false;
        this.isMobile = undefined;
        this.layer = undefined;
        this.locale = undefined;
        this.mapView = undefined;
        this.zoomAndScrollToSelected = undefined;
        this.selectedFeaturesIds = undefined;
        this.enableCreateFeatures = true;
        this.selectingFeatureFromMap = undefined;
        this._cardLoading = false;
        this._graphics = undefined;
        this._showCreateFeatureComponent = false;
        this._showSubmitBtn = false;
    }
    get el() { return this; }
    _isFeatureCreated = false;
    createWorkFlowStarted;
    backFromCreateWorkFlow;
    featureOrRecordSubmitted;
    async featureSelectionChange(evt) {
        console.log("featureSelectionChange");
        if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
            void this._backFromCreateFeature();
        }
        const ids = evt.detail;
        this._graphics = await this._getFeaturesByIds(ids);
    }
    async layerSelectionChange(evt) {
        if (this._showCreateFeatureComponent) {
            void this._backFromCreateFeature();
        }
        const id = evt.detail[0];
        this.layer = await getLayerOrTable(this.mapView, id);
    }
    async componentWillLoad() {
        if (this.selectedFeaturesIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
    }
    render() {
        console.log(`this._showSubmitBtn: ${this._showSubmitBtn}`);
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none";
        const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "";
        const heading = "createFeature";
        const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? "selectFeaturesFromMapToStart" : "selectFeaturesToStart";
        const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
        return (h(Host, { key: 'cc5e2b41669c7b94960156dc4a438e6a690ab4e5' }, h("div", { key: '92e4769c9b5dae6b82f7b85ddd209dc3c7eb50fe', class: "overflow-auto height-full" }, h("calcite-shell", { key: '3fb98f315c8b55774260ef99b836c1ccc7c134e9', class: "position-relative " + featuresClass }, h("div", { key: '33efd6656a23a70f36918d43ba28c86efd15fdc1', class: "position-static z-index-500" }, h("info-card", { key: '9af0310b96e124742f37caf3f2fa4668694367a6', graphics: this._graphics, isLoading: this._cardLoading, mapView: this.mapView }))), h("calcite-shell", { key: '3a06fb69004f33d820ceeca1ac140ed9d0279d2d', class: "position-relative " + messageClass }, h("calcite-flow-item", { key: '03e95f71a6e59eed175c349445c66c507e8aa76f' }, h("calcite-panel", { key: '19b75c2b7c70d5891c340da07b06d667bc9c3786' }, h("div", { key: '9f722698a052ad818ed93d407a290b3990f2a9fa', class: "padding-1" }, h("calcite-notice", { key: '3baf6d8b8a6c0123a295f5c59fe88254d12173fb', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, h("div", { key: 'cbf6c3a5694e39bb0a85e25a5fd9094a48397282', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && h("calcite-button", { key: '6205e2f8702f574796b9874f8fb05d857dc06bea', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, "createFeature")))), h("calcite-shell", { key: 'ddc4bb006829459a8a129716ed61503806f884c8', class: "position-relative " + createFeatureClass }, h("calcite-flow-item", { key: '393a40c8a4e9cb87132a43e4d6e2f608fc0589f2' }, h("calcite-panel", { key: '951beab597b5f508ef8a530b12d3a8a4e2e33568', heading: heading }, h("calcite-action", { key: '8e5ebc9e97a3fcc3229daf7200618f7ed1b24c3f', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" })))))));
    }
    async _getFeaturesByIds(ids) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
        // https://github.com/Esri/solutions-components/issues/365
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    _createFeatureBtnClicked() {
        this._showCreateFeatureComponent = true;
        this.createWorkFlowStarted.emit();
    }
    async _backFromCreateFeature() {
        this._showSubmitBtn = false;
    }
    _featureCreated() {
        this._showCreateFeatureComponent = false;
        this._showSubmitBtn = false;
        this._isFeatureCreated = true;
        this.featureOrRecordSubmitted.emit();
        setTimeout(() => {
            this._showCreateFeatureComponent = true;
        }, 50);
    }
    static get style() { return CardManagerStyle0; }
}, [0, "card-manager", {
        "customInfoText": [1, "custom-info-text"],
        "enableEditGeometry": [4, "enable-edit-geometry"],
        "isMobile": [4, "is-mobile"],
        "layer": [1040],
        "locale": [1],
        "mapView": [16],
        "zoomAndScrollToSelected": [4, "zoom-and-scroll-to-selected"],
        "selectedFeaturesIds": [16],
        "enableCreateFeatures": [4, "enable-create-features"],
        "selectingFeatureFromMap": [4, "selecting-feature-from-map"],
        "_cardLoading": [32],
        "_graphics": [32],
        "_showCreateFeatureComponent": [32],
        "_showSubmitBtn": [32]
    }, [[8, "featureSelectionChange", "featureSelectionChange"], [8, "layerSelectionChange", "layerSelectionChange"]]]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["card-manager", "edit-card", "info-card"];
    components.forEach(tagName => { switch (tagName) {
        case "card-manager":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, CardManager);
            }
            break;
        case "edit-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
        case "info-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}
defineCustomElement();

export { CardManager as C, defineCustomElement as d };
