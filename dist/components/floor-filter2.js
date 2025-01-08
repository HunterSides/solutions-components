/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';

const floorFilterCss = ":host{display:block}";
const FloorFilterStyle0 = floorFilterCss;

const FloorFilter = /*@__PURE__*/ proxyCustomElement(class FloorFilter extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.facilityChanged = createEvent(this, "facilityChanged", 7);
        this.levelChanged = createEvent(this, "levelChanged", 7);
        this.siteChanged = createEvent(this, "siteChanged", 7);
        this.enabled = undefined;
        this.floorFilterWidget = undefined;
        this.mapView = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Watch for changes to the mapView and re-init the floor filter
     */
    async mapViewWatchHandler() {
        await this._initFloorFilter(this.mapView);
    }
    /**
     * Watch for changes to the enabled property and re-init or destroy the floor filter
     */
    async enabledWatchHandler() {
        if (this.enabled) {
            await this._initFloorFilter(this.mapView);
        }
        else if (!this.enabled) {
            this._destroyWidget();
        }
    }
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
     * Renders the component.
     */
    render() {
        return (h(Host, { key: 'b2ba7504abbc8621f2ad4f561920f2125181350d' }, h("div", { key: '1df2a06b4b99ba0ece38ca3d91b622ce9b692c4a', ref: (el) => { this._floorFilterElement = el; } })));
    }
    /**
     * StencilJS: Called once just after the component is first loaded.
     */
    async componentDidLoad() {
        if (this.mapView && !this.floorFilterWidget) {
            await this._initFloorFilter(this.mapView);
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
        const [FloorFilter, reactiveUtils] = await loadModules([
            "esri/widgets/FloorFilter",
            "esri/core/reactiveUtils"
        ]);
        this.FloorFilter = FloorFilter;
        this.reactiveUtils = reactiveUtils;
    }
    /**
     * Destroy the widget and remove the containing element if it exists
     *
     * @protected
     */
    _destroyWidget() {
        if (this.floorFilterWidget) {
            this.floorFilterWidget.destroy();
            this.floorFilterWidget = undefined;
        }
        if (this._floorFilterElement) {
            this._floorFilterElement.remove();
        }
    }
    /**
     * Destroy the widget and remove the containing element then re-create the container element
     *
     * @protected
     */
    _initContainer() {
        this._destroyWidget();
        this._floorFilterElement = document.createElement("div");
    }
    /**
     * Initialize the floor filter or reset the current view if it already exists
     */
    async _initFloorFilter(view) {
        const webMap = view === null || view === void 0 ? void 0 : view.map;
        await webMap.when(() => {
            var _a, _b, _c;
            if (view && this.enabled && this.FloorFilter && (webMap === null || webMap === void 0 ? void 0 : webMap.floorInfo)) {
                this._initContainer();
                this.floorFilterWidget = new this.FloorFilter({
                    container: this._floorFilterElement,
                    view
                });
                (_a = this._facilityHandle) === null || _a === void 0 ? void 0 : _a.remove();
                this._facilityHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.facility, (facility) => {
                    this.facilityChanged.emit(facility);
                });
                (_b = this._levelHandle) === null || _b === void 0 ? void 0 : _b.remove();
                this._levelHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.level, (level) => {
                    this.levelChanged.emit(level);
                });
                (_c = this._siteHandle) === null || _c === void 0 ? void 0 : _c.remove();
                this._siteHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.site, (site) => {
                    this.siteChanged.emit(site);
                });
            }
        });
    }
    get el() { return this; }
    static get watchers() { return {
        "mapView": ["mapViewWatchHandler"],
        "enabled": ["enabledWatchHandler"]
    }; }
    static get style() { return FloorFilterStyle0; }
}, [1, "floor-filter", {
        "enabled": [4],
        "floorFilterWidget": [16],
        "mapView": [16]
    }, undefined, {
        "mapView": ["mapViewWatchHandler"],
        "enabled": ["enabledWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["floor-filter"];
    components.forEach(tagName => { switch (tagName) {
        case "floor-filter":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, FloorFilter);
            }
            break;
    } });
}
defineCustomElement();

export { FloorFilter as F, defineCustomElement as d };
