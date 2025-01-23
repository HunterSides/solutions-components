/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-b936ec03.js');
const index$1 = require('./index-5d8d6ae2.js');
const locale = require('./locale-4187fc82.js');
require('./loadModules-e9d8977c.js');
require('./esri-loader-08dc41bd.js');
require('./_commonjsHelpers-baf43783.js');
require('./languageUtil-a3e1eafd.js');

/**
 * Creates new instance of @esri/arcgis-html-sanitizer
 * with appropriate whitelist values
 */
function createSanitizerInstance(sanitizerConstructor) {
    if (sanitizerConstructor == null || typeof sanitizerConstructor !== "function") {
        return null;
    }
    return new sanitizerConstructor({
        whiteList: {
            h1: ["style"],
            h2: ["style"],
            h3: ["style"],
            h4: ["style"],
            h5: ["style"],
            h6: ["style"],
            img: ["style", "src", "width", "height"],
            pre: ["style"],
            p: ["id", "class", "style"],
            div: ["id", "class", "style", "role"],
            span: ["id", "class", "style", "role"],
            figure: ["class", "style"]
        }
    }, true);
}

function setLocalStorageItem(key) {
    window === null || window === void 0 ? void 0 : window.localStorage.setItem(key, 'false');
}
function getLocalStorageItem(key) {
    var _a;
    const item = (_a = window === null || window === void 0 ? void 0 : window.localStorage) === null || _a === void 0 ? void 0 : _a.getItem(key);
    return item ? true : false;
}
function removeItemFromLocalStorage(key) {
    var _a;
    (_a = window === null || window === void 0 ? void 0 : window.localStorage) === null || _a === void 0 ? void 0 : _a.removeItem(key);
}

const instantAppsSplashCss = ":host{--instant-apps-splash-content-max-height:100%;display:block}:host .image.image_resized img{width:100%}:host .instant-apps-splash__back-content{display:flex;align-items:center}:host .instant-apps-splash__back-content calcite-label{--calcite-label-margin-bottom:0}:host .instant-apps-splash__content{max-height:var(--instant-apps-splash-content-max-height)}";
const InstantAppsSplashStyle0 = instantAppsSplashCss;

const CSS = {
    back: 'instant-apps-splash__back-content',
    content: 'instant-apps-splash__content',
};
const InstantAppsSplash = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.splashClose = index.createEvent(this, "splashClose", 7);
        this._sanitizer = createSanitizerInstance(index$1.Sanitizer);
        this.localStorageKey = undefined;
        this.titleText = '';
        this.content = '';
        this.primaryButtonText = '';
        this.open = true;
        this.closeButtonDisabled = false;
        this.outsideCloseDisabled = false;
        this.secondaryButton = false;
        this.secondaryButtonText = undefined;
        this.secondaryButtonIcon = undefined;
        this.secondaryButtonCallback = undefined;
        this.messages = undefined;
    }
    sanitizeContent() {
        this.content = this._sanitizer.sanitize(this.content);
    }
    componentWillLoad() {
        let open;
        const { localStorageKey } = this;
        if (localStorageKey) {
            open = this.open && !getLocalStorageItem(this.localStorageKey);
        }
        else {
            open = this.open;
        }
        this.el.open = open;
        if (this.content && this._sanitizer)
            this.sanitizeContent();
    }
    componentDidLoad() {
        locale.getMessages(this);
    }
    render() {
        return (index.h("calcite-dialog", { key: '54fee94d89c740af32dc8eb83f90eaf48a53eff1', open: this.open, modal: true, heading: this.titleText, onCalciteDialogClose: this.close.bind(this), closeDisabled: this.closeButtonDisabled, outsideCloseDisabled: this.outsideCloseDisabled }, index.h("div", { key: 'd342dfff544dca0f9b748ff5815ceddcbc32ca09', innerHTML: this.content }), index.h("slot", { key: 'c85d47ef9d9358884d0f46d5c6d5c032f7d6e992', name: "custom-action" }), this.localStorageKey ? this.renderDontShowThisAgainCheckbox() : null, this.secondaryButton ? this.renderSecondaryButton() : null, this.renderPrimaryButton()));
    }
    renderDontShowThisAgainCheckbox() {
        const { localStorageKey, messages } = this;
        const checked = getLocalStorageItem(localStorageKey) ? true : null;
        return (index.h("div", { class: CSS.back, slot: "footer-start" }, index.h("calcite-label", { layout: "inline" }, index.h("calcite-checkbox", { onCalciteCheckboxChange: this.handleDontShowThisAgain.bind(this), checked: checked !== null && checked !== void 0 ? checked : undefined }), messages === null || messages === void 0 ? void 0 :
            messages.dontShowThisAgain)));
    }
    renderPrimaryButton() {
        const { primaryButtonText } = this;
        return (index.h("calcite-button", { onClick: this.close.bind(this), slot: "footer-end" }, primaryButtonText ? primaryButtonText : 'Enter'));
    }
    renderSecondaryButton() {
        var _a;
        return (index.h("calcite-button", { onClick: (_a = this.secondaryButtonCallback) === null || _a === void 0 ? void 0 : _a.bind(this), slot: "footer-end", "icon-start": this.secondaryButtonIcon, appearance: "outline" }, this.secondaryButtonText));
    }
    close() {
        this.open = false;
        this.splashClose.emit();
    }
    handleDontShowThisAgain(event) {
        const { localStorageKey } = this;
        if (!localStorageKey)
            return;
        const checkboxNode = event.target;
        const { checked } = checkboxNode;
        if (checked) {
            setLocalStorageItem(localStorageKey);
        }
        else {
            removeItemFromLocalStorage(localStorageKey);
        }
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "content": ["sanitizeContent"]
    }; }
};
InstantAppsSplash.style = InstantAppsSplashStyle0;

exports.instant_apps_splash = InstantAppsSplash;
