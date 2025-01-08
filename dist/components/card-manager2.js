/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { q as queryFeaturesByID } from './queryUtils.js';
import { g as getLayerOrTable } from './mapViewUtils.js';
import { d as defineCustomElement$5 } from './create-feature2.js';
import { d as defineCustomElement$4 } from './delete-button2.js';
import { d as defineCustomElement$3 } from './delete-dialog2.js';
import { d as defineCustomElement$2 } from './edit-card2.js';
import { d as defineCustomElement$1 } from './info-card2.js';

const cardManagerCss = ":host{display:block !important}.display-flex{display:flex}.display-none{display:none}.w-100{width:100%}.padding-bottom-1{padding-bottom:1rem}.padding-1{padding:1rem}.position-relative{position:relative}.focus-margin{margin:1px 1px 0px 1px}.overflow-auto{overflow:auto}.height-full{height:100%}.position-static{position:static !important}.z-index-500{z-index:500 !important}card-manager{display:block}";
const CardManagerStyle0 = cardManagerCss;

const CardManager = /*@__PURE__*/ proxyCustomElement(class CardManager extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.createWorkFlowStarted = createEvent(this, "createWorkFlowStarted", 7);
        this.backFromCreateWorkFlow = createEvent(this, "backFromCreateWorkFlow", 7);
        this.featureOrRecordSubmitted = createEvent(this, "featureOrRecordSubmitted", 7);
        /**
         * boolean: Flag to maintain if recently any feature has been created
         */
        this._isFeatureCreated = false;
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
        this._translations = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Fetch translations when the locale is updated
     */
    async localeWatchHandler() {
        // to support url param and language switcher
        this.el.lang = this.locale;
        await this._getTranslations();
    }
    /**
     * Query the layer for the provided ids and store the result graphics
     */
    async featureSelectionChange(evt) {
        if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
            void this._backFromCreateFeature();
        }
        const ids = evt.detail;
        this._graphics = await this._getFeaturesByIds(ids);
    }
    /**
     * Get the layer view for the provided layer id
     */
    async layerSelectionChange(evt) {
        if (this._showCreateFeatureComponent) {
            void this._backFromCreateFeature();
        }
        const id = evt.detail[0];
        this.layer = await getLayerOrTable(this.mapView, id);
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     *
     * @returns Promise when complete
     */
    async componentWillLoad() {
        var _a;
        await this._getTranslations();
        if (((_a = this.selectedFeaturesIds) === null || _a === void 0 ? void 0 : _a.length) > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
    }
    /**
     * Renders the component.
     */
    render() {
        var _a, _b, _c, _d, _e, _f, _g;
        const featuresClass = ((_a = this._graphics) === null || _a === void 0 ? void 0 : _a.length) > 0 ? "" : "display-none";
        const createFeatureClass = ((_b = this._graphics) === null || _b === void 0 ? void 0 : _b.length) === 0 && this._showCreateFeatureComponent ? "" : "display-none";
        const messageClass = ((_c = this._graphics) === null || _c === void 0 ? void 0 : _c.length) > 0 || this._showCreateFeatureComponent ? "display-none" : "";
        const isTable = (_d = this.layer) === null || _d === void 0 ? void 0 : _d.isTable;
        const heading = isTable ? this._translations.createRecord : this._translations.createFeature;
        const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? this._translations.selectFeaturesFromMapToStart : this._translations.selectFeaturesToStart;
        const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && ((_g = (_f = (_e = this.layer) === null || _e === void 0 ? void 0 : _e.capabilities) === null || _f === void 0 ? void 0 : _f.operations) === null || _g === void 0 ? void 0 : _g.supportsAdd);
        return (h(Host, { key: '5557aa4d80b859335e38db3f4255f4a61d00560f' }, h("div", { key: '6756e3314fc3444a982010a3cfa702d77f05f316', class: "overflow-auto height-full" }, h("calcite-shell", { key: '715eb7ed692a1d00347d44f20df370cf9a91ded5', class: "position-relative " + featuresClass }, h("div", { key: 'baf4e97c1884f477e4077a6dc8e59d98c77593a4', class: "position-static z-index-500" }, h("info-card", { key: 'e2ed262e2ebdf9b79ddd725f073f13d6a17909d2', enableEditGeometry: this.enableEditGeometry, graphics: this._graphics, isLoading: this._cardLoading, isMobile: this.isMobile, locale: this.locale, mapView: this.mapView }))), h("calcite-shell", { key: '536b1dec2a539191f30b648f70a6bdcd447a6d6c', class: "position-relative " + messageClass }, h("calcite-flow-item", { key: 'fe3ea9d0c94b51b3c67fdd784d624479d61663d9' }, h("calcite-panel", { key: 'e01b6ebb54d5cf265f3b12cabf56754174c6e53e' }, h("div", { key: '90c3fa4e158218d6a057bb3741bfaad1d33f84d1', class: "padding-1" }, h("calcite-notice", { key: 'c9dfc38e3dacf0606e7688bc60008ddf3211733d', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, h("div", { key: '09230437c58274365885d31457a758c634de6118', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && h("calcite-button", { key: '25e36e909b1b2cd9c470c7130e3b058feb6a9701', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, isTable ? this._translations.createRecord : this._translations.createFeature)))), h("calcite-shell", { key: 'ee86348e78c6ab5bf355ada65157f7145289e7d0', class: "position-relative " + createFeatureClass }, h("calcite-flow-item", { key: 'a76afb730f23f07a65ff87280812084aa0b656ab' }, h("calcite-panel", { key: '0e8b44fecacbd09836c5cda2c75db076073de051', heading: heading }, h("calcite-action", { key: '8031226773c3aae1308104050cd347b1be25bf2a', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" }), this.getEditorComponent(), this._showSubmitBtn && h("calcite-button", { key: '80ae2e97c96a696fd8d964231549d37a101ee34b', appearance: "solid", class: "footer-top-button footer-button", onClick: () => void this._createFeature.submit(), slot: "footer", width: "full" }, this._translations.create)))))));
    }
    /**
   * Returns the editor component for adding feature
   * @returns Node
   */
    getEditorComponent() {
        var _a;
        return (h("div", null, this._showCreateFeatureComponent && h("create-feature", { customizeSubmit: true, locale: this.locale, mapView: this.mapView, onDrawComplete: () => { this._showSubmitBtn = true; }, onEditingAttachment: (evt) => { this._showSubmitBtn = !evt.detail; }, onProgressStatus: () => {
                setTimeout(() => {
                    this._isFeatureCreated = false;
                }, 2000);
            }, onSuccess: this._featureCreated.bind(this), ref: el => this._createFeature = el, selectedLayerId: (_a = this.layer) === null || _a === void 0 ? void 0 : _a.id, showGuidingMsgWhileDrawing: false })));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Gets the Feature using its ids
     * @param ids list of ids that are currently selected
     * @returns Promise when complete
     * @protected
     */
    async _getFeaturesByIds(ids) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
        // https://github.com/Esri/solutions-components/issues/365
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    /**
     * Displays the feature creation functionality and changes the layout
     * @protected
     */
    _createFeatureBtnClicked() {
        this._showCreateFeatureComponent = true;
        this.createWorkFlowStarted.emit();
    }
    /**
     * Closes the Create feature component
     * @protected
     */
    async _backFromCreateFeature() {
        if (this._createFeature) {
            this._showCreateFeatureComponent = false;
            this.backFromCreateWorkFlow.emit();
        }
        this._showSubmitBtn = false;
    }
    /**
     * On Submitting the form show the creator feature again
     * @protected
     */
    _featureCreated() {
        this._showCreateFeatureComponent = false;
        this._showSubmitBtn = false;
        this._isFeatureCreated = true;
        this.featureOrRecordSubmitted.emit();
        setTimeout(() => {
            this._showCreateFeatureComponent = true;
        }, 50);
    }
    /**
     * Fetches the component's translations
     *
     * @returns Promise when complete
     * @protected
     */
    async _getTranslations() {
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    get el() { return this; }
    static get watchers() { return {
        "locale": ["localeWatchHandler"]
    }; }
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
        "_showSubmitBtn": [32],
        "_translations": [32]
    }, [[8, "featureSelectionChange", "featureSelectionChange"], [8, "layerSelectionChange", "layerSelectionChange"]], {
        "locale": ["localeWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["card-manager", "create-feature", "delete-button", "delete-dialog", "edit-card", "info-card"];
    components.forEach(tagName => { switch (tagName) {
        case "card-manager":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, CardManager);
            }
            break;
        case "create-feature":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "delete-button":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "delete-dialog":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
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
