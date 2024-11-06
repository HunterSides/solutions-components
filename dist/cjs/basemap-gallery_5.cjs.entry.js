/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-4b68e4b4.js');
const loadModules = require('./loadModules-9937e8ae.js');
require('./esri-loader-08dc41bd.js');
require('./_commonjsHelpers-baf43783.js');

const basemapGalleryCss = ":host{display:block}";
const BasemapGalleryStyle0 = basemapGalleryCss;

const BasemapGallery = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.mapView = undefined;
        this.basemapConfig = undefined;
        this.basemapWidget = undefined;
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/widgets/BasemapGallery: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery.html
     *
     * BasemapGallery constructor
     */
    BasemapGallery;
    /**
     * esri/widgets/BasemapGallery/support/PortalBasemapsSource: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-BasemapGallery-support-PortalBasemapsSource.html
     *
     * PortalBasemapsSource constructor
     */
    PortalBasemapsSource;
    /**
     * HTMLElement: The container div for the basemap gallery widget
     */
    _basemapElement;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    async basemapConfigWatchHandler() {
        if (this.basemapWidget?.source) {
            const portalBasemapsSource = this.basemapWidget?.source;
            portalBasemapsSource.query = this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null;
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
        return (index.h(index.Host, { key: '1f8be0f65a784ffaac49b8a5a15ebd6fb72d6643' }, index.h("div", { key: '2c1bde6c0624b476f6c34302ea843da195f535cb', ref: (el) => { this._basemapElement = el; } })));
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
        const [BasemapGallery, PortalBasemapsSource] = await loadModules.loadModules([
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
        if (this.BasemapGallery) {
            if (this.basemapWidget) {
                this.basemapWidget.destroy();
            }
            const source = new this.PortalBasemapsSource({
                query: this.basemapConfig?.basemapGroupId ? `id:${this.basemapConfig.basemapGroupId}` : null,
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
    static get watchers() { return {
        "basemapConfig": ["basemapConfigWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
};
BasemapGallery.style = BasemapGalleryStyle0;

const floorFilterCss = ":host{display:block}";
const FloorFilterStyle0 = floorFilterCss;

const FloorFilter = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.facilityChanged = index.createEvent(this, "facilityChanged", 7);
        this.levelChanged = index.createEvent(this, "levelChanged", 7);
        this.siteChanged = index.createEvent(this, "siteChanged", 7);
        this.enabled = undefined;
        this.floorFilterWidget = undefined;
        this.mapView = undefined;
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/widgets/FloorFilter: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FloorFilter.html
     *
     * FloorFilter constructor
     */
    FloorFilter;
    /**
     * HTMLElement: The container div for the floor filter widget
     */
    _floorFilterElement;
    /**
     * esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html
     */
    reactiveUtils;
    /**
     * esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle
     */
    _facilityHandle;
    /**
     * esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle
     */
    _levelHandle;
    /**
     * esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle
     */
    _siteHandle;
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
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Emitted on demand when the Facility is changed
     */
    facilityChanged;
    /**
     * Emitted on demand when the Level is changed
     */
    levelChanged;
    /**
     * Emitted on demand when the Site is changed
     */
    siteChanged;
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
        return (index.h(index.Host, { key: 'ef82ec070bd5c9140f15cae9e2a879e67bb08b34' }, index.h("div", { key: 'c624d86831c38527ddda86741f423c9603e8d163', ref: (el) => { this._floorFilterElement = el; } })));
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
        const [FloorFilter, reactiveUtils] = await loadModules.loadModules([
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
        const webMap = view?.map;
        await webMap.when(() => {
            if (view && this.enabled && this.FloorFilter && webMap?.floorInfo) {
                this._initContainer();
                this.floorFilterWidget = new this.FloorFilter({
                    container: this._floorFilterElement,
                    view
                });
                this._facilityHandle?.remove();
                this._facilityHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.facility, (facility) => {
                    this.facilityChanged.emit(facility);
                });
                this._levelHandle?.remove();
                this._levelHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.level, (level) => {
                    this.levelChanged.emit(level);
                });
                this._siteHandle?.remove();
                this._siteHandle = this.reactiveUtils.watch(() => this.floorFilterWidget.site, (site) => {
                    this.siteChanged.emit(site);
                });
            }
        });
    }
    static get watchers() { return {
        "mapView": ["mapViewWatchHandler"],
        "enabled": ["enabledWatchHandler"]
    }; }
};
FloorFilter.style = FloorFilterStyle0;

const mapFullscreenCss = ":host{display:block}";
const MapFullscreenStyle0 = mapFullscreenCss;

const MapFullscreen = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.fullscreenStateChange = index.createEvent(this, "fullscreenStateChange", 7);
        this.mapView = undefined;
        this.fullscreenWidget = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/widgets/Fullscreen: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Fullscreen.html
     */
    Fullscreen;
    /**
     * HTMLElement: The container div for the Fullscreen widget
     */
    _fullscreenElement;
    /**
     * esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle
     */
    _fullscreenStateChangeHandle;
    /**
     * esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html
     */
    reactiveUtils;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Called each time the mapView prop is changed.
     *
     * @returns Promise when complete
     */
    async mapViewWatchHandler() {
        await this.mapView.when(async () => {
            await this._initFullscreenWidget();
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
    /**
     * Emitted on demand when the fullscreen widget state has changed
     */
    fullscreenStateChange;
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        await this._initModules();
    }
    /**
     * Renders the component.
     */
    render() {
        return (index.h(index.Host, { key: '50488298d31b85071bb8ec898781b8af52a800ae' }, index.h("div", { key: '24b4c28cd69ce487c851412a839f6762ceaf02b1', class: "fullscreen-widget", ref: (el) => { this._fullscreenElement = el; } })));
    }
    /**
     * StencilJS: Called just after the component updates.
     * It's never called during the first render().
     */
    async componentDidUpdate() {
        await this._initFullscreenWidget();
    }
    /**
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        await this._initFullscreenWidget();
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
        const [Fullscreen, reactiveUtils] = await loadModules.loadModules([
            "esri/widgets/Fullscreen",
            "esri/core/reactiveUtils"
        ]);
        this.Fullscreen = Fullscreen;
        this.reactiveUtils = reactiveUtils;
    }
    /**
     * Initialize the search widget
     *
     * @protected
     */
    async _initFullscreenWidget() {
        if (this.mapView && this._fullscreenElement && !this.fullscreenWidget) {
            this.fullscreenWidget = new this.Fullscreen({
                view: this.mapView
            });
            await this.fullscreenWidget.when(() => {
                if (this._fullscreenStateChangeHandle) {
                    this._fullscreenStateChangeHandle.remove();
                }
                this._fullscreenStateChangeHandle = this.reactiveUtils.watch(() => this.fullscreenWidget.viewModel.state, (state) => this.fullscreenStateChange.emit(state));
            });
        }
        else if (this.fullscreenWidget) {
            this.fullscreenWidget.view = this.mapView;
        }
    }
    static get watchers() { return {
        "mapView": ["mapViewWatchHandler"]
    }; }
};
MapFullscreen.style = MapFullscreenStyle0;

const mapLegendCss = ":host{display:block}";
const MapLegendStyle0 = mapLegendCss;

const MapLegend = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.mapView = undefined;
        this.legendWidget = undefined;
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/widgets/Legend: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Legend.html
     *
     * Legend constructor
     */
    Legend;
    /**
     * HTMLElement: The container div for the basemap gallery widget
     */
    _legendElement;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    async mapViewWatchHandler() {
        await this.mapView.when(() => {
            this._initLegend(this.mapView);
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
        return (index.h(index.Host, { key: '60b355f71d25b3c683f6218941e342899006d839' }, index.h("div", { key: '7686d302e16fd42cd26777d14c682dc0e951c058', ref: (el) => { this._legendElement = el; } })));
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
        const [Legend] = await loadModules.loadModules([
            "esri/widgets/Legend"
        ]);
        this.Legend = Legend;
    }
    /**
     * Initialize the basemap gallery or reset the current view if it already exists
     */
    _initLegend(view) {
        if (view && this.Legend) {
            if (!this.legendWidget) {
                this.legendWidget = new this.Legend({
                    container: this._legendElement,
                    respectLayerDefinitionExpression: true,
                    view
                });
            }
            else {
                this.legendWidget.view = view;
            }
        }
    }
    static get watchers() { return {
        "mapView": ["mapViewWatchHandler"]
    }; }
};
MapLegend.style = MapLegendStyle0;

const mapSearchCss = ":host{display:block}.search-widget{width:100% !important;border:1px solid var(--calcite-color-border-input)}";
const MapSearchStyle0 = mapSearchCss;

const MapSearch = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.mapView = undefined;
        this.popupEnabled = false;
        this.resultGraphicEnabled = false;
        this.searchConfiguration = undefined;
        this.searchTerm = undefined;
        this.searchWidget = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html
     */
    FeatureLayer;
    /**
     * esri/widgets/Search: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Search.html
     */
    Search;
    /**
     * HTMLElement: The container div for the search widget
     */
    _searchElement;
    /**
     * An array of objects representing the results of search
     */
    _searchResult;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Called each time the searchConfiguration prop is changed.
     *
     * @returns Promise when complete
     */
    async watchSearchConfigurationHandler() {
        this._initSearchWidget();
    }
    /**
     * Called each time the mapView prop is changed.
     *
     * @returns Promise when complete
     */
    async mapViewWatchHandler() {
        await this.mapView.when(() => {
            this._initSearchWidget();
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
        await this._initModules();
    }
    /**
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        return this._initSearchWidget();
    }
    /**
     * Renders the component.
     */
    render() {
        return (index.h(index.Host, { key: 'fec180c41817a6388f5fdb3f14b72355cbbb1467' }, index.h("div", { key: '72b3931995d7157572d54069e73fb6bd95eb6f44', class: "search-widget", ref: (el) => { this._searchElement = el; } })));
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
        const [Search, FeatureLayer] = await loadModules.loadModules([
            "esri/widgets/Search",
            "esri/layers/FeatureLayer"
        ]);
        this.Search = Search;
        this.FeatureLayer = FeatureLayer;
    }
    /**
     * Initialize the search widget
     *
     * @protected
     */
    _initSearchWidget() {
        if (this.mapView && this._searchElement && !this.searchWidget) {
            let searchOptions = {
                view: this.mapView,
                container: this._searchElement,
                searchTerm: this.searchTerm
            };
            if (this.searchConfiguration) {
                const searchConfiguration = this._getSearchConfig(this.searchConfiguration, this.mapView);
                searchOptions = {
                    ...searchConfiguration
                };
            }
            this.searchWidget = new this.Search(searchOptions);
            this.searchWidget.popupEnabled = this.popupEnabled;
            this.searchWidget.resultGraphicEnabled = this.resultGraphicEnabled;
        }
        else {
            if (this.searchWidget) {
                this.searchWidget.view = this.mapView;
            }
        }
    }
    /**
     * Initialize the search widget based on user defined configuration
     *
     * @param searchConfiguration search configuration defined by the user
     * @param view the current map view
     *
     * @protected
     */
    _getSearchConfig(searchConfiguration, view) {
        const INCLUDE_DEFAULT_SOURCES = "includeDefaultSources";
        const sources = searchConfiguration.sources;
        if (sources?.length > 0) {
            searchConfiguration[INCLUDE_DEFAULT_SOURCES] = false;
            sources.forEach((source) => {
                const isLayerSource = source.hasOwnProperty("layer");
                if (isLayerSource) {
                    const layerSource = source;
                    const layerId = layerSource.layer?.id;
                    const layerFromMap = layerId ? view.map.findLayerById(layerId) : null;
                    const layerUrl = layerSource?.layer?.url;
                    if (layerFromMap) {
                        layerSource.layer = layerFromMap;
                    }
                    else if (layerUrl) {
                        layerSource.layer = new this.FeatureLayer(layerUrl);
                    }
                }
            });
            sources?.forEach((source) => {
                const isLocatorSource = source.hasOwnProperty("locator");
                if (isLocatorSource) {
                    const locatorSource = source;
                    if (locatorSource?.name === "ArcGIS World Geocoding Service") {
                        const outFields = locatorSource.outFields || ["Addr_type", "Match_addr", "StAddr", "City"];
                        locatorSource.outFields = outFields;
                        locatorSource.singleLineFieldName = "SingleLine";
                    }
                    locatorSource.url = locatorSource.url;
                    delete locatorSource.url;
                }
            });
        }
        else {
            searchConfiguration = {
                ...searchConfiguration,
                includeDefaultSources: true
            };
        }
        return searchConfiguration;
    }
    static get watchers() { return {
        "searchConfiguration": ["watchSearchConfigurationHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
};
MapSearch.style = MapSearchStyle0;

exports.basemap_gallery = BasemapGallery;
exports.floor_filter = FloorFilter;
exports.map_fullscreen = MapFullscreen;
exports.map_legend = MapLegend;
exports.map_search = MapSearch;
