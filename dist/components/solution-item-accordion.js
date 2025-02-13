/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { d as defineCustomElement$2 } from './solution-item-icon2.js';
import "@esri/calcite-components/components/calcite-accordion";
import "@esri/calcite-components/components/calcite-accordion-item";
import "./solution-item-icon.js";
import "@esri/calcite-components/components/calcite-list";
import "@esri/calcite-components/components/calcite-list-item";
import "@esri/calcite-components/components/calcite-action";
import "@esri/calcite-components/components/calcite-tooltip";

const solutionItemAccordionCss = ":host{display:block}.padding-start-1{padding-inline-start:1rem}.border-override{--calcite-accordion-border-color:var(--calcite-color-border-1) !important}.display-flex{display:flex}.align-center{align-items:center}.solution-list-item-label{color:var(--calcite-color-text-1);font-size:var(--calcite-font-size--1)}.solution-list-item-label,.solution-list-item-description{font-family:var(--calcite-font-family);font-weight:var(--calcite-font-weight-normal);overflow-wrap:break-word;word-break:break-word}.solution-list-item-description{font-size:var(--calcite-font-size--2);margin-block-start:0.125rem;color:var(--calcite-color-text-3)}.solution-list-item-content{display:flex;flex:1 1 auto;flex-direction:column;justify-content:center;line-height:1.375}";
const SolutionItemAccordionStyle0 = solutionItemAccordionCss;

const SolutionItemAccordion$1 = /*@__PURE__*/ proxyCustomElement(class SolutionItemAccordion extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.solutionItemHover = createEvent(this, "solutionItemHover", 7);
        this.solutionItemSelect = createEvent(this, "solutionItemSelect", 7);
        this.solutionTypeHover = createEvent(this, "solutionTypeHover", 7);
        this.locale = undefined;
        this.listSelectionMode = "none";
        this.templateInfos = [];
        this._sortedTemplateInfos = [];
        this._translations = undefined;
    }
    get el() { return this; }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * string[]: The order we should sort templates based on
     */
    _sortOrder = [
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
        this._sortedTemplateInfos = this._sortTemplates();
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Collapses all items in the accordion.
     */
    async collapseAll() {
        const items = this.el.shadowRoot.querySelectorAll("calcite-accordion-item");
        items.forEach(item => {
            item.expanded = false;
        });
    }
    /**
     * Deselects all items in the accordion and closes the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     */
    async deselectAll() {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.selected) {
                    item.selected = false;
                    item.parentElement.parentElement.expanded = false;
                }
            });
        }
    }
    /**
     * Selects an item in the accordion and expands the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     *
     * @param id the id of the item to select
     */
    async selectItem(id) {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.id === id) {
                    item.selected = true;
                    item.parentElement.parentElement.expanded = true;
                }
            });
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    solutionItemHover;
    solutionItemSelect;
    solutionTypeHover;
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        this._sortedTemplateInfos = this._sortTemplates();
        await this._getTranslations();
    }
    /**
     * Renders the component.
     */
    render() {
        return (h(Host, { key: '256ee8e0446936324243655830d5aa85310df6f2' }, this._getAccordion()));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Deselect all items in the accordion except the one with the provided id.
     * Only applies when selectionMode is "single" or "single-persist".
     *
     * @param id the id of the item to keep selected
     *
     * @protected
     */
    _deselectOthers(id) {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.id !== id) {
                    item.selected = false;
                }
            });
        }
    }
    /**
     * Get the Accordion component
     *
     * @returns the Accordion component
     *
     * @protected
     */
    _getAccordion() {
        const types = [];
        const accordion = this._sortedTemplateInfos.reduce((prev, cur) => {
            const displayType = this._getTypeForDisplay(cur.type, cur.typeKeywords);
            if (types.indexOf(displayType) < 0) {
                types.push(displayType);
                prev.push(this._getAccordionItem(cur));
            }
            return prev;
        }, []);
        return (h("calcite-accordion", { class: "border-override", selectionMode: "single" }, accordion));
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
        return (h("calcite-accordion-item", { description: `${_type} (${templateInfos.length})`, onMouseEnter: () => this.solutionTypeHover.emit({ itemType: _type, entering: true }), onMouseLeave: () => this.solutionTypeHover.emit({ itemType: _type, entering: false }) }, h("solution-item-icon", { class: "padding-start-1 display-flex align-center", slot: "actions-start", type: templateInfo.type, typeKeywords: templateInfo.typeKeywords }), this._getList(templateInfos)));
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
        return (h("calcite-list", { label: "", selectionAppearance: "border", selectionMode: this.listSelectionMode }, sortedTemplateInfos.map(t => this._getListItem(t))));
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
        return (h("calcite-list-item", { id: templateInfo.id, onCalciteListItemSelect: () => {
                this._deselectOthers(templateInfo.id);
                this.solutionItemSelect.emit({ itemId: templateInfo.id, selected: true });
            }, onMouseEnter: () => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: true }), onMouseLeave: () => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: false }), value: templateInfo.id }, h("div", { class: "solution-list-item-content", slot: "content" }, h("div", { class: "solution-list-item-label" }, templateInfo.title), h("div", { class: "solution-list-item-description" }, templateInfo.snippet)), templateInfo.url
            ? h("div", { slot: "actions-end" }, h("calcite-action", { icon: "launch", id: templateInfo.id + "-launch", onClick: () => window.open(templateInfo.url, "_blank"), text: "" }), h("calcite-tooltip", { "overlay-positioning": "fixed", "reference-element": templateInfo.id + "-launch" }, h("span", null, this._translations?.openDetails)))
            : null));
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
    static get watchers() { return {
        "locale": ["localeWatchHandler"],
        "templateInfos": ["templateInfosWatchHandler"]
    }; }
    static get style() { return SolutionItemAccordionStyle0; }
}, [1, "solution-item-accordion", {
        "locale": [1],
        "listSelectionMode": [1, "list-selection-mode"],
        "templateInfos": [16],
        "_sortedTemplateInfos": [32],
        "_translations": [32],
        "collapseAll": [64],
        "deselectAll": [64],
        "selectItem": [64]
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
