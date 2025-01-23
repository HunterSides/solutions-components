/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-b936ec03.js');
const solutionStore = require('./solution-store-a2a8422d.js');
const locale = require('./locale-98346201.js');
const common = require('./common-10d11a29.js');
const interfaces = require('./interfaces-09c4c40e.js');
require('./index-b2821254.js');
require('./solution-resource-d0a2f7fe.js');
require('./_commonjsHelpers-baf43783.js');
require('./restHelpersGet-e4639890.js');
require('./update-243ea407.js');
require('./esri-loader-08dc41bd.js');

const solutionContentsCss = ".icon-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
const SolutionContentsStyle0 = solutionContentsCss;

const SolutionContents = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.solutionItemSelected = index.createEvent(this, "solutionItemSelected", 7);
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Contains the current item that is selected.
     */
    selectedItemId;
    /**
     * Contains the public value for this component.
     */
    templateHierarchy = [];
    valueWatchHandler(v, oldV) {
        if (v && v !== oldV && Array.isArray(v) && v.length > 0) {
            this._treeItemSelected(v[0].id);
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Lifecycle
    //
    //--------------------------------------------------------------------------
    componentWillLoad() {
        this.valueWatchHandler(this.templateHierarchy, []);
    }
    /**
     * Renders the component.
     */
    render() {
        return (index.h(index.Host, { key: '37e448ea1e2f90ba78d409253ac92443309fcb10' }, index.h("calcite-tree", { key: '57eba99bbbabaf2b46817d1faab158b915ecd9a7' }, this.renderHierarchy(this.templateHierarchy))));
    }
    renderHierarchy(objs) {
        return objs.map((obj) => {
            const selected = this.selectedItemId && this.selectedItemId === obj.id;
            return (obj.dependencies && obj.dependencies.length > 0) ?
                (index.h("calcite-tree-item", { onClick: (evt) => this._treeItemSelected(obj.id, evt), selected: selected }, index.h("solution-item-icon", { type: obj.type, typeKeywords: obj.typeKeywords }), index.h("span", { class: "icon-text", title: obj.title }, obj.title), index.h("calcite-tree", { slot: "children" }, this.renderHierarchy(obj.dependencies))))
                :
                    (index.h("calcite-tree-item", { onClick: (evt) => this._treeItemSelected(obj.id, evt), selected: selected }, index.h("solution-item-icon", { type: obj.type, typeKeywords: obj.typeKeywords }), index.h("span", { class: "icon-text", title: obj.title }, obj.title)));
        });
    }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Event Listeners
    //
    //--------------------------------------------------------------------------
    /*@Listen("solutionLoaded", { target: "window" })
    _solutionLoaded(): void {
      this._treeItemSelected(this.templateHierarchy[0].solutionItem);
    }*/
    //--------------------------------------------------------------------------
    //
    //  Events
    //
    //--------------------------------------------------------------------------
    solutionItemSelected;
    //--------------------------------------------------------------------------
    //
    //  Public Methods (async)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Private Methods
    //
    //--------------------------------------------------------------------------
    /**
     * Publishes the `solutionItemSelected` event containing `solutionItem` of the selected item.
     *
     * Also toggles the expanded state of the tree item.
     *
     * @param solutionItem the selected solution item to emit
     * @param evt MouseEvent or undefined
     */
    _treeItemSelected(itemId, evt = undefined) {
        const treeItem = evt?.target?.closest("calcite-tree-item");
        if (treeItem) {
            treeItem.expanded = !treeItem?.expanded;
        }
        this.selectedItemId = itemId;
        this.solutionItemSelected.emit(itemId);
    }
    static get assetsDirs() { return ["item-type-icons"]; }
    static get watchers() { return {
        "templateHierarchy": ["valueWatchHandler"]
    }; }
};
SolutionContents.style = SolutionContentsStyle0;

const solutionItemCss = ".configuration-container{position:relative;height:100%;width:100%}.configuration{position:absolute;top:0px;right:0px;bottom:0px;left:0px;display:flex;padding:0.5rem;border:1px #808080 solid}.config-tabs{width:100%}.config-tab{width:100%;overflow-y:auto;height:inherit}";
const SolutionItemStyle0 = solutionItemCss;

const SolutionItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Credentials for requests
     */
    authentication;
    /**
     * A template's itemId.
     */
    itemId = "";
    itemIdWatchHandler() {
        const itemEdit = solutionStore.state.getItemInfo(this.itemId);
        this.itemType = itemEdit.type;
    }
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale;
    /**
     * Contains the solution based variables
     */
    solutionVariables = "";
    /**
     * Contains the organization based variables
     */
    organizationVariables = "";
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
    //  Lifecycle
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        return this._getTranslations();
    }
    /**
     * Renders the component.
     */
    render() {
        return (index.h(index.Host, { key: '3985a0dbb1f383a629cb5dcbc7be3a3e58ee2c7f' }, index.h("div", { key: 'd75f55817d693dea817bfa2c5bdf17179aef115c', class: "configuration-container" }, index.h("div", { key: '3a5ba206e78d1c7db76dd4329296a4c155573de0', class: "configuration" }, this._showGroupTabs(this.itemType === "Group"), this._showItemTabs(this.itemType !== "Group")))));
    }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    itemType;
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations;
    //--------------------------------------------------------------------------
    //
    //  Event Listeners
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Events
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Public Methods (async)
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Public Methods
    //
    //--------------------------------------------------------------------------
    /**
     * Render tabs based on group item types
     *
     * @param visible Should the current tab be visible
     */
    _showGroupTabs(visible) {
        return index.h("calcite-tabs", { class: "config-tabs", style: { display: visible ? "inherit" : "none" } }, index.h("calcite-tab-nav", { slot: "tab-nav" }, index.h("calcite-tab-title", null, this._translations.groupDetailsTab), index.h("calcite-tab-title", null, this._translations.sharingTab)), index.h("calcite-tab", { class: "config-tab", id: "group-tab", selected: true }, index.h("solution-item-details", { "item-id": this.itemId, locale: this.locale })), index.h("calcite-tab", { class: "config-tab", id: "share-tab" }, index.h("solution-item-sharing", { "group-id": this.itemId, locale: this.locale })));
    }
    /**
     * Render tabs based for an items details, data, and props section from a template
     *
     * @param visible Should the current tab be visible
     */
    _showItemTabs(visible) {
        return index.h("calcite-tabs", { class: "config-tabs", style: { display: visible ? "inherit" : "none" } }, index.h("calcite-tab-nav", { slot: "tab-nav" }, index.h("calcite-tab-title", null, this._translations.itemDetailsTab), index.h("calcite-tab-title", null, this._translations.dataTab), index.h("calcite-tab-title", null, this._translations.propertiesTab), index.h("calcite-tab-title", null, this._translations.resourcesTab)), index.h("calcite-tab", { class: "config-tab", selected: true }, index.h("solution-item-details", { "item-id": this.itemId, locale: this.locale })), index.h("calcite-tab", { class: "config-tab", id: "data-tab" }, index.h("solution-template-data", { instanceid: "data", "item-id": this.itemId, locale: this.locale, "organization-variables": this.organizationVariables, "solution-variables": this.solutionVariables })), index.h("calcite-tab", { class: "config-tab", id: "props-tab" }, index.h("solution-template-data", { instanceid: "properties", "item-id": this.itemId, locale: this.locale, "organization-variables": this.organizationVariables, "solution-variables": this.solutionVariables })), index.h("calcite-tab", { class: "config-tab", id: "resources-tab" }, index.h("solution-resource-item", { authentication: this.authentication, class: "solutions-resource-container", "item-id": this.itemId, locale: this.locale })));
    }
    /**
     * Fetches the component's translations
     *
     * @protected
     */
    async _getTranslations() {
        const translations = await locale.getLocaleComponentStrings(this.el);
        this._translations = translations[0];
    }
    static get watchers() { return {
        "itemId": ["itemIdWatchHandler"],
        "locale": ["localeWatchHandler"]
    }; }
};
SolutionItem.style = SolutionItemStyle0;

