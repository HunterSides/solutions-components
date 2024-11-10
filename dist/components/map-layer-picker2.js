/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h, Host } from '@stencil/core/internal/client';
import { g as getLocaleComponentStrings } from './locale.js';
import { c as createStore } from './index3.js';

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
var EImageDisplayType;
(function (EImageDisplayType) {
    EImageDisplayType["GRID"] = "GRID";
    EImageDisplayType["GALLERY"] = "GALLERY";
})(EImageDisplayType || (EImageDisplayType = {}));
var ELayoutMode;
(function (ELayoutMode) {
    ELayoutMode["GRID"] = "GRID";
    ELayoutMode["HORIZONTAL"] = "HORIZONTAL";
    ELayoutMode["VERTICAL"] = "VERTICAL";
})(ELayoutMode || (ELayoutMode = {}));
/**
 * Resource update types
 */
var EUpdateType;
(function (EUpdateType) {
    EUpdateType[EUpdateType["Add"] = 0] = "Add";
    EUpdateType[EUpdateType["Update"] = 1] = "Update";
    EUpdateType[EUpdateType["Remove"] = 2] = "Remove";
    EUpdateType[EUpdateType["None"] = 3] = "None";
    EUpdateType[EUpdateType["Obsolete"] = 4] = "Obsolete";
})(EUpdateType || (EUpdateType = {}));
var EPageType;
(function (EPageType) {
    EPageType[EPageType["LIST"] = 0] = "LIST";
    EPageType[EPageType["SELECT"] = 1] = "SELECT";
    EPageType[EPageType["EXPORT"] = 2] = "EXPORT";
    EPageType[EPageType["REFINE"] = 3] = "REFINE";
})(EPageType || (EPageType = {}));
var ESelectionMode;
(function (ESelectionMode) {
    ESelectionMode["ADD"] = "ADD";
    ESelectionMode["REMOVE"] = "REMOVE";
})(ESelectionMode || (ESelectionMode = {}));
var ESelectionType;
(function (ESelectionType) {
    ESelectionType["POINT"] = "POINT";
    ESelectionType["LINE"] = "LINE";
    ESelectionType["POLY"] = "POLY";
    ESelectionType["RECT"] = "RECT";
})(ESelectionType || (ESelectionType = {}));
var EWorkflowType;
(function (EWorkflowType) {
    EWorkflowType["SEARCH"] = "SEARCH";
    EWorkflowType["SELECT"] = "SELECT";
    EWorkflowType["SKETCH"] = "SKETCH";
    EWorkflowType["REFINE"] = "REFINE";
})(EWorkflowType || (EWorkflowType = {}));
var EExportType;
(function (EExportType) {
    EExportType["CSV"] = "CSV";
    EExportType["PDF"] = "PDF";
})(EExportType || (EExportType = {}));
var EDrawMode;
(function (EDrawMode) {
    EDrawMode["SKETCH"] = "SKETCH";
    EDrawMode["REFINE"] = "REFINE";
})(EDrawMode || (EDrawMode = {}));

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
/**
 * Gets the layer names from the current map
 *
 * @param mapView the map view to fetch the layer names from
 * @param onlyShowUpdatableLayers when true only layers that support editing and updates will be returned
 *
 * @returns Promise resolving with an array of layer names
 *
 */
async function getMapLayerHash(mapView, onlyShowUpdatableLayers) {
    let layerHash;
    await mapView.when(() => {
        layerHash = mapView.map.allLayers.toArray().reduce((prev, cur) => {
            if (cur.type === "feature" || cur?.type === "subtype-group") {
                prev[cur.id] = {
                    name: cur.title,
                    supportsUpdate: undefined
                };
            }
            return prev;
        }, {});
    });
    return _getFinalHash(onlyShowUpdatableLayers, layerHash, mapView);
}
/**
 * Gets the table names from the current map
 *
 * @param mapView the map view to fetch the table names from
 * @param onlyShowUpdatableLayers when true only layers that support editing and updates will be returned
 *
 * @returns Promise resolving with an array of table names
 *
 */
async function getMapTableHash(mapView, onlyShowUpdatableTables) {
    let tableHash;
    await mapView.when(() => {
        tableHash = mapView.map.allTables.toArray().reduce((prev, cur) => {
            prev[cur.id] = {
                name: cur.title,
                supportsUpdate: undefined
            };
            return prev;
        }, {});
    });
    return _getFinalHash(onlyShowUpdatableTables, tableHash, mapView);
}
/**
 * Get the final hash
 *
 * @param onlyShowUpdatable boolean when true only layers that support editing and the update capability will be returned
 * @param hash IMapItemHash key: layer id, values: name, supportsUpdate
 * @param mapView the map view to fetch the layer from
 *
 * @returns Promise resolving with IMapItemHash
 *
 */
