/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host, Fragment } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { l as loadModules } from './loadModules.js';
import { g as getLayerOrTable, a as getAllLayers, f as getAllTables, c as getFeatureLayerView, h as highlightFeatures, d as getMapLayerHash } from './mapViewUtils.js';
import { q as queryFeaturesByID } from './queryUtils.js';
import { d as defineCustomElement$c } from './create-feature2.js';
import { d as defineCustomElement$b } from './create-related-feature2.js';
import { d as defineCustomElement$a } from './delete-button2.js';
import { d as defineCustomElement$9 } from './delete-dialog2.js';
import { d as defineCustomElement$8 } from './edit-card2.js';
import { d as defineCustomElement$7 } from './feature-details2.js';
import { d as defineCustomElement$6 } from './feature-list2.js';
import { d as defineCustomElement$5 } from './info-card2.js';
import { d as defineCustomElement$4 } from './instant-apps-filter-list2.js';
import { d as defineCustomElement$3 } from './instant-apps-social-share2.js';
import { d as defineCustomElement$2 } from './layer-list2.js';

const crowdsourceReporterCss = ":host{display:block;--calcite-label-margin-bottom:0px;--solutions-theme-foreground-color:var(--calcite-color-foreground-1)}.width-full{width:100% !important}.width-0{width:0}.height-full{height:100% !important}.height-0{height:0}.overflow-hidden{overflow:hidden}.border{border:1px solid var(--calcite-color-border-3)}.notice-msg{padding:10px;width:calc(100% - 20px)}.progress-bar{padding:12px}.footer-top-button{padding-bottom:7px}.footer-button{height:35px}.feature-pagination{background-color:var(--calcite-color-foreground-1) !important;border-block-end:1px solid var(--calcite-color-border-3);display:flex;justify-content:center;padding:5px 0}.pagination-count{color:var(--calcite-color-brand);border-bottom:1px solid var(--calcite-color-brand);font-weight:bold}.report-submitted-msg{position:absolute;z-index:1000}.share-node{display:flex}";
const CrowdsourceReporterStyle0 = crowdsourceReporterCss;

