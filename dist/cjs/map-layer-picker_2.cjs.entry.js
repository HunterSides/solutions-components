/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index$1 = require('./index-7cbf3c88.js');
const locale = require('./locale-2b1fa581.js');
const mapViewUtils = require('./mapViewUtils-8abce493.js');
const index = require('./index-10cc7ec8.js');
require('./esri-loader-fce6a9cb.js');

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
const { state, onChange } = index.createStore({
    // Key Value pair whose Key is the layer name and the Value is the type of layer ("buffer" | "sketch")
    managedLayers: {},
    // List of tables added and managed by the component
    managedTables: [],
    // Handle[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Handles.html#Handle
    highlightHandles: [],
    // remove all handles
    removeHandles: () => {
        state.highlightHandles.forEach(h => h?.remove());
        state.highlightHandles = [];
    }
});
const managedLayersChangedEvent = new CustomEvent("managedLayersChanged", {
    bubbles: true,
    cancelable: false,
    composed: true
});
onChange("managedLayers", () => {
    dispatchEvent(managedLayersChangedEvent);
});

const mapLayerPickerCss = ":host{display:block}.map-layer-picker-container{width:100%;align-items:center}.map-layer-picker{position:relative;width:100%;display:inline-block}.padding-bottom-1{padding-bottom:1rem}.layer-picker-dropdown{height:100%;width:100%}.max-width-350{max-width:350px}.height-100{height:100%}.disabled{cursor:default !important;-webkit-user-select:none;-moz-user-select:none;user-select:none;opacity:var(--calcite-opacity-disabled);pointer-events:none}.no-bottom-margin{--calcite-label-margin-bottom:0px}.layer-picker-label-container{align-items:center;display:inline-flex;height:100%;padding-inline-start:1rem;padding-inline-end:1rem}.padding-start-1{padding-inline-start:1rem}.cursor-default{cursor:default}";
const MapLayerPickerStyle0 = mapLayerPickerCss;

