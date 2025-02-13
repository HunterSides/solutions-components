/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { s as state } from './solution-store.js';
import { g as getLocaleComponentStrings } from './locale.js';
import { d as defineCustomElement$8 } from './json-editor2.js';
import { d as defineCustomElement$7 } from './solution-item-details2.js';
import { d as defineCustomElement$6 } from './solution-item-icon2.js';
import { d as defineCustomElement$5 } from './solution-item-sharing2.js';
import { d as defineCustomElement$4 } from './solution-organization-variables2.js';
import { d as defineCustomElement$3 } from './solution-resource-item2.js';
import { d as defineCustomElement$2 } from './solution-template-data2.js';
import { d as defineCustomElement$1 } from './solution-variables2.js';
import "@esri/calcite-components/components/calcite-tabs";
import "@esri/calcite-components/components/calcite-tab-nav";
import "@esri/calcite-components/components/calcite-tab-title";
import "@esri/calcite-components/components/calcite-tab";
import "./solution-item-details.js";
import "./solution-item-sharing.js";
import "./solution-template-data.js";
import "./solution-resource-item.js";

const solutionItemCss = ".configuration-container{position:relative;height:100%;width:100%}.configuration{position:absolute;top:0px;right:0px;bottom:0px;left:0px;display:flex;padding:0.5rem;border:1px #808080 solid}.config-tabs{width:100%}.config-tab{width:100%;overflow-y:auto;height:inherit}";
const SolutionItemStyle0 = solutionItemCss;

const SolutionItem = /*@__PURE__*/ proxyCustomElement(class SolutionItem extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.authentication = undefined;
        this.itemId = "";
        this.locale = undefined;
        this.solutionVariables = "";
        this.organizationVariables = "";
        this.itemType = undefined;
        this._translations = undefined;
    }
    get el() { return this; }
    itemIdWatchHandler() {
        const itemEdit = state.getItemInfo(this.itemId);
        this.itemType = itemEdit.type;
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
    //--------------------------------------------------------------------------
    //
    //  Lifecycle
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        return this._getTranslations();
    }
    /**
     * Renders the component.
     */
    render() {
        return (h(Host, { key: '7f309120b815365553cd0da7418b3748cf2eea89' }, h("div", { key: '543d5208d617d76e7983349303b433d23547ac8b', class: "configuration-container" }, h("div", { key: 'bd13f67b70d9fa4f46f7f67f68046b7ecd7eb7f2', class: "configuration" }, this._showGroupTabs(this.itemType === "Group"), this._showItemTabs(this.itemType !== "Group")))));
    }
    //--------------------------------------------------------------------------
    //
    //  Event Listeners
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Events
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Public Methods (async)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Public Methods
    //
    //--------------------------------------------------------------------------
    /**
     * Render tabs based on group item types
     *
     * @param visible Should the current tab be visible
     */
    _showGroupTabs(visible) {
        return h("calcite-tabs", { class: "config-tabs", style: { display: visible ? "inherit" : "none" } }, h("calcite-tab-nav", { slot: "tab-nav" }, h("calcite-tab-title", null, this._translations.groupDetailsTab), h("calcite-tab-title", null, this._translations.sharingTab)), h("calcite-tab", { class: "config-tab", id: "group-tab", selected: true }, h("solution-item-details", { "item-id": this.itemId, locale: this.locale })), h("calcite-tab", { class: "config-tab", id: "share-tab" }, h("solution-item-sharing", { "group-id": this.itemId, locale: this.locale })));
    }
    /**
     * Render tabs based for an items details, data, and props section from a template
     *
     * @param visible Should the current tab be visible
     */
    _showItemTabs(visible) {
        return h("calcite-tabs", { class: "config-tabs", style: { display: visible ? "inherit" : "none" } }, h("calcite-tab-nav", { slot: "tab-nav" }, h("calcite-tab-title", null, this._translations.itemDetailsTab), h("calcite-tab-title", null, this._translations.dataTab), h("calcite-tab-title", null, this._translations.propertiesTab), h("calcite-tab-title", null, this._translations.resourcesTab)), h("calcite-tab", { class: "config-tab", selected: true }, h("solution-item-details", { "item-id": this.itemId, locale: this.locale })), h("calcite-tab", { class: "config-tab", id: "data-tab" }, h("solution-template-data", { instanceid: "data", "item-id": this.itemId, locale: this.locale, "organization-variables": this.organizationVariables, "solution-variables": this.solutionVariables })), h("calcite-tab", { class: "config-tab", id: "props-tab" }, h("solution-template-data", { instanceid: "properties", "item-id": this.itemId, locale: this.locale, "organization-variables": this.organizationVariables, "solution-variables": this.solutionVariables })), h("calcite-tab", { class: "config-tab", id: "resources-tab" }, h("solution-resource-item", { authentication: this.authentication, class: "solutions-resource-container", "item-id": this.itemId, locale: this.locale })));
    }
    /**
     * Fetches the component's translations
     *
     * @protected
     */
    async _getTranslations() {
        const translations = await getLocaleComponentStrings(this.el);
        this._translations = translations[0];
    }
    static get watchers() { return {
        "itemId": ["itemIdWatchHandler"],
        "locale": ["localeWatchHandler"]
    }; }
    static get style() { return SolutionItemStyle0; }
}, [0, "solution-item", {
        "authentication": [1040],
        "itemId": [1537, "item-id"],
        "locale": [1],
        "solutionVariables": [1537, "solution-variables"],
        "organizationVariables": [1537, "organization-variables"],
        "itemType": [32],
        "_translations": [32]
    }, undefined, {
        "itemId": ["itemIdWatchHandler"],
        "locale": ["localeWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["solution-item", "json-editor", "solution-item-details", "solution-item-icon", "solution-item-sharing", "solution-organization-variables", "solution-resource-item", "solution-template-data", "solution-variables"];
    components.forEach(tagName => { switch (tagName) {
        case "solution-item":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, SolutionItem);
            }
            break;
        case "json-editor":
            if (!customElements.get(tagName)) {
                defineCustomElement$8();
            }
            break;
        case "solution-item-details":
            if (!customElements.get(tagName)) {
                defineCustomElement$7();
            }
            break;
        case "solution-item-icon":
            if (!customElements.get(tagName)) {
                defineCustomElement$6();
            }
            break;
        case "solution-item-sharing":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "solution-organization-variables":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "solution-resource-item":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "solution-template-data":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
        case "solution-variables":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}
defineCustomElement();

export { SolutionItem as S, defineCustomElement as d };
