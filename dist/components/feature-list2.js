/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';
import { l as loadModules } from './loadModules.js';
import { P as PopupUtils } from './popupUtils.js';
import { g as getLayerOrTable, c as getFeatureLayerView, h as highlightFeatures } from './mapViewUtils.js';
import { g as getLocaleComponentStrings } from './locale.js';

const featureListCss = ":host{display:block}.width-full{width:100%}.pagination{display:flex;justify-content:center}.error-msg{padding:10px;width:calc(100% - 20px)}.feature-list-popup-title{font-weight:500;white-space:pre-line}.feature-list-popup-title-small{font-size:small;white-space:pre-line}.feature-list-popup-title-padding{padding:10px 12px}.feature-list-popup-title-padding-reduced{padding:10px 0}.profile-img{margin:0 0.75rem;min-width:32px}.like-container{display:flex;align-items:center;gap:5px;color:gray !important;font-style:italic}.feature-symbol{padding:3px 10px;min-width:30px;display:flex;justify-content:center}";
const FeatureListStyle0 = featureListCss;

const FeatureList = /*@__PURE__*/ proxyCustomElement(class FeatureList extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.featureSelect = createEvent(this, "featureSelect", 7);
        /**
         * string[]: Valid field types for like
         */
        this._validFieldTypes = ["small-integer", "integer", "big-integer", "single", "long"];
        /**
         * boolean: When true configured like field is available in selected layer
         */
        this._likeFieldAvailable = false;
        this.selectedLayerId = undefined;
        this.mapView = undefined;
        this.noFeaturesFoundMsg = undefined;
        this.pageSize = 100;
        this.highlightOnMap = false;
        this.highlightOnHover = false;
        this.locale = undefined;
        this.sortingInfo = undefined;
        this.whereClause = undefined;
        this.textSize = "large";
        this.showInitialLoading = true;
        this.showErrorWhenNoFeatures = true;
        this.showUserImageInList = false;
        this.showFeatureSymbol = false;
        this.applyLayerViewFilter = false;
        this.reportingOptions = undefined;
        this._featureItems = [];
        this._featuresCount = 0;
        this._isLoading = false;
        this._translations = undefined;
    }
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
    /**
     * Watch for selectedLayerId change and update layer instance and features list for new layerId
     */
    async selectedLayerWatchHandler() {
        this._selectedLayer = await getLayerOrTable(this.mapView, this.selectedLayerId);
        await this.initializeFeatureItems();
    }
    /**
     * Watch for sorting field or order change and update the features list
     */
    async sortingInfoWatchHandler() {
        await this.initializeFeatureItems();
    }
    /**
     * Watch for whereclause change and update the features list
     */
    async whereClauseHandler() {
        await this.initializeFeatureItems();
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    /**
     * Refresh the feature list which will fetch the latest features and update the features list
     * @param maintainPageState If true feature list page state will be maintained
     * @returns Promise that resolves when the operation is complete
     */
    async refresh(maintainPageState) {
        if (maintainPageState && this._pagination) {
            const event = {
                target: {
                    startItem: this._pagination.startItem
                }
            };
            await this.pageChanged(event);
        }
        else {
            await this.initializeFeatureItems();
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     * @returns Promise when complete
     */
    async componentWillLoad() {
        await this.initModules();
        await this._getTranslations();
        this._isLoading = this.showInitialLoading;
        this._popupUtils = new PopupUtils();
        if (this.mapView && this.selectedLayerId) {
            this._selectedLayer = await getLayerOrTable(this.mapView, this.selectedLayerId);
        }
    }
    /**
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        await this.initializeFeatureItems();
    }
    /**
     * Renders the component.
     */
    render() {
        return (h("calcite-panel", { key: '321bcf42291d5847e763a82b184db5a53dfc9957', "full-height": true, "full-width": true }, this._isLoading && h("calcite-loader", { key: '7b228a9aa2166cc1729d2d83a4bbc56de46b19a8', label: "", scale: "m" }), this.showErrorWhenNoFeatures && this._featureItems.length === 0 && !this._isLoading &&
            h("calcite-notice", { key: '464f48097a1a70f6f67445a1d954b7f159f90d51', class: "error-msg", icon: "feature-details", kind: "info", open: true }, h("div", { key: '183a39f0017fb978fe79bfa6e598328a7b64387a', slot: "message" }, this.noFeaturesFoundMsg ? this.noFeaturesFoundMsg : this._translations.featureErrorMsg)), h("calcite-list", { key: '5f1115d64f426bc96af72488e619b3b44512ba08', label: "", "selection-appearance": "border", "selection-mode": "none" }, !this._isLoading && this._featureItems.length > 0 && this._featureItems), this._featuresCount > this.pageSize &&
            h("div", { key: 'b1d5287511e0100ab877ded1fb34f647fb011a87', class: "width-full", slot: "footer" }, h("calcite-pagination", { key: '519cac13f9115b608fc335eef5a4bb05956025dd', class: "pagination", "full-width": true, onCalcitePaginationChange: this.pageChanged.bind(this), "page-size": this.pageSize, ref: el => this._pagination = el, "start-item": "1", "total-items": this._featuresCount }))));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Load esri javascript api modules
     * @returns Promise resolving when function is done
     * @protected
     */
    async initModules() {
        const [Color, esriConfig, symbolUtils] = await loadModules([
            "esri/Color",
            "esri/config",
            "esri/symbols/support/symbolUtils"
        ]);
        this.Color = Color;
        this.esriConfig = esriConfig;
        this.symbolUtils = symbolUtils;
    }
    /**
     * Return the where condition string considering the defined where clause and layer's definition expression
     * @protected
     */
    async getWhereCondition() {
        var _a, _b;
        //By Default load all the features
        let whereClause = '1=1';
        //if where clause is defined use it
        if (this.whereClause) {
            whereClause = this.whereClause;
        }
        //if layer has definitionExpression append it to the where clause
        if ((_a = this._selectedLayer) === null || _a === void 0 ? void 0 : _a.definitionExpression) {
            whereClause = whereClause + ' AND ' + this._selectedLayer.definitionExpression;
        }
        // if layerView has any applied filter, use it
        if (this.applyLayerViewFilter) {
            const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
            if ((_b = selectedLayerView === null || selectedLayerView === void 0 ? void 0 : selectedLayerView.filter) === null || _b === void 0 ? void 0 : _b.where) {
                whereClause = whereClause + ' AND ' + selectedLayerView.filter.where;
            }
        }
        return whereClause;
    }
    /**
     * Initialize the features list using the selected layer
     * @protected
     */
    async initializeFeatureItems() {
        var _a;
        if (this._selectedLayer) {
            void ((_a = this._pagination) === null || _a === void 0 ? void 0 : _a.goTo("start"));
            this._isLoading = this.showInitialLoading;
            this._featureItems = await this.queryPage(0);
            const whereCondition = await this.getWhereCondition();
            const query = {
                where: whereCondition
            };
            this._featuresCount = await this._selectedLayer.queryFeatureCount(query);
            this._isLoading = false;
        }
    }
    /**
     * On page change get the next updated feature list
     * @param event page change event
     * @protected
     */
    async pageChanged(event) {
        this._isLoading = true;
        if (this._highlightHandle) {
            this._highlightHandle.remove();
            this._highlightHandle = null;
        }
        const page = event.target.startItem - 1;
        this._featureItems = await this.queryPage(page);
        this._isLoading = false;
    }
    /**
     * On feature click in feature list highlight the feature on the map
     * @param event feature clicked event
     * @param selectedFeature selected feature graphic
     * @protected
     */
    async featureClicked(event, selectedFeature) {
        //clear previous highlight and remove the highlightHandle
        this.clearHighlights();
        //highlight on map only if it is selected item
        if (this.highlightOnMap) {
            const selectedFeatureObjectId = Number(event.target.value);
            const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
            this._highlightHandle = await highlightFeatures([selectedFeatureObjectId], selectedLayerView, this.mapView, true);
        }
        await this.emitSelectedFeature(selectedFeature);
    }
    /**
     * Emit selected feature with its complete graphics and attributes
     * @param graphic selected feature graphic
     * @protected
     */
    async emitSelectedFeature(graphic) {
        const layer = graphic.layer;
        const query = layer.createQuery();
        query.returnGeometry = true;
        query.objectIds = [graphic.getObjectId()];
        const completeGraphic = await layer.queryFeatures(query);
        this.featureSelect.emit(completeGraphic.features[0]);
    }
    /**
     * On feature hover in feature list highlight the feature on the map
     * @param selectedFeature mouse hovered feature graphic
     * @protected
     */
    async onFeatureHover(selectedFeature) {
        //clear previous highlight and remove the highlightHandle
        this.clearHighlights();
        if (this.highlightOnHover) {
            const oId = selectedFeature.getObjectId();
            const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
            // this is a workaround added for https://github.com/Esri/solutions-components/issues/920
            if (this._highlights) {
                selectedLayerView.highlights = JSON.parse(this._highlights);
            }
            selectedLayerView.highlightOptions = { color: new this.Color("#FFFF00") };
            this._highlights = JSON.stringify(selectedLayerView.highlights);
            this._highlightHandle = selectedLayerView.highlight([oId]);
        }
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
     * Query the selected feature layer, in descending order of object id's
     * @param page 0th page number in the pagination item
     * @returns List of features items to be rendered
     * @protected
     */
    async queryPage(page) {
        var _a, _b;
        const featureLayer = this._selectedLayer;
        const sortField = ((_a = this.sortingInfo) === null || _a === void 0 ? void 0 : _a.field) ? this.sortingInfo.field : featureLayer.objectIdField;
        const sortOrder = ((_b = this.sortingInfo) === null || _b === void 0 ? void 0 : _b.order) ? this.sortingInfo.order : 'desc';
        const whereCondition = await this.getWhereCondition();
        const query = {
            start: page,
            num: this.pageSize,
            outFields: ["*"],
            returnGeometry: true,
            where: whereCondition,
            outSpatialReference: this.mapView.spatialReference.toJSON()
        };
        //sort only when sort field and order is valid
        if (sortField && sortOrder) {
            query.orderByFields = [sortField.toString() + " " + sortOrder];
        }
        const featureSet = await featureLayer.queryFeatures(query);
        return await this.createFeatureItem(featureSet);
    }
    /**
     * Creates list of items using the popup titles
     * @param featureSet Queried FeatureSet
     * @returns List of features items to be rendered
     * @protected
     */
    async createFeatureItem(featureSet) {
        const currentFeatures = featureSet === null || featureSet === void 0 ? void 0 : featureSet.features;
        const showLikeCount = this.reportingOptions && this.reportingOptions[this.selectedLayerId].like;
        const items = currentFeatures.map(async (feature) => {
            var _a;
            const popupTitle = await this._popupUtils.getPopupTitle(feature, this.mapView.map);
            //fetch the feature creator user info to show the creator user image
            let userInfo;
            let featureSymbol;
            if (this.showUserImageInList) {
                const creatorField = (_a = this._selectedLayer.editFieldsInfo) === null || _a === void 0 ? void 0 : _a.creatorField;
                // if feature's creator field is present then only we can fetch the information of user
                if (creatorField) {
                    userInfo = await this.getUserInformation(feature);
                }
            }
            if (this.showFeatureSymbol) {
                featureSymbol = await this.getFeatureSymbol(feature);
            }
            if (showLikeCount) {
                void this.getAbbreviatedLikeCount(feature);
            }
            return this.getFeatureItem(feature, popupTitle, featureSymbol, userInfo);
        });
        return Promise.all(items);
    }
    /**
     * Displays the abbrivated like count on the feature list
     * @param feature feature of the layer
     * @protected
     */
    getAbbreviatedLikeCount(feature) {
        const selectedLayer = this._selectedLayer;
        const likeField = this.reportingOptions[selectedLayer.id].likeField;
        selectedLayer.fields.forEach((eachField) => {
            if (this._validFieldTypes.indexOf(eachField.type) > -1) {
                if (eachField.name === likeField && this.reportingOptions[selectedLayer.id].like) {
                    this._likeFieldAvailable = true;
                    let likes = feature.attributes[likeField] || 0;
                    if (likes > 999) {
                        likes = likes > 999999 ? this._translations.millionsAbbreviation.replace("{{abbreviated_value}}", Math.floor(likes / 1000000).toString()) : this._translations.thousandsAbbreviation.replace("{{abbreviated_value}}", Math.floor(likes / 1000).toString());
                    }
                    this._abbreviatedLikeCount = likes;
                }
            }
        });
    }
    /**
     * Get each feature item
     * @param selectedFeature Each individual feature instance to be listed
     * @param popupTitle feature popup title
     * @param featureSymbol feature symbol preview html
     * @returns individual feature item to be rendered
     * @protected
     */
    getFeatureItem(selectedFeature, popupTitle, featureSymbol, userInfo) {
        var _a;
        //get the object id value of the feature
        const oId = selectedFeature.attributes[this._selectedLayer.objectIdField].toString();
        //use object id if popupTitle is null or undefined
        popupTitle = popupTitle !== null && popupTitle !== void 0 ? popupTitle : oId;
        // get the formatted like count
        const formattedLikeCount = Number(selectedFeature.attributes[(_a = this.reportingOptions) === null || _a === void 0 ? void 0 : _a[this._selectedLayer.id].likeField]).toLocaleString();
        const popupTitleClass = this.textSize === 'small' ? 'feature-list-popup-title-small' : 'feature-list-popup-title';
        const popupTitlePaddingClass = this.showUserImageInList || this.showFeatureSymbol ? 'feature-list-popup-title-padding-reduced' : 'feature-list-popup-title-padding';
        return (h("calcite-list-item", { onCalciteListItemSelect: (e) => { void this.featureClicked(e, selectedFeature); }, onMouseLeave: () => { void this.clearHighlights(); }, onMouseOver: () => { void this.onFeatureHover(selectedFeature); }, value: oId }, this.showUserImageInList &&
            h("calcite-avatar", { class: 'profile-img', "full-name": userInfo === null || userInfo === void 0 ? void 0 : userInfo.fullName, scale: "m", slot: "content-start", thumbnail: userInfo === null || userInfo === void 0 ? void 0 : userInfo.userProfileUrl, userId: userInfo === null || userInfo === void 0 ? void 0 : userInfo.id, username: (userInfo === null || userInfo === void 0 ? void 0 : userInfo.fullName) ? userInfo.username : undefined }), this.showFeatureSymbol &&
            h("div", { class: 'feature-symbol', ref: (el) => el && el.replaceChildren(featureSymbol), slot: "content-start" }), h("div", { class: `${popupTitleClass} ${popupTitlePaddingClass}`, slot: "content-start" }, popupTitle), this._likeFieldAvailable &&
            h("div", { class: "like-container", id: oId.concat("like"), slot: "content-end" }, h("span", null, this._abbreviatedLikeCount), h("calcite-icon", { icon: "thumbs-up", scale: 's' }), h("calcite-tooltip", { overlayPositioning: "fixed", placement: "top", "reference-element": oId.concat("like") }, formattedLikeCount)), h("calcite-icon", { flipRtl: true, icon: "chevron-right", scale: "s", slot: "content-end" })));
    }
    /**
     *
     * @param feature Each individual feature instance to be listed
     * @returns user information
     * @protected
     */
    async getUserInformation(feature) {
        var _a, _b, _c, _d;
        let creatorField = (_a = this._selectedLayer.editFieldsInfo) === null || _a === void 0 ? void 0 : _a.creatorField;
        if (feature.attributes.hasOwnProperty(creatorField.toLowerCase())) {
            creatorField = creatorField.toLowerCase();
        }
        else if (feature.attributes.hasOwnProperty(creatorField.toUpperCase())) {
            creatorField = creatorField.toUpperCase();
        }
        //get the user information
        let url = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${feature.attributes[creatorField]}?f=json&returnUserLicensedItems=true`;
        const userToken = (_c = (_b = this.mapView.map.portalItem.portal) === null || _b === void 0 ? void 0 : _b.credential) === null || _c === void 0 ? void 0 : _c.token;
        if (userToken) {
            url += `&token=${userToken}`;
        }
        const data = await fetch(url);
        const userInfo = await data.json();
        //construct the url to get the user profile image
        const userName = (_d = userInfo === null || userInfo === void 0 ? void 0 : userInfo.username) !== null && _d !== void 0 ? _d : feature.attributes[creatorField];
        let userProfileUrl = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${userName}/info/blob.png`;
        if ((userInfo === null || userInfo === void 0 ? void 0 : userInfo.access) && userToken) {
            userProfileUrl += `?token=${userToken}`;
        }
        userInfo.userProfileUrl = userProfileUrl;
        return userInfo;
    }
    /**
     * Creates a feature symbology
     * @param feature Each individual feature
     * @returns Feature symbology
     * @protected
     */
    async getFeatureSymbol(feature) {
        const nodeHtml = document.createElement('div');
        await this.symbolUtils.getDisplayedSymbol(feature).then(async (symbol) => {
            var _a, _b;
            symbol && await ((_a = this.symbolUtils) === null || _a === void 0 ? void 0 : _a.renderPreviewHTML(symbol, {
                node: nodeHtml
            }));
            if ((_b = nodeHtml.children) === null || _b === void 0 ? void 0 : _b.length) {
                const imgOrSvgElm = nodeHtml.children[0];
                if (imgOrSvgElm) {
                    const height = Number(imgOrSvgElm.getAttribute('height'));
                    const width = Number(imgOrSvgElm.getAttribute('width'));
                    if (width > 30) {
                        imgOrSvgElm.setAttribute('width', '30');
                    }
                    else if (width < 19) {
                        imgOrSvgElm.setAttribute('width', '20');
                    }
                    imgOrSvgElm.setAttribute('viewBox', `0 0 ${width} ${height}`);
                }
            }
        });
        return nodeHtml;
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
    get el() { return this; }
    static get watchers() { return {
        "locale": ["localeWatchHandler"],
        "selectedLayerId": ["selectedLayerWatchHandler"],
        "sortingInfo": ["sortingInfoWatchHandler"],
        "whereClause": ["whereClauseHandler"]
    }; }
    static get style() { return FeatureListStyle0; }
}, [0, "feature-list", {
        "selectedLayerId": [1, "selected-layer-id"],
        "mapView": [16],
        "noFeaturesFoundMsg": [1, "no-features-found-msg"],
        "pageSize": [2, "page-size"],
        "highlightOnMap": [4, "highlight-on-map"],
        "highlightOnHover": [4, "highlight-on-hover"],
        "locale": [1],
        "sortingInfo": [16],
        "whereClause": [1, "where-clause"],
        "textSize": [1, "text-size"],
        "showInitialLoading": [4, "show-initial-loading"],
        "showErrorWhenNoFeatures": [4, "show-error-when-no-features"],
        "showUserImageInList": [4, "show-user-image-in-list"],
        "showFeatureSymbol": [4, "show-feature-symbol"],
        "applyLayerViewFilter": [4, "apply-layer-view-filter"],
        "reportingOptions": [16],
        "_featureItems": [32],
        "_featuresCount": [32],
        "_isLoading": [32],
        "_translations": [32],
        "refresh": [64]
    }, undefined, {
        "locale": ["localeWatchHandler"],
        "selectedLayerId": ["selectedLayerWatchHandler"],
        "sortingInfo": ["sortingInfoWatchHandler"],
        "whereClause": ["whereClauseHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["feature-list"];
    components.forEach(tagName => { switch (tagName) {
        case "feature-list":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, FeatureList);
            }
            break;
    } });
}
defineCustomElement();

export { FeatureList as F, defineCustomElement as d };
