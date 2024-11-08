/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host, Fragment } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { E as ELayoutMode, g as getLayerOrTable } from './mapViewUtils.js';
import { l as loadModules } from './loadModules.js';
import { d as defineCustomElement$7 } from './card-manager2.js';
import { d as defineCustomElement$6 } from './edit-card2.js';
import { d as defineCustomElement$5 } from './info-card2.js';
import { d as defineCustomElement$4 } from './map-card2.js';
import { d as defineCustomElement$3 } from './map-layer-picker2.js';
import { d as defineCustomElement$2 } from './map-picker2.js';

const crowdsourceManagerCss = ":host{display:block;--calcite-label-margin-bottom:0px;--solutions-theme-foreground-color:var(--calcite-color-foreground-1)}.padding-1-2{padding:0.5rem}.display-flex{display:flex}.width-full{width:100%}.width-1-2{position:relative;width:50%}.width-1-3{position:relative;width:33.33%}.width-2-3{position:relative;width:66.66%}.width-0{width:0}.height-full{height:100%}.height-1-2{position:relative;height:50%}.height-0{height:0}.toggle-node{width:51px;height:51px}.overflow-hidden{overflow:hidden}.flex-column{flex-direction:column}.border{border:1px solid var(--calcite-color-border-3)}.border-bottom{border-bottom:1px solid var(--calcite-color-border-3)}.border-right{border-right:2px solid var(--calcite-color-border-3)}.border-sides{border-left:1px solid var(--calcite-color-border-3);border-right:1px solid var(--calcite-color-border-3)}.position-relative{position:relative}.position-absolute{position:absolute}.position-sticky{position:sticky}.height-50{height:50%}.top-51{top:51px}.adjusted-height-50{height:calc(50% - 25px)}.adjusted-height-100{height:calc(100% - 50px)}.adjusted-height-100-51{height:calc(100% - 51px)}.display-none{display:none !important}.adjusted-height-50_25{height:calc(50% + 25px)}.position-absolute-53{position:absolute;top:53px}.display-grid{display:grid}.height-50-px{height:50px}.padding-inline-start-75{padding-inline-start:0.75rem}.align-items-center{align-items:center}.esri-floor-filter__close-levels-button{width:40px !important;height:40px !important}.esri-floor-filter__level-button{width:40px !important;height:40px !important}.esri-floor-filter__browse-button{width:40px !important;height:40px !important}.position-absolute-50{position:absolute;top:50px;bottom:0px;left:0px;right:0px}.position-absolute-0{position:absolute;top:0px;bottom:0px;left:0px;right:0px}.visibility-hidden{visibility:hidden;height:0px}.position-fixed{position:fixed}.border-width-0{border-width:0px}.border-bottom-width-0{border-bottom-width:0px}.floating-container{position:fixed;width:100px;height:10px;bottom:0;right:0;margin:100px 0px}.floating-container .floating-button{box-shadow:0 10px 25px rgb(92 93 94 / 60%);transform:translatey(5px);transition:all 0.3s}.z-index-0{z-index:0 !important}";
const CrowdsourceManagerStyle0 = crowdsourceManagerCss;

