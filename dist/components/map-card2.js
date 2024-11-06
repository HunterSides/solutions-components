/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';
import { g as getLocaleComponentStrings } from './locale.js';
import { d as defineCustomElement$o } from './basemap-gallery2.js';
import { d as defineCustomElement$n } from './action.js';
import { d as defineCustomElement$m } from './action-bar.js';
import { d as defineCustomElement$l } from './action-group.js';
import { d as defineCustomElement$k } from './action-menu.js';
import { d as defineCustomElement$j } from './button.js';
import { d as defineCustomElement$i } from './filter2.js';
import { d as defineCustomElement$h } from './handle.js';
import { d as defineCustomElement$g } from './icon.js';
import { d as defineCustomElement$f } from './input.js';
import { d as defineCustomElement$e } from './list.js';
import { d as defineCustomElement$d } from './list-item.js';
import { d as defineCustomElement$c } from './loader.js';
import { d as defineCustomElement$b } from './popover.js';
import { d as defineCustomElement$a } from './progress.js';
import { d as defineCustomElement$9 } from './scrim.js';
import { d as defineCustomElement$8 } from './stack.js';
import { d as defineCustomElement$7 } from './tooltip.js';
import { d as defineCustomElement$6 } from './floor-filter2.js';
import { d as defineCustomElement$5 } from './map-fullscreen2.js';
import { d as defineCustomElement$4 } from './map-legend2.js';
import { d as defineCustomElement$3 } from './map-picker2.js';
import { d as defineCustomElement$2 } from './map-search2.js';
import { d as defineCustomElement$1 } from './map-tools2.js';

