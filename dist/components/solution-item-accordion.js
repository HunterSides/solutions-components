/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { d as defineCustomElement$2 } from './solution-item-icon2.js';

const solutionItemAccordionCss = ":host{display:block}.padding-start-1{padding-inline-start:1rem}.font-size-override{--calcite-font-size--2:var(--calcite-font-size--1)}";
const SolutionItemAccordionStyle0 = solutionItemAccordionCss;

const SolutionItemAccordion$1 = /*@__PURE__*/ proxyCustomElement(class SolutionItemAccordion extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        //--------------------------------------------------------------------------
        //
        //  Properties (protected)
        //
        //--------------------------------------------------------------------------
        /**
         * string[]: The order we should sort templates based on
         */
        this._sortOrder = [
            "Hub Site Application",
            "Hub Page",
            "Web Experience",
            "Instant App",
            "Web Mapping Application",
            "Dashboard",
            "StoryMap",
            "Form",
            "QuickCapture Project",
            "Workflow",
            "Big Data Analytic (hosted)",
            "Real Time Analytic (hosted)",
            "Feed (hosted)",
            "Tool",
            "Notebook",
            "Data Pipeline",
            "Project Package",
            "Desktop Application Template",
            "TypeNotFound",
            "Web Map",
            "Web Scene",
            "Feature Layer (hosted, view)",
            "Feature Layer (hosted)",
            "Table (hosted, view)",
            "Table (hosted)",
            "Tile Layer",
            "CSV",
            "Microsoft Excel",
            "Microsoft Word",
            "Report Template",
            "Rule Package",
            "Group"
        ];
        /**
         * string[]: Array of template types.
         * This array is used during render to ensure only one Accordion item is added for each type.
         */
        this._types = [];
        this.locale = undefined;
        this.templateInfos = [];
        this._sortedTemplateInfos = [];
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
    async templateInfosWatchHandler() {
        this._types = [];
        this._sortedTemplateInfos = this._sortTemplates();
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
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        await this._getTranslations();
    }
    /**
     * StencilJS: Called before each render
     */
    async componentWillRender() {
        var _a;
        if (this._sortedTemplateInfos.length === 0 && ((_a = this.templateInfos) === null || _a === void 0 ? void 0 : _a.length) > 0) {
            this._sortedTemplateInfos = this._sortTemplates();
        }
    }
    /**
     * Renders the component.
     */
    render() {
        return (h(Host, { key: '22a8a6f89fac420848c1279439e0b02121e694d9' }, this._getAccordion()));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Get the Accordion component
     *
     * @returns the Accordion component
     *
     * @protected
     */
    _getAccordion() {
        return (h("calcite-accordion", { selectionMode: "single" }, this._sortedTemplateInfos.reduce((prev, cur) => {
            const displayType = this._getTypeForDisplay(cur.type, cur.typeKeywords);
            if (this._types.indexOf(displayType) < 0) {
                this._types.push(displayType);
                prev.push(this._getAccordionItem(cur));
            }
            return prev;
        }, [])));
    }
    /**
     * Get the Accordion Item component with the appropriate icon and template type
     * Only one accordion item per type.
     *
     * @param templateInfo the current templateInfo to handle
     *
     * @returns the Accordion Item component
     *
     * @protected
     */
    _getAccordionItem(templateInfo) {
        const _type = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);
        const templateInfos = this._sortedTemplateInfos.filter(t => {
            const tType = this._getTypeForDisplay(t.type, t.typeKeywords);
            return tType === _type;
        });
        return (h("calcite-accordion-item", { description: `${_type} (${templateInfos.length})` }, h("solution-item-icon", { class: "padding-start-1", slot: "actions-start", type: templateInfo.type, typeKeywords: templateInfo.typeKeywords }), this._getList(templateInfos)));
    }
    /**
     * Get the list of template infos for the current type
     *
     * @param templateInfos filtered list of templateInfos for the current type
     *
     * @returns the List component
     *
     * @protected
     */
    _getList(templateInfos) {
        const sortedTemplateInfos = this._sortTemplatesByTitle(templateInfos);
        return (h("calcite-list", { label: "" }, sortedTemplateInfos.map(t => this._getListItem(t))));
    }
    /**
     * Get list item for the current type
     *
     * @param templateInfo the current templateInfo to handle
     *
     * @returns the List item component
     *
     * @protected
     */
    _getListItem(templateInfo) {
        return (h("calcite-list-item", { class: "font-size-override", description: templateInfo.snippet, label: templateInfo.title, value: templateInfo.id }));
    }
    /**
     * Sort the templates based on the title
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _sortTemplatesByTitle(templateInfos) {
        return templateInfos.sort((a, b) => {
            if (a.title < b.title) {
                return -1;
            }
            if (a.title > b.title) {
                return 1;
            }
            return 0;
        });
    }
    /**
     * Sort the templates based on the defined order in _sortOrder
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _sortTemplates() {
        return this.templateInfos.sort((a, b) => {
            const aType = this._getTypeForSort(a);
            const bType = this._getTypeForSort(b);
            const indexA = this._sortOrder.indexOf(aType);
            const indexB = this._sortOrder.indexOf(bType);
            return indexA - indexB;
        });
    }
    /**
     * This function will update the type value to match how we would like it sorted.
     *
     * @param templateInfo
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _getTypeForSort(templateInfo) {
        let updatedType = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);
        if (this._sortOrder.indexOf(updatedType) < 0) {
            // If we encounter an item type that is not in the list
            // put it between the "Desktop Application Template" and "Web Map" section
            updatedType = "TypeNotFound";
        }
        return updatedType;
    }
    /**
     * This function will update the type value to match how we would like it displayed.
     *
     * @param type the current item type
     * @param typeKeywords the type keywords for the current item
     *
     * @returns the updated type value
     *
     * @protected
     */
    _getTypeForDisplay(type, typeKeywords) {
        let _type = type;
        if (type === "Feature Service") {
            const isView = typeKeywords.indexOf("View Service") > -1;
            const isTable = typeKeywords.indexOf("Table") > -1;
            _type = isView && isTable ? "Table (hosted, view)" : isTable ? "Table (hosted)" :
                isView ? "Feature Layer (hosted, view)" : "Feature Layer (hosted)";
        }
        if (type === "Web Mapping Application") {
            _type = typeKeywords.indexOf("configurableApp") > -1 ?
                "Instant App" : _type;
        }
        _type = type === "Geoprocessing Service" ? "Tool" : _type;
        _type = type === "Feed" ? "Feed (hosted)" : _type;
        _type = type === "Real Time Analytic" ? "Real Time Analytic (hosted)" : _type;
        _type = type === "Big Data Analytic" ? "Big Data Analytic (hosted)" : _type;
        _type = type === "Vector Tile Service" ? "Tile Layer" : _type;
        return _type;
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
        "locale": ["localeWatchHandler"],
        "templateInfos": ["templateInfosWatchHandler"]
    }; }
    static get style() { return SolutionItemAccordionStyle0; }
}, [1, "solution-item-accordion", {
        "locale": [1],
        "templateInfos": [16],
        "_sortedTemplateInfos": [32],
        "_translations": [32]
    }, undefined, {
        "locale": ["localeWatchHandler"],
        "templateInfos": ["templateInfosWatchHandler"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["solution-item-accordion", "solution-item-icon"];
    components.forEach(tagName => { switch (tagName) {
        case "solution-item-accordion":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, SolutionItemAccordion$1);
            }
            break;
        case "solution-item-icon":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
    } });
}
defineCustomElement$1();

const SolutionItemAccordion = SolutionItemAccordion$1;
const defineCustomElement = defineCustomElement$1;

export { SolutionItemAccordion, defineCustomElement };
