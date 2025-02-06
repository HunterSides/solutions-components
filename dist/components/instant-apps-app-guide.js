/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { g as getMessages } from './locale2.js';

class AppGuideViewModel {
    constructor() {
        this.pages = [];
        this.headerText = '';
        this.pages = [];
    }
    setPages(pages) {
        this.pages = pages;
        this.setDefaultHeaderText();
    }
    setDefaultHeaderText() {
        this.headerText = !!this.pages.length ? this.pages[0].title : '';
    }
}

const instantAppsAppGuideCss = ":host{--instant-apps-app-guide-width:300px;--instant-apps-app-guide-height:400px;--instant-apps-app-guide-list-item-bubble-size:22px;width:var(--instant-apps-app-guide-width);height:var(--instant-apps-app-guide-height);display:block}:host calcite-panel{max-width:var(--instant-apps-app-guide-width);max-height:var(--instant-apps-app-guide-height);display:flex}:host calcite-carousel{flex:1;height:-moz-fit-content;height:fit-content;background-color:var(--calcite-color-foreground-1);overflow:auto}:host [slot=header-content]{display:flex;gap:var(--calcite-spacing-sm);padding-inline-start:0.25rem;font-weight:var(--calcite-font-weight-bold)}:host calcite-carousel-item{flex-grow:1;display:flex;flex-direction:column}:host .instant-apps-app-guide__content-wrapper{padding-block-start:0.5rem;padding-inline:0.5rem;flex-shrink:1;flex-grow:0}:host calcite-icon{--calcite-ui-icon-color:var(--calcite-color-brand)}:host .instant-apps-app-guide__content-list{counter-set:item-counter;margin-inline:0;padding-inline-start:var(--calcite-spacing-xxxl);padding-inline-end:var(--calcite-spacing-lg);position:relative}:host .instant-apps-app-guide__content-list .instant-apps-app-guide__content-list--item{counter-increment:item-counter;margin-block-start:var(--calcite-spacing-lg);display:flex;align-items:flex-start}:host .instant-apps-app-guide__content-list .instant-apps-app-guide__content-list--item::before{content:counter(item-counter);background-color:var(--calcite-color-text-2);color:var(--calcite-color-text-inverse);line-height:var(--calcite-font-line-height-fixed-xl);width:var(--instant-apps-app-guide-list-item-bubble-size);left:0;border-radius:var(--calcite-corner-radius-pill);display:flex;justify-content:center;font-size:var(--calcite-font-size-sm);position:absolute;max-height:var(--instant-apps-app-guide-list-item-bubble-size)}:host .instant-apps-app-guide__content-list .instant-apps-app-guide__content-list--item::marker{color:var(--calcite-color-transparent)}";
const InstantAppsAppGuideStyle0 = instantAppsAppGuideCss;

const CSS = {
    contentList: 'instant-apps-app-guide__content-list',
    contentListItem: 'instant-apps-app-guide__content-list--item',
    contentWrapper: 'instant-apps-app-guide__content-wrapper'
};
const InstantAppsAppGuide$1 = /*@__PURE__*/ proxyCustomElement(class InstantAppsAppGuide extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        /**
         * Private Variables
         */
        this._viewModel = new AppGuideViewModel();
        this.header = true;
        this.data = undefined;
        this.messages = undefined;
        this.headerText = undefined;
    }
    watchPropHandler(newValue) {
        this._setContent(newValue);
    }
    watchStateHandler(newValue) {
        this._viewModel.headerText = newValue;
    }
    componentWillLoad() {
        this._setContent(this === null || this === void 0 ? void 0 : this.data);
    }
    componentDidLoad() {
        getMessages(this);
    }
    render() {
        const pages = this._renderAppGuidePages(this._viewModel.pages);
        const header = this._renderAppGuideHeader();
        return (h(Host, { key: 'd51ebf2ffce61a29806d07f5ca2ab187a3437086' }, h("calcite-panel", { key: 'f2af393d6c5342726d05cf04fc3a8989f5eea113', scale: "s" }, header, h("calcite-carousel", { key: '221eb316a6f758f5cec40eaecdf68311ec950cfa', label: "App Guide", onCalciteCarouselChange: () => this._updateHeaderText(), ref: el => this._carouselRef = el, "arrow-type": this._getArrowType() }, pages))));
    }
    _setContent(content) {
        this._viewModel.setPages(content);
        this.headerText = this._viewModel.headerText;
    }
    _updateHeaderText() {
        var _a;
        const { _viewModel, _carouselRef, messages } = this;
        if (!(_viewModel && _carouselRef))
            return;
        const nodeArray = Array.from(_carouselRef.childNodes);
        const selectedNodeIndex = nodeArray.indexOf(_carouselRef.selectedItem);
        // DOM nodes get updated after the viewModel is updated, so the selectedNodeIndex
        // may be out of bounds of the pages collection in the viewModel when pages are removed.
        // When this happens, we default to the title of the first page.
        const pages = _viewModel === null || _viewModel === void 0 ? void 0 : _viewModel.pages;
        const selectedPage = (_a = pages === null || pages === void 0 ? void 0 : pages[selectedNodeIndex]) !== null && _a !== void 0 ? _a : pages[0];
        this.headerText = (selectedPage === null || selectedPage === void 0 ? void 0 : selectedPage.title) || (messages === null || messages === void 0 ? void 0 : messages.headerText);
    }
    _getArrowType() {
        return this._viewModel.pages.length > 2 ? 'inline' : 'none';
    }
    _renderAppGuideHeader() {
        const { messages, header, headerText } = this;
        const displayHeader = !!header && (messages === null || messages === void 0 ? void 0 : messages.headerText);
        const _headerText = headerText || (messages === null || messages === void 0 ? void 0 : messages.headerText);
        return displayHeader ?
            (h("span", { slot: "header-content" }, _headerText, " ", h("calcite-icon", { icon: "lightbulb", scale: "s" }))) :
            null;
    }
    _renderAppGuidePages(pages) {
        return pages.map((pageData, index) => {
            const { content, type, title } = pageData;
            return (h("calcite-carousel-item", { label: title, key: `page_${index}` }, h("div", { class: CSS.contentWrapper }, this._renderContentItems(content, type))));
        });
    }
    _renderContentItems(content, type) {
        switch (type) {
            case 'list':
                return (h("ol", { class: CSS.contentList }, content.map((contentItem, index) => (h("li", { key: `content-list-item-${index}`, class: CSS.contentListItem }, contentItem)))));
            case 'paragraphs':
            default:
                return content.map((contentItem, index) => (h("p", { key: `content-paragraph-${index}` }, contentItem)));
        }
    }
    get el() { return this; }
    static get watchers() { return {
        "data": ["watchPropHandler"],
        "headerText": ["watchStateHandler"]
    }; }
    static get style() { return InstantAppsAppGuideStyle0; }
}, [1, "instant-apps-app-guide", {
        "header": [4],
        "data": [16],
        "messages": [32],
        "headerText": [32]
    }, undefined, {
        "data": ["watchPropHandler"],
        "headerText": ["watchStateHandler"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["instant-apps-app-guide"];
    components.forEach(tagName => { switch (tagName) {
        case "instant-apps-app-guide":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, InstantAppsAppGuide$1);
            }
            break;
    } });
}
defineCustomElement$1();

const InstantAppsAppGuide = InstantAppsAppGuide$1;
const defineCustomElement = defineCustomElement$1;

export { InstantAppsAppGuide, defineCustomElement };