function isHTTP(url) {
    return url?.indexOf("http://") !== -1;
}
function upgradeToHttps(url) {
    return isHTTP(url) ? url.replace(/^http:\/\//, "https://") : url;
}

function joinAppProxies(map, config, appProxies) {
    if (appProxies) {
        appProxies.forEach((proxy) => {
            map.allLayers.forEach((layer) => {
                if (layer && layer.url === proxy.sourceUrl) {
                    // directly change the layer url to the proxy url
                    layer.url = upgradeToHttps(proxy.proxyUrl);
                    // Replace the layer's portalItem's url with the proxy url too, otherwise anonymous viewers get a sign-in prompt.
                    if (layer.portalItem) {
                        layer.portalItem.when(() => {
                            // layer.portalItem exists, see above. Not sure why typescript thinks it could be undefined here.
                            layer.portalItem.url = upgradeToHttps(proxy.proxyUrl);
                        });
                    }
                    // also add a request interceptor in case we missed any requests to the original url, or the jsapi team adds new requests in the future.
                    config.request?.interceptors?.push({
                        // this interceptor only applies to requests made to this proxy's sourceUrl (the layer's original url).
                        urls: proxy.sourceUrl,
                        before: (params) => {
                            // change requests from the original url to the proxy url
                            if (params.url && params.url === proxy.sourceUrl) {
                                params.url = upgradeToHttps(proxy.proxyUrl);
                            }
                        },
                    });
                }
            });
        });
    }
    return map;
}

const mapCardCss = ":host{display:block;--calcite-label-margin-bottom:0;--calcite-block-padding:0}.map-height{height:calc(100% - 53px)}.height-full{height:100%}.height-49-px{height:49px}.box-shadow{box-shadow:none !important}.visibility-hidden-1{visibility:hidden;height:1px;}.display-none{display:none}.display-block{display:block}";
const MapCardStyle0 = mapCardCss;

const MapCard = /*@__PURE__*/ proxyCustomElement(class MapCard extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.mapChanged = createEvent(this, "mapChanged", 7);
        this.beforeMapChanged = createEvent(this, "beforeMapChanged", 7);
        this.toggleFilter = createEvent(this, "toggleFilter", 7);
        this.clearSelection = createEvent(this, "clearSelection", 7);
        this.appLayout = undefined;
        this.appProxies = undefined;
        this.defaultWebmapId = "";
        this.defaultLayerId = undefined;
        this.enableHome = undefined;
        this.enableLegend = undefined;
        this.enableFloorFilter = undefined;
        this.enableFullscreen = undefined;
        this.enableShare = false;
        this.enableSingleExpand = true;
        this.enableSearch = undefined;
        this.enableBasemap = undefined;
        this.basemapConfig = undefined;
        this.hidden = undefined;
        this.homeZoomIndex = 3;
        this.homeZoomPosition = "top-left";
        this.homeZoomToolsSize = "m";
        this.locale = undefined;
        this.mapInfos = [];
        this.mapWidgetsIndex = 0;
        this.mapWidgetsPosition = "top-right";
        this.mapWidgetsSize = "m";
        this.mapView = undefined;
        this.stackTools = true;
        this.theme = undefined;
        this.toolOrder = undefined;
        this.isMapLayout = undefined;
        this.shareIncludeEmbed = undefined;
        this.shareIncludeSocial = undefined;
        this.selectedFeaturesIds = undefined;
        this.selectedLayer = undefined;
        this.zoomToScale = undefined;
        this.onlyShowUpdatableLayers = undefined;
        this.isMobile = undefined;
        this.mapInfo = undefined;
        this._translations = undefined;
        this._searchConfiguration = undefined;
        this._webMapInfo = undefined;
        this._showHideOpen = false;
        this._toolInfos = undefined;
        this._controlsThatFit = undefined;
    }
    get el() { return this; }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * esri/config: https://developers.arcgis.com/javascript/latest/api-reference/esri-config.html
     */
    esriConfig;
    /**
     * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
     */
    Home;
    /**
     * esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
     */
    MapView;
    /**
     * esri/WebMap: https://developers.arcgis.com/javascript/latest/api-reference/esri-WebMap.html
     */
    WebMap;
    /**
     * boolean: When true the default map provided via url params has been loaded and should no longer override other maps
     */
    _defaultWebmapHonored = false;
    /**
     * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
     */
    _homeWidget;
    /**
     * string: the id of map currently displayed
     */
    _loadedId = "";
    /**
     * HTMLDivElement: the container div for the map
     */
    _mapDiv;
    /**
     * HTMLMapPickerElement: map layer picker element
     */
    _mapPicker;
    /**
     * HTMLMapToolsElement: the container div for the map tools
     */
    _mapTools;
    /**
     * HTMLCalciteDropdownElement: Dropdown the will support overflow tools that won't fit in the current display
     */
    _moreDropdown;
    /**
     * boolean: When true the show/hide fields list is forced open
     */
    _mapListExpanded = false;
    /**
     * boolean: When true an indicator will be shown on the action
     */
    _filterActive = false;
    /**
     * string: The current layers definition expression
     */
    _definitionExpression;
    /**
     * HTMLMapLayerPickerElement: The Map layer picker refrence element
     */
    _mapLayerPicker;
    /**
     * HTMLInstantAppsSocialShareElement: Element to support app sharing to social media
     */
    _shareNode;
    /**
     * HTMLCalciteDropdownElement: Dropdown the will support show/hide of table columns
     */
    _showHideDropdown;
    /**
     * HTMLDivElement: The toolbars containing node
     */
    _toolbar;
    /**
     * any: Timeout used to limit redundancy for toolbar resizing
     */
    _timeout;
    /**
     * IToolSizeInfo[]: Id and Width for the current tools
     */
    _toolbarSizeInfos;
    /**
     * IToolSizeInfo[]: The default list of tool size info for tools that should display outside of the dropdown
     */
    _defaultVisibleToolSizeInfos;
    /**
     * boolean: When true the observer has been set and we don't need to set it again
     */
    _observerSet = false;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * watch for changes in layer view and verify if it has editing enabled
     */
    async selectedLayerWatchHandler() {
        await this.selectedLayer?.when(async () => {
            this._definitionExpression = this.selectedLayer.definitionExpression;
        });
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Reset the filter
     */
    async resetFilter() {
        this._filterActive = false;
    }
    /**
     * updates the filter
     */
    async updateFilterState(active) {
        this._filterActive = active;
    }
    /**
     * updates the layer in map layer picker
     */
    async updateLayer() {
        void this._mapLayerPicker.updateLayer();
    }
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Emitted when a new map is loaded
     */
    mapChanged;
    /**
     * Emitted before a new map is loaded
     */
    beforeMapChanged;
    /**
     * Emitted on demand when filter action is clicked
     */
    toggleFilter;
    /**
     * Emitted on demand when clear selection button is clicked
     */
    clearSelection;
    /**
     * Listen for changes to map info and load the appropriate map
     */
    async mapInfoChange(evt) {
        await this._loadMap(evt.detail);
    }
    /**
     * Listen for change when mapview doesn't contain any layer
     */
    noLayersFound() {
        this.selectedLayer = undefined;
        this.selectedFeaturesIds = [];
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
        await this._getTranslations();
        await this._initModules();
    }
    /**
     * Renders the component.
     */
    render() {
        const mapContainerClass = this.isMapLayout ? "display-flex height-49-px" : "";
        const mapClass = this.hidden ? "visibility-hidden-1" : "";
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        const mapHeightClass = this.mapInfos?.length > 1 || this.isMapLayout ? "map-height" : "height-full";
        const progressClass = this.isMapLayout ? "" : "display-none";
        return (h(Host, { key: '48a235fd20e424394db7fd6634497bca73dfaf7f' }, h("div", { key: 'ec7327b709d1960ddd240644c8ad9a85784b9918', class: `${mapContainerClass} width-full`, ref: (el) => this._toolbar = el }, this._getActionBar()), h("calcite-progress", { key: '7452b2a06aaca40b296da139c280a8800513eeb2', class: progressClass, value: 0 }), h("div", { key: '0b7d1289d7f0229094f833fbb59c95554aaa426a', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) }), h("map-tools", { key: '0cd613615ee916e6445b1a090b3b5d24474aa3ab', basemapConfig: this.basemapConfig, class: `box-shadow ${themeClass}`, enableBasemap: this.enableBasemap, enableFloorFilter: this.enableFloorFilter, enableFullscreen: this.enableFullscreen, enableHome: this.enableHome, enableLegend: this.enableLegend, enableSearch: this.enableSearch, enableSingleExpand: this.enableSingleExpand, homeZoomToolsSize: this.homeZoomToolsSize, locale: this.locale, mapView: this.mapView, mapWidgetsSize: this.mapWidgetsSize, position: this.mapWidgetsPosition, ref: (el) => this._mapTools = el, searchConfiguration: this._searchConfiguration, stackTools: this.stackTools, toolOrder: this.toolOrder })));
    }
    /**
     * Called once after the component is loaded
     */
    async componentDidLoad() {
        if (!this.isMobile && !this._observerSet) {
            this._observerSet = true;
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
        const [WebMap, MapView, Home, esriConfig] = await loadModules([
            "esri/WebMap",
            "esri/views/MapView",
            "esri/widgets/Home",
            "esri/config"
        ]);
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.Home = Home;
        this.esriConfig = esriConfig;
    }
    /**
     * Load the webmap for the provided webMapInfo
     *
     * @param webMapInfo the webmap id and name to load
     */
    async _loadMap(webMapInfo) {
        // on the first render use the default webmap id if provided otherwise use the first child of the provided mapInfos
        const loadDefaultMap = !this._defaultWebmapHonored && this.defaultWebmapId;
        const defaultMap = this.mapInfos?.filter(i => i.id === this.defaultWebmapId);
        const mapConfigChanged = JSON.stringify(webMapInfo) !== JSON.stringify(this._webMapInfo);
        this._webMapInfo = loadDefaultMap && defaultMap ? defaultMap[0] :
            !webMapInfo?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : webMapInfo;
        const id = this._webMapInfo.id;
        const isDefaultMap = loadDefaultMap && webMapInfo?.id === this.defaultWebmapId;
        if ((this._loadedId !== id && !loadDefaultMap) || isDefaultMap) {
            const webMap = new this.WebMap({
                portalItem: { id }
            });
            if (this.appProxies) {
                await webMap.load();
                await joinAppProxies(webMap, this.esriConfig, this.appProxies);
            }
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            this._loadedId = id;
            this._searchConfiguration = this._webMapInfo.searchConfiguration;
            this.beforeMapChanged.emit();
            await this.mapView.when(() => {
                //this._initHome();
                this.mapView.ui.add(this._mapTools, { position: this.mapWidgetsPosition, index: this.mapWidgetsIndex });
                this._defaultWebmapHonored = isDefaultMap ? true : this._defaultWebmapHonored;
                this.mapChanged.emit({
                    id: id,
                    mapView: this.mapView
                });
            });
        }
        else if (loadDefaultMap) {
            this._defaultWebmapHonored = true;
            void this._mapPicker.setMapByID(id);
        }
        else if (mapConfigChanged) {
            // Map is the same so no need to reload but we need to update for any changes from the config
            this._searchConfiguration = this._webMapInfo.searchConfiguration;
            this.beforeMapChanged.emit();
            this.mapChanged.emit({
                id: id,
                mapView: this.mapView
            });
        }
        //this._updateShareUrl();
    }
    /**
     * Gets a row of controls that can be used for various interactions with the table
     *
     * @returns The dom node that contains the controls
     * @protected
     */
    _getActionBar() {
        const mapPickerClass = this.mapInfos?.length > 1 ? "" : "display-none";
        const containerClass = this.isMapLayout ? "display-flex" : "display-block";
        return (h("calcite-action-bar", { class: containerClass, expandDisabled: true, expanded: true, id: "bar", layout: "horizontal" }, h("map-picker", { class: mapPickerClass, isMapLayout: this.isMapLayout, locale: this.locale, mapInfos: this.mapInfos, ref: (el) => this._mapPicker = el })));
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
        "selectedLayer": ["selectedLayerWatchHandler"]
    }; }
    static get style() { return MapCardStyle0; }
}, [0, "map-card", {
        "appLayout": [1, "app-layout"],
        "appProxies": [8, "app-proxies"],
        "defaultWebmapId": [1, "default-webmap-id"],
        "defaultLayerId": [1, "default-layer-id"],
        "enableHome": [4, "enable-home"],
        "enableLegend": [4, "enable-legend"],
        "enableFloorFilter": [4, "enable-floor-filter"],
        "enableFullscreen": [4, "enable-fullscreen"],
        "enableShare": [4, "enable-share"],
        "enableSingleExpand": [4, "enable-single-expand"],
        "enableSearch": [4, "enable-search"],
        "enableBasemap": [4, "enable-basemap"],
        "basemapConfig": [16],
        "hidden": [4],
        "homeZoomIndex": [2, "home-zoom-index"],
        "homeZoomPosition": [1, "home-zoom-position"],
        "homeZoomToolsSize": [1, "home-zoom-tools-size"],
        "locale": [1],
        "mapInfos": [16],
        "mapWidgetsIndex": [2, "map-widgets-index"],
        "mapWidgetsPosition": [1, "map-widgets-position"],
        "mapWidgetsSize": [1, "map-widgets-size"],
        "mapView": [16],
        "stackTools": [4, "stack-tools"],
        "theme": [1],
        "toolOrder": [16],
        "isMapLayout": [4, "is-map-layout"],
        "shareIncludeEmbed": [4, "share-include-embed"],
        "shareIncludeSocial": [4, "share-include-social"],
        "selectedFeaturesIds": [16],
        "selectedLayer": [16],
        "zoomToScale": [2, "zoom-to-scale"],
        "onlyShowUpdatableLayers": [4, "only-show-updatable-layers"],
        "isMobile": [4, "is-mobile"],
        "mapInfo": [16],
        "_translations": [32],
        "_searchConfiguration": [32],
        "_webMapInfo": [32],
        "_showHideOpen": [32],
        "_toolInfos": [32],
        "_controlsThatFit": [32],
        "resetFilter": [64],
        "updateFilterState": [64],
        "updateLayer": [64]
    }, [[8, "mapInfoChange", "mapInfoChange"], [8, "noLayersFound", "noLayersFound"]], {
        "selectedLayer": ["selectedLayerWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["map-card", "basemap-gallery", "calcite-action", "calcite-action-bar", "calcite-action-group", "calcite-action-menu", "calcite-button", "calcite-filter", "calcite-handle", "calcite-icon", "calcite-input", "calcite-list", "calcite-list-item", "calcite-loader", "calcite-popover", "calcite-progress", "calcite-scrim", "calcite-stack", "calcite-tooltip", "floor-filter", "map-fullscreen", "map-legend", "map-picker", "map-search", "map-tools"];
    components.forEach(tagName => { switch (tagName) {
        case "map-card":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, MapCard);
            }
            break;
        case "basemap-gallery":
            if (!customElements.get(tagName)) {
                defineCustomElement$o();
            }
            break;
        case "calcite-action":
            if (!customElements.get(tagName)) {
                defineCustomElement$n();
            }
            break;
        case "calcite-action-bar":
            if (!customElements.get(tagName)) {
                defineCustomElement$m();
            }
            break;
        case "calcite-action-group":
            if (!customElements.get(tagName)) {
                defineCustomElement$l();
            }
            break;
        case "calcite-action-menu":
            if (!customElements.get(tagName)) {
                defineCustomElement$k();
            }
            break;
        case "calcite-button":
            if (!customElements.get(tagName)) {
                defineCustomElement$j();
            }
            break;
        case "calcite-filter":
            if (!customElements.get(tagName)) {
                defineCustomElement$i();
            }
            break;
        case "calcite-handle":
            if (!customElements.get(tagName)) {
                defineCustomElement$h();
            }
            break;
        case "calcite-icon":
            if (!customElements.get(tagName)) {
                defineCustomElement$g();
            }
            break;
        case "calcite-input":
            if (!customElements.get(tagName)) {
                defineCustomElement$f();
            }
            break;
        case "calcite-list":
            if (!customElements.get(tagName)) {
                defineCustomElement$e();
            }
            break;
        case "calcite-list-item":
            if (!customElements.get(tagName)) {
                defineCustomElement$d();
            }
            break;
        case "calcite-loader":
            if (!customElements.get(tagName)) {
                defineCustomElement$c();
            }
            break;
        case "calcite-popover":
            if (!customElements.get(tagName)) {
                defineCustomElement$b();
            }
            break;
        case "calcite-progress":
            if (!customElements.get(tagName)) {
                defineCustomElement$a();
            }
            break;
        case "calcite-scrim":
            if (!customElements.get(tagName)) {
                defineCustomElement$9();
            }
            break;
        case "calcite-stack":
            if (!customElements.get(tagName)) {
                defineCustomElement$8();
            }
            break;
        case "calcite-tooltip":
            if (!customElements.get(tagName)) {
                defineCustomElement$7();
            }
            break;
        case "floor-filter":
            if (!customElements.get(tagName)) {
                defineCustomElement$6();
            }
            break;
        case "map-fullscreen":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "map-legend":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "map-picker":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "map-search":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
        case "map-tools":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}
defineCustomElement();

export { MapCard as M, defineCustomElement as d };