const CrowdsourceManager$1 = /*@__PURE__*/ proxyCustomElement(class CrowdsourceManager extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.showIntroductionWindow = createEvent(this, "showIntroductionWindow", 7);
        this.showCoverPage = createEvent(this, "showCoverPage", 7);
        this.featureSelectionChange = createEvent(this, "featureSelectionChange", 7);
        this.appLayout = undefined;
        this.appProxies = undefined;
        this.basemapConfig = undefined;
        this.coverPageEnabled = undefined;
        this.customInfoText = undefined;
        this.defaultAppLayout = undefined;
        this.defaultCenter = "";
        this.defaultGlobalId = "";
        this.defaultLayer = "";
        this.defaultLevel = "";
        this.defaultOid = "";
        this.defaultWebmap = "";
        this.introductionWindowEnabled = false;
        this.enableAutoRefresh = false;
        this.enableBasemap = true;
        this.enableColumnReorder = true;
        this.enableCSV = true;
        this.enableFloorFilter = true;
        this.enableFullscreen = true;
        this.enableHome = true;
        this.enableLegend = true;
        this.enableSearch = true;
        this.enableShare = false;
        this.enableZoom = true;
        this.locale = undefined;
        this.mapInfos = [];
        this.onlyShowUpdatableLayers = true;
        this.popupHeaderColor = undefined;
        this.popupHeaderHoverColor = undefined;
        this.popupHeaderHoverTextColor = undefined;
        this.popupHeaderTextColor = undefined;
        this.searchConfiguration = undefined;
        this.shareIncludeEmbed = undefined;
        this.shareIncludeSocial = undefined;
        this.showNewestFirst = true;
        this.theme = "light";
        this.zoomAndScrollToSelected = false;
        this.zoomToScale = undefined;
        this._enableCreateFeatures = true;
        this._hideFooter = false;
        this._hideTable = false;
        this._isMobile = false;
        this._isPortraitMobile = false;
        this._translations = undefined;
        this._layer = undefined;
        this._layoutMode = ELayoutMode.GRID;
        this._mapInfo = undefined;
        this._mapView = undefined;
        this._panelOpen = true;
        this._numSelected = 0;
        this._filterOpen = false;
        this._showInformationHeader = true;
        this._layerIds = undefined;
        this.selectedIds = [];
    }
    get el() { return this; }
    async _initModules() {
        const [reactiveUtils] = await loadModules([
            "esri/core/reactiveUtils"
        ]);
        this.reactiveUtils = reactiveUtils;
    }
    _defaultAppLayoutHonored = false;
    _defaultCenterHonored = false;
    _defaultLevelHonored = false;
    _mapChange;
    _resizeObserver;
    _shouldSetMapView = false;
    _layerExpressions;
    _filterList;
    _mapCard;
    _isMapViewOnLoad = false;
    appLayoutWatchHandler(newAppLayout, oldAppLayout) {
        if (newAppLayout !== oldAppLayout) {
            this._setActiveLayout(newAppLayout);
            // update the layer if table selected while switching to map view
            if (this.appLayout === "mapView" && this._layer?.isTable) {
                void this._mapCard.updateLayer();
            }
            if (this._isMapViewOnLoad) {
                this._isMapViewOnLoad = false;
            }
        }
    }
    enableZoomWatchHandler() {
        this._initMapZoom();
    }
    async localeWatchHandler() {
        // to support url param and language switcher
        this.el.lang = this.locale;
        await this._getTranslations();
    }
    showIntroductionWindow;
    showCoverPage;
    async _featureSelectionChange(evt) {
        this._numSelected = evt.detail?.length;
    }
    featureSelectionChange;
    async popupClosed() {
        if (this._isPortraitMobile) {
            this.showHideMapPopupAndTable(false);
        }
    }
    async layoutChanged(evt) {
        this._layoutMode = evt.detail;
    }
    async mapChanged(evt) {
        this._mapChange = evt.detail;
        await this._mapChange.mapView.when(async () => {
            await this._setMapView();
        });
    }
    async layerSelectionChange(evt) {
        const id = evt.detail[0];
        const layer = await getLayerOrTable(this._mapView, id);
        layer && await layer.when(() => {
            // on render if no layer is present and only one table is present in map and app is in map view layer then change it to split layout
            if (this._layerIds.length === 0 && this.appLayout === 'mapView' && layer.isTable) {
                this.appLayout = "splitView";
            }
            this._layer = layer;
            this._initLayerExpressions();
        });
    }
    async idsFound(evt) {
        this._layerIds = evt.detail.layerIds;
    }
    async componentWillLoad() {
        await this._getTranslations();
        await this._initModules();
        this._resizeObserver = new ResizeObserver(() => this._onResize());
    }
    render() {
        // only avoid border when we have a header color that is not white
        const borderClass = this.popupHeaderColor && this.popupHeaderColor !== "#FFFFFF" ? "border-width-0" : "";
        return (h(Host, { key: '9e03ede872715797eb68db44960d6e82b967e0e1' }, h("calcite-shell", { key: '232a5554decbf76ba6a5de2db757c74800fc1ad2', class: "position-relative" }, h("calcite-panel", { key: 'd431e1bb0298aed7874d8574dceb68428c264364', class: `width-full height-full ${borderClass}`, loading: false }, this._getBody(this._layoutMode, this._panelOpen, this._hideTable)), this._getFooter())));
    }
    async componentDidRender() {
        if (this._shouldSetMapView) {
            this._shouldSetMapView = false;
            if (this._mapChange) {
                await this._setMapView();
            }
        }
    }
    async componentDidLoad() {
        this._resizeObserver.observe(this.el);
        if (!this._defaultAppLayoutHonored && this.defaultAppLayout) {
            this._defaultAppLayoutHonored = true;
            this.appLayout = this.defaultAppLayout;
        }
        else if (!this.appLayout) {
            this.appLayout = 'splitView';
        }
        this._isMapViewOnLoad = this.appLayout === 'mapView';
        this._setActiveLayout(this.appLayout);
    }
    _getFooter() {
        const hasSelectedFeatures = this._numSelected > 0;
        return this._isPortraitMobile && hasSelectedFeatures && !this._hideFooter ? (h("div", { class: `width-100`, slot: "footer" }, h("div", { class: "display-flex padding-1-2" }, h("calcite-button", { appearance: "solid", id: "solutions-show", onClick: () => this.showHideMapPopupAndTable(true), width: "full" }, this._translations.view.replace("{{n}}", this._numSelected.toString()))))) : undefined;
    }
    _setActiveLayout(appLayout) {
        //When going to splitView layout the panel should be open
        if (appLayout === 'splitView' && !this._panelOpen) {
            this._toggleLayout();
        }
        //Move the map node based on the selected layout
        //for mapView layout show map in full view and or all other layout show in the card view
        //for tableView the map will be hidden using css
        if (appLayout === 'mapView') {
            this._showMapInFullView();
        }
        else {
            this._showMapInCardView();
        }
    }
    _getDividerIcon(layoutMode, panelOpen) {
        let icon = "";
        switch (layoutMode) {
            case ELayoutMode.HORIZONTAL:
                icon = (panelOpen ? "chevrons-up" : "chevrons-down");
                break;
            case ELayoutMode.VERTICAL:
                icon = (panelOpen ? "chevrons-left" : "chevrons-right");
                break;
            case ELayoutMode.GRID:
                icon = (panelOpen ? "chevrons-left" : "chevrons-right");
                break;
        }
        return icon;
    }
    _getMapSizeClass(layoutMode, panelOpen, hideTable) {
        let sizeClass = "";
        switch (layoutMode) {
            case ELayoutMode.HORIZONTAL:
                sizeClass = `${panelOpen && !hideTable ? "height-1-2 display-grid" : panelOpen && hideTable ? "height-full" : "height-0"} width-full position-relative`;
                break;
            case ELayoutMode.GRID:
                sizeClass = `height-full position-relative ${panelOpen ? "width-1-3" : "width-0"}`;
                break;
            case ELayoutMode.VERTICAL:
                sizeClass = `height-full position-relative ${panelOpen ? "width-1-2" : "width-0"}`;
                break;
        }
        return sizeClass;
    }
    _getTableSizeClass(layoutMode, panelOpen) {
        let sizeClass = "";
        switch (layoutMode) {
            case ELayoutMode.HORIZONTAL:
                sizeClass = `${panelOpen ? "height-1-2" : "height-full"} width-full display-flex flex-column`;
                break;
            case ELayoutMode.GRID:
                sizeClass = `${panelOpen ? "width-2-3" : "width-full"} height-full display-flex`;
                break;
            case ELayoutMode.VERTICAL:
                sizeClass = `${panelOpen ? "width-1-2" : "width-full"} height-full display-flex`;
                break;
        }
        return sizeClass;
    }
    _getBody(layoutMode, panelOpen, hideTable) {
        console.log("getBody");
        const contentClass = layoutMode === ELayoutMode.HORIZONTAL ? "" : "display-flex";
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        return (h("calcite-panel", { class: "width-full height-full position-absolute" }, h("div", { class: `width-full height-full overflow-hidden ${contentClass}` }, this._getMapAndCard(layoutMode, panelOpen, hideTable), this._getTable(layoutMode, panelOpen, hideTable)), this.coverPageEnabled &&
            h("div", { class: "floating-container", onClick: this.coverPageButtonClick.bind(this) }, h("calcite-button", { appearance: "solid", class: `floating-button ${themeClass}`, "icon-start": "content-minimal", kind: "neutral", label: "", round: true, scale: "l", "split-child": "primary", width: "auto" })), this.introductionWindowEnabled &&
            h("div", { class: "floating-container", onClick: this.infoButtonClick.bind(this) }, h("calcite-button", { appearance: "solid", class: `floating-button ${themeClass}`, "icon-start": "information-letter", kind: "neutral", label: "", round: true, scale: "l", "split-child": "primary", width: "auto" }))));
    }
    infoButtonClick() {
        this.showIntroductionWindow.emit();
    }
    coverPageButtonClick() {
        this.showCoverPage.emit();
    }
    _getMapAndCard(layoutMode, panelOpen, hideTable) {
        const mapSizeClass = this._getMapSizeClass(layoutMode, panelOpen, hideTable);
        const borderRight = !this._isPortraitMobile && this._isMobile ? "border-right" : "";
        return (h("div", { class: `${mapSizeClass} overflow-hidden ${borderRight}` }, this._getMapNode(panelOpen), this._getPopupExpandNode()));
    }
    _getMapNode(panelOpen) {
        const isMapLayout = this.appLayout === 'mapView';
        const isTableLayout = this.appLayout === 'tableView';
        const mapContainerClass = (isMapLayout || isTableLayout) ? "position-absolute-0" : this._layoutMode === ELayoutMode.HORIZONTAL && (!this._isPortraitMobile || panelOpen) ? "" : "adjusted-height-50";
        const hasMapAndLayer = this.defaultWebmap && this.defaultLayer;
        return (h("div", { class: `${mapContainerClass} overflow-hidden`, id: "card-mapView" }, h("map-card", { appProxies: this.appProxies, class: "width-full", defaultLayerId: hasMapAndLayer ? this.defaultLayer : "", defaultWebmapId: this.defaultWebmap, hidden: !this._isPortraitMobile && isTableLayout, mapInfo: this._mapInfo, mapInfos: this.mapInfos?.filter(mapInfo => mapInfo.visible !== false), mapWidgetsIndex: 0, onlyShowUpdatableLayers: this.onlyShowUpdatableLayers, ref: (el) => this._mapCard = el, selectedFeaturesIds: this?.selectedIds, selectedLayer: this._layer })));
    }
    _getPopupExpandNode() {
        const popupNodeClass = this._isMobile ? "height-full" : "height-full position-relative z-index-0";
        const headerClass = this._isPortraitMobile && this._showInformationHeader ? "display-none height-0" : "";
        const headerTheme = this.popupHeaderColor ? "" : !this._isPortraitMobile ? "calcite-mode-dark" : "calcite-mode-light";
        const containerClass = this._isPortraitMobile && this._hideTable ? "position-absolute-0 width-full height-full" : this._isPortraitMobile ? "display-none height-0" : "";
        const tableViewClass = this.mapInfos?.length > 1 && this.appLayout === "tableView" ? "position-relative top-51" : "";
        // position-sticky added to avoid an issue where this dialog would overlap the delete message modal in some small screens
        return (h("div", { class: `${headerTheme} ${popupNodeClass} ${containerClass} ${tableViewClass} position-sticky`, style: {
                '--calcite-color-foreground-1': this.popupHeaderColor, /* background color that will be displayed on the popup header */
                '--calcite-color-foreground-2': this.popupHeaderHoverColor, /* background color that will be displayed on button when hovered */
                '--calcite-color-text-3': this.popupHeaderTextColor, /* font color that will be displayed on button */
                '--calcite-color-text-2': this.popupHeaderTextColor, /* font color that will be displayed on popup header text*/
            } }, h("calcite-panel", null, (!this._isPortraitMobile && this._showInformationHeader) || (this._numSelected > 0 && !this._isPortraitMobile) ? (h("div", { class: `display-flex align-items-center ${headerClass}`, slot: "header-content" }, h("calcite-icon", { icon: "information", scale: "s" }), h("div", { class: "padding-inline-start-75" }, this._translations.information))) : h("div", null), this._getCardNode())));
    }
    _getCardNode() {
        console.log("_getCardNode");
        const isMapLayout = this.appLayout === 'mapView';
        const isTableLayout = this.appLayout === 'tableView';
        const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isMapLayout || isTableLayout ? "height-full" : (this._numSelected > 0 && !this._isMobile) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : !this._isPortraitMobile ? "height-50" : "height-full";
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        return (h("div", { class: `width-50 height-full ${themeClass}` }, h("card-manager", { class: `${cardManagerHeight} width-full`, customInfoText: this.customInfoText, enableCreateFeatures: this._enableCreateFeatures && !this._isMobile, enableEditGeometry: this?._mapInfo?.enableEditGeometry, isMobile: this._isPortraitMobile, layer: this._layer, locale: this.locale, mapView: this?._mapView, onBackFromCreateWorkFlow: () => {
                this._showInformationHeader = true;
            }, onCreateWorkFlowStarted: () => {
                this.appLayout = this._layer.isTable ? "tableView" : "mapView";
                this._showInformationHeader = false;
            }, selectedFeaturesIds: this.selectedIds, selectingFeatureFromMap: this.appLayout === "mapView", zoomAndScrollToSelected: this.zoomAndScrollToSelected })));
    }
    _getTable(layoutMode, panelOpen, hideTable) {
        const isMapLayout = this.appLayout === 'mapView';
        const tableClass = hideTable && this._isPortraitMobile ? "visibility-hidden" : isMapLayout ? "display-none" : "";
        const mapClass = isMapLayout ? "height-full width-full z-index-0" : "display-none";
        const tableSizeClass = this._getTableSizeClass(layoutMode, panelOpen);
        const toggleLayout = layoutMode === ELayoutMode.HORIZONTAL ? "horizontal" : "vertical";
        const toggleSlot = layoutMode === ELayoutMode.HORIZONTAL ? "header" : "panel-start";
        return (h("calcite-shell", { class: `${tableSizeClass} border-bottom` }, !this._isMobile ? (h("calcite-action-bar", { class: "border-sides", expandDisabled: true, layout: toggleLayout, slot: toggleSlot }, this.getActions(layoutMode, panelOpen))) : undefined, h("div", { class: `width-full height-full position-relative z-index-0 ${tableClass}` }), h("div", { class: mapClass, id: "full-map-view" })));
    }
    getActions(layoutMode, panelOpen) {
        const icon = this._getDividerIcon(layoutMode, panelOpen);
        const tooltip = panelOpen ? this._translations.close : this._translations.open;
        const id = "toggle-layout";
        return (h(Fragment, null, h("calcite-action", { active: this.appLayout === 'splitView', class: "toggle-node", icon: "browser", id: "browser-action", onClick: () => { this.appLayout = "splitView"; }, text: "" }), h("calcite-tooltip", { placement: "right", "reference-element": "browser-action" }, h("span", null, this._translations.splitView)), h("calcite-action", { active: this.appLayout === 'tableView', class: "toggle-node", icon: "dock-left", id: "dock-left-action", onClick: () => { this.appLayout = "tableView"; }, text: "" }), h("calcite-tooltip", { placement: "right", "reference-element": "dock-left-action" }, h("span", null, this._translations.tableView)), h("calcite-action", { active: this.appLayout === 'mapView', class: "toggle-node", disabled: this._layerIds?.length === 0, icon: "browser-map", id: "browser-map-action", onClick: () => { this.appLayout = "mapView"; }, text: "" }), h("calcite-tooltip", { placement: "right", "reference-element": "browser-map-action" }, h("span", null, this._translations.mapView)), h("calcite-action", { class: "toggle-node", icon: icon, id: id, onClick: () => this._toggleLayout(), slot: "actions-end", text: "" }), h("calcite-tooltip", { placement: "bottom", "reference-element": id }, h("span", null, tooltip))));
    }
    _initLayerExpressions() {
        const layerExpressions = this._mapInfo?.filterConfig?.layerExpressions;
        this._layerExpressions = layerExpressions ? layerExpressions.filter((exp) => exp.id === this._layer?.id) : [];
        this._filterList.layerExpressions = this._layerExpressions;
        this._layerExpressions.filter(lyrExp => {
            return lyrExp.expressions.filter(exp => exp.active).length > 0;
        }).length > 0;
    }
    _onResize() {
        const isMobile = this.el.offsetWidth < 1024;
        const forceOpen = !this._isMobile && isMobile;
        this._isMobile = isMobile;
        if (forceOpen) {
            this._panelOpen = true;
        }
        if (this._isMobile) {
            this.showHideMapPopupAndTable(!this._isMobile);
            this._isPortraitMobile = !!window.matchMedia("(orientation: portrait)").matches;
            this.appLayout = "splitView";
        }
        else {
            this._isPortraitMobile = false;
        }
        this._layoutMode = this._isPortraitMobile ? ELayoutMode.HORIZONTAL : ELayoutMode.GRID;
    }
    _toggleLayout() {
        this._panelOpen = !this._panelOpen;
    }
    _showMapInCardView() {
        if (this.appLayout !== "mapView") {
            const fullMapView = document.getElementById('full-map-view')?.childNodes[0];
            const splitMapClass = document.getElementById('card-mapView');
            if (fullMapView) {
                splitMapClass.appendChild(fullMapView);
            }
        }
    }
    _showMapInFullView() {
        const splitMap = document.getElementById('card-mapView')?.childNodes[0];
        const fullMapViewClass = document.getElementById('full-map-view');
        if (splitMap) {
            fullMapViewClass.appendChild(splitMap);
        }
    }
    showHideMapPopupAndTable(show) {
        this._hideTable = show;
        this._hideFooter = show;
    }
    _getMapInfo(id) {
        let mapInfo;
        this.mapInfos.some(mi => {
            if (mi.id === id) {
                mapInfo = mi;
                return true;
            }
        });
        return { ...mapInfo };
    }
    reactiveUtils;
    async _setMapView() {
        this._mapInfo = this._getMapInfo(this._mapChange.id);
        this._enableCreateFeatures = this._mapInfo.enableCreateFeatures;
        this._mapView = this._mapChange.mapView;
        this._initMapZoom();
        this._mapView.popupEnabled = true;
        const center = !this.defaultCenter || this._defaultCenterHonored ?
            undefined : this.defaultCenter?.split(";").map(v => parseFloat(v));
        const zoom = !this.defaultLevel || this._defaultLevelHonored ?
            undefined : parseInt(this.defaultLevel, 10);
        if (center && zoom) {
            await this._mapView.goTo({
                center,
                zoom
            });
            this._defaultCenterHonored = true;
            this._defaultLevelHonored = true;
        }
        await this._mapView.when(() => {
            this.reactiveUtils.watch(() => this._mapView.popup?.visible, (open) => {
                setTimeout(() => {
                    this.selectedIds = open ? [this._mapView.popup.selectedFeature?.getObjectId()] : [];
                    this.featureSelectionChange.emit(this.selectedIds);
                }, 500);
            });
        });
    }
    _initMapZoom() {
        if (!this.enableZoom) {
            this._mapView.ui.remove("zoom");
        }
        else if (this.enableZoom) {
            this._mapView.ui.add({
                component: "zoom",
                position: "top-left",
                index: 0
            });
        }
    }
    async _getTranslations() {
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    static get watchers() { return {
        "appLayout": ["appLayoutWatchHandler"],
        "enableZoom": ["enableZoomWatchHandler"],
        "locale": ["localeWatchHandler"]
    }; }
    static get style() { return CrowdsourceManagerStyle0; }
}, [0, "crowdsource-manager", {
        "appLayout": [1025, "app-layout"],
        "appProxies": [8, "app-proxies"],
        "basemapConfig": [16],
        "coverPageEnabled": [4, "cover-page-enabled"],
        "customInfoText": [1, "custom-info-text"],
        "defaultAppLayout": [1, "default-app-layout"],
        "defaultCenter": [1, "default-center"],
        "defaultGlobalId": [1, "default-global-id"],
        "defaultLayer": [1, "default-layer"],
        "defaultLevel": [1, "default-level"],
        "defaultOid": [1, "default-oid"],
        "defaultWebmap": [1, "default-webmap"],
        "introductionWindowEnabled": [4, "introduction-window-enabled"],
        "enableAutoRefresh": [4, "enable-auto-refresh"],
        "enableBasemap": [4, "enable-basemap"],
        "enableColumnReorder": [4, "enable-column-reorder"],
        "enableCSV": [4, "enable-c-s-v"],
        "enableFloorFilter": [4, "enable-floor-filter"],
        "enableFullscreen": [4, "enable-fullscreen"],
        "enableHome": [4, "enable-home"],
        "enableLegend": [4, "enable-legend"],
        "enableSearch": [4, "enable-search"],
        "enableShare": [4, "enable-share"],
        "enableZoom": [4, "enable-zoom"],
        "locale": [1],
        "mapInfos": [16],
        "onlyShowUpdatableLayers": [4, "only-show-updatable-layers"],
        "popupHeaderColor": [1, "popup-header-color"],
        "popupHeaderHoverColor": [1, "popup-header-hover-color"],
        "popupHeaderHoverTextColor": [1, "popup-header-hover-text-color"],
        "popupHeaderTextColor": [1, "popup-header-text-color"],
        "searchConfiguration": [16],
        "shareIncludeEmbed": [4, "share-include-embed"],
        "shareIncludeSocial": [4, "share-include-social"],
        "showNewestFirst": [4, "show-newest-first"],
        "theme": [1],
        "zoomAndScrollToSelected": [4, "zoom-and-scroll-to-selected"],
        "zoomToScale": [2, "zoom-to-scale"],
        "_enableCreateFeatures": [32],
        "_hideFooter": [32],
        "_hideTable": [32],
        "_isMobile": [32],
        "_isPortraitMobile": [32],
        "_translations": [32],
        "_layer": [32],
        "_layoutMode": [32],
        "_mapInfo": [32],
        "_mapView": [32],
        "_panelOpen": [32],
        "_numSelected": [32],
        "_filterOpen": [32],
        "_showInformationHeader": [32],
        "_layerIds": [32],
        "selectedIds": [32]
    }, [[8, "featureSelectionChange", "_featureSelectionChange"], [8, "popupClosed", "popupClosed"], [8, "layoutChanged", "layoutChanged"], [8, "mapChanged", "mapChanged"], [8, "layerSelectionChange", "layerSelectionChange"], [8, "idsFound", "idsFound"]], {
        "appLayout": ["appLayoutWatchHandler"],
        "enableZoom": ["enableZoomWatchHandler"],
        "locale": ["localeWatchHandler"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["crowdsource-manager", "card-manager", "edit-card", "info-card", "map-card", "map-layer-picker", "map-picker"];
    components.forEach(tagName => { switch (tagName) {
        case "crowdsource-manager":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, CrowdsourceManager$1);
            }
            break;
        case "card-manager":
            if (!customElements.get(tagName)) {
                defineCustomElement$7();
            }
            break;
        case "edit-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$6();
            }
            break;
        case "info-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "map-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "map-layer-picker":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "map-picker":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
    } });
}
defineCustomElement$1();

const CrowdsourceManager = CrowdsourceManager$1;
const defineCustomElement = defineCustomElement$1;

export { CrowdsourceManager, defineCustomElement };