const MapLayerPicker = class {
    constructor(hostRef) {
        index$1.registerInstance(this, hostRef);
        this.idsFound = index$1.createEvent(this, "idsFound", 7);
        this.noLayersFound = index$1.createEvent(this, "noLayersFound", 7);
        this.layerSelectionChange = index$1.createEvent(this, "layerSelectionChange", 7);
        this.appearance = "transparent";
        this.defaultLayerId = "";
        this.display = "inline-block";
        this.enabledLayerIds = [];
        this.enabledTableIds = [];
        this.height = undefined;
        this.isMobile = undefined;
        this.locale = undefined;
        this.mapView = undefined;
        this.onlyShowUpdatableLayers = undefined;
        this.placeholderIcon = "";
        this.selectedIds = [];
        this.scale = "m";
        this.showTables = undefined;
        this.showTablesDisabled = undefined;
        this.showSingleLayerAsLabel = false;
        this.type = "select";
        this._hasMultipleLayers = true;
        this._hasValidLayers = true;
        this._isDropdownOpen = undefined;
        this.ids = [];
        this.selectedName = "";
        this._translations = undefined;
    }
    get el() { return index$1.getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * boolean: When true the default layer has been loaded once and should no longer be used
     */
    defaultLayerHonored = false;
    /**
     * HTMLCalciteSelectElement: The html element for selecting layers
     */
    _layerElement;
    /**
     * IMapItemHash: id/name lookup
     */
    _layerNameHash;
    /**
     * IMapItemHash: id/name lookup
     */
    _tableNameHash;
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
     * Called each time the mapView prop is changed.
     */
    async mapViewWatchHandler() {
        await this._setLayers();
        if (this.ids.length > 0) {
            this._hasValidLayers = true;
            this._hasMultipleLayers = this.ids.length > 1;
            this._setSelectedLayer(this.ids[0]);
        }
        else {
            this._hasValidLayers = false;
            this.noLayersFound.emit();
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
     * updates the layers
     */
    async updateLayer() {
        this._setSelectedLayer(this.ids[0]);
    }
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Emitted on demand when valid layers are found
     *
     */
    idsFound;
    /**
     * Emitted on demand when no valid layers are found
     *
     */
    noLayersFound;
    /**
     * Emitted on demand when a layer is selected
     *
     */
    layerSelectionChange;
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
        await this._setLayers();
    }
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillRender() {
        if (this.ids.length > 0 || this.selectedIds.length === 1) {
            const id = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
            if (id !== this.selectedIds[0]) {
                this._setSelectedLayer(id);
            }
            // update the layer name when changing the layout (for crowdsource manager)
            else {
                const layer = await mapViewUtils.getLayerOrTable(this.mapView, this.selectedIds[0]);
                this.selectedName = layer?.title;
            }
        }
    }
    /**
     * Renders the component.
     */
    render() {
        const id = "map-layer-picker";
        let style = this.height > 0 ? { "height": `${this.height.toString()}px` } : {};
        style = { ...style, "display": this.display };
        return (index$1.h(index$1.Host, { key: 'b072abd4b737e3ea17d46cedf2ef98e8f3ab5c53' }, index$1.h("div", { key: 'f5fc62c4a1ffbac90417034b6334e2a273c18e3d', class: "map-layer-picker-container", style: style }, index$1.h("div", { key: '698460f47fb0519e5c8655c35e8b124ef0844899', class: "map-layer-picker", style: style }, !this._hasValidLayers ? this._getInvalidPlaceholder() :
            !this._hasMultipleLayers && this.showSingleLayerAsLabel ? this._getSingleLayerPlaceholder() :
                this.type === "combobox" ? this._getCombobox(id) :
                    this.type === "select" ? this._getSelect(id) : this._getDropdown(id)))));
    }
    /**
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        if (this.ids.length > 0 || this.selectedIds.length === 1) {
            const id = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
            if (this.type === "select") {
                this._layerElement.value = id;
            }
            else if (this.type === "dropdown") {
                this.selectedName = Object.keys(this._layerNameHash).indexOf(id) > -1 ?
                    this._layerNameHash[id].name : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
                    this._tableNameHash[id].name : "";
            }
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Create a notice to inform the user that no layers were found
     *
     * @returns Calcite Notice component with the message
     */
    _getInvalidPlaceholder() {
        return (index$1.h("div", null, index$1.h("calcite-notice", { class: "height-100", icon: "exclamation-mark-triangle", id: "no-valid-layers", kind: "danger", open: true }, index$1.h("div", { slot: "message" }, this._translations.noLayersFound)), index$1.h("calcite-tooltip", { label: this._translations.enableEditUpdate, placement: "bottom", "reference-element": "no-valid-layers" }, index$1.h("span", null, this._translations.enableEditUpdate))));
    }
    /**
     * Show layer name as a label with icon
     *
     * @returns Calcite label with the layer name and icon
     */
    _getSingleLayerPlaceholder() {
        const itemTypeIcon = this._getItemTypeIcon();
        return (index$1.h("div", { class: "layer-picker-label-container cursor-default" }, index$1.h("calcite-icon", { icon: itemTypeIcon, scale: "s" }), index$1.h("calcite-label", { class: "no-bottom-margin padding-start-1" }, this.selectedName)));
    }
    /**
     * Create a list of layers from the map
     * Used for selecting a single layer.
     *
     * @param id the id for the select component used to support the tooltip
     *
     * @returns Calcite Select component with the ids of the layers from the map
     */
    _getSelect(id) {
        return (index$1.h("calcite-select", { id: id, label: "", onCalciteSelectChange: () => this._layerSelectionChange(), ref: (el) => { this._layerElement = el; }, scale: this.scale }, this._getMapLayerOptions()));
    }
    /**
     * Create a list of layer ids from the map
     * Used for selecting multiple layers
     *
     * @param id the id for the combobox component used to support the tooltip
     *
     * @returns Calcite ComboBox component with the ids of the layers from the map
     */
    _getCombobox(id) {
        return (index$1.h("calcite-combobox", { clearDisabled: true, id: id, label: "", onCalciteComboboxChange: () => this._layerSelectionChange(), "placeholder-icon": this.placeholderIcon, ref: (el) => { this._layerElement = el; }, scale: this.scale, "selection-mode": "single" }, this._getMapLayerOptions()));
    }
    /**
     * Hydrate a dropdown component with items to display the layer names
     *
     * @param id the id for the dropdown component used to support the tooltip
     *
     * @returns Array of Dropdown items with layer names
     */
    _getDropdown(id) {
        return (index$1.h("calcite-dropdown", { class: "layer-picker-dropdown", onCalciteDropdownBeforeClose: () => this._isDropdownOpen = false, onCalciteDropdownBeforeOpen: () => this._isDropdownOpen = true }, this.isMobile ? this._getDropdownButton() : this._getActionDropdownButton(id), index$1.h("calcite-dropdown-group", { "selection-mode": "single" }, this._getMapLayerOptions())));
    }
    /**
     * Get the button that will open the dropdown list wrapped in an action
     *
     * @returns the node for the action and button
     */
    _getActionDropdownButton(id) {
        return (index$1.h("calcite-action", { id: id, slot: "trigger", text: "" }, this._getDropdownButton()));
    }
    /**
     * Get the button that will open the dropdown list
     *
     * @returns the node for the button
     */
    _getDropdownButton() {
        const itemTypeIcon = this._getItemTypeIcon();
        const buttonClass = this.isMobile ? "" : "max-width-350";
        const buttonSlot = this.isMobile ? "trigger" : "";
        const buttonIcon = this._isDropdownOpen ? "chevron-up" : "chevron-down";
        return (index$1.h("calcite-button", { alignment: "icon-end-space-between", appearance: this.appearance, class: buttonClass, iconEnd: buttonIcon, iconStart: itemTypeIcon, kind: "neutral", slot: buttonSlot, width: "full" }, index$1.h("div", null, this.selectedName)));
    }
    /**
     * Get the appropriate icon based on the selected layer or table
     *
     * @returns a string for the appropriate icon
     */
    _getItemTypeIcon() {
        let itemTypeIcon = "layers";
        if (this.selectedIds.length > 0) {
            const id = this.selectedIds[0];
            itemTypeIcon = Object.keys(this._layerNameHash).indexOf(id) > -1 ? "layers" : "table";
        }
        return itemTypeIcon;
    }
    /**
     * Get the appropriate type of dom nodes for each valid layer or table
     *
     * @returns Array of dom nodes with the names of the layers and optionally of the tables
     */
    _getMapLayerOptions() {
        return this.ids.reduce((prev, cur) => {
            if (this._validLayer(cur)) {
                prev.push(this._getItem(cur, "layer"));
            }
            else if (this._validTable(cur)) {
                prev.push(this._getItem(cur, "table"));
            }
            return prev;
        }, []);
    }
    /**
     * Get the appropriate type of dom node for the current layer or table id
     *
     * @returns A dom node with the name of the layer or table
     */
    _getItem(id, itemType) {
        const item = itemType === "layer" ? this._layerNameHash[id] : this._tableNameHash[id];
        const disabled = this.onlyShowUpdatableLayers ? !item.supportsUpdate : false;
        const name = item.name;
        const selected = this.selectedIds.indexOf(id) > -1;
        return this.type === "combobox" ? (index$1.h("calcite-combobox-item", { disabled: disabled, selected: selected, textLabel: name, value: id })) :
            this.type === "select" ? (index$1.h("calcite-option", { disabled: disabled, label: name, selected: selected, value: id })) : (index$1.h("calcite-dropdown-group", { class: disabled ? "disabled" : "", selectionMode: disabled ? "none" : "single" }, index$1.h("calcite-dropdown-item", { disabled: itemType === 'table' && this.showTablesDisabled, "icon-start": itemType, onClick: disabled ? undefined : () => void this._setSelectedLayer(id), selected: selected }, name)));
    }
    /**
     * Store the layer name based on the user selection
     */
    _setSelectedLayer(id) {
        let item;
        const hasDefaultLayer = this.defaultLayerId && !this.defaultLayerHonored;
        if (hasDefaultLayer) {
            item = this._getLayerFromHash(this.defaultLayerId);
            this.defaultLayerHonored = item !== undefined;
            id = this.defaultLayerHonored ? this.defaultLayerId : id;
        }
        item = item ? item : this._getLayerFromHash(id);
        this.selectedName = item?.name;
        this.selectedIds = [id];
        this.layerSelectionChange.emit(this.selectedIds);
    }
    /**
     * Fetch layer hash info for the given id
     *
     * @returns ILayerHashInfo for the id
     */
    _getLayerFromHash(id) {
        return Object.keys(this._layerNameHash).indexOf(id) > -1 ?
            this._layerNameHash[id] : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
            this._tableNameHash[id] : undefined;
    }
    /**
     * Fetch the ids of the layers from the map
     *
     * @returns Promise when the operation has completed
     */
    async _setLayers() {
        if (this.mapView) {
            await this._initLayerTableHash();
            const layerIds = this.onlyShowUpdatableLayers ?
                this._getEditableIds(this._layerNameHash) : Object.keys(this._layerNameHash);
            const tableIds = this.showTables ? this.onlyShowUpdatableLayers ?
                this._getEditableIds(this._tableNameHash) : Object.keys(this._tableNameHash) : [];
            this.ids = [
                ...layerIds.reverse().filter(n => this.enabledLayerIds?.length > 0 ? this.enabledLayerIds.reverse().indexOf(n) > -1 : true),
                ...tableIds.reverse().filter(n => this.enabledTableIds?.length > 0 ? this.enabledTableIds.reverse().indexOf(n) > -1 : true),
            ];
            this.idsFound.emit({
                layerIds,
                tableIds
            });
        }
    }
    /**
     * Fetch the ids of all layers that support edits with the update capability
     *
     * @returns array of layer ids
     */
    _getEditableIds(hash) {
        return Object.keys(hash).reduce((prev, cur) => {
            if (hash[cur].supportsUpdate) {
                prev.push(cur);
            }
            return prev;
        }, []);
    }
    /**
     * Create a layer id:title hash for layer name display
     *
     * @returns Promise when the operation has completed
     */
    async _initLayerTableHash() {
        this._layerNameHash = await mapViewUtils.getMapLayerHash(this.mapView, this.onlyShowUpdatableLayers);
        this._tableNameHash = this.showTables ? await mapViewUtils.getMapTableHash(this.mapView, this.onlyShowUpdatableLayers) : {};
    }
    /**
     * Evaluate if the id exists in the current hash and verify if it should be excluded
     *
     * @returns boolean when true the layer will be used in the current layer picker type
     */
    _validLayer(id) {
        const name = this._layerNameHash[id]?.name;
        return name && Object.keys(state.managedLayers).indexOf(name) < 0 && (this.enabledLayerIds.length > 0 ?
            this.enabledLayerIds.indexOf(id) > -1 : true);
    }
    /**
     * Evaluate if the id exists in the current hash and verify if it should be excluded
     *
     * @returns boolean when true the table will be used in the current layer picker type
     */
    _validTable(id) {
        const name = this._tableNameHash[id]?.name;
        const validName = name && this.showTables;
        return validName ? state.managedTables.indexOf(name) < 0 &&
            (this.enabledTableIds.length > 0 ? this.enabledTableIds.indexOf(id) > -1 : true) : validName;
    }
    /**
     * Fetch the ids of the layers from the map
     *
     * @returns Promise when the operation has completed
     */
    _layerSelectionChange() {
        const ids = Array.isArray(this._layerElement.value) ? this._layerElement.value : [this._layerElement.value];
        if (JSON.stringify(ids) !== JSON.stringify([""])) {
            this.selectedIds = ids;
            this.layerSelectionChange.emit(this.selectedIds);
        }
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
        "locale": ["localeWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
};
MapLayerPicker.style = MapLayerPickerStyle0;

const mapPickerCss = ":host{display:block;--solutions-theme-foreground-color:var(--calcite-color-foreground-1)}.width-full{width:100%}.width-26{width:26% !important}.height-full{height:100%}.display-flex{display:flex}.border-bottom-1{border-width:0px;border-bottom-width:1px;border-style:solid;border-color:var(--calcite-color-border-3)}.border-right{border-right:1px solid var(--calcite-color-border-3)}.action-bar-size{height:51px;width:100%}.map-list{position:absolute;display:flex;flex-direction:column;animation:calcite-scrim-fade-in var(--calcite-internal-animation-timing-medium) ease-in-out;background-color:var(--calcite-color-background);z-index:1000;width:100%;height:-moz-fit-content;height:fit-content}.display-none{display:none}.align-center{align-items:center}.adjusted-height{max-height:calc(100% - 52px);overflow-y:auto}";
const MapPickerStyle0 = mapPickerCss;

const MapPicker = class {
    constructor(hostRef) {
        index$1.registerInstance(this, hostRef);
        this.mapInfoChange = index$1.createEvent(this, "mapInfoChange", 7);
        this.locale = undefined;
        this.mapInfos = [];
        this.isMapLayout = undefined;
        this._mapListExpanded = false;
        this._translations = undefined;
        this._webMapInfo = undefined;
    }
    get el() { return index$1.getElement(this); }
    _loadedId = "";
    _webMapInfoWatchHandler(v, oldV) {
        if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
            this._loadedId = v?.id;
            this.mapInfoChange.emit(v);
        }
    }
    async localeWatchHandler() {
        // to support url param and language switcher
        this.el.lang = this.locale;
        await this._getTranslations();
    }
    async mapInfosWatchHandler(v, oldV) {
        if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
            this._webMapSelected(v[0]);
        }
    }
    async setMapByID(id) {
        const mapInfos = this.mapInfos?.filter(i => i.id === id);
        if (id && mapInfos?.length > 0) {
            this._webMapSelected(mapInfos[0]);
        }
    }
    async close() {
        if (this._mapListExpanded) {
            this._mapListExpanded = false;
        }
    }
    async toggle(mapListExpanded) {
        this._mapListExpanded = mapListExpanded;
    }
    mapInfoChange;
    async componentWillLoad() {
        await this._getTranslations();
    }
    render() {
        return (index$1.h(index$1.Host, { key: '229488ac7dc91f0c7db3e60a1b012d3999b759ac' }, this._getToolbar(), this._getMapNameList(this._mapListExpanded)));
    }
    async componentDidLoad() {
        const webMapInfo = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : undefined;
        if (webMapInfo) {
            this._webMapSelected(webMapInfo);
        }
    }
    _getMapPicker() {
        const id = "map-picker-expand-toggle";
        const mapListIcon = this._mapListExpanded ? "chevron-up" : "chevron-down";
        return (index$1.h("div", { class: "width-full" }, index$1.h("calcite-button", { alignment: "icon-end-space-between", appearance: "transparent", class: "width-full height-full", iconEnd: mapListIcon, iconStart: "map", id: id, kind: "neutral", onClick: () => this._chooseMap(), width: "full" }, this._webMapInfo?.name), index$1.h("calcite-tooltip", { placement: "bottom", "reference-element": id }, index$1.h("span", null, this._translations.switchMap))));
    }
    _getToolbar() {
        return (index$1.h("div", { class: "display-flex border-right" }, index$1.h("calcite-action-bar", { class: "border-bottom-1 action-bar-size", "expand-disabled": true, layout: "horizontal", slot: "header" }, this._getMapPicker())));
    }
    _getMapNameList(show) {
        const width = this.isMapLayout ? "width-26" : "width-full";
        const listClass = show ? `map-list border-bottom-1 adjusted-height ${width}` : "display-none";
        return (index$1.h("div", { class: listClass }, index$1.h("calcite-list", { id: "mapList", selectionAppearance: "border", selectionMode: "single" }, this.mapInfos.map(mapInfo => {
            return (index$1.h("calcite-list-item", { label: mapInfo.name, onClick: () => this._webMapSelected(mapInfo), selected: mapInfo.id === this._loadedId, value: mapInfo.id }));
        }))));
    }
    _webMapSelected(webMapInfo) {
        this._mapListExpanded = false;
        this._webMapInfo = webMapInfo;
    }
    _chooseMap() {
        this._mapListExpanded = !this._mapListExpanded;
    }
    async _getTranslations() {
        const messages = await locale.getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    static get watchers() { return {
        "_webMapInfo": ["_webMapInfoWatchHandler"],
        "locale": ["localeWatchHandler"],
        "mapInfos": ["mapInfosWatchHandler"]
    }; }
};
MapPicker.style = MapPickerStyle0;

exports.map_layer_picker = MapLayerPicker;
exports.map_picker = MapPicker;