async function _getFinalHash(onlyShowUpdatable, hash, mapView) {
    if (onlyShowUpdatable) {
        const editableHash = {};
        const keys = Object.keys(hash);
        for (let i = 0; i < keys.length; i++) {
            const id = keys[i];
            const layer = await getLayerOrTable(mapView, id);
            await layer.load();
            await layer.when();
            editableHash[id] = {
                name: hash[id].name,
                supportsUpdate: layer.editingEnabled && layer.capabilities.operations.supportsUpdate
            };
        }
        return editableHash;
    }
    else {
        return hash;
    }
}
/**
 * Get a layer or table by id
 *
 * @param mapView the map view to fetch the layer from
 * @param id the id of the layer or table to fetch
 *
 * @returns Promise resolving with the fetched layer or table
 *
 */
async function getLayerOrTable(mapView, id) {
    let layers = [];
    await mapView.when(() => {
        layers = [
            ...mapView.map.allLayers.toArray(),
            ...mapView.map.allTables.toArray()
        ].filter((l) => {
            return l.id === id;
        });
    });
    return layers.length > 0 ? layers[0] : undefined;
}
/**
 * Gets all of the layers from the current map when the map and their layerView is ready
 *
 * @param mapView the map view to fetch the layer names from
 *
 * @returns Promise resolving with an array of all layers
 *
 */
