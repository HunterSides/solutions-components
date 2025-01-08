/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';

const basemapGalleryCss = ":host{display:block}";
const BasemapGalleryStyle0 = basemapGalleryCss;

const BasemapGallery = /*@__PURE__*/ proxyCustomElement(class BasemapGallery extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.mapView = undefined;
        this.basemapConfig = undefined;
        this.basemapWidget = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    async basemapConfigWatchHandler() {
        var _a, _b, _c;
        if ((_a = this.basemapWidget) === null || _a === void 0 ? void 0 : _a.source) {
            const portalBasemapsSource = (_b = this.basemapWidget) === null || _b === void 0 ? void 0 : _b.source;
            portalBasemapsSource.query = ((_c = this.basemapConfig) === null || _c === void 0 ? void 0 : _c.basemapGroupId) ? `id:${this.basemapConfig.basemapGroupId}` : null;
            await portalBasemapsSource.refresh();
        }
    }
    async mapViewWatchHandler() {
        await this.mapView.when(() => {
            void this._initBaseMapGallery(this.mapView);
        });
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
        return this._initModules();
    }
    /**
     * StencilJS: Renders the component.
     */
    render() {
        return (h(Host, { key: 'cc7e423a47742c0f5c3a5023b77157af09e56433' }, h("div", { key: '9b41466e49c93e533f1d2a621707c5189c5092b3', ref: (el) => { this._basemapElement = el; } })));
    }
    /**
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        if (this.mapView) {
            await this.mapViewWatchHandler();
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Load esri javascript api modules
     *
     * @returns Promise resolving when function is done
     *
     * @protected
     */
    async _initModules() {
        const [BasemapGallery, PortalBasemapsSource] = await loadModules([
            "esri/widgets/BasemapGallery",
            "esri/widgets/BasemapGallery/support/PortalBasemapsSource"
        ]);
        this.BasemapGallery = BasemapGallery;
        this.PortalBasemapsSource = PortalBasemapsSource;
    }
    /**
     * Initialize the basemap gallery or reset the current view if it already exists
     *
     * @protected
     */
    async _initBaseMapGallery(view) {
        var _a;
        if (this.BasemapGallery) {
            if (this.basemapWidget) {
                this.basemapWidget.destroy();
            }
            const source = new this.PortalBasemapsSource({
                query: ((_a = this.basemapConfig) === null || _a === void 0 ? void 0 : _a.basemapGroupId) ? `id:${this.basemapConfig.basemapGroupId}` : null,
                filterFunction: this.basemapConfig ? (basemap) => {
                    return !this.basemapConfig.basemapIdsToFilter.includes(basemap.portalItem.id);
                } : () => true
            });
            await source.refresh();
            this.basemapWidget = new this.BasemapGallery({
                container: this._basemapElement,
                view,
                source
            });
        }
    }
    get el() { return this; }
    static get watchers() { return {
        "basemapConfig": ["basemapConfigWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
    static get style() { return BasemapGalleryStyle0; }
}, [1, "basemap-gallery", {
        "mapView": [16],
        "basemapConfig": [16],
        "basemapWidget": [16]
    }, undefined, {
        "basemapConfig": ["basemapConfigWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["basemap-gallery"];
    components.forEach(tagName => { switch (tagName) {
        case "basemap-gallery":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, BasemapGallery);
            }
            break;
    } });
}
defineCustomElement();

export { BasemapGallery as B, defineCustomElement as d };