const solutionSpatialRefCss = ".spatial-ref-switch{margin-inline-end:0.5rem}.spatial-ref-component{margin-top:0.625rem;margin-inline-start:2.5rem}#spatialRefDefn .sc-calcite-label-h label.sc-calcite-label{margin:0px;background-color:#CBC3E3}.spatial-ref-item-title{margin-bottom:0.5rem;font-size:0.875rem;line-height:1.25rem}.spatial-ref-item-switch{margin-inline-end:0.5rem}.switch-label{font-size:0.875rem;line-height:1.25rem}.spatial-ref-services-list{margin-block-start:0.5em;margin-block-end:0.5em;list-style-type:none;padding-inline-start:2em}.spatial-ref-services-list-item{margin-top:0.25rem}";
const SolutionSpatialRefStyle0 = solutionSpatialRefCss;

/**
* The wkid that will be used as the default when enableDefault is true.
*/
const cDefaultWkid = "3857";
const SolutionSpatialRef = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.featureServiceSpatialReferenceChange = index.createEvent(this, "featureServiceSpatialReferenceChange", 7);
        this.enableDefaultSpatialReferenceChange = index.createEvent(this, "enableDefaultSpatialReferenceChange", 7);
        this.enabledSpatialReferenceChange = index.createEvent(this, "enabledSpatialReferenceChange", 7);
    }
    get el() { return index.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
    * When true, all but the main switch are disabled to prevent interaction.
    */
    enabled = false;
    enabledChanged() {
        this._handleSpatialRefParamChange();
    }
    /**
    * When true, a default value is used for feature services.
    */
    enableDefault = false;
    enableDefaultChanged() {
        this._handleDefaultSpatialRefParamChange();
    }
    /**
    * List of services the spatial reference should apply to
    */
    featureServices = [];
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale;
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
    //  Lifecycle
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    componentWillLoad() {
        this._updateUIFromStore();
        return this._getTranslations();
    }
    render() {
        this._updateUIFromStore();
        return (index.h(index.Host, { key: 'b137587cf67e4f3bd498166c2c482894dd94e66d' }, index.h("label", { key: '728399a596edc07757ec9c34cfe149c8ae65da3f', class: "switch-label" }, index.h("calcite-switch", { key: 'bd3310bae9296b86bb0f77474d200c430b974196', checked: this.enabled, class: "spatial-ref-switch", onCalciteSwitchChange: (event) => this.enabled = event.target.checked, scale: "m" }), this._translations.enableSpatialReference), index.h("br", { key: '7f247a248515aff35d96125e1813ca40d1935c07' }), index.h("div", { key: 'a2415c6cbb9cca553544106b24bb7268c4ff5bd2', class: "spatial-ref-component", id: "spatialRefDefn" }, this._renderFeatureServicesList(this.featureServices)), index.h("label", { key: '46fccf4ef6cb409d1a74f62832d7fabd9f88cf44', class: "switch-label spatial-ref-component" }, index.h("calcite-switch", { key: '74e3afca88b1770421be663ec0075ade8faf7a64', checked: this.enableDefault, class: "spatial-ref-switch", disabled: !this.enabled, onCalciteSwitchChange: (event) => this.enableDefault = event.target.checked, scale: "m" }), this._translations.enableDefaultSpatialReference)));
    }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations;
    //--------------------------------------------------------------------------
    //
    //  Event Listeners
    //
    //--------------------------------------------------------------------------
    //--------------------------------------------------------------------------
    //
    //  Events
    //
    //--------------------------------------------------------------------------
    featureServiceSpatialReferenceChange;
    enableDefaultSpatialReferenceChange;
    enabledSpatialReferenceChange;
    solutionStoreHasChanges() {
        this.featureServices = solutionStore.state.getStoreInfo("featureServices");
    }
    //--------------------------------------------------------------------------
    //
    //  Public Methods (async)
    //
    //--------------------------------------------------------------------------
    /** Provides access to protected methods for unit testing.
     *
     *  @param methodName Name of protected method to run
     *  @param _arg1 First argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `solutionItemId`
     *  @param _arg2 Second argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `templates`
     *  @param _arg3 Third argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `authentication`
     *
     *  @returns
     */
    async _testAccess(methodName, _arg1, _arg2, _arg3) {
        switch (methodName) {
            case "_parameterizeWkid":
                return Promise.resolve(this._parameterizeWkid(_arg1));
            case "_unparameterizeWkid":
                return Promise.resolve(this._unparameterizeWkid(_arg1));
        }
        return Promise.resolve(null);
    }
    //--------------------------------------------------------------------------
    //
    //  Private Methods
    //
    //--------------------------------------------------------------------------
    /**
     * Disable spatial reference variable for all feature services.
     *
     * @param services list of service names
     */
    _clearFeatureServiceDefaults(featureServices) {
        // switch all spatial-ref-item-switch
        const fsNodes = common.nodeListToArray(this.el.getElementsByClassName("spatial-ref-item-switch"));
        fsNodes.forEach((node) => node.checked = false);
        featureServices.forEach(service => this._updateEnabledServices({ detail: { switched: false } }, service));
    }
    /**
     * Toggles the enablement of the default spatial reference.
     */
    _handleDefaultSpatialRefParamChange() {
        this._updateStore();
        this.enableDefaultSpatialReferenceChange.emit({
            defaultWkid: this.enableDefault ? cDefaultWkid : ""
        });
    }
    ;
    /**
     * Toggles the enablement of the spatial reference parameter.
     */
    _handleSpatialRefParamChange() {
        // Update featureServices
        if (!this.enabled) {
            // Disable the default spatial reference button
            this.enableDefault = false;
            // Disable all services when the spatial reference parameter is disabled
            this._clearFeatureServiceDefaults(this.featureServices);
        }
        this._updateStore();
        this.enabledSpatialReferenceChange.emit({
            enabled: this.enabled
        });
    }
    ;
    /**
     * Converts a wkid into a parameterized form for storage in the solution item data.
     *
     * @param wkid Wkid to parameterize; unchanged if already parameterized
     * @returns Parameterized wkid
     */
    _parameterizeWkid(wkid) {
        return wkid
            ? wkid.toString().startsWith(interfaces.CSpatialRefCustomizingPrefix)
                ? wkid
                : `${interfaces.CSpatialRefCustomizingPrefix}${wkid}${interfaces.CSpatialRefCustomizingSuffix}`
            : wkid;
    }
    ;
    /**
     * Create a switch control for each of the services
     *
     * @param services List of feature services
     * @returns a node to control each feature service
     */
    _renderFeatureServicesList(featureServices) {
        // verify they are in state
        const spatialReferenceInfo = solutionStore.state.getStoreInfo("spatialReferenceInfo");
        const configurableServices = featureServices.filter(service => {
            return Object.keys(spatialReferenceInfo.services).some(srefServiceId => srefServiceId === service.id);
        });
        return configurableServices.length > 0 ? (index.h("div", null, index.h("label", { class: "spatial-ref-item-title" }, this._translations.featureServicesHeading), index.h("ul", { class: "spatial-ref-services-list" }, configurableServices.map(configurableService => (index.h("li", { class: "spatial-ref-services-list-item" }, index.h("label", { class: "switch-label" }, index.h("calcite-switch", { checked: spatialReferenceInfo.services[configurableService.id], class: "spatial-ref-item-switch", disabled: !this.enabled, onCalciteSwitchChange: (event) => this._updateEnabledServices(event, configurableService), scale: "m" }), configurableService.name))))))) : (null);
    }
    /**
     * Updates the enabled/disabled state of the service in spatialReferenceInfo.
     *
     * @param event The event that triggered the change
     * @param service The service to update
     */
    _updateEnabledServices(event, service) {
        const spatialReferenceInfo = solutionStore.state.getStoreInfo("spatialReferenceInfo");
        const enabled = event.detail?.switched !== undefined // internal event
            ? event.detail.switched
            : event.target?.checked !== undefined // calcite event
                ? event.target.checked
                : true;
        spatialReferenceInfo.services[service.id] = enabled;
        solutionStore.state.setStoreInfo("spatialReferenceInfo", spatialReferenceInfo);
        // Update featureServices
        this._updateStore();
        // Report the change
        this.featureServiceSpatialReferenceChange.emit(service);
    }
    /**
     * Converts a parameterized wkid into a standard form for use in the solution item data.
     *
     * @param wkid Wkid to unparameterize; unchanged if not parameterized
     * @returns Unparameterized wkid
     */
    _unparameterizeWkid(wkid) {
        return wkid && wkid.toString().startsWith(interfaces.CSpatialRefCustomizingPrefix)
            ? wkid.substring(interfaces.CSpatialRefCustomizingPrefix.length, wkid.length - interfaces.CSpatialRefCustomizingSuffix.length)
            : wkid;
    }
    /**
     * Updates the enabled/disabled state of the services in the featureServices part of the store.
     *
     * @param spatialReferenceInfo The spatial reference information
     */
    _updateFeatureServices(spatialReferenceInfo) {
        // If the spatial reference parameter is disabled, disable all services
        if (!spatialReferenceInfo.enabled) {
            Object.keys(spatialReferenceInfo.services).forEach(serviceId => {
                spatialReferenceInfo.services[serviceId] = false;
            });
        }
        // Copy the enabled state to the feature services
        this.featureServices.forEach(service => {
            service.enabled = spatialReferenceInfo.services[service.id];
            // Update the feature service wkid
            service.wkid = service.enabled
                ? this._parameterizeWkid(service.wkid)
                : this._unparameterizeWkid(service.wkid);
        });
        solutionStore.state.setStoreInfo("featureServices", this.featureServices);
    }
    /**
     * Updates the enabled and spatialReference prop in spatialReferenceInfo.
     */
    _updateStore() {
        // Update spatialReferenceInfo
        const spatialReferenceInfo = solutionStore.state.getStoreInfo("spatialReferenceInfo");
        spatialReferenceInfo.enabled = this.enabled;
        if (this.enabled && this.enableDefault) {
            spatialReferenceInfo.default = cDefaultWkid;
        }
        else if (spatialReferenceInfo.hasOwnProperty("default")) {
            delete spatialReferenceInfo.default;
        }
        solutionStore.state.setStoreInfo("spatialReferenceInfo", spatialReferenceInfo);
        // Update featureServices
        this._updateFeatureServices(spatialReferenceInfo);
    }
    _updateUIFromStore() {
        const spatialReferenceInfo = solutionStore.state.getStoreInfo("spatialReferenceInfo");
        this.enabled = spatialReferenceInfo.enabled;
        this.enableDefault = !!spatialReferenceInfo.default;
        this.featureServices = solutionStore.state.getStoreInfo("featureServices");
    }
    /**
     * Fetches the component's translations
     *
     * @protected
     */
    async _getTranslations() {
        const translations = await locale.getLocaleComponentStrings(this.el);
        this._translations = translations[0];
    }
    static get watchers() { return {
        "enabled": ["enabledChanged"],
        "enableDefault": ["enableDefaultChanged"],
        "locale": ["localeWatchHandler"]
    }; }
};
SolutionSpatialRef.style = SolutionSpatialRefStyle0;

exports.solution_contents = SolutionContents;
exports.solution_item = SolutionItem;
exports.solution_spatial_ref = SolutionSpatialRef;