async function getAllLayers(mapView) {
    const layers = mapView.map.allLayers.toArray();
    let layerViewPromises;
    await mapView.when(() => {
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        layerViewPromises = layers.map(l => mapView.whenLayerView(l));
    });
    await Promise.allSettled(layerViewPromises);
    return layers;
}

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
const { state, onChange } = createStore({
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

const MapLayerPicker = /*@__PURE__*/ proxyCustomElement(class MapLayerPicker extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.idsFound = createEvent(this, "idsFound", 7);
        this.noLayersFound = createEvent(this, "noLayersFound", 7);
        this.layerSelectionChange = createEvent(this, "layerSelectionChange", 7);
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
    get el() { return this; }
    defaultLayerHonored = false;
    _layerElement;
    _layerNameHash;
    _tableNameHash;
    async localeWatchHandler() {
        // to support url param and language switcher
        this.el.lang = this.locale;
        await this._getTranslations();
    }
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
    async updateLayer() {
        this._setSelectedLayer(this.ids[0]);
    }
    idsFound;
    noLayersFound;
    layerSelectionChange;
    async componentWillLoad() {
        await this._getTranslations();
        await this._setLayers();
    }
    async componentWillRender() {
        if (this.ids.length > 0 || this.selectedIds.length === 1) {
            const id = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
            if (id !== this.selectedIds[0]) {
                this._setSelectedLayer(id);
            }
            // update the layer name when changing the layout (for crowdsource manager)
            else {
                const layer = await getLayerOrTable(this.mapView, this.selectedIds[0]);
                this.selectedName = layer?.title;
            }
        }
    }
    render() {
        const id = "map-layer-picker";
        let style = this.height > 0 ? { "height": `${this.height.toString()}px` } : {};
        style = { ...style, "display": this.display };
        return (h(Host, { key: 'ea93a5c377c06d156f6d1b3d194cc49f7592019f' }, h("div", { key: 'fce5fd0d674cefbc1c19a3005de97825b7535b46', class: "map-layer-picker-container", style: style }, h("div", { key: 'cbcb1110323bd5d302e4a50b61f17c23c551e3d7', class: "map-layer-picker", style: style }, !this._hasValidLayers ? this._getInvalidPlaceholder() :
            !this._hasMultipleLayers && this.showSingleLayerAsLabel ? this._getSingleLayerPlaceholder() :
                this.type === "combobox" ? this._getCombobox(id) :
                    this.type === "select" ? this._getSelect(id) : this._getDropdown(id)))));
    }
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
    _getInvalidPlaceholder() {
        return (h("div", null, h("calcite-notice", { class: "height-100", icon: "exclamation-mark-triangle", id: "no-valid-layers", kind: "danger", open: true }, h("div", { slot: "message" }, this._translations.noLayersFound)), h("calcite-tooltip", { label: this._translations.enableEditUpdate, placement: "bottom", "reference-element": "no-valid-layers" }, h("span", null, this._translations.enableEditUpdate))));
    }
    _getSingleLayerPlaceholder() {
        const itemTypeIcon = this._getItemTypeIcon();
        return (h("div", { class: "layer-picker-label-container cursor-default" }, h("calcite-icon", { icon: itemTypeIcon, scale: "s" }), h("calcite-label", { class: "no-bottom-margin padding-start-1" }, this.selectedName)));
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
        return (h("calcite-select", { id: id, label: "", onCalciteSelectChange: () => this._layerSelectionChange(), ref: (el) => { this._layerElement = el; }, scale: this.scale }, this._getMapLayerOptions()));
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
        return (h("calcite-combobox", { clearDisabled: true, id: id, label: "", onCalciteComboboxChange: () => this._layerSelectionChange(), "placeholder-icon": this.placeholderIcon, ref: (el) => { this._layerElement = el; }, scale: this.scale, "selection-mode": "single" }, this._getMapLayerOptions()));
    }
    /**
     * Hydrate a dropdown component with items to display the layer names
     *
     * @param id the id for the dropdown component used to support the tooltip
     *
     * @returns Array of Dropdown items with layer names
     */
    _getDropdown(id) {
        return (h("calcite-dropdown", { class: "layer-picker-dropdown", onCalciteDropdownBeforeClose: () => this._isDropdownOpen = false, onCalciteDropdownBeforeOpen: () => this._isDropdownOpen = true }, this.isMobile ? this._getDropdownButton() : this._getActionDropdownButton(id), h("calcite-dropdown-group", { "selection-mode": "single" }, this._getMapLayerOptions())));
    }
    /**
     * Get the button that will open the dropdown list wrapped in an action
     *
     * @returns the node for the action and button
     */
    _getActionDropdownButton(id) {
        return (h("calcite-action", { id: id, slot: "trigger", text: "" }, this._getDropdownButton()));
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
        return (h("calcite-button", { alignment: "icon-end-space-between", appearance: this.appearance, class: buttonClass, iconEnd: buttonIcon, iconStart: itemTypeIcon, kind: "neutral", slot: buttonSlot, width: "full" }, h("div", null, this.selectedName)));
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
        return this.type === "combobox" ? (h("calcite-combobox-item", { disabled: disabled, selected: selected, textLabel: name, value: id })) :
            this.type === "select" ? (h("calcite-option", { disabled: disabled, label: name, selected: selected, value: id })) : (h("calcite-dropdown-group", { class: disabled ? "disabled" : "", selectionMode: disabled ? "none" : "single" }, h("calcite-dropdown-item", { disabled: itemType === 'table' && this.showTablesDisabled, "icon-start": itemType, onClick: disabled ? undefined : () => void this._setSelectedLayer(id), selected: selected }, name)));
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
        this._layerNameHash = await getMapLayerHash(this.mapView, this.onlyShowUpdatableLayers);
        this._tableNameHash = this.showTables ? await getMapTableHash(this.mapView, this.onlyShowUpdatableLayers) : {};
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
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    static get watchers() { return {
        "locale": ["localeWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }; }
    static get style() { return MapLayerPickerStyle0; }
}, [0, "map-layer-picker", {
        "appearance": [1],
        "defaultLayerId": [1, "default-layer-id"],
        "display": [1],
        "enabledLayerIds": [16],
        "enabledTableIds": [16],
        "height": [2],
        "isMobile": [4, "is-mobile"],
        "locale": [1],
        "mapView": [16],
        "onlyShowUpdatableLayers": [4, "only-show-updatable-layers"],
        "placeholderIcon": [1, "placeholder-icon"],
        "selectedIds": [1040],
        "scale": [1],
        "showTables": [4, "show-tables"],
        "showTablesDisabled": [4, "show-tables-disabled"],
        "showSingleLayerAsLabel": [4, "show-single-layer-as-label"],
        "type": [1],
        "_hasMultipleLayers": [32],
        "_hasValidLayers": [32],
        "_isDropdownOpen": [32],
        "ids": [32],
        "selectedName": [32],
        "_translations": [32],
        "updateLayer": [64]
    }, undefined, {
        "locale": ["localeWatchHandler"],
        "mapView": ["mapViewWatchHandler"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["map-layer-picker"];
    components.forEach(tagName => { switch (tagName) {
        case "map-layer-picker":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, MapLayerPicker);
            }
            break;
    } });
}
defineCustomElement();

export { ELayoutMode as E, MapLayerPicker as M, getAllLayers as a, defineCustomElement as d, getLayerOrTable as g };
