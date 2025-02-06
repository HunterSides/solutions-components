/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
/** @license
 * Copyright 2022 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { Host, h, Fragment } from "@stencil/core";
import { getLocaleComponentStrings } from "../../utils/locale";
import { loadModules } from "../../utils/loadModules";
import { getAllLayers, getAllTables, getFeatureLayerView, getLayerOrTable, getMapLayerHash, highlightFeatures } from "../../utils/mapViewUtils";
import { queryFeaturesByID } from "../../utils/queryUtils";
export class CrowdsourceReporter {
    constructor() {
        this.center = undefined;
        this.commentButtonText = undefined;
        this.commentSubmittedMessage = undefined;
        this.defaultWebmap = "";
        this.description = undefined;
        this.enableAnonymousAccess = undefined;
        this.enableAnonymousComments = undefined;
        this.enableComments = undefined;
        this.enableHome = true;
        this.enableLogin = undefined;
        this.enableNewReports = undefined;
        this.enableSearch = true;
        this.enableSnapping = false;
        this.enableZoom = true;
        this.isMobile = undefined;
        this.layerExpressions = [];
        this.layerId = undefined;
        this.level = undefined;
        this.locale = undefined;
        this.loginTitle = undefined;
        this.mapInfos = [];
        this.mapView = undefined;
        this.objectId = undefined;
        this.reportButtonText = undefined;
        this.reportingOptions = undefined;
        this.reportsHeader = undefined;
        this.reportSubmittedMessage = undefined;
        this.searchConfiguration = undefined;
        this.showComments = undefined;
        this.showUserImageInCommentsList = false;
        this.showFeatureSymbol = false;
        this.showMyReportsOnly = false;
        this.submitNewReportsMessage = undefined;
        this.theme = "light";
        this.zoomToScale = undefined;
        this.floorLevel = undefined;
        this.showFullCommentTitle = true;
        this.filterByMapExtent = false;
        this.sortOption = "newest";
        this._featureCreationFailedErrorMsg = undefined;
        this._filterActive = false;
        this._flowItems = [];
        this._hasValidLayers = false;
        this._mapInfo = undefined;
        this._reportSubmitted = false;
        this._selectedLayerName = undefined;
        this._showSubmitCancelButton = false;
        this._showLoadingIndicator = false;
        this._sidePanelCollapsed = false;
        this._translations = undefined;
        this._updatedProgressBarStatus = 25;
        this._updatedSorting = undefined;
        this._updatedSortOption = "newest";
        this._commentSubmitted = false;
        this._addingCommentFailed = false;
        this._filterOpen = false;
    }
    //--------------------------------------------------------------------------
    //
    //  Host element access
    //
    //--------------------------------------------------------------------------
    el;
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
    async isMobileWatchHandler(isMobile) {
        this.updatePanelState(false, this._showFullPanel);
        if (isMobile && this._flowItems[this._flowItems.length - 1] === "filter-panel") {
            // while switching always first take back from filter panel to store currentLayerExpressions to restore the filter applied
            await this.backFromFilterPanel();
            this._filterOpen = true;
        }
        else if (!isMobile && this._filterOpen) {
            await this._closeFilter();
            this._flowItems = [...this._flowItems, "filter-panel"];
        }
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
            this.refreshLists();
        }
    }
    /**
     * Called each time the filterByMapExtent prop is changed
     */
    filterByMapExtentChangeWatchHandler() {
        this.refreshLists();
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
        if (this._flowItems.includes('filter-panel') || this._filterOpen) {
            void this._filterList?.updateInitDefExpressions({ initDefExpressions: this._initDefExpressions });
        }
    }
    /**
     * Renders the component.
     */
    render() {
        const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
        return (h(Host, { key: 'b262a653d9af3a8f332f416af7f297cc15ac3355' }, this._reportSubmitted && h("calcite-alert", { key: 'efe33e5ec3ed708d21f8464aa70eb7ce9a258035', "auto-close": true, class: themeClass + " report-submitted-msg", icon: "check-circle", kind: "success", label: "", onCalciteAlertClose: () => { this._reportSubmitted = false; }, open: true, placement: "top" }, h("div", { key: '6c6a35bc84da9a13241313dd15dc4a5905f59866', slot: "message" }, this.reportSubmittedMessage ? this.reportSubmittedMessage : this._translations.submitMsg)), this._featureCreationFailedErrorMsg && h("calcite-alert", { key: '21d8064c4bf5c0dd118cd012d9d30d2998011a00', "auto-close": true, class: themeClass, icon: "x-octagon", kind: "danger", label: "", onCalciteAlertClose: () => { this._featureCreationFailedErrorMsg = ""; }, open: true, placement: "top" }, h("div", { key: '93e68814f1f3cf62d9ed4d6673aec8124cfa0a4f', slot: "title" }, this._translations.error), h("div", { key: '156cd9169dbcbeafa605620938ba9aeccd0f9401', slot: "message" }, this._featureCreationFailedErrorMsg)), this._commentSubmitted && h("calcite-alert", { key: '2cb152fe6734f80f6d9714c3597aaf064ffffd57', "auto-close": true, class: 'report-submitted ' + themeClass, icon: "check-circle", kind: "success", label: "", onCalciteAlertClose: () => { this._commentSubmitted = false; }, open: true, placement: "top" }, h("div", { key: '33369e8086740651ef26bfc765448fb6bded03fe', slot: "message" }, this.commentSubmittedMessage || this._translations.commentSubmittedMsg)), this._addingCommentFailed && h("calcite-alert", { key: '5b4fbac03c85e82e2bb11611772186140d0419e9', "auto-close": true, class: themeClass, icon: "x-octagon", kind: "danger", label: "", onCalciteAlertClose: () => { this._addingCommentFailed = false; }, open: true, placement: "top" }, h("div", { key: '31bd9f781304d1493dcbbee5914369742c8c0e03', slot: "title" }, this._translations.error), h("div", { key: '7844073654d79069fe7e54c72ec7bc85a1e77436', slot: "message" }, this._translations.addingCommentFailedMsg)), h("div", { key: '17eca819f0141e4945deb8013aa662d5b3c27626' }, h("calcite-shell", { key: 'c07f28fa3733f6be3a22d813a267e77a05038f3e', "content-behind": true }, this._getReporter())), this.isMobile && this.filterModal()));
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
     * Show filter component in modal
     * @returns node to interact with any configured filters for the current layer
     */
    filterModal() {
        //get layer expression for current selected layer
        const currentLayersExpressions = this.layerExpressions ? this.layerExpressions.filter((exp) => exp.id === this._selectedLayerId) : [];
        return (currentLayersExpressions.length > 0 &&
            h("calcite-modal", { "aria-labelledby": "modal-title", class: "modal", kind: "brand", onCalciteModalClose: () => void this._closeFilter(), open: this._filterOpen, widthScale: "s" }, h("div", { class: "display-flex align-center", id: "modal-title", slot: "header" }, this._translations?.filterLayerTitle?.replace("{{title}}", this._selectedLayerName)), h("div", { slot: "content" }, h("instant-apps-filter-list", { autoUpdateUrl: false, closeBtn: true, closeBtnOnClick: () => void this._closeFilter(), comboboxOverlayPositioning: "fixed", layerExpressions: this._currentLayerExpressions, onFilterListReset: () => {
                    this._filterActive = false;
                    void this._featureList.refresh();
                }, onFilterUpdate: () => this._handleFilterUpdate(this._filterList?.filterCount > 0), ref: (el) => this._filterList = el, resetBtn: true, resetFiltersOnDisconnect: false, view: this.mapView, zoomBtn: false }))));
    }
    /**
     * When true the filter modal will be displayed
     * @protected
     */
    _toggleFilter() {
        this._filterOpen = !this._filterOpen;
    }
    /**
     * Close the filter modal
     * @protected
     */
    async _closeFilter() {
        this._filterOpen = false;
        if (this._filterList != null) {
            this._currentLayerExpressions = await this._filterList.getCurrentLayerExpressions();
        }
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
        return (h("calcite-popover", { autoClose: true, label: "", offsetDistance: 0, placement: this.isMobile ? "leading-start" : "bottom-start", pointerDisabled: true, referenceElement: "sort-popover" }, h("calcite-list", { label: "", "selection-mode": "single-persist" }, h("calcite-list-item", { label: this._translations.sortNewest, onCalciteListItemSelect: () => { void this.sortOptionClick(this._selectedLayer.objectIdField, "desc", "newest"); }, selected: this._updatedSortOption === "newest", value: "newest" }), h("calcite-list-item", { label: this._translations.sortOldest, onCalciteListItemSelect: () => { void this.sortOptionClick(this._selectedLayer.objectIdField, "asc", "oldest"); }, selected: this._updatedSortOption === "oldest", value: "oldest" }), canSortByVotes &&
            h(Fragment, null, h("calcite-list-item", { label: this._translations.sortHighestVoted, onCalciteListItemSelect: () => { void this.sortOptionClick(this.reportingOptions[this._selectedLayerId].likeField, "desc", "highestVoted"); }, selected: this._updatedSortOption === "highestVoted", value: "highestVoted" }), h("calcite-list-item", { label: this._translations.sortLowestVoted, onCalciteListItemSelect: () => { void this.sortOptionClick(this.reportingOptions[this._selectedLayerId].likeField, "asc", "lowestVoted"); }, selected: this._updatedSortOption === "lowestVoted", value: "lowestVoted" })))));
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
            h("calcite-button", { appearance: "solid", onClick: this.navigateToChooseCategory.bind(this), slot: "footer", width: "full" }, this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText), h("calcite-panel", { "full-height": true, "full-width": true }, h("layer-list", { applyLayerViewFilter: this.showMyReportsOnly, class: "height-full", filterByMapExtent: this.filterByMapExtent, layers: this._editableLayerIds?.length > 0 ? this._editableLayerIds : this._layers, locale: this.locale, mapView: this.mapView, onLayerSelect: this.displayFeaturesList.bind(this), onLayersListLoaded: this.layerListLoaded.bind(this), ref: el => this._layerList = el, showFeatureCount: true, showNextIcon: true }))));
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
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._selectedLayerName, onCalciteFlowItemBack: this.backFromCreateFeaturePanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-create" }, this._showSubmitCancelButton && h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", onClick: this.onCreateFeatureSubmitButtonClick.bind(this), width: "full" }, this._translations.submit), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromCreateFeaturePanel.bind(this), width: "full" }, this._translations.cancel)), h("calcite-panel", { "full-height": true, "full-width": true }, h("div", { class: "progress-bar" }, h("calcite-progress", { type: "determinate", value: this._updatedProgressBarStatus })), h("create-feature", { customizeSubmit: true, enableSearch: true, enableSnapping: this.enableSnapping, floorLevel: this.floorLevel, formElements: this._formElements.find(elm => elm.id === this._selectedLayerId), isMobile: this.isMobile, locale: this.locale, mapView: this.mapView, onDrawComplete: this.onFormReady.bind(this), onEditingAttachment: this.showSubmitCancelButton.bind(this), onFail: this.createFeatureFailed.bind(this), onModeChanged: this.backFromCreateFeaturePanel.bind(this), onProgressStatus: this.updatedProgressStatus.bind(this), onSuccess: this.onReportSubmitted.bind(this), ref: el => this._createFeature = el, searchConfiguration: this.searchConfiguration, selectedLayerId: this._selectedLayerId, submitNewReportsMessage: this.submitNewReportsMessage }))));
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
        // Check if user is present on the layer panel or if first component is feature list then only allow to store the non-reporting valid layers to avoid the feature visbility issue on map
        const presentOnLayerListPanel = this._layerList && this._flowItems[this._flowItems.length - 1] === "layer-list" || this._flowItems[0] === "feature-list";
        if (presentOnLayerListPanel) {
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
    }
    /**
     * On click of layer list item show feature list
     * @param evt Event which has details of selected layerId and layerName
     * @protected
     */
    async displayFeaturesList(evt) {
        await this.setSelectedLayer(evt.detail.layerId, evt.detail.layerName);
        void this.updateSortingOptions();
        void this.handleSelectedLayersFilter();
        this._flowItems = [...this._flowItems, "feature-list"];
        this._prevSelectedLayerId = this._selectedLayerId;
    }
    /**
     * Updates the sorting options based on the selected sort preference.
     * @protected
     */
    updateSortingOptions() {
        const sortingOption = this.sortOption === "" ? "newest" : this.sortOption;
        const sortOrder = sortingOption === "oldest" || sortingOption === "lowestVoted" ? "asc" : "desc";
        const likeField = this.reportingOptions?.[this._selectedLayerId]?.like ? this.reportingOptions?.[this._selectedLayerId]?.likeField : "";
        const sortField = (sortingOption === "newest" || sortingOption === "oldest") ? this._selectedLayer.objectIdField : likeField;
        this._updatedSorting = {
            field: sortField,
            order: sortOrder
        };
        this._updatedSortOption = !likeField && (sortingOption === "highestVoted" || sortingOption === "lowestVoted") ? "newest" : sortingOption;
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
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: layerName, loading: !this.isMobile && this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-list" }, this._toggleSort(), h("calcite-action", { icon: "sort-ascending-arrow", id: "sort-popover", slot: "header-actions-end", text: this._translations.sort, title: this._translations.sort }), showFilterIcon && h("calcite-action", { icon: "filter", indicator: this._filterActive, onClick: () => { this.isMobile ? this._toggleFilter() : this._flowItems = [...this._flowItems, "filter-panel"]; }, slot: "header-actions-end", text: this._translations.filter, title: this._translations.filter }), this.isMobile && this.getActionToExpandCollapsePanel(), this.enableNewReports && canCreateReports &&
            h("calcite-button", { appearance: "solid", onClick: this.navigateToCreateFeature.bind(this), slot: "footer", width: "full" }, this.reportButtonText ? this.reportButtonText : this._translations.createReportButtonText), h("calcite-panel", { "full-height": true }, h("feature-list", { applyLayerViewFilter: this.showMyReportsOnly, class: "height-full", filterByMapExtent: this.filterByMapExtent, highlightOnHover: true, locale: this.locale, mapView: this.mapView, noFeaturesFoundMsg: this._translations.featureErrorMsg, onFeatureSelect: this.onFeatureSelectFromList.bind(this), pageSize: 30, ref: el => this._featureList = el, reportingOptions: this.reportingOptions, selectedLayerId: layerId, showFeatureSymbol: this.showFeatureSymbol, sortingInfo: this._updatedSorting }))));
    }
    /**
     * Returns the calcite-flow item for filter
     * @returns Node
     * @protected
     */
    getFilterPanel() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._translations?.filterLayerTitle?.replace("{{title}}", this._selectedLayerName), loading: this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromFilterPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "filter-panel" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("div", { class: "width-full", slot: "footer" }, h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", disabled: !this._filterActive, onClick: this.resetFilterList.bind(this), width: "full" }, this._translations.resetFilter), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromFilterPanel.bind(this), width: "full" }, this._translations.close))), h("calcite-panel", { "full-height": true }, h("instant-apps-filter-list", { autoUpdateUrl: false, closeBtnOnClick: () => undefined, comboboxOverlayPositioning: "fixed", layerExpressions: this._currentLayerExpressions, onFilterListReset: () => void this._handleFilterListReset(), onFilterUpdate: () => void this._handleFilterUpdate(this._filterList?.filterCount > 0), ref: (el) => this._filterList = el, resetBtn: false, resetFiltersOnDisconnect: false, view: this.mapView, zoomBtn: false }))));
    }
    /**
     * Returns the calcite-flow item for feature details
     * @returns Node
     */
    getFeatureDetailsFlowItem() {
        const showCommentBtn = this._getLayersConfig(this._selectedLayerId)?.comment && this._selectedLayer.relationships.length > 0 && this._relatedTable;
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._selectedLayerName, loading: this._showLoadingIndicator, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "feature-details" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("instant-apps-social-share", { autoUpdateShareUrl: false, class: "share-node", embed: false, popoverButtonIconScale: "s", ref: el => this._shareNode = el, removePopoverOffset: true, scale: "m", shareButtonColor: "neutral", shareButtonType: "action", slot: "header-actions-end", socialMedia: true, view: this.mapView }), this._selectedFeature.length > 1 && this.getFeaturesPagination(), h("calcite-panel", null, h("feature-details", { class: 'full-height', enableSnapping: this.enableSnapping, graphics: this._selectedFeature, layerItemsHash: this._layerItemsHash, locale: this.locale, mapView: this.mapView, onAddComment: this.showAddCommentsPanel.bind(this), onCommentSelect: this.onCommentSelectFromList.bind(this), onFeatureSelectionChange: this.selectionChanged.bind(this), onLikeOrDislikeClicked: () => { void this._featureList.refresh(true); }, onLoadingStatus: (evt) => void this.updatingFeatureDetails(evt.detail), ref: el => this._featureDetails = el, reportingOptions: this.reportingOptions, showFullCommentTitle: this.showFullCommentTitle, showUserImageInCommentsList: this.showUserImageInCommentsList }), showCommentBtn &&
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
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._relatedTable.title, onCalciteFlowItemBack: this.backFromSelectedPanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "comment-details" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("calcite-panel", { "full-height": true }, h("info-card", { allowEditing: false, enableSnapping: this.enableSnapping, graphics: this._selectedRelatedFeature, highlightEnabled: false, isLoading: false, isMobile: false, locale: this.locale, mapView: this.mapView, paginationEnabled: false }))));
    }
    /**
     * Returns the calcite-flow item for add comment
     * @returns Node
     */
    getAddCommentFlowItem() {
        return (h("calcite-flow-item", { collapsed: this.isMobile && this._sidePanelCollapsed, heading: this._relatedTable.title, onCalciteFlowItemBack: this.backFromCreateRelatedFeaturePanel.bind(this), selected: this._flowItems[this._flowItems.length - 1] === "add-comment" }, this.isMobile && this.getActionToExpandCollapsePanel(), h("div", { class: "width-full", slot: "footer" }, this._showSubmitCancelButton && h("div", { class: "width-full", slot: "footer" }, h("calcite-button", { appearance: "solid", class: "footer-top-button footer-button", onClick: this.onCreateRelatedFeatureSubmitButtonClick.bind(this), width: "full" }, this._translations.submit), h("calcite-button", { appearance: "outline", class: "footer-button", onClick: this.backFromCreateRelatedFeaturePanel.bind(this), width: "full" }, this._translations.cancel))), h("calcite-panel", null, h("create-related-feature", { customizeSubmit: true, enableSnapping: this.enableSnapping, locale: this.locale, mapView: this.mapView, onFail: this.addCommentFailed.bind(this), onFormReady: this.onFormReady.bind(this), onIsActionPending: this.showSubmitCancelButton.bind(this), onSuccess: this.onCommentSubmitted.bind(this), ref: el => this._createRelatedFeature = el, selectedFeature: this._currentFeature, table: this._relatedTable }))));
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
     * Refreshes the layer and feature list
     * @protected
     */
    refreshLists() {
        // added setTimeout for when the value of prop is updated then refresh the lists
        setTimeout(() => {
            // refresh layer list when user is on layer list panel
            if (this._layerList && this._flowItems[this._flowItems.length - 1] === "layer-list") {
                void this._layerList.refresh();
            }
            if (this._featureList) {
                void this._featureList.refresh();
            }
        }, 50);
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
        void this.updateSortingOptions();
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
    static get is() { return "crowdsource-reporter"; }
    static get originalStyleUrls() {
        return {
            "$": ["crowdsource-reporter.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["crowdsource-reporter.css"]
        };
    }
    static get properties() {
        return {
            "center": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Semicolon delimited numbers that will be used as the maps center point from URL params"
                },
                "getter": false,
                "setter": false,
                "attribute": "center",
                "reflect": false
            },
            "commentButtonText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: User configurable text to display for the comment button"
                },
                "getter": false,
                "setter": false,
                "attribute": "comment-button-text",
                "reflect": false
            },
            "commentSubmittedMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: User configurable nessage to display when a comment is submitted"
                },
                "getter": false,
                "setter": false,
                "attribute": "comment-submitted-message",
                "reflect": false
            },
            "defaultWebmap": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Item ID of the web map that should be selected by default"
                },
                "getter": false,
                "setter": false,
                "attribute": "default-webmap",
                "reflect": false,
                "defaultValue": "\"\""
            },
            "description": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The text that will display under the title on the landing page"
                },
                "getter": false,
                "setter": false,
                "attribute": "description",
                "reflect": false
            },
            "enableAnonymousAccess": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the anonymous users will be allowed to submit reports and comments"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-anonymous-access",
                "reflect": false
            },
            "enableAnonymousComments": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the anonymous users will be allowed to submit comments"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-anonymous-comments",
                "reflect": false
            },
            "enableComments": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the user will be allowed to submit comments"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-comments",
                "reflect": false
            },
            "enableHome": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: when true the home widget will be available"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-home",
                "reflect": false,
                "defaultValue": "true"
            },
            "enableLogin": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the user will be provided a login page"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-login",
                "reflect": false
            },
            "enableNewReports": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the user will be allowed to submit new reports"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-new-reports",
                "reflect": false
            },
            "enableSearch": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: when true the search widget will be available"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-search",
                "reflect": false,
                "defaultValue": "true"
            },
            "enableSnapping": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "When true the snapping options will be exposed"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-snapping",
                "reflect": false,
                "defaultValue": "false"
            },
            "enableZoom": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: when true the zoom widget will be available"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-zoom",
                "reflect": false,
                "defaultValue": "true"
            },
            "isMobile": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the application will be in mobile mode, controls the mobile or desktop view"
                },
                "getter": false,
                "setter": false,
                "attribute": "is-mobile",
                "reflect": false
            },
            "layerExpressions": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ILayerExpression[]",
                    "resolved": "ILayerExpression[]",
                    "references": {
                        "ILayerExpression": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ILayerExpression"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "ILayerExpression[]: Array of layer expressions for layers (filter configuration)"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "layerId": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Layer id of the feature from URL params"
                },
                "getter": false,
                "setter": false,
                "attribute": "layer-id",
                "reflect": false
            },
            "level": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Id of the zoom level from URL params"
                },
                "getter": false,
                "setter": false,
                "attribute": "level",
                "reflect": false
            },
            "locale": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Locale to use for translation of stings in the UI"
                },
                "getter": false,
                "setter": false,
                "attribute": "locale",
                "reflect": false
            },
            "loginTitle": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The text that will display at the top of the landing page"
                },
                "getter": false,
                "setter": false,
                "attribute": "login-title",
                "reflect": false
            },
            "mapInfos": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "IMapInfo[]",
                    "resolved": "IMapInfo[]",
                    "references": {
                        "IMapInfo": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::IMapInfo"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "IMapInfo[]: array of map infos (name and id)"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "mapView": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.MapView",
                    "resolved": "MapView",
                    "references": {
                        "___esri": {
                            "location": "global",
                            "id": "global::___esri"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html"
                },
                "getter": false,
                "setter": false
            },
            "objectId": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Object id of the feature from URL params"
                },
                "getter": false,
                "setter": false,
                "attribute": "object-id",
                "reflect": false
            },
            "reportButtonText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The word(s) to display in the reports submit button"
                },
                "getter": false,
                "setter": false,
                "attribute": "report-button-text",
                "reflect": false
            },
            "reportingOptions": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "IReportingOptions",
                    "resolved": "IReportingOptions",
                    "references": {
                        "IReportingOptions": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::IReportingOptions"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "IReportingOptions: Key options for reporting"
                },
                "getter": false,
                "setter": false
            },
            "reportsHeader": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The word(s) to display in the reports header"
                },
                "getter": false,
                "setter": false,
                "attribute": "reports-header",
                "reflect": false
            },
            "reportSubmittedMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The message to display when the report has been submitted"
                },
                "getter": false,
                "setter": false,
                "attribute": "report-submitted-message",
                "reflect": false
            },
            "searchConfiguration": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ISearchConfiguration",
                    "resolved": "ISearchConfiguration",
                    "references": {
                        "ISearchConfiguration": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISearchConfiguration"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "ISearchConfiguration: Configuration details for the Search widget"
                },
                "getter": false,
                "setter": false
            },
            "showComments": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the comments from all users will be visible"
                },
                "getter": false,
                "setter": false,
                "attribute": "show-comments",
                "reflect": false
            },
            "showUserImageInCommentsList": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the profile image of the comment creator will be shown in the comments list"
                },
                "getter": false,
                "setter": false,
                "attribute": "show-user-image-in-comments-list",
                "reflect": false,
                "defaultValue": "false"
            },
            "showFeatureSymbol": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true the feature symbology of the feature will shown in the features list"
                },
                "getter": false,
                "setter": false,
                "attribute": "show-feature-symbol",
                "reflect": false,
                "defaultValue": "false"
            },
            "showMyReportsOnly": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "boolean: To show only those features which are created by the logged in user"
                },
                "getter": false,
                "setter": false,
                "attribute": "show-my-reports-only",
                "reflect": false,
                "defaultValue": "false"
            },
            "submitNewReportsMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Text to be displayed that will allow user to know they can submit new reports"
                },
                "getter": false,
                "setter": false,
                "attribute": "submit-new-reports-message",
                "reflect": false
            },
            "theme": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "theme",
                    "resolved": "\"dark\" | \"light\"",
                    "references": {
                        "theme": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::theme"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "theme: \"light\" | \"dark\" theme to be used"
                },
                "getter": false,
                "setter": false,
                "attribute": "theme",
                "reflect": false,
                "defaultValue": "\"light\""
            },
            "zoomToScale": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "number: default scale to zoom to when zooming to a single point feature"
                },
                "getter": false,
                "setter": false,
                "attribute": "zoom-to-scale",
                "reflect": false
            },
            "floorLevel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: selected floor level"
                },
                "getter": false,
                "setter": false,
                "attribute": "floor-level",
                "reflect": false
            },
            "showFullCommentTitle": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When false comment will shown in single line in the comments list"
                },
                "getter": false,
                "setter": false,
                "attribute": "show-full-comment-title",
                "reflect": false,
                "defaultValue": "true"
            },
            "filterByMapExtent": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "boolean: When true only the features from current extent will be shown"
                },
                "getter": false,
                "setter": false,
                "attribute": "filter-by-map-extent",
                "reflect": false,
                "defaultValue": "false"
            },
            "sortOption": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: sorting option to show the feature list"
                },
                "getter": false,
                "setter": false,
                "attribute": "sort-option",
                "reflect": false,
                "defaultValue": "\"newest\""
            }
        };
    }
    static get states() {
        return {
            "_featureCreationFailedErrorMsg": {},
            "_filterActive": {},
            "_flowItems": {},
            "_hasValidLayers": {},
            "_mapInfo": {},
            "_reportSubmitted": {},
            "_selectedLayerName": {},
            "_showSubmitCancelButton": {},
            "_showLoadingIndicator": {},
            "_sidePanelCollapsed": {},
            "_translations": {},
            "_updatedProgressBarStatus": {},
            "_updatedSorting": {},
            "_updatedSortOption": {},
            "_commentSubmitted": {},
            "_addingCommentFailed": {},
            "_filterOpen": {}
        };
    }
    static get events() {
        return [{
                "method": "togglePanel",
                "name": "togglePanel",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when toggle panel button is clicked in reporter"
                },
                "complexType": {
                    "original": "{ panelState: boolean, isFormOpen: boolean }",
                    "resolved": "{ panelState: boolean; isFormOpen: boolean; }",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "updateLayerExpressionsT9n": {
                "complexType": {
                    "signature": "(t9nLayerExpressions: ILayerExpression[]) => Promise<void>",
                    "parameters": [{
                            "name": "t9nLayerExpressions",
                            "type": "ILayerExpression[]",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "ILayerExpression": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ILayerExpression"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Method to update layerExpressions with the translated values",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "isMobile",
                "methodName": "isMobileWatchHandler"
            }, {
                "propName": "locale",
                "methodName": "localeWatchHandler"
            }, {
                "propName": "mapView",
                "methodName": "mapViewWatchHandler"
            }, {
                "propName": "floorLevel",
                "methodName": "floorLevelWatchHandler"
            }, {
                "propName": "showMyReportsOnly",
                "methodName": "showMyReportsOnlyWatchHandler"
            }, {
                "propName": "filterByMapExtent",
                "methodName": "filterByMapExtentChangeWatchHandler"
            }, {
                "propName": "layerExpressions",
                "methodName": "layerExpressionsWatchHandler"
            }, {
                "propName": "showFeatureSymbol",
                "methodName": "showFeatureSymbolWatchHandler"
            }];
    }
}