const CrowdsourceReporter$1 = /*@__PURE__*/ proxyCustomElement(class CrowdsourceReporter extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.togglePanel = createEvent(this, "togglePanel", 7);
    }
    get el() { return this; }
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
     * string: Semicolon delimited numbers that will be used as the maps center point from URL params
     */
    center;
    /**
     * string: User configurable text to display for the comment button
     */
    commentButtonText;
    /**
     * string: User configurable nessage to display when a comment is submitted
     */
    commentSubmittedMessage;
    /**
     * string: Item ID of the web map that should be selected by default
     */
    defaultWebmap = "";
    /**
     * string: The text that will display under the title on the landing page
     */
    description;
    /**
     * boolean: When true the anonymous users will be allowed to submit reports and comments
     */
    enableAnonymousAccess;
    /**
     * boolean: When true the anonymous users will be allowed to submit comments
     */
    enableAnonymousComments;
    /**
     * boolean: When true the user will be allowed to submit comments
     */
    enableComments;
    /**
     * boolean: when true the home widget will be available
     */
    enableHome = true;
    /**
     * boolean: When true the user will be provided a login page
     */
    enableLogin;
    /**
     * boolean: When true the user will be allowed to submit new reports
     */
    enableNewReports;
    /**
     * boolean: when true the search widget will be available
     */
    enableSearch = true;
    /**
     * boolean: when true the zoom widget will be available
     */
    enableZoom = true;
    /**
     * boolean: When true the application will be in mobile mode, controls the mobile or desktop view
     */
    isMobile;
    /**
     * ILayerExpression[]: Array of layer expressions for layers (filter configuration)
     */
    layerExpressions = [];
    /**
     * string: Layer id of the feature from URL params
     */
    layerId;
    /**
     * string: Id of the zoom level from URL params
     */
    level;
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale;
    /**
     * string: The text that will display at the top of the landing page
     */
    loginTitle;
    /**
     * IMapInfo[]: array of map infos (name and id)
     */
    mapInfos = [];
    /**
     * esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
     */
    mapView;
    /**
     * string: Object id of the feature from URL params
     */
    objectId;
    /**
     * string: The word(s) to display in the reports submit button
     */
    reportButtonText;
    /**
     * IReportingOptions: Key options for reporting
     */
    reportingOptions;
    /**
     * string: The word(s) to display in the reports header
     */
    reportsHeader;
    /**
     * string: The message to display when the report has been submitted
     */
    reportSubmittedMessage;
    /**
     * ISearchConfiguration: Configuration details for the Search widget
     */
    searchConfiguration;
    /**
     * boolean: When true the comments from all users will be visible
     */
    showComments;
    /**
     * boolean: When true the profile image of the comment creator will be shown in the comments list
     */
    showUserImageInCommentsList = false;
    /**
     * boolean: When true the feature symbology of the feature will shown in the features list
     */
    showFeatureSymbol = false;
    /**
     * boolean: To show only those features which are created by the logged in user
     */
    showMyReportsOnly = false;
    /**
     * theme: "light" | "dark" theme to be used
     */
    theme = "light";
    /**
     * number: default scale to zoom to when zooming to a single point feature
     */
    zoomToScale;
    /**
     * string: selected floor level
     */
    floorLevel;
    /**
     * boolean: When false comment will shown in single line in the comments list
     */
    showFullCommentTitle = true;
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    /**
     * string: Error message when feature creation fails
     */
    _featureCreationFailedErrorMsg;
    /**
     * boolean: When true an indicator will be shown on the action
     */
    _filterActive = false;
    /**
     * string[]: Reporter flow items list
     */
    _flowItems = [];
    /**
     * boolean: Will be true when has valid reporting layers (This will be used to show the create report button on layer list)
     */
    _hasValidLayers = false;
    /**
     * IMapInfo: The current map info stores configuration details
     */
    _mapInfo;
    /**
     * boolean: When true show the success message in the panel
     */
    _reportSubmitted = false;
    /**
    * string: The selected feature layer's name from the layer's list
    */
    _selectedLayerName;
    /**
     * boolean: When true show the submit and cancel button
     */
    _showSubmitCancelButton = false;
    /**
     * boolean: show loading indicator in the reporter component
     */
    _showLoadingIndicator = false;
    /**
     * boolean: Controls the state for panel in mobile view
     */
    _sidePanelCollapsed = false;
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations;
    /**
     * number: Show the updated progress bar status
     */
    _updatedProgressBarStatus = 25;
    /**
     * ISortingInfo: Sort the feature list depending on the sort field and order
     */
    _updatedSorting;
    /**
     * string: Selected sort option
     */
    _updatedSortOption = "sortNewest";
    /**
     * boolean: When true show the success message in the panel
     */
    _commentSubmitted = false;
    /**
     * string: Error message when feature creation fails
     */
    _addingCommentFailed = false;
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * HTMLCreateFeatureElement: Create Feature component instance
     */
    _createFeature;
    /**
     * ObjectId of the feature currently shown in the details
     */
    _currentFeatureId;
    /**
     * number[]: X,Y pair used to center the map
     */
    _defaultCenter;
    /**
     * number: zoom level the map should go to
     */
    _defaultLevel;
    /**
     * string[]: Configured/all layers id from current map which can be used for reporting
     */
    _editableLayerIds;
    /**
     * HTMLCreateFeatureElement: features details component instance
     */
    _featureDetails;
    /**
     * HTMLFeatureListElement: Create feature list component instance
     */
    _featureList;
    /**
     * __esri.Graphic: The current selected feature
     */
    _currentFeature;
    /**
     * __esri.Graphic: The selected related feature from layer table
     */
    _selectedRelatedFeature;
    /**
     * __esri.FeatureLayer: The related table from map
     */
    _relatedTable;
    /**
     * HTMLInstantAppsFilterListElement: Component from Instant Apps that supports interacting with the current filter config
     */
    _filterList;
    /**
     * __esri.Handle: Highlight handles of the selections
     */
    _highlightHandle;
    /**
     * HTMLLayerListElement: Create Layer list component instance
     */
    _layerList;
    /**
     * HTMLCreateFeatureElement: Create Feature component instance
     */
    _createRelatedFeature;
    /**
     * string[]: list of configured reporting layer ids
     */
    _layers;
    /**
     * IMapChange: The current map change details
     */
    _mapChange;
    /**
     * IHandle: The map click handle
     */
    _mapClickHandle;
    /**
     * esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html
     */
    reactiveUtils;
    /**
     * "esri/layers/support/FeatureFilter": https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureFilter.html
     * Esri FeatureFilter
     */
    FeatureFilter;
    /**
     * __esri.Graphic: The selected feature
     */
    _selectedFeature;
    /**
     * number: selected feature index
     */
    _selectedFeatureIndex;
    /**
     * string: The selected feature layer's id from the layer's list
     */
    _selectedLayerId;
    /**
     * HTMLInstantAppsSocialShareElement: Share element
     */
    _shareNode;
    /**
     * boolean: Maintains a flag to know if urls params are loaded or not
     */
    _urlParamsLoaded;
    /**
     * __esri.FeatureLayer[]: Valid layers from the current map
     */
    _validLayers;
    /**
     * __esri.FeatureLayer[]: layer from map whom visibility is disabled
     */
    _nonVisibleValidLayers;
    /**
     * __esri.FeatureLayer: Selected feature layer from the layer list
     */
    _selectedLayer;
    /**
     * ILayerItemsHash: LayerDetailsHash for each layer in the map
     */
    _layerItemsHash;
    /**
     * boolean: when true allow panel to show in full height
     */
    _showFullPanel;
    /**
     * string: The current floor expression
     */
    _floorExpression;
    /**
     * _esri.Element: form elements of the selected layer
     */
    _formElements = [];
    /**
     * string: Previous selected layer id
     */
    _prevSelectedLayerId;
    /**
     * ILayerExpression[]: current LayerExpressions based on the selected layer
     */
    _currentLayerExpressions;
    /**
     * { [key: string]: string }: definitionExpressions for each layer
     */
    _initDefExpressions;
    /**
     * ILayerExpression[]: translated values for layerExpressions
     */
    _t9nLayerExpressions;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Called each time the mapView prop is changed.
     */
    async isMobileWatchHandler() {
        this.updatePanelState(false, this._showFullPanel);
    }
    /**
     * Fetch translations when the locale is updated
     */
    async localeWatchHandler() {
        // to support url param and language switcher
        this.el.lang = this.locale;
        await this._getTranslations();
    }
    /**
     * Called each time the mapView prop is changed.
     */
    async mapViewWatchHandler() {
        await this.mapView.when(async () => {
            this.setInitExpressions();
            await this.setMapView();
        });
    }
    /**
     * Called each time the floorLevel prop is changed.
     */
    async floorLevelWatchHandler() {
        if (this._editableLayerIds) {
            // updates all layer's defination expression when floorLevel is changed
            // then refresh the components to update features
            for (const layerId of this._editableLayerIds) {
                const layer = await getLayerOrTable(this.mapView, layerId);
                if (layer.floorInfo?.floorField) {
                    this._updateFloorDefinitionExpression(layer);
                }
            }
        }
        // refresh layer list when user is on layer list panel
        if (this._flowItems[this._flowItems.length - 1] === "layer-list" && this._layerList) {
            await this._layerList.refresh();
        }
        if (this._featureList) {
            void this._featureList.refresh();
        }
        if (this._createFeature) {
            void this._createFeature.refresh(this.floorLevel);
        }
    }
    /**
     * Called each time the my reports toggle is changed
     */
    async showMyReportsOnlyWatchHandler() {
        if (this._editableLayerIds) {
            await this._updateFeatures();
            setTimeout(() => {
                // refresh layer list when user is on layer list panel
                if (this._flowItems[this._flowItems.length - 1] === "layer-list" && this._layerList) {
                    void this._layerList.refresh();
                }
                if (this._featureList) {
                    void this._featureList.refresh();
                }
            }, 50);
        }
    }
    /**
     * Called each time the layerExpressions prop is changed
    */
    async layerExpressionsWatchHandler() {
        this.resetFilterList();
        await this.handleSelectedLayersFilter();
        await this._featureList?.refresh();
    }
    /**
    * Called each time the showFeatureSymbol prop is changed
    */
    async showFeatureSymbolWatchHandler() {
        await this._featureList?.refresh();
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
    * Method to update layerExpressions with the translated values
    */
    async updateLayerExpressionsT9n(t9nLayerExpressions) {
        this._t9nLayerExpressions = t9nLayerExpressions ? t9nLayerExpressions : this.layerExpressions;
        if (this._filterList != null) {
            await this._filterList.handleUpdatingT9nData(this._t9nLayerExpressions);
        }
        else if (this._currentLayerExpressions != null) {
            const currentLayerExpressions = structuredClone(this._currentLayerExpressions);
            this.handleLayerExpressionsT9n(currentLayerExpressions, this._t9nLayerExpressions);
            this._currentLayerExpressions = currentLayerExpressions;
        }
        return Promise.resolve();
    }
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    /**
    * Emitted when toggle panel button is clicked in reporter
    */
    togglePanel;
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     * Create component translations and monitor the mediaQuery change to detect mobile/desktop mode
     * @returns Promise when complete
     */
    async componentWillLoad() {
        this._urlParamsLoaded = false;
        await this._initModules();
        await this._getTranslations();
        await this.mapView?.when(async () => {
            //set configured layers array which are enabled for data collection
            this._layers = this.reportingOptions ? Object.keys(this.reportingOptions).filter((layerId) => {
                return this.reportingOptions[layerId].visible;
            }) : [];
            this.setInitExpressions();
            await this.setMapView();
        });
    }
    /**
    * StencilJS: Called before every render().
    * Update the filter list's initial definition expressions when the filter list component is available
    */
    componentWillRender() {
        if (this._flowItems.includes('filter-panel')) {
            void this._filterList?.updateInitDefExpressions({ initDefExpressions: this._initDefExpressions });
        }
    }
    /**
     * Renders the component.
     */
    render() {
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        return (h(Host, { key: '03d613fe8f275852672fb546ceb4449fb82580c0' }, this._reportSubmitted && h("calcite-alert", { key: '969a66978549d6993b1e4fce87bbd2387858cdf8', "auto-close": true, class: themeClass + " report-submitted-msg", icon: "check-circle", kind: "success", label: "", onCalciteAlertClose: () => { this._reportSubmitted = false; }, open: true, placement: "top" }, h("div", { key: '60ae42443e09a97d97a46bba07b1ea010b382348', slot: "message" }, this.reportSubmittedMessage ? this.reportSubmittedMessage : this._translations.submitMsg)), this._featureCreationFailedErrorMsg && h("calcite-alert", { key: 'bf6c346cf976a4b84da3553230239665c712e2b6', "auto-close": true, class: themeClass, icon: "x-octagon", kind: "danger", label: "", onCalciteAlertClose: () => { this._featureCreationFailedErrorMsg = ""; }, open: true, placement: "top" }, h("div", { key: '1f9560e18d802a15bcb3e8ea9f05837a4a6fb8aa', slot: "title" }, this._translations.error), h("div", { key: '1f5ef09cbf94996eeb5783211ed1542a5cf53e93', slot: "message" }, this._featureCreationFailedErrorMsg)), this._commentSubmitted && h("calcite-alert", { key: '15538e8faabbec476d7586dcc4152b422404c23f', "auto-close": true, class: 'report-submitted ' + themeClass, icon: "check-circle", kind: "success", label: "", onCalciteAlertClose: () => { this._commentSubmitted = false; }, open: true, placement: "top" }, h("div", { key: '925a9a243a79dfb66554a9a51f24396ca2b71c98', slot: "message" }, this.commentSubmittedMessage || this._translations.commentSubmittedMsg)), this._addingCommentFailed && h("calcite-alert", { key: '62c63d3b1c51bdc7879e815e2b2f4d3c4d039c4c', "auto-close": true, class: themeClass, icon: "x-octagon", kind: "danger", label: "", onCalciteAlertClose: () => { this._addingCommentFailed = false; }, open: true, placement: "top" }, h("div", { key: '971f07331a8689b859f2cedc96ba3589a3ad3e16', slot: "title" }, this._translations.error), h("div", { key: '1627f1ab5c4a4aceb7bdb70471aed6b8ca6d67b8', slot: "message" }, this._translations.addingCommentFailedMsg)), h("div", { key: 'b3257ba523357b4444ce7da7d13a86f6b71185d9' }, h("calcite-shell", { key: '35fc5a814528bb0acc22919839719bb4349e9ae4', "content-behind": true }, this._getReporter()))));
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
        const [reactiveUtils, FeatureFilter] = await loadModules([
            "esri/core/reactiveUtils",
            "esri/layers/support/FeatureFilter"
        ]);
        this.reactiveUtils = reactiveUtils;
        this.FeatureFilter = FeatureFilter;
    }
    /**
     * Set the selected layer id and layer name
     * @param layerId string layerId of the selected layer
     * @param layerName string layerName of the selected layer
     */
    async setSelectedLayer(layerId, layerName) {
        this._selectedLayerId = layerId;
        this._selectedLayer = await getLayerOrTable(this.mapView, layerId);
        this._selectedLayerName = layerName;
        //show only current layer on map and hide other valid editable layers
        //if layerId is empty then show all the layers on map
        this._validLayers.forEach(layer => {
            const nonVisibileValidLayer = this._nonVisibleValidLayers.find((l) => l.id === layer.id);
            if (!nonVisibileValidLayer) {
                layer.set('visible', !layerId || (layer.id === layerId));
            }
        });
    }
    /**
     * Returns the layers configuration
     * @param layerId string layerId of the selected layer
     * @returns Configuration for the layerId
     */
    _getLayersConfig(layerId) {
        return this.reportingOptions && this.reportingOptions[layerId] ? this.reportingOptions[layerId] : null;
    }
    /**
     * Get the reporter app functionality
     * @protected
     */
    _getReporter() {
        const renderLists = [];
        this._flowItems.forEach((item) => {
            switch (item) {
                case "layer-list":
                    renderLists.push(this.getLayerListFlowItem());
                    break;
                case "feature-list":
                    renderLists.push(this.getFeatureListFlowItem(this._selectedLayerId, this._selectedLayerName));
                    break;
                case "filter-panel":
                    renderLists.push(this.getFilterPanel());
                    break;
                case "feature-details":
                    renderLists.push(this.getFeatureDetailsFlowItem());
                    break;
                case "reporting-layer-list":
                    renderLists.push(this.getChooseCategoryFlowItem());
                    break;
                case "feature-create":
                    renderLists.push(this.getFeatureCreateFlowItem());
                    break;
                case "comment-details":
                    renderLists.push(this.getCommentDetailsFlowItem());
                    break;
                case "add-comment":
                    renderLists.push(this.getAddCommentFlowItem());
                    break;
            }
        });
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        return (h("calcite-panel", { class: "width-full " + themeClass }, this.mapView
            ? h("calcite-flow", null, renderLists?.length > 0 && renderLists)
            : h("calcite-loader", { label: "", scale: "m" })));
    }
    /**
     * On sort option click update the sort field and sort order
     * @param sortField sort field
     * @param sortOrder sort order
     * @param sortOption selected sort option (Newest/Oldest/Highest Voted/Lowest Voted)
     */
    async sortOptionClick(sortField, sortOrder, sortOption) {
        this._updatedSorting = {
            field: sortField,
            order: sortOrder
        };
        this._updatedSortOption = sortOption;
    }
    /**
     * On sort button click, display the sorting options
     * @returns Sort options list
     */
    _toggleSort() {
        const canSortByVotes = this.reportingOptions && this.reportingOptions[this._selectedLayerId] &&
            this.reportingOptions[this._selectedLayerId].like && this.reportingOptions[this._selectedLayerId].likeField;
        return (h("calcite-popover", { autoClose: true, label: "", offsetDistance: 0, placement: this.isMobile ? "leading-start" : "bottom-start", pointerDisabled: true, referenceElement: "sort-popover" }, h("calcite-list", { label: "", "selection-mode": "single" }, h("calcite-list-item", { label: this._translations.sortNewest, onCalciteListItemSelect: () => { void this.sortOptionClick(this._selectedLayer.objectIdField, "desc", "sortNewest"); }, selected: this._updatedSortOption === "sortNewest", value: "sortNewest" }), h("calcite-list-item", { label: this._translations.sortOldest, onCalciteListItemSelect: () => { void this.sortOptionClick(this._selectedLayer.objectIdField, "asc", "sortOldest"); }, selected: this._updatedSortOption === "sortOldest", value: "sortOldest" }), canSortByVotes &&
            h(Fragment, null, h("calcite-list-item", { label: this._translations.sortHighestVoted, onCalciteListItemSelect: () => { void this.sortOptionClick(this.reportingOptions[this._selectedLayerId].likeField, "desc", "sortHighestVoted"); }, selected: this._updatedSortOption === "sortHighestVoted", value: "sortHighestVoted" }), h("calcite-list-item", { label: this._translations.sortLowestVoted, onCalciteListItemSelect: () => { void this.sortOptionClick(this.reportingOptions[this._selectedLayerId].likeField, "asc", "sortLowestVoted"); }, selected: this._updatedSortOption === "sortLowestVoted", value: "sortLowestVoted" })))));
    }
    /**
     * Reset the filter
     * @protected
     */
    async _handleFilterListReset() {
        //on reset filter list reset the filter states
        this._filterActive = false;
    }
    /**
     * Check if the layers definitionExpression has been modified and update the feature list depending on the applied filters
     * @protected
     */
    async _handleFilterUpdate(active) {
        this._showLoadingIndicator = true;
        this._filterActive = active;
        await this._featureList.refresh();
        this._showLoadingIndicator = false;
    }
    /**
     * Get the feature layer list
     * @returns the layer list items
     * @protected
     */
    getLayerListFlowItem() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this.reportsHeader, selected: this._flowItems[this._flowItems.length - 1] === "layer-list" }, this.isMobile && this.getActionToExpandCollapsePanel(), this._hasValidLayers && this.enableNewReports &&
            h("calcite-button", { appearance: "solid", onClick: this.navigateToChooseCategory.bind(this), slot: "footer", width: "full" }, this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText), h("calcite-panel", { "full-height": true, "full-width": true }, h("layer-list", { applyLayerViewFilter: this.showMyReportsOnly, class: "height-full", layers: this._editableLayerIds?.length > 0 ? this._editableLayerIds : this._layers, locale: this.locale, mapView: this.mapView, onLayerSelect: this.displayFeaturesList.bind(this), onLayersListLoaded: this.layerListLoaded.bind(this), ref: el => this._layerList = el, showFeatureCount: true, showNextIcon: true }))));
    }
    /**
     * Get the layer list for creating a report
     * @returns Choose category flow item
     * @protected
     */
    getChooseCategoryFlowItem() {
        const onlyReportingLayers = this.reportingOptions ? Object.keys(this.reportingOptions).filter((layerId) => {
            return this.reportingOptions[layerId].visible && this.reportingOptions[layerId].reporting && this._layerItemsHash[layerId] && this._layerItemsHash[layerId].supportsAdd;
        }) : [];
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "reporting-layer-list" }, h("calcite-panel", { "full-height": true, "full-width": true }, h("div", { class: "progress-bar" }, h("calcite-progress", { type: "determinate", value: this._updatedProgressBarStatus })), h("calcite-notice", { class: "notice-msg", icon: "lightbulb", kind: "success", open: true }, h("div", { slot: "message" }, this._translations.chooseCategoryMsg)), h("layer-list", { class: "height-full", layers: onlyReportingLayers, locale: this.locale, mapView: this.mapView, onLayerSelect: this.navigateToCreateFeature.bind(this), showFeatureCount: false, showNextIcon: false }))));
    }
    /**
     * Get Feature create form of the selected feature layer
     * @returns feature create form
     * @protected
     */
    getFeatureCreateFlowItem() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._selectedLayerName, onCalciteFlowItemBack: this.backFromCreateFeaturePanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-create" }, this._showSubmitCancelButton && h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", onClick: this.onCreateFeatureSubmitButtonClick.bind(this), width: "full" }, this._translations.submit), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromCreateFeaturePanel.bind(this), width: "full" }, this._translations.cancel)), h("calcite-panel", { "full-height": true, "full-width": true }, h("div", { class: "progress-bar" }, h("calcite-progress", { type: "determinate", value: this._updatedProgressBarStatus })), h("create-feature", { customizeSubmit: true, enableSearch: true, floorLevel: this.floorLevel, formElements: this._formElements.find(elm => elm.id === this._selectedLayerId), isMobile: this.isMobile, locale: this.locale, mapView: this.mapView, onDrawComplete: this.onFormReady.bind(this), onEditingAttachment: this.showSubmitCancelButton.bind(this), onFail: this.createFeatureFailed.bind(this), onModeChanged: this.backFromCreateFeaturePanel.bind(this), onProgressStatus: this.updatedProgressStatus.bind(this), onSuccess: this.onReportSubmitted.bind(this), ref: el => this._createFeature = el, searchConfiguration: this.searchConfiguration, selectedLayerId: this._selectedLayerId }))));
    }
    /**
     * Update the progress bar status when editor panel changes
     * @param evt Event which has progress bar status
     * @protected
     */
    updatedProgressStatus(evt) {
        this._updatedProgressBarStatus = evt.detail;
    }
    /**
     * When form is ready then show submit and cancel button
     * @protected
     */
    onFormReady() {
        this._showSubmitCancelButton = true;
    }
    /**
     * When Add attachment panel is enabled hide the submit and cancel button
     * @protected
     */
    showSubmitCancelButton(evt) {
        this._showSubmitCancelButton = !evt.detail;
    }
    /**
     * On back from create feature, call submit editor to destroy the Editor widget instance
     * @protected
     */
    onCreateFeatureSubmitButtonClick() {
        if (this._createFeature) {
            void this._createFeature.submit();
        }
    }
    /**
     * On back from create feature, call close editor to destroy the Editor widget instance
     * @protected
     */
    backFromCreateFeaturePanel() {
        if (this._createFeature) {
            void this.updateNonVisibleLayersOnMap(false);
        }
        //on back form will be closed, so update the form state
        this.backFromSelectedPanel();
    }
    /**
     * On back from create realated feature, call submit editor to destroy the Editor widget instance
     * @protected
     */
    onCreateRelatedFeatureSubmitButtonClick() {
        if (this._createRelatedFeature) {
            void this._createRelatedFeature.submit();
        }
    }
    /**
     * On back from create related feature, call close editor to destroy the Editor widget instance
     * @protected
     */
    backFromCreateRelatedFeaturePanel() {
        if (this._createRelatedFeature) {
            this._showSubmitCancelButton = false;
        }
        //on back form will be closed, so update the form state
        this.backFromSelectedPanel();
    }
    /**
     * On creating the feature is failed, show the error message
     * @param evt Event which has feature failed message
     * @protected
     */
    createFeatureFailed(evt) {
        console.error(evt.detail);
        this._featureCreationFailedErrorMsg = evt.detail.message;
    }
    /**
     * On submit report navigate to the layer list home page and refresh the layer list
     * @protected
     */
    async onReportSubmitted() {
        void this.updateNonVisibleLayersOnMap(false);
        await this.navigateToHomePage();
        this._reportSubmitted = true;
        this._updatedProgressBarStatus = 25;
        //on report submit form will be closed, so update the form state
        if (this._showFullPanel) {
            this.updatePanelState(this._sidePanelCollapsed, false);
        }
    }
    /**
     * On adding the is failed, show the error message
     * @param evt Event which has comment failed message
     * @protected
     */
    addCommentFailed(evt) {
        console.error(evt.detail);
        this._addingCommentFailed = true;
    }
    /**
     * On submit comment navigate to the feature list and refresh the feature details
     * @protected
     */
    async onCommentSubmitted() {
        this._commentSubmitted = true;
        this.backFromSelectedPanel();
        this._showLoadingIndicator = true;
        //update the feature details to reflect the like, dislike and comment values
        await this._featureDetails.refresh(this._currentFeature);
        setTimeout(() => {
            this._showLoadingIndicator = false;
        }, 300);
    }
    /**
     * Navigates to layer-list
     * @protected
     */
    async navigateToHomePage() {
        // set the selected features and then refresh the layer list to maintain the layer's visibility state
        await this.setSelectedFeatures([]);
        if (this._layerList) {
            await this._layerList.refresh();
        }
        if (this._editableLayerIds.length === 1) {
            await this._featureList.refresh();
            this._flowItems = ["feature-list"];
        }
        else {
            this._flowItems = ["layer-list"];
        }
    }
    /**
     * On layer select open the feature create flow item
     * @param evt Event which has details of selected layerId and layerName
     * @protected
     */
    async navigateToCreateFeature(evt) {
        if (evt.detail.layerId && evt.detail.layerName) {
            await this.setSelectedLayer(evt.detail.layerId, evt.detail.layerName);
        }
        void this.updateNonVisibleLayersOnMap(true);
        // get the form template elements to pass in create-feature to create a LEVELID field in feature-form
        this._getFormElements();
        this._showSubmitCancelButton = false;
        this.updatePanelState(false, true);
        this._flowItems = [...this._flowItems, "feature-create"];
    }
    /**
     * On report an incident button click open the create a report panel with the layer list
     * @protected
     */
    navigateToChooseCategory() {
        this.updatePanelState(false, true);
        this._flowItems = [...this._flowItems, "reporting-layer-list"];
    }
    /**
     * updates the non visible layer visibility
     * @param visible boolean value to set the layers visibility
     */
    updateNonVisibleLayersOnMap(visible) {
        const isNonVisibleValidLayerSelected = this._nonVisibleValidLayers.find((layer) => layer.id === this._selectedLayerId);
        if (isNonVisibleValidLayerSelected) {
            this._selectedLayer.set('visible', visible);
        }
    }
    /**
     * When layer list is loaded, we will receive the list of layers, if its  means we don't have any valid layer to be listed
     * @param evt Event which has list of layers
     * @protected
     */
    async layerListLoaded(evt) {
        const layersListed = evt.detail;
        //consider only the layers listed in the layer-list component
        const allMapLayers = await getAllLayers(this.mapView);
        const reportingEnabledLayerIds = [];
        this._validLayers = [];
        this._nonVisibleValidLayers = [];
        allMapLayers.forEach((eachLayer) => {
            if (layersListed.includes(eachLayer.id)) {
                this._validLayers.push(eachLayer);
                if (!eachLayer.visible) {
                    this._nonVisibleValidLayers.push(eachLayer);
                }
                //create list of reporting enabled layers
                if (this._getLayersConfig(eachLayer.id)?.reporting && this._layerItemsHash[eachLayer.id] && this._layerItemsHash[eachLayer.id].supportsAdd) {
                    reportingEnabledLayerIds.push(eachLayer.id);
                }
            }
        });
        //handleMap click on layer list loaded
        this.handleMapClick();
        //When we have any reporting layer then only show the create report button on layerList
        this._hasValidLayers = reportingEnabledLayerIds.length > 0;
        //navigate to the feature details if URL params found
        if (!this._urlParamsLoaded) {
            this._urlParamsLoaded = true;
            await this.loadFeatureFromURLParams();
        }
    }
    /**
     * On click of layer list item show feature list
     * @param evt Event which has details of selected layerId and layerName
     * @protected
     */
    async displayFeaturesList(evt) {
        this._updatedSorting = {
            field: '',
            order: 'desc'
        };
        this._updatedSortOption = "sortNewest";
        await this.setSelectedLayer(evt.detail.layerId, evt.detail.layerName);
        void this.handleSelectedLayersFilter();
        this._flowItems = [...this._flowItems, "feature-list"];
        this._prevSelectedLayerId = this._selectedLayerId;
    }
    /**
     * On back from filter panel get the filter's init state
     * @protected
     */
    async backFromFilterPanel() {
        if (this._filterList != null) {
            this._currentLayerExpressions = await this._filterList.getCurrentLayerExpressions();
        }
        await this._featureList.refresh();
        this.backFromSelectedPanel();
    }
    /**
     * On back from selected panel navigate to the previous panel
     * @protected
     */
    backFromSelectedPanel() {
        this._updatedProgressBarStatus = 25;
        const updatedFlowItems = [...this._flowItems];
        // when back from comment details or add comment page don't clear the highlighted feature of map
        if (!(updatedFlowItems[updatedFlowItems.length - 1] === 'comment-details' ||
            updatedFlowItems[updatedFlowItems.length - 1] === 'add-comment')) {
            this.clearHighlights();
        }
        // update the panel to the default state while coming back from Reports creation
        if (updatedFlowItems[updatedFlowItems.length - 1] === 'reporting-layer-list' || (updatedFlowItems[updatedFlowItems.length - 1] === 'feature-create' &&
            (updatedFlowItems[0] === 'feature-list' || updatedFlowItems[updatedFlowItems.length - 2] === 'feature-list'))) {
            this.updatePanelState(this._sidePanelCollapsed, false);
        }
        updatedFlowItems.pop();
        //Back to layer list, and return as the flowItems will be reset in navigateToHomePage
        if (updatedFlowItems.length === 1 && updatedFlowItems[0] === 'layer-list') {
            void this.navigateToHomePage();
            return;
        }
        this._flowItems = [...updatedFlowItems];
    }
    /**
     * Toggle side panel in case of mobile mode
     * @protected
     */
    toggleSidePanel() {
        this._sidePanelCollapsed = !this._sidePanelCollapsed;
        this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
    }
    /**
     * Updates the Panel state
     * @param sidePanelCollapsed side panel collapsed state
     * @param showFullPanel updated panel state
     * @protected
     */
    updatePanelState(sidePanelCollapsed, showFullPanel) {
        this._sidePanelCollapsed = sidePanelCollapsed;
        this._showFullPanel = showFullPanel;
        this.togglePanel.emit({ panelState: this._sidePanelCollapsed, isFormOpen: this._showFullPanel });
    }
    /**
     * When feature is selected from list store that and show feature details
     * @param evt Event which has details of selected feature
     */
    async onFeatureSelectFromList(evt) {
        this._showLoadingIndicator = true;
        await this.setSelectedFeatures([evt.detail]);
        this._flowItems = [...this._flowItems, "feature-details"];
    }
    /**
     * Gets related table id of the selected feature's layer
     * @protected
     */
    async getRelatedTable() {
        const selectedLayer = this._currentFeature.layer;
        const allTables = await getAllTables(this.mapView);
        selectedLayer.relationships.some((relationship) => {
            const relatedTables = allTables.filter((table) => selectedLayer.url === table.url && table.layerId === relationship.relatedTableId);
            if (relatedTables && relatedTables.length > 0) {
                this._relatedTable = relatedTables[0];
                return true;
            }
        });
    }
    /**
     * Show loading indicator while updating the feature details component
     * @param isLoading is feature detail component loading
     */
    async updatingFeatureDetails(isLoading) {
        this._showLoadingIndicator = isLoading;
    }
    /**
     * On Feature details change update the Layer title and the current selected layer id
     * @param evt Event hold the details of current feature graphic from the feature-details
     * @protected
     */
    async selectionChanged(evt) {
        void this.updatingFeatureDetails(true);
        await this.setCurrentFeature(evt.detail.selectedFeature[0]);
        void this.highlightOnMap(evt.detail.selectedFeature[0]);
        this._selectedFeatureIndex = evt.detail.selectedFeatureIndex;
        //update the feature details to reflect the like, dislike and comment values
        await this._featureDetails.refresh(evt.detail.selectedFeature[0]);
    }
    /**
     * Shows the add comments panel
     */
    showAddCommentsPanel() {
        this._flowItems = [...this._flowItems, "add-comment"];
    }
    /**
     * When comment is selected from list store that and show comment details
     * @param evt Event which has details of selected feature
     * @protected
     */
    async onCommentSelectFromList(evt) {
        this._selectedRelatedFeature = [evt.detail];
        this._flowItems = [...this._flowItems, "comment-details"];
    }
    /**
     * Get feature list of the selected feature layer
     * @param layerId Layer id
     * @param layerName Layer name
     * @returns feature list node
     * @protected
     */
    getFeatureListFlowItem(layerId, layerName) {
        const canCreateReports = this._getLayersConfig(this._selectedLayerId)?.reporting && this._layerItemsHash[this._selectedLayerId].supportsAdd;
        const showFilterIcon = this._currentLayerExpressions?.length > 0;
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: layerName, loading: this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-list" }, this._toggleSort(), h("calcite-action", { icon: "sort-ascending-arrow", id: "sort-popover", slot: "header-actions-end", text: this._translations.sort, title: this._translations.sort }), showFilterIcon && h("calcite-action", { icon: "filter", indicator: this._filterActive, onClick: () => { this._flowItems = [...this._flowItems, "filter-panel"]; }, slot: "header-actions-end", text: this._translations.filter, title: this._translations.filter }), this.isMobile && this.getActionToExpandCollapsePanel(), this.enableNewReports && canCreateReports &&
            h("calcite-button", { appearance: "solid", onClick: this.navigateToCreateFeature.bind(this), slot: "footer", width: "full" }, this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText), h("calcite-panel", { "full-height": true }, h("feature-list", { applyLayerViewFilter: this.showMyReportsOnly, class: "height-full", highlightOnHover: true, locale: this.locale, mapView: this.mapView, noFeaturesFoundMsg: this._translations.featureErrorMsg, onFeatureSelect: this.onFeatureSelectFromList.bind(this), pageSize: 30, ref: el => this._featureList = el, reportingOptions: this.reportingOptions, selectedLayerId: layerId, showFeatureSymbol: this.showFeatureSymbol, sortingInfo: this._updatedSorting }))));
    }
    /**
     * Returns the calcite-flow item for filter
     * @returns Node
     * @protected
     */
    getFilterPanel() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._translations?.filterLayerTitle?.replace("{{title}}", this._selectedLayerName), loading: this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromFilterPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "filter-panel" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("div", { class: "width-full", slot: "footer" }, h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", disabled: !this._filterActive, onClick: this.resetFilterList.bind(this), width: "full" }, this._translations.resetFilter), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromFilterPanel.bind(this), width: "full" }, this._translations.close))), h("calcite-panel", { "full-height": true }, h("instant-apps-filter-list", { autoUpdateUrl: false, closeBtnOnClick: () => undefined, comboboxOverlayPositioning: "fixed", layerExpressions: this._currentLayerExpressions, onFilterListReset: () => void this._handleFilterListReset(), onFilterUpdate: () => void this._handleFilterUpdate(this._filterList.filterCount > 0), ref: (el) => this._filterList = el, resetBtn: false, resetFiltersOnDisconnect: false, view: this.mapView, zoomBtn: false }))));
    }
    /**
     * Returns the calcite-flow item for feature details
     * @returns Node
     */
    getFeatureDetailsFlowItem() {
        const showCommentBtn = this._getLayersConfig(this._selectedLayerId)?.comment && this._selectedLayer.relationships.length > 0 && this._relatedTable;
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._selectedLayerName, loading: this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-details" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("instant-apps-social-share", { autoUpdateShareUrl: false, class: "share-node", embed: false, popoverButtonIconScale: "s", ref: el => this._shareNode = el, removePopoverOffset: true, scale: "m", shareButtonColor: "neutral", shareButtonType: "action", slot: "header-actions-end", socialMedia: true, view: this.mapView }), this._selectedFeature.length > 1 && this.getFeaturesPagination(), h("calcite-panel", null, h("feature-details", { class: 'full-height', graphics: this._selectedFeature, layerItemsHash: this._layerItemsHash, locale: this.locale, mapView: this.mapView, onAddComment: this.showAddCommentsPanel.bind(this), onCommentSelect: this.onCommentSelectFromList.bind(this), onFeatureSelectionChange: this.selectionChanged.bind(this), onLikeOrDislikeClicked: () => { void this._featureList.refresh(true); }, onLoadingStatus: (evt) => void this.updatingFeatureDetails(evt.detail), ref: el => this._featureDetails = el, reportingOptions: this.reportingOptions, showFullCommentTitle: this.showFullCommentTitle, showUserImageInCommentsList: this.showUserImageInCommentsList }), showCommentBtn &&
            h("calcite-button", { appearance: "solid", onClick: this.showAddCommentsPanel.bind(this), slot: "footer", width: "full" }, this.commentButtonText || this._translations.comment))));
    }
    /**
     * Returns the pagination for the multiple features
     * Create pagination to avoid the overlap of like, dislike and comment section
     * @returns Node
     */
    getFeaturesPagination() {
        return (h("div", { class: "feature-pagination" }, h("div", null, h("calcite-button", { appearance: 'transparent', disabled: false, iconStart: "chevron-left", id: "solutions-back", onClick: () => void this._featureDetails.back(), scale: "s", width: "full" }), h("calcite-tooltip", { label: "", placement: "top", "reference-element": "solutions-back" }, h("span", null, this._translations.back))), h("calcite-button", { appearance: 'transparent', onClick: () => void this._featureDetails.toggleListView(), scale: "s" }, h("span", { class: "pagination-count" }, this._getCount())), h("div", null, h("calcite-button", { appearance: "transparent", disabled: false, iconStart: "chevron-right", id: "solutions-next", onClick: () => void this._featureDetails.next(), scale: "s", width: "full" }), h("calcite-tooltip", { placement: "top", "reference-element": "solutions-next" }, h("span", null, this._translations.next)))));
    }
    /**
     * Returns the calcite-flow item for comment details
     * @returns Node
     */
    getCommentDetailsFlowItem() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._relatedTable.title, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "comment-details" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("calcite-panel", { "full-height": true }, h("info-card", { allowEditing: false, graphics: this._selectedRelatedFeature, highlightEnabled: false, isLoading: false, isMobile: false, locale: this.locale, mapView: this.mapView, paginationEnabled: false }))));
    }
    /**
     * Returns the calcite-flow item for add comment
     * @returns Node
     */
    getAddCommentFlowItem() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._relatedTable.title, onCalciteFlowItemBack: this.backFromCreateRelatedFeaturePanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "add-comment" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("div", { class: "width-full", slot: "footer" }, this._showSubmitCancelButton && h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", onClick: this.onCreateRelatedFeatureSubmitButtonClick.bind(this), width: "full" }, this._translations.submit), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromCreateRelatedFeaturePanel.bind(this), width: "full" }, this._translations.cancel))), h("calcite-panel", null, h("create-related-feature", { customizeSubmit: true, locale: this.locale, mapView: this.mapView, onFail: this.addCommentFailed.bind(this), onFormReady: this.onFormReady.bind(this), onIsActionPending: this.showSubmitCancelButton.bind(this), onSuccess: this.onCommentSubmitted.bind(this), ref: el => this._createRelatedFeature = el, selectedFeature: this._currentFeature, table: this._relatedTable }))));
    }
    /**
     * Sets the selected features and updates the first feature as the current selected feature
     * @param features Graphics array of the features selected
     */
    async setSelectedFeatures(features) {
        this._selectedFeature = features;
        await this.setCurrentFeature(this._selectedFeature.length ? this._selectedFeature[0] : null);
    }
    /**
     * Set the object id of the current selected feature, and also updates the current selected layer details
     * @param selectedFeature Graphic currently shown in feature details
     */
    async setCurrentFeature(selectedFeature) {
        this._currentFeature = selectedFeature;
        if (selectedFeature && selectedFeature.layer) {
            const layer = selectedFeature.layer;
            void this.setSelectedLayer(layer.id, layer.title);
            this._currentFeatureId = selectedFeature.attributes[layer.objectIdField];
            // check if comments are configured and relationship is present then only get the related table
            const isCommentTablePresent = this._getLayersConfig(layer.id)?.comment && layer.relationships.length > 0;
            if (isCommentTablePresent) {
                await this.getRelatedTable();
            }
        }
        else {
            if (this._editableLayerIds.length > 1) {
                void this.setSelectedLayer('', '');
                void this.handlePrevLayersFilter();
            }
            this._currentFeatureId = '';
        }
        this._updateShareURL();
    }
    /**
     * Highlights the feature on map
     * @param selectedFeature Graphic currently shown in feature details
     */
    async highlightOnMap(selectedFeature) {
        // if a feature is already highlighted, remove the previous highlight
        this.clearHighlights();
        // highlight the newly selected feature only when it has valid geometry
        if (selectedFeature && selectedFeature.geometry && selectedFeature.layer) {
            const selectedLayerView = await getFeatureLayerView(this.mapView, selectedFeature.layer.id);
            // remove previous highlight options (if any) to highlight the feature by default color
            selectedLayerView.highlightOptions = null;
            this._highlightHandle = await highlightFeatures([selectedFeature.getObjectId()], selectedLayerView, this.mapView, true, this.zoomToScale);
        }
        void this.updatingFeatureDetails(false);
    }
    /**
     * Clears the highlight
     * @protected
     */
    clearHighlights() {
        //if a feature is already highlighted, then remove the highlight
        if (this._highlightHandle) {
            this._highlightHandle.remove();
        }
    }
    /**
     * Returns the action button to Expand/Collapse side panel in mobile mode
     * @protected
     */
    getActionToExpandCollapsePanel() {
        return (h("calcite-action", { icon: this._sidePanelCollapsed ? "chevrons-up" : "chevrons-down", onClick: this.toggleSidePanel.bind(this), slot: "header-actions-end", text: this._sidePanelCollapsed ? this._translations.expand : this._translations.collapse }));
    }
    /**
     * Set the current map info when maps change
     * @protected
     */
    async setMapView() {
        await this.getLayersToShowInList();
        // filter/update the feature(s) if any filter/condition is already applied
        await this._updateFeatures();
        // if only one valid layer is present then directly render features list
        if (this._editableLayerIds?.length === 1) {
            await this.renderFeaturesList();
        }
        else {
            this._flowItems = ['layer-list'];
        }
        this.mapView.popupEnabled = false;
        if (this._defaultCenter && this._defaultLevel) {
            await this.mapView.goTo({
                center: this._defaultCenter,
                zoom: this._defaultLevel
            });
            this._defaultCenter = undefined;
            this._defaultLevel = undefined;
        }
    }
    /**
     * Handle map click event
     * @param layers Array of layerIds
     *
     * @protected
     */
    handleMapClick() {
        if (this._mapClickHandle) {
            this._mapClickHandle.remove();
        }
        this._mapClickHandle = this.reactiveUtils.on(() => this.mapView, "click", this.onMapClick.bind(this));
    }
    /**
     * On map click do hitTest and get the clicked graphics from both reporting and non-reporting layers, and show feature details
     * @param event IMapClick map click event details
     *
     * @protected
     */
    async onMapClick(event) {
        //disable map popup
        this.mapView.popupEnabled = false;
        // Perform a hitTest on the View
        const hitTest = await this.mapView.hitTest(event);
        if (hitTest.results.length > 0) {
            const clickedGraphics = [];
            hitTest.results.forEach(function (result) {
                // check if the result type is graphic
                if (result.type === 'graphic') {
                    clickedGraphics.push(result.graphic);
                }
            });
            const reportingLayerGraphics = clickedGraphics.filter((graphic) => {
                return this._validLayers.includes(graphic.layer);
            });
            const nonReportingLayerGraphics = clickedGraphics.filter((graphic) => {
                return !this._validLayers.includes(graphic.layer) && graphic?.layer?.popupEnabled && graphic?.layer?.id;
            });
            // if clicked graphic's layer is one of the reporting layers then show details in layer panel
            if (reportingLayerGraphics.length > 0) {
                //update the selectedFeature
                await this.setSelectedFeatures(reportingLayerGraphics);
                //if featureDetails not open then add it to the list else just reInit flowItems which will update details with newly selected features
                // eslint-disable-next-line unicorn/prefer-ternary
                if (this._flowItems.length && this._flowItems.includes("feature-details")) {
                    this._flowItems = [...this._flowItems.slice(0, this._flowItems.indexOf("feature-details") + 1)];
                    await this.highlightOnMap(clickedGraphics[0]);
                }
                else {
                    this._flowItems = [...this._flowItems, "feature-details"];
                }
            }
            // if clicked graphic's layer is from non reporting layers then show popup on map
            if (nonReportingLayerGraphics.length > 0) {
                this.mapView.popupEnabled = true;
                const options = {
                    features: nonReportingLayerGraphics,
                    updateLocationEnabled: true
                };
                await this.mapView.openPopup(options);
            }
        }
    }
    /**
   * Get the current index of total string
   *
   * @returns the index of total string
   * @protected
   */
    _getCount() {
        const index = (this._selectedFeatureIndex + 1).toString();
        const total = this._selectedFeature.length.toString();
        return this._translations.indexOfTotal
            .replace("{{index}}", index)
            .replace("{{total}}", total);
    }
    /**
     * Fetches the component's translations
     * @returns Promise when complete
     * @protected
     */
    async _getTranslations() {
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    /**
     * Applies a definition expression when floor field and level are available
     * @param layer FeatureLayer on which the definitionExpression should be updated
     * @protected
     */
    _updateFloorDefinitionExpression(layer) {
        const floorField = layer.floorInfo.floorField;
        // update the layer definition expression
        const floorExp = `${floorField} = '${this.floorLevel}'`;
        const defExp = layer.definitionExpression;
        layer.definitionExpression = defExp?.indexOf(this._floorExpression) > -1 ?
            defExp.replace(this._floorExpression, floorExp) : floorExp;
        this._floorExpression = floorExp;
    }
    /**
     * Gets the form template elements
     * @protected
     */
    _getFormElements() {
        const layer = this._selectedLayer;
        const floorField = layer?.floorInfo?.floorField;
        if (floorField && this.floorLevel && layer?.formTemplate) {
            const formElement = this._formElements.find((elm) => elm.id === layer.id);
            if (this._formElements.length === 0 || !formElement) {
                this._formElements.push({
                    id: layer.id,
                    orgElements: layer.formTemplate.elements,
                    orgExpressionInfos: layer.formTemplate.expressionInfos
                });
            }
        }
    }
    /**
     * Returns the ids of all OR configured layers that support edits with the update capability
     * @param hash each layer item details
     * @param layersEditingDisabled list layer ids for which editing is disabled
     * @returns array of editable layer ids
     */
    reduceToConfiguredLayers(hash, layersEditingDisabled) {
        return Object.keys(hash).reduce((prev, cur) => {
            // check if reporting options exists consider the visible prop if else just check the supports Add
            const showLayer = this.reportingOptions ? this._getLayersConfig(cur)?.visible
                : hash[cur].supportsAdd;
            //show layer only when editing is enabled
            if (!layersEditingDisabled.includes(cur) && showLayer) {
                prev.push(cur);
            }
            return prev;
        }, []);
    }
    /**
     * updates the features for layer/feature list
     * @protected
     */
    async _updateFeatures() {
        for (const eachLayerId of this._editableLayerIds) {
            const featureLayerView = await getFeatureLayerView(this.mapView, eachLayerId);
            // In case of show my features add filter for Featurelayerview
            await this._showMyFeaturesOnly(featureLayerView);
            const floorField = featureLayerView.layer?.floorInfo?.floorField;
            if (floorField && this.floorLevel) {
                // Update the layer's definition as per selected floor level from map for all editable layers
                this._updateFloorDefinitionExpression(featureLayerView.layer);
            }
        }
    }
    /**
     * Show only loggedIn user's features
     * @param featureLayerView on which the filter should be applied
     * @protected
     */
    async _showMyFeaturesOnly(featureLayerView) {
        const loggedInUserName = this.mapView.map.portalItem.portal?.credential?.userId;
        if (loggedInUserName) {
            const creatorField = featureLayerView.layer.editFieldsInfo?.creatorField.toLowerCase();
            featureLayerView.filter = this.showMyReportsOnly && creatorField ? new this.FeatureFilter({
                where: creatorField + "='" + loggedInUserName + "'"
            }) : null;
        }
    }
    /**
     * Creates the list of layers to be listed in layer list
     * @protected
     */
    async getLayersToShowInList() {
        const layerItemsHash = await getMapLayerHash(this.mapView, true);
        const allMapLayers = await getAllLayers(this.mapView);
        const layersEditingDisabled = [];
        allMapLayers.forEach((eachLayer) => {
            if (eachLayer?.type === "feature" && eachLayer?.editingEnabled && eachLayer?.capabilities?.operations?.supportsAdd) {
                layerItemsHash[eachLayer.id].supportsAdd = true;
            }
            if (!eachLayer?.editingEnabled) {
                layersEditingDisabled.push(eachLayer.id);
            }
        });
        this._editableLayerIds = this.reduceToConfiguredLayers(layerItemsHash, layersEditingDisabled);
        this._layerItemsHash = layerItemsHash;
    }
    /**
     * renders feature list
     * @protected
     */
    async renderFeaturesList() {
        this._flowItems = ['feature-list'];
        const evt = {
            detail: this._editableLayerIds
        };
        await this.layerListLoaded(evt);
        await this.setSelectedLayer(this._validLayers[0].id, this._validLayers[0].title);
        void this.handleSelectedLayersFilter();
    }
    /**
     * Updates the share url for current selected feature
     * @protected
     */
    _updateShareURL() {
        const url = this._shareNode?.shareUrl;
        if (!url) {
            return;
        }
        const urlObj = new URL(url);
        //set the selected layers id
        if (this._selectedLayerId) {
            urlObj.searchParams.set("layerid", this._selectedLayerId);
        }
        else {
            urlObj.searchParams.delete("layerid");
        }
        //Set the selected features objectid
        if (this._selectedFeature?.length) {
            urlObj.searchParams.set("oid", this._currentFeatureId);
        }
        else {
            urlObj.searchParams.delete("oid");
        }
        //update the url in share component
        this._shareNode.shareUrl = urlObj.href;
    }
    /**
     * Navigates to selected features detail based on the URL params
     * @protected
     */
    async loadFeatureFromURLParams() {
        if (this.center && this.level) {
            await this.mapView.goTo({
                center: this.center.split(';').map(Number),
                zoom: this.level
            });
        }
        if (this.layerId && this.objectId) {
            const layer = await getLayerOrTable(this.mapView, this.layerId);
            if (layer) {
                // only query if we have some ids...query with no ids will result in all features being returned
                const featureSet = await queryFeaturesByID([Number(this.objectId)], layer, [], true, this.mapView.spatialReference);
                if (featureSet.length) {
                    //update the selectedFeature
                    await this.setSelectedFeatures(featureSet);
                    //if featureDetails not open then add it to the list else just reInit flowItems which will update details with newly selected features
                    // eslint-disable-next-line unicorn/prefer-ternary
                    if (this._flowItems.length && this._flowItems[this._flowItems.length - 1] !== "feature-details") {
                        this._flowItems = [...this._flowItems, "feature-details"];
                    }
                    else {
                        this._flowItems = [...this._flowItems];
                    }
                }
            }
        }
    }
    /**
     * Handles updating the current layer expressions and definition expression for the selected layer
     * @protected
     */
    async handleSelectedLayersFilter() {
        if (this._selectedLayer) {
            const currentLayerExpressions = this.layerExpressions ? structuredClone(this.layerExpressions.filter(exp => exp.id === this._selectedLayerId)) : [];
            if (this._t9nLayerExpressions != null) {
                this.handleLayerExpressionsT9n(currentLayerExpressions, this._t9nLayerExpressions);
            }
            this._currentLayerExpressions = currentLayerExpressions;
            this.setActiveDefinitionExpressions();
        }
    }
    /**
   * Handles updating the previous layer's definition expression to it's initial definition expression
   * @protected
   */
    async handlePrevLayersFilter() {
        if (this._prevSelectedLayerId) {
            const prevLayer = await getLayerOrTable(this.mapView, this._prevSelectedLayerId);
            if (prevLayer) {
                prevLayer.definitionExpression = this._initDefExpressions[this._prevSelectedLayerId];
            }
        }
    }
    /**
     * Resets the selected layer's definition expression with the initial definition expression
     * @protected
     */
    resetFilterList() {
        void this._filterList?.forceReset();
        if (this._selectedLayer != null) {
            this._selectedLayer.definitionExpression = this._initDefExpressions[this._selectedLayerId];
            this._filterActive = false;
        }
    }
    /**
     * Sets the active definition expressions for the selected layer
     * @protected
     */
    setActiveDefinitionExpressions() {
        if (this._selectedLayer == null) {
            return;
        }
        const defExpressions = [];
        if (this._currentLayerExpressions?.length > 0) {
            const layerExpression = this._currentLayerExpressions[0];
            for (const expression of layerExpression.expressions) {
                const { active, definitionExpression } = expression;
                if (active && definitionExpression) {
                    defExpressions.push(`(${definitionExpression})`);
                }
            }
            this._filterActive = defExpressions.length > 0;
            this.updateFilterLayerDefExpression(defExpressions, layerExpression.operator);
        }
    }
    /**
     * Updates the selected layer's definition expression based on the active expressions
     * @protected
     */
    updateFilterLayerDefExpression(defExpressions, operator) {
        const initDefExpression = this._initDefExpressions[this._selectedLayerId];
        const combinedExpressions = defExpressions?.length > 0 && initDefExpression != null
            ? `(${defExpressions.join(operator)}) AND (${initDefExpression})`
            : defExpressions.length > 0
                ? defExpressions.join(operator)
                : initDefExpression;
        this._selectedLayer.definitionExpression = combinedExpressions;
    }
    /**
     * Sets the initial definition expressions for all the feature layers
     * @protected
     */
    setInitExpressions() {
        this._initDefExpressions = {};
        if (this.mapView == null) {
            return;
        }
        const map = this.mapView.map;
        map.allLayers.concat(map.allTables).forEach(layer => {
            if (layer.type !== "feature") {
                return;
            }
            const fl = layer;
            this._initDefExpressions[fl.id] = fl.definitionExpression;
        });
    }
    /**
     * Handles updating the layer expressions with the translated strings
     * @protected
     */
    handleLayerExpressionsT9n(layerExpressions, layerExpressionsT9n) {
        layerExpressions?.forEach(layerExpression => {
            const t9nLayerExpression = layerExpressionsT9n?.find(t9nLayerExpression => t9nLayerExpression.id === layerExpression.id);
            if (t9nLayerExpression != null) {
                layerExpression.title = t9nLayerExpression.title;
                layerExpression.expressions?.forEach(expression => {
                    const t9nExpression = t9nLayerExpression.expressions?.find(t9nExpression => t9nExpression.id === expression.id);
                    if (t9nExpression != null) {
                        expression.name = t9nExpression.name;
                    }
                });
            }
        });
    }
    static get watchers() { return {
        "isMobile": ["isMobileWatchHandler"],
        "locale": ["localeWatchHandler"],
        "mapView": ["mapViewWatchHandler"],
        "floorLevel": ["floorLevelWatchHandler"],
        "showMyReportsOnly": ["showMyReportsOnlyWatchHandler"],
        "layerExpressions": ["layerExpressionsWatchHandler"],
        "showFeatureSymbol": ["showFeatureSymbolWatchHandler"]
    }; }
    static get style() { return CrowdsourceReporterStyle0; }
}, [0, "crowdsource-reporter", {
        "center": [1],
        "commentButtonText": [1, "comment-button-text"],
        "commentSubmittedMessage": [1, "comment-submitted-message"],
        "defaultWebmap": [1, "default-webmap"],
        "description": [1],
        "enableAnonymousAccess": [4, "enable-anonymous-access"],
        "enableAnonymousComments": [4, "enable-anonymous-comments"],
        "enableComments": [4, "enable-comments"],
        "enableHome": [4, "enable-home"],
        "enableLogin": [4, "enable-login"],
        "enableNewReports": [4, "enable-new-reports"],
        "enableSearch": [4, "enable-search"],
        "enableZoom": [4, "enable-zoom"],
        "isMobile": [4, "is-mobile"],
        "layerExpressions": [16],
        "layerId": [1, "layer-id"],
        "level": [1],
        "locale": [1],
        "loginTitle": [1, "login-title"],
        "mapInfos": [16],
        "mapView": [16],
        "objectId": [1, "object-id"],
        "reportButtonText": [1, "report-button-text"],
        "reportingOptions": [16],
        "reportsHeader": [1, "reports-header"],
        "reportSubmittedMessage": [1, "report-submitted-message"],
        "searchConfiguration": [16],
        "showComments": [4, "show-comments"],
        "showUserImageInCommentsList": [4, "show-user-image-in-comments-list"],
        "showFeatureSymbol": [4, "show-feature-symbol"],
        "showMyReportsOnly": [4, "show-my-reports-only"],
        "theme": [1],
        "zoomToScale": [2, "zoom-to-scale"],
        "floorLevel": [1, "floor-level"],
        "showFullCommentTitle": [4, "show-full-comment-title"],
        "_featureCreationFailedErrorMsg": [32],
        "_filterActive": [32],
        "_flowItems": [32],
        "_hasValidLayers": [32],
        "_mapInfo": [32],
        "_reportSubmitted": [32],
        "_selectedLayerName": [32],
        "_showSubmitCancelButton": [32],
        "_showLoadingIndicator": [32],
        "_sidePanelCollapsed": [32],
        "_translations": [32],
        "_updatedProgressBarStatus": [32],
        "_updatedSorting": [32],
        "_updatedSortOption": [32],
        "_commentSubmitted": [32],
        "_addingCommentFailed": [32],
        "updateLayerExpressionsT9n": [64]
    }, undefined, {
        "isMobile": ["isMobileWatchHandler"],
        "locale": ["localeWatchHandler"],
        "mapView": ["mapViewWatchHandler"],
        "floorLevel": ["floorLevelWatchHandler"],
        "showMyReportsOnly": ["showMyReportsOnlyWatchHandler"],
        "layerExpressions": ["layerExpressionsWatchHandler"],
        "showFeatureSymbol": ["showFeatureSymbolWatchHandler"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["crowdsource-reporter", "create-feature", "create-related-feature", "delete-button", "delete-dialog", "edit-card", "feature-details", "feature-list", "info-card", "instant-apps-filter-list", "instant-apps-social-share", "layer-list"];
    components.forEach(tagName => { switch (tagName) {
        case "crowdsource-reporter":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, CrowdsourceReporter$1);
            }
            break;
        case "create-feature":
            if (!customElements.get(tagName)) {
                defineCustomElement$c();
            }
            break;
        case "create-related-feature":
            if (!customElements.get(tagName)) {
                defineCustomElement$b();
            }
            break;
        case "delete-button":
            if (!customElements.get(tagName)) {
                defineCustomElement$a();
            }
            break;
        case "delete-dialog":
            if (!customElements.get(tagName)) {
                defineCustomElement$9();
            }
            break;
        case "edit-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$8();
            }
            break;
        case "feature-details":
            if (!customElements.get(tagName)) {
                defineCustomElement$7();
            }
            break;
        case "feature-list":
            if (!customElements.get(tagName)) {
                defineCustomElement$6();
            }
            break;
        case "info-card":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "instant-apps-filter-list":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "instant-apps-social-share":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "layer-list":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
    } });
}
defineCustomElement$1();

const CrowdsourceReporter = CrowdsourceReporter$1;
const defineCustomElement = defineCustomElement$1;

export { CrowdsourceReporter, defineCustomElement };
