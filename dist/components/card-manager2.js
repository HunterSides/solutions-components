/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { q as queryFeaturesByID } from './queryUtils.js';
import { g as getLayerOrTable } from './mapViewUtils.js';
import { d as defineCustomElement$k } from './action.js';
import { d as defineCustomElement$j } from './action-menu.js';
import { d as defineCustomElement$i } from './alert.js';
import { d as defineCustomElement$h } from './button.js';
import { d as defineCustomElement$g } from './chip.js';
import { d as defineCustomElement$f } from './flow-item.js';
import { d as defineCustomElement$e } from './icon.js';
import { d as defineCustomElement$d } from './loader.js';
import { d as defineCustomElement$c } from './modal.js';
import { d as defineCustomElement$b } from './notice.js';
import { d as defineCustomElement$a } from './panel.js';
import { d as defineCustomElement$9 } from './popover.js';
import { d as defineCustomElement$8 } from './scrim.js';
import { d as defineCustomElement$7 } from './shell.js';
import { d as defineCustomElement$6 } from './tooltip.js';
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
    get el() { return this; }
    /**
     * boolean: Flag to maintain if recently any feature has been created
     */
    _isFeatureCreated = false;
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * HTMLCreateFeatureElement: Create Feature component instance
     */
    _createFeature;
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
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Emits when create work flow started
     */
    createWorkFlowStarted;
    /**
     * Emits when back from create work flow
     */
    backFromCreateWorkFlow;
    /**
     * Emits when feature/record is submitted
     */
    featureOrRecordSubmitted;
    /**
     * Query the layer for the provided ids and store the result graphics
     */
    async featureSelectionChange(evt) {
        console.log("featureSelectionChange");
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
        await this._getTranslations();
        if (this.selectedFeaturesIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
    }
    /**
     * Renders the component.
     */
    render() {
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none";
        const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "";
        const isTable = this.layer?.isTable;
        const heading = isTable ? this._translations.createRecord : this._translations.createFeature;
        const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? this._translations.selectFeaturesFromMapToStart : this._translations.selectFeaturesToStart;
        const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
        return (h(Host, { key: '1498d9990019958cdab731eebdabbfc96252d8f1' }, h("div", { key: '624f32da0d7b4f5d69b1e8bcb69a28c98e330403', class: "overflow-auto height-full" }, h("calcite-shell", { key: 'f6b3db6555fb8f7ebdce92f7c54d730cbdd5a8ab', class: "position-relative " + featuresClass }, h("div", { key: '190203eb6af6cebdcdcf62cfc2c35ea91e90112e', class: "position-static z-index-500" }, h("info-card", { key: '776cc2cfb107f7c12a0ef8eca0061b6c5c962f4c', enableEditGeometry: this.enableEditGeometry, graphics: this._graphics, isLoading: this._cardLoading, isMobile: this.isMobile, locale: this.locale, mapView: this.mapView }))), h("calcite-shell", { key: '8b0fa36b21f3a7bac1641b8baf495928066c5734', class: "position-relative " + messageClass }, h("calcite-flow-item", { key: '5bf8f9a228686a8d7d8f34774cf77e28e77a862a' }, h("calcite-panel", { key: '77439f8a4560c97082e53aee37d7fb69779a482d' }, h("div", { key: '8273cd990a10a893866edc263b73db54daa4dd0e', class: "padding-1" }, h("calcite-notice", { key: 'e689847da8a6476a91ea1211f1d409b971dafde7', icon: this.selectingFeatureFromMap ? "map" : "table", iconFlipRtl: true, open: true }, h("div", { key: '374ff3a4b899f7226f9fdd7d41356fbc272c78bf', slot: "message" }, guideMsg))), !this.isMobile && showCreateFeatureOrRecordBtn && h("calcite-button", { key: '96757e6c28af52cf33ccebfb3ee70da5b34fb543', disabled: !this.layer, onClick: () => this._createFeatureBtnClicked(), slot: "footer", width: "full" }, isTable ? this._translations.createRecord : this._translations.createFeature)))), h("calcite-shell", { key: '69b9b88aff40a4c006b998e58dd46fc101530889', class: "position-relative " + createFeatureClass }, h("calcite-flow-item", { key: '9a4094920b5d1b9d4f80a5468982f30a2b88ffe4' }, h("calcite-panel", { key: 'c9418336eb042fdb86bfeedddfb1d24ba6ca93ec', heading: heading }, h("calcite-action", { key: 'a4f5cb9ab95c03a84d61fdd28f86badc00adc0b3', class: "back-button hydrated", icon: "chevron-left", onClick: this._backFromCreateFeature.bind(this), scale: "s", slot: "header-actions-start", text: "" }), this.getEditorComponent(), this._showSubmitBtn && h("calcite-button", { key: '42da9571a0e2ae2173f37f82f7622ca7824e5671', appearance: "solid", class: "footer-top-button footer-button", onClick: () => void this._createFeature.submit(), slot: "footer", width: "full" }, this._translations.create)))))));
    }
    /**
   * Returns the editor component for adding feature
   * @returns Node
   */
    getEditorComponent() {
        console.log("getEditorComponent");
        return (h("div", null, this._showCreateFeatureComponent && h("create-feature", { customizeSubmit: true, locale: this.locale, mapView: this.mapView, onDrawComplete: () => { this._showSubmitBtn = true; }, onEditingAttachment: (evt) => { this._showSubmitBtn = !evt.detail; }, onProgressStatus: () => {
                setTimeout(() => {
                    this._isFeatureCreated = false;
                }, 2000);
            }, onSuccess: this._featureCreated.bind(this), ref: el => this._createFeature = el, selectedLayerId: this.layer?.id, showGuidingMsgWhileDrawing: false })));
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
    const components = ["card-manager", "calcite-action", "calcite-action-menu", "calcite-alert", "calcite-button", "calcite-chip", "calcite-flow-item", "calcite-icon", "calcite-loader", "calcite-modal", "calcite-notice", "calcite-panel", "calcite-popover", "calcite-scrim", "calcite-shell", "calcite-tooltip", "create-feature", "delete-button", "delete-dialog", "edit-card", "info-card"];
    components.forEach(tagName => { switch (tagName) {
        case "card-manager":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, CardManager);
            }
            break;
        case "calcite-action":
            if (!customElements.get(tagName)) {
                defineCustomElement$k();
            }
            break;
        case "calcite-action-menu":
            if (!customElements.get(tagName)) {
                defineCustomElement$j();
            }
            break;
        case "calcite-alert":
            if (!customElements.get(tagName)) {
                defineCustomElement$i();
            }
            break;
        case "calcite-button":
            if (!customElements.get(tagName)) {
                defineCustomElement$h();
            }
            break;
        case "calcite-chip":
            if (!customElements.get(tagName)) {
                defineCustomElement$g();
            }
            break;
        case "calcite-flow-item":
            if (!customElements.get(tagName)) {
                defineCustomElement$f();
            }
            break;
        case "calcite-icon":
            if (!customElements.get(tagName)) {
                defineCustomElement$e();
            }
            break;
        case "calcite-loader":
            if (!customElements.get(tagName)) {
                defineCustomElement$d();
            }
            break;
        case "calcite-modal":
            if (!customElements.get(tagName)) {
                defineCustomElement$c();
            }
            break;
        case "calcite-notice":
            if (!customElements.get(tagName)) {
                defineCustomElement$b();
            }
            break;
        case "calcite-panel":
            if (!customElements.get(tagName)) {
                defineCustomElement$a();
            }
            break;
        case "calcite-popover":
            if (!customElements.get(tagName)) {
                defineCustomElement$9();
            }
            break;
        case "calcite-scrim":
            if (!customElements.get(tagName)) {
                defineCustomElement$8();
            }
            break;
        case "calcite-shell":
            if (!customElements.get(tagName)) {
                defineCustomElement$7();
            }
            break;
        case "calcite-tooltip":
            if (!customElements.get(tagName)) {
                defineCustomElement$6();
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
