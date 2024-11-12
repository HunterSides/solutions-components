/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { Host, h } from "@stencil/core";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { PopupUtils } from "../../utils/popupUtils";
import { getAllLayers } from "../../utils/mapViewUtils";
import { getMapLayerHash, getMapTableHash } from "../../utils/mapViewUtils";
import state from "../../utils/publicNotificationStore";
export class CrowdsourceManager {
    constructor() {
        this.appLayout = undefined;
        this.appProxies = undefined;
        this.mapInfos = [];
        this.open = false;
        this.graphicIndex = 0;
        this.defaultWebmapId = "";
        this.defaultLayerId = undefined;
        this.hidden = undefined;
        this.mapWidgetsIndex = 0;
        this.enabledLayerIds = [];
        this.enabledTableIds = [];
        this.mapView = undefined;
        this.selectedLayerIds = [];
        this.showTables = undefined;
        this.showTablesDisabled = undefined;
        this.showSingleLayerAsLabel = false;
        this.type = "select";
        this._hasMultipleLayers = true;
        this._hasValidLayers = true;
        this._isDropdownOpen = undefined;
        this.ids = [];
        this.selectedName = "";
        this._webMapInfo = undefined;
        this._graphics = undefined;
        this._hideFooter = false;
        this._hideTable = false;
        this._layer = undefined;
        this._mapInfo = undefined;
        this._panelOpen = true;
        this._numSelected = 0;
        this._showInformationHeader = true;
        this._layerIds = undefined;
        this._alertOpen = false;
        this._editRecordOpen = false;
        this._mobileTitle = "";
        this.selectedIds = [];
    }
    el;
    defaultLayerHonored = false;
    _layerElement;
    _layerNameHash;
    _tableNameHash;
    _loadedId = "";
    Features;
    _editEnabled = true;
    _features;
    _popupUtils;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    reactiveUtils;
    _mapChange;
    _shouldSetMapView = false;
    _isMapViewOnLoad = false;
    Editor;
    _editor;
    _editContainer;
    esriConfig;
    Home;
    MapView;
    WebMap;
    _defaultWebmapHonored = false;
    _mapDiv;
    _mapListExpanded = false;
    _timeout;
    selectionChanged;
    async closeEdit() {
        this._editRecordOpen = false;
    }
    _webMapInfoWatchHandler(v, oldV) {
        console.log("_webMapInfoWatchHandler");
        if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
            this._loadedId = v?.id;
            void this.mapInfoChange(v);
        }
    }
    async mapInfosWatchHandler(v, oldV) {
        if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
            this._webMapSelected(v[0]);
        }
    }
    async mapViewWatchHandler() {
        await this._setLayers();
        if (this.ids.length > 0) {
            this._hasValidLayers = true;
            this._hasMultipleLayers = this.ids.length > 1;
            this._setSelectedLayer(this.ids[0]);
        }
        return await this._initFeaturesWidget();
    }
    appLayoutWatchHandler(newAppLayout, oldAppLayout) {
        if (newAppLayout !== oldAppLayout) {
            if (this.appLayout === "mapView" && this._layer?.isTable) {
                this._setSelectedLayer(this.ids[0]);
            }
            if (this._isMapViewOnLoad) {
                this._isMapViewOnLoad = false;
            }
        }
    }
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
            if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                const layers = await getAllLayers(this.mapView);
                const layerInfos = layers.map(layer => {
                    return {
                        layer,
                        geometryUpdatesEnabled: true
                    };
                });
                this._editor = new this.Editor({
                    allowedWorkflows: "update",
                    view: this.mapView,
                    layerInfos,
                    visibleElements: {
                        snappingControls: false
                    },
                    container
                });
                // had issues with destroy before adding like this
                this._editContainer.appendChild(container);
            }
            if (this.graphicIndex > -1 && this._graphics.length > 0 && this.open) {
                void this._editor.startUpdateWorkflowAtFeatureEdit(this._graphics[this.graphicIndex]);
            }
        }
        if (!v) {
            await this._closeEdit();
        }
    }
    async _graphicsWatchHandler() {
        await this.setGraphics();
        if (this._graphics.length === 0 && this.open) {
            await this._closeEdit();
        }
    }
    async _initModules() {
        const [Features, reactiveUtils, Editor, WebMap, MapView, Home, esriConfig] = await loadModules([
            "esri/widgets/Features",
            "esri/core/reactiveUtils",
            "esri/widgets/Editor",
            "esri/WebMap",
            "esri/views/MapView",
            "esri/widgets/Home",
            "esri/config"
        ]);
        this.Features = Features;
        this.reactiveUtils = reactiveUtils;
        this.Editor = Editor;
        this.WebMap = WebMap;
        this.MapView = MapView;
        this.Home = Home;
        this.esriConfig = esriConfig;
    }
    async mapChanged(evt) {
        console.log("mapChanged");
        this._mapChange = evt;
        await this._mapChange.mapView.when(async () => {
            await this._setMapView();
        });
    }
    async featureSelectionChange(ids) {
        console.log("featureSelectionChange");
        this._graphics = await this._getFeaturesByIds(ids);
        this._numSelected = ids?.length;
    }
    async layerSelectionChange(evt) {
        console.log("layerSelectionChange");
        const id = evt[0];
        this._layer = await getLayerOrTable(this.mapView, id);
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
        }
    }
    async componentWillLoad() {
        console.log("componentWillLoad");
        await this._initModules();
        this._popupUtils = new PopupUtils();
    }
    async componentWillRender() {
        console.log("componentWillRender");
        if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
            const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
            if (id !== this.selectedLayerIds[0]) {
                this._setSelectedLayer(id);
            }
            // update the layer name when changing the layout (for crowdsource manager)
            else {
                const layer = await getLayerOrTable(this.mapView, this.selectedLayerIds[0]);
                this.selectedName = layer?.title;
            }
        }
    }
    render() {
        const mapClass = this.hidden ? "visibility-hidden-1" : "";
        const mapHeightClass = this.mapInfos?.length > 1 ? "map-height" : "height-full";
        const progressClass = "display-none";
        const id = "map-layer-picker";
        let style = 50 > 0 ? { "height": `${"50"}px` } : {};
        style = { ...style, "display": "inline-flex" };
        return (h(Host, { key: 'ea5680dc4584a58716e36fcac518421c45c65907' }, h("calcite-shell", { key: '035f03082298cb9c0cb7be48565e8b816b639135', class: "position-relative height-full width-full" }, h("calcite-panel", { key: '54572131f35638668dde275f7c4f272a46bedea5', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '780300a4cefbc8c47423863496b0ba428db2aa8e', class: "width-full height-full position-absolute" }, h("div", { key: '2d6b9bfbf2fe45605721e7b91bff30769fe642ef', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: 'd4de135e26d5c2389dce937d0e4f37b60e7ebe6a', class: `height-full position-relative ${this._panelOpen ? "width-1-3" : "width-0"} overflow-hidden` }, h("div", { key: 'e41abf12a2c6ec746b9921bd4efb51b565e85415', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("div", { key: 'e886531e36ee1e42aef7288e44c03854176877eb', class: "width-full" }, h("div", { key: 'd89b9166d20c983275d50d079523ebb20bbb9fc4', class: `width-full` }, this._getToolbar(), this._getMapNameList(this._mapListExpanded), h("div", { key: '93f1330ee9dd728be1943f10c193d383949f1806', class: `mapView-header display-flex display-none` }, h("div", { key: '6537a3e157e1ccc49cccbff3b1a4ae6f92e42fda', class: `border-end display-block`, id: "solutions-map-layer-picker-container" }, this.mapView &&
            // <map-layer-picker
            //   selectedIds={this._layer ? [this._layer.id] : []}
            //   showSingleLayerAsLabel={true}
            //   showTables={true}
            //   showTablesDisabled={true}
            //   type="dropdown"
            // />
            h("div", { key: '4dca0f9b8ec37ec0fb2dfa8467b0af3aea84775d', class: "map-layer-picker-container", style: style }, h("div", { key: 'ac5ec836399b40085d0b8efd579c44369049a500', class: "map-layer-picker", style: style }, !this._hasMultipleLayers && this.showSingleLayerAsLabel ? this._getSingleLayerPlaceholder() :
                this.type === "combobox" ? this._getCombobox(id) :
                    this.type === "select" ? this._getSelect(id) : this._getDropdown(id))))))), h("calcite-progress", { key: '08c103d2bbb2e7f5ef430b64311e76a16882c930', class: progressClass, value: 0 }), h("div", { key: 'd149ae4c238649b198bec05489c6c4634c9e1177', class: `${mapHeightClass} ${mapClass}`, ref: (el) => (this._mapDiv = el) })), h("div", { key: '7b61ec6e7d5242153022da25ce5f2222549a9fc2', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '900d7ca99221596affa512369f4f4acaacf9cfc1' }, (this._showInformationHeader) || (this._numSelected > 0) ? (h("div", { class: `display-flex align-items-center`, slot: "header-content" }, h("calcite-icon", { icon: "information", scale: "s" }), h("div", { class: "padding-inline-start-75" }, "information"))) : h("div", null), this._getCardNode())))))))));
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
        this.appLayout = 'splitView';
        console.log("componentDidLoad");
        const webMapInfo = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : undefined;
        if (webMapInfo) {
            this._webMapSelected(webMapInfo);
        }
        if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
            const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
            if (this.type === "select") {
                this._layerElement.value = id;
            }
            else if (this.type === "dropdown") {
                this.selectedName = Object.keys(this._layerNameHash).indexOf(id) > -1 ?
                    this._layerNameHash[id].name : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
                    this._tableNameHash[id].name : "";
            }
        }
        if (this._graphics?.length > 0) {
            await this.setGraphics();
        }
    }
    _getCardNode() {
        console.log("_getCardNode");
        const isTableLayout = this.appLayout === 'tableView';
        const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isTableLayout ? "height-full" : (this._numSelected > 0) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : "height-50";
        const themeClass = "calcite-mode-light";
        const featureNodeClass = "position-absolute";
        const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
        const nextBackDisabled = this._features?.features?.length < 2;
        const nextBackClass = "";
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        return (h("div", { class: `width-50 height-full ${themeClass}` }, h("div", { class: `${cardManagerHeight} width-full` }, h("div", { class: "overflow-auto height-full" }, h("calcite-shell", { class: "position-relative " + featuresClass }, h("div", { class: "position-static z-index-500 s-500" }, h("calcite-shell", { style: { position: 'absolute' } }, h("div", { class: "esri-widget feature-node height-full" + featureNodeClass, id: this._featuresNodeId }), h("div", { class: `${editButtonClass} width-100`, slot: "footer" }, h("div", { class: "display-flex top-border padding-1-2" }, h("calcite-button", { appearance: "solid", id: "solutions-edit", onClick: () => {
                this._openEditRecord();
            }, width: "full" }, "EDIT")), !nextBackDisabled && h("div", { class: `display-flex padding-1-2 button-container top-border ${nextBackClass}` })), h("div", { class: "position-absolute", style: { 'width': "500", "height": "500", "margin-left": "100px" } }, h("div", { class: "position-absolute" }, h("div", { class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500", "z-index": "1" } }))))))))));
    }
    async _getFeaturesByIds(ids) {
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        await this.closeEdit();
    }
    async setGraphics() {
        if (!this._features) {
            await this._initFeaturesWidget();
        }
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
            this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this.mapView.map);
            this._features.open({
                features: this._graphics
            });
        }
        else {
            this._features.clear();
            this._features.close();
        }
    }
    async _initFeaturesWidget() {
        return await this.mapView?.when(() => {
            if (!this._features) {
                this._features = new this.Features({
                    view: this.mapView,
                    container: this._featuresNodeId,
                    visibleElements: {
                        actionBar: false,
                        closeButton: false,
                        heading: true
                    }
                });
                this._features.viewModel.highlightEnabled = true;
                this.reactiveUtils.watch(() => this._features.selectedFeatureIndex, (i) => {
                    if (i > -1) {
                        this.selectionChanged.emit({ selectedFeature: [this._features.selectedFeature], selectedFeatureIndex: this._features.selectedFeatureIndex });
                    }
                });
            }
            else {
                this._features.view = this.mapView;
                this._features.visibleElements.actionBar = false;
                this._features.visibleElements.closeButton = false;
                this._features.visibleElements.heading = true;
            }
        });
    }
    _openEditRecord() {
        console.log("_openEditRecord");
        if (this._editEnabled) {
            this._editRecordOpen = true;
            this.open = true;
        }
        else {
            this._alertOpen = true;
        }
    }
    async mapInfoChange(evt) {
        const webMapInfo = evt;
        const loadDefaultMap = !this._defaultWebmapHonored && this.defaultWebmapId;
        const defaultMap = this.mapInfos?.filter(i => i.id === this.defaultWebmapId);
        this._webMapInfo = loadDefaultMap && defaultMap ? defaultMap[0] :
            !webMapInfo?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : webMapInfo;
        const id = this._webMapInfo.id;
        const isDefaultMap = loadDefaultMap && webMapInfo?.id === this.defaultWebmapId;
        if ((this._loadedId !== id && !loadDefaultMap) || isDefaultMap || !this.mapView) {
            const webMap = new this.WebMap({
                portalItem: { id }
            });
            this.mapView = new this.MapView({
                container: this._mapDiv,
                map: webMap,
                resizeAlign: "center"
            });
            this._loadedId = id;
            await this.mapView.when(() => {
                this._defaultWebmapHonored = isDefaultMap ? true : this._defaultWebmapHonored;
                void this.mapChanged({
                    id: id,
                    mapView: this.mapView
                });
            });
        }
    }
    _getMapPicker() {
        const id = "map-picker-expand-toggle";
        const mapListIcon = this._mapListExpanded ? "chevron-up" : "chevron-down";
        return (h("div", { class: "width-full" }, h("calcite-button", { alignment: "icon-end-space-between", appearance: "transparent", class: "width-full height-full", iconEnd: mapListIcon, iconStart: "map", id: id, kind: "neutral", onClick: () => this._chooseMap(), width: "full" }, this._webMapInfo?.name)));
    }
    _getToolbar() {
        return (h("div", { class: "display-flex border-right" }, h("calcite-action-bar", { class: "border-bottom-1 action-bar-size", "expand-disabled": true, layout: "horizontal", slot: "header" }, this._getMapPicker())));
    }
    _getMapNameList(show) {
        const width = "width-full";
        const listClass = show ? `map-list border-bottom-1 adjusted-height ${width}` : "display-none";
        return (h("div", { class: listClass }, h("calcite-list", { id: "mapList", selectionAppearance: "border", selectionMode: "single" }, this.mapInfos.map(mapInfo => {
            return (h("calcite-list-item", { label: mapInfo.name, onClick: () => this._webMapSelected(mapInfo), selected: mapInfo.id === this._loadedId, value: mapInfo.id }));
        }))));
    }
    _webMapSelected(webMapInfo) {
        this._mapListExpanded = false;
        this._webMapInfo = webMapInfo;
    }
    _chooseMap() {
        this._mapListExpanded = !this._mapListExpanded;
    }
    _getSingleLayerPlaceholder() {
        const itemTypeIcon = this._getItemTypeIcon();
        return (h("div", { class: "layer-picker-label-container cursor-default" }, h("calcite-icon", { icon: itemTypeIcon, scale: "s" }), h("calcite-label", { class: "no-bottom-margin padding-start-1" }, this.selectedName)));
    }
    _getSelect(id) {
        return (h("calcite-select", { id: id, label: "", onCalciteSelectChange: () => this._layerSelectionChange(), ref: (el) => { this._layerElement = el; }, scale: "l" }, this._getMapLayerOptions()));
    }
    _getCombobox(id) {
        return (h("calcite-combobox", { clearDisabled: true, id: id, label: "", onCalciteComboboxChange: () => this._layerSelectionChange(), "placeholder-icon": "layers", ref: (el) => { this._layerElement = el; }, scale: "l", "selection-mode": "single" }, this._getMapLayerOptions()));
    }
    _getDropdown(id) {
        return (h("calcite-dropdown", { class: "layer-picker-dropdown", onCalciteDropdownBeforeClose: () => this._isDropdownOpen = false, onCalciteDropdownBeforeOpen: () => this._isDropdownOpen = true }, this._getActionDropdownButton(id), h("calcite-dropdown-group", { "selection-mode": "single" }, this._getMapLayerOptions())));
    }
    _getActionDropdownButton(id) {
        return (h("calcite-action", { id: id, slot: "trigger", text: "" }, this._getDropdownButton()));
    }
    _getDropdownButton() {
        const itemTypeIcon = this._getItemTypeIcon();
        const buttonClass = "max-width-350";
        const buttonSlot = "";
        const buttonIcon = this._isDropdownOpen ? "chevron-up" : "chevron-down";
        return (h("calcite-button", { alignment: "icon-end-space-between", appearance: "transparent", class: buttonClass, iconEnd: buttonIcon, iconStart: itemTypeIcon, kind: "neutral", slot: buttonSlot, width: "full" }, h("div", null, this.selectedName)));
    }
    _getItemTypeIcon() {
        let itemTypeIcon = "layers";
        if (this.selectedLayerIds.length > 0) {
            const id = this.selectedLayerIds[0];
            itemTypeIcon = Object.keys(this._layerNameHash).indexOf(id) > -1 ? "layers" : "table";
        }
        return itemTypeIcon;
    }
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
    _getItem(id, itemType) {
        const item = itemType === "layer" ? this._layerNameHash[id] : this._tableNameHash[id];
        const disabled = !item.supportsUpdate;
        const name = item.name;
        const selected = this.selectedLayerIds.indexOf(id) > -1;
        return this.type === "combobox" ? (h("calcite-combobox-item", { disabled: disabled, selected: selected, textLabel: name, value: id })) :
            this.type === "select" ? (h("calcite-option", { disabled: disabled, label: name, selected: selected, value: id })) : (h("calcite-dropdown-group", { class: disabled ? "disabled" : "", selectionMode: disabled ? "none" : "single" }, h("calcite-dropdown-item", { disabled: itemType === 'table' && this.showTablesDisabled, "icon-start": itemType, onClick: disabled ? undefined : () => void this._setSelectedLayer(id), selected: selected }, name)));
    }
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
        this.selectedLayerIds = [id];
        void this.layerSelectionChange(this.selectedLayerIds);
    }
    _getLayerFromHash(id) {
        return Object.keys(this._layerNameHash).indexOf(id) > -1 ?
            this._layerNameHash[id] : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
            this._tableNameHash[id] : undefined;
    }
    async _setLayers() {
        if (this.mapView) {
            await this._initLayerTableHash();
            const layerIds = this._getEditableIds(this._layerNameHash);
            const tableIds = this.showTables ? this._getEditableIds(this._tableNameHash) :
                Object.keys(this._tableNameHash);
            this.ids = [
                ...layerIds.reverse().filter(n => this.enabledLayerIds?.length > 0 ? this.enabledLayerIds.reverse().indexOf(n) > -1 : true),
                ...tableIds.reverse().filter(n => this.enabledTableIds?.length > 0 ? this.enabledTableIds.reverse().indexOf(n) > -1 : true),
            ];
            this._layerIds = layerIds;
        }
    }
    _getEditableIds(hash) {
        return Object.keys(hash).reduce((prev, cur) => {
            if (hash[cur].supportsUpdate) {
                prev.push(cur);
            }
            return prev;
        }, []);
    }
    async _initLayerTableHash() {
        this._layerNameHash = await getMapLayerHash(this.mapView, true);
        this._tableNameHash = this.showTables ? await getMapTableHash(this.mapView, true) : {};
    }
    _validLayer(id) {
        const name = this._layerNameHash[id]?.name;
        return name && Object.keys(state.managedLayers).indexOf(name) < 0 && (this.enabledLayerIds.length > 0 ?
            this.enabledLayerIds.indexOf(id) > -1 : true);
    }
    _validTable(id) {
        const name = this._tableNameHash[id]?.name;
        const validName = name && this.showTables;
        return validName ? state.managedTables.indexOf(name) < 0 &&
            (this.enabledTableIds.length > 0 ? this.enabledTableIds.indexOf(id) > -1 : true) : validName;
    }
    _layerSelectionChange() {
        const ids = Array.isArray(this._layerElement.value) ? this._layerElement.value : [this._layerElement.value];
        if (JSON.stringify(ids) !== JSON.stringify([""])) {
            this.selectedLayerIds = ids;
            void this.layerSelectionChange(this.selectedLayerIds);
        }
    }
    async _setMapView() {
        let mapInfo;
        this.mapInfos.some(mi => {
            if (mi.id === this._mapChange.id) {
                mapInfo = mi;
                return true;
            }
        });
        this._mapInfo = { ...mapInfo };
        this.mapView = this._mapChange.mapView;
        this.mapView.popupEnabled = true;
        await this._setLayers();
        if (this.selectedIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedIds);
        }
        await this.mapView.when(() => {
            this.reactiveUtils.watch(() => this.mapView.popup?.visible, (open) => {
                setTimeout(() => {
                    this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
                    void this.featureSelectionChange(this.selectedIds);
                }, 500);
            });
        });
    }
    static get is() { return "crowdsource-manager"; }
    static get originalStyleUrls() {
        return {
            "$": ["crowdsource-manager.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["crowdsource-manager.css"]
        };
    }
    static get properties() {
        return {
            "appLayout": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "AppLayout",
                    "resolved": "\"mapView\" | \"splitView\" | \"tableView\"",
                    "references": {
                        "AppLayout": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::AppLayout"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "app-layout",
                "reflect": false
            },
            "appProxies": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "any",
                    "resolved": "any",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "app-proxies",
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
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "open": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "open",
                "reflect": false,
                "defaultValue": "false"
            },
            "graphicIndex": {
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
                    "text": ""
                },
                "attribute": "graphic-index",
                "reflect": false,
                "defaultValue": "0"
            },
            "defaultWebmapId": {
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
                    "text": ""
                },
                "attribute": "default-webmap-id",
                "reflect": false,
                "defaultValue": "\"\""
            },
            "defaultLayerId": {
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
                    "text": ""
                },
                "attribute": "default-layer-id",
                "reflect": false
            },
            "hidden": {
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
                    "text": ""
                },
                "attribute": "hidden",
                "reflect": false
            },
            "mapWidgetsIndex": {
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
                    "text": ""
                },
                "attribute": "map-widgets-index",
                "reflect": false,
                "defaultValue": "0"
            },
            "enabledLayerIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "enabledTableIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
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
                    "text": ""
                }
            },
            "selectedLayerIds": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "showTables": {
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
                    "text": ""
                },
                "attribute": "show-tables",
                "reflect": false
            },
            "showTablesDisabled": {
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
                    "text": ""
                },
                "attribute": "show-tables-disabled",
                "reflect": false
            },
            "showSingleLayerAsLabel": {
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
                    "text": ""
                },
                "attribute": "show-single-layer-as-label",
                "reflect": false,
                "defaultValue": "false"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "\"select\" | \"combobox\" | \"dropdown\"",
                    "resolved": "\"combobox\" | \"dropdown\" | \"select\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "type",
                "reflect": false,
                "defaultValue": "\"select\""
            }
        };
    }
    static get states() {
        return {
            "_hasMultipleLayers": {},
            "_hasValidLayers": {},
            "_isDropdownOpen": {},
            "ids": {},
            "selectedName": {},
            "_webMapInfo": {},
            "_graphics": {},
            "_hideFooter": {},
            "_hideTable": {},
            "_layer": {},
            "_mapInfo": {},
            "_panelOpen": {},
            "_numSelected": {},
            "_showInformationHeader": {},
            "_layerIds": {},
            "_alertOpen": {},
            "_editRecordOpen": {},
            "_mobileTitle": {},
            "selectedIds": {}
        };
    }
    static get events() {
        return [{
                "method": "selectionChanged",
                "name": "selectionChanged",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }",
                    "resolved": "{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }",
                    "references": {
                        "___esri": {
                            "location": "global",
                            "id": "global::___esri"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "_webMapInfo",
                "methodName": "_webMapInfoWatchHandler"
            }, {
                "propName": "mapInfos",
                "methodName": "mapInfosWatchHandler"
            }, {
                "propName": "mapView",
                "methodName": "mapViewWatchHandler"
            }, {
                "propName": "appLayout",
                "methodName": "appLayoutWatchHandler"
            }, {
                "propName": "open",
                "methodName": "openWatchHandler"
            }, {
                "propName": "_graphics",
                "methodName": "_graphicsWatchHandler"
            }];
    }
    static get listeners() {
        return [{
                "name": "closeEdit",
                "method": "closeEdit",
                "target": "window",
                "capture": false,
                "passive": false
            }];
    }
}
