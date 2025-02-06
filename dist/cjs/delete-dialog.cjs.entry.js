/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-af14245a.js');
const locale = require('./locale-1c60be9c.js');
require('./esri-loader-08dc41bd.js');
require('./_commonjsHelpers-baf43783.js');

const deleteDialogCss = ":host{display:block}.delete-modal{position:fixed}";
const DeleteDialogStyle0 = deleteDialogCss;

const DeleteDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.editsComplete = index.createEvent(this, "editsComplete", 7);
        this.deleteDialogClose = index.createEvent(this, "deleteDialogClose", 7);
        this.ids = [];
        this.layer = undefined;
        this.locale = undefined;
        this.open = false;
        this._isDeleting = false;
        this._translations = undefined;
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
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
     * Emitted on demand when features have been deleted
     */
    editsComplete;
    /**
     * Emitted on demand when features have been deleted
     */
    deleteDialogClose;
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
    }
    /**
     * Renders the component.
     */
    render() {
        const confirmMessage = this.ids.length === 1 ? this._translations?.confirmSingle :
            this._translations?.confirmMultiple;
        return (index.h(index.Host, { key: 'c75cf86cce1b728837422e4102fd9cdffc33c78a' }, index.h("calcite-dialog", { key: '026e1b0a55ebd740f2352da820d5b15afa050f78', heading: this._translations?.deleteFeature, kind: "danger", modal: true, onCalciteDialogClose: () => this._close(), open: this.open, widthScale: "s" }, index.h("div", { key: '3f8e4aef2995387b758f1af8e1443253207998bc' }, confirmMessage), index.h("calcite-button", { key: '3005fafc853db910adc787290a328dcc161401bb', appearance: "outline", kind: "danger", onClick: () => this._close(), slot: "footer-end", width: "full" }, this._translations?.cancel), index.h("calcite-button", { key: '42e9da99a45f416fa9b9b5cfefdb10b045593ecb', kind: "danger", loading: this._isDeleting, onClick: () => void this._deleteFeatures(), slot: "footer-end", width: "full" }, this._translations?.delete))));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Delete the currently selected features
     */
    async _deleteFeatures() {
        this._isDeleting = true;
        const deleteFeatures = this.ids.map((objectId) => {
            return { objectId };
        });
        await this.layer.applyEdits({
            deleteFeatures
        });
        this._isDeleting = false;
        this._close();
        this.editsComplete.emit("delete");
    }
    /**
     * Set the alertOpen member to false when the alert is closed
     */
    _close() {
        this.open = false;
        this.deleteDialogClose.emit();
    }
    /**
     * Fetches the component's translations
     *
     * @returns Promise when complete
     * @protected
     */
    async _getTranslations() {
        const messages = await locale.getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    static get watchers() { return {
        "locale": ["localeWatchHandler"]
    }; }
};
DeleteDialog.style = DeleteDialogStyle0;

exports.delete_dialog = DeleteDialog;
