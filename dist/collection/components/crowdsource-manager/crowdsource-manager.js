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
export class CrowdsourceManager {
    constructor() {
        this.appLayout = undefined;
        this.appProxies = undefined;
        this.mapInfos = [];
        this.selectedFeaturesIds = undefined;
        this.open = false;
        this.graphicIndex = 0;
        this._graphics = undefined;
        this._hideFooter = false;
        this._hideTable = false;
        this._layer = undefined;
        this._mapInfo = undefined;
        this._mapView = undefined;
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
    Features;
    _editEnabled = true;
    _features;
    _popupUtils;
    _featuresNodeId = 'features-node' + new Date().getMilliseconds().toString();
    reactiveUtils;
    _mapChange;
    _shouldSetMapView = false;
    _filterList;
    _mapCard;
    _isMapViewOnLoad = false;
    Editor;
    _editor;
    _editContainer;
    featureOrRecordSubmitted;
    async _initModules() {
        const [Features, reactiveUtils, Editor] = await loadModules([
            "esri/widgets/Features",
            "esri/core/reactiveUtils",
            "esri/widgets/Editor"
        ]);
        this.Features = Features;
        this.reactiveUtils = reactiveUtils;
        this.Editor = Editor;
    }
    appLayoutWatchHandler(newAppLayout, oldAppLayout) {
        if (newAppLayout !== oldAppLayout) {
            if (this.appLayout === "mapView" && this._layer?.isTable) {
                void this._mapCard.updateLayer();
            }
            if (this._isMapViewOnLoad) {
                this._isMapViewOnLoad = false;
            }
        }
    }
    async mapChanged(evt) {
        this._mapChange = evt.detail;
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
        const id = evt.detail[0];
        this._layer = await getLayerOrTable(this._mapView, id);
        if (this._features?.viewModel) {
            this._features.viewModel.featureMenuOpen = false;
            this._features.close();
        }
    }
    async idsFound(evt) {
        this._layerIds = evt.detail.layerIds;
    }
    async componentWillLoad() {
        await this._initModules();
        if (this.selectedFeaturesIds?.length > 0) {
            this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
        }
        this._popupUtils = new PopupUtils();
    }
    render() {
        return (h(Host, { key: '0b8ff3b4d1d70df350916fe9b90f65f2f7750711' }, h("calcite-shell", { key: '8c24fbd8420a2f648eb3b0d2a1b00d77522c9e81', class: "position-relative height-full width-full" }, h("calcite-panel", { key: 'e80e0a2b0cc2f3829e1fd406a5c99144105499f5', class: `width-full height-full border-width-0`, loading: false }, h("calcite-panel", { key: '36615982791c1c8c568ee0fb3c4cd384ca32f61a', class: "width-full height-full position-absolute" }, h("div", { key: '61baf094cffd14355eba7fbaa9265e41d03bf35f', class: `width-full height-full overflow-hidden display-flex` }, h("div", { key: '9f425ecf7a908a1cac16220ed87347fd8741a69c', class: `height-full position-relative ${this._panelOpen ? "width-1-3" : "width-0"} overflow-hidden` }, h("div", { key: '0aa6c4ff8d6753d9832ed9438b4cb50bd140423a', class: `adjusted-height-50 overflow-hidden`, id: "card-mapView" }, h("map-card", { key: 'e0d0270570b3a7dfca8c46eff82b3bfb08d777b3', appProxies: this.appProxies, class: "width-full", defaultLayerId: "", defaultWebmapId: "", hidden: false, mapInfo: this._mapInfo, mapInfos: this.mapInfos?.filter(mapInfo => mapInfo.visible !== false), mapWidgetsIndex: 0, onlyShowUpdatableLayers: true, ref: (el) => this._mapCard = el, selectedFeaturesIds: this?.selectedIds, selectedLayer: this._layer })), h("div", { key: 'f35bac50a69dc5a8065314d12587b7fe628b6363', class: `calcite-mode-dark height-full position-relative z-index-0 position-sticky` }, h("calcite-panel", { key: '936658d277081351ae00914a19f8b9aeac324101' }, (this._showInformationHeader) || (this._numSelected > 0) ? (h("div", { class: `display-flex align-items-center`, slot: "header-content" }, h("calcite-icon", { icon: "information", scale: "s" }), h("div", { class: "padding-inline-start-75" }, "information"))) : h("div", null), this._getCardNode())))))))));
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
        if (this._graphics?.length > 0) {
            await this.setGraphics();
        }
    }
    _getCardNode() {
        console.log("_getCardNode");
        const isMapLayout = this.appLayout === 'mapView';
        const isTableLayout = this.appLayout === 'tableView';
        const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isMapLayout || isTableLayout ? "height-full" : (this._numSelected > 0) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : "height-50";
        const themeClass = "calcite-mode-light";
        const featureNodeClass = "position-absolute";
        const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
        const nextBackDisabled = this._features?.features?.length < 2;
        const nextBackClass = "";
        const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
        return (h("div", { class: `width-50 height-full ${themeClass}` }, h("div", { class: `${cardManagerHeight} width-full` }, h("div", { class: "overflow-auto height-full" }, h("calcite-shell", { class: "position-relative " + featuresClass }, h("div", { class: "position-static z-index-500 s-500" }, h("calcite-shell", { style: { position: 'absolute' } }, h("div", { class: "esri-widget feature-node height-full" + featureNodeClass, id: this._featuresNodeId }), h("div", { class: `${editButtonClass} width-100`, slot: "footer" }, h("div", { class: "display-flex top-border padding-1-2" }, h("calcite-button", { appearance: "solid", id: "solutions-edit", onClick: () => {
                this._openEditRecord();
            }, width: "full" }, "EDIT")), !nextBackDisabled && h("div", { class: `display-flex padding-1-2 button-container top-border ${nextBackClass}` })), h("div", { class: "position-absolute", style: { 'width': "500", "height": "500", "margin-left": "100px" } }, h("div", { class: "position-absolute" }, h("div", { class: "position-absolute", id: "feature-form", ref: (el) => this._editContainer = el, style: { 'width': "500", "height": "500" } }))))))))));
    }
    async _getFeaturesByIds(ids) {
        // only query if we have some ids...query with no ids will result in all features being returned
        const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this._mapView?.spatialReference) : [];
        // https://github.com/Esri/solutions-components/issues/365
        return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
    }
    async _closeEdit() {
        if (this._editor?.activeWorkflow) {
            this._editor.destroy();
        }
        await this.closeEdit();
    }
    async openWatchHandler(v) {
        console.log("openWatchHandler");
        if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
            if (this._mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
                if (this._editor) {
                    this._editor.destroy();
                }
                const container = document.createElement("div");
                const layers = await getAllLayers(this._mapView);
                const layerInfos = layers.map(layer => {
                    return {
                        layer,
                        geometryUpdatesEnabled: true
                    };
                });
                this._editor = new this.Editor({
                    allowedWorkflows: "update",
                    view: this._mapView,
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
    async setGraphics() {
        if (!this._features) {
            await this._initFeaturesWidget();
        }
        if (this._graphics.length > 0) {
            this._layer = this._graphics[0]?.layer;
            this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
            this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this._mapView.map);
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
        return await this._mapView?.when(() => {
            if (!this._features) {
                this._features = new this.Features({
                    view: this._mapView,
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
                this._features.view = this._mapView;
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
    async _graphicsWatchHandler() {
        await this.setGraphics();
        if (this._graphics.length === 0 && this.open) {
            await this._closeEdit();
        }
    }
    async mapViewWatchHandler() {
        return await this._initFeaturesWidget();
    }
    selectionChanged;
    async closeEdit() {
        this._editRecordOpen = false;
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
        this._mapView = this._mapChange.mapView;
        this._mapView.popupEnabled = true;
        await this._mapView.when(() => {
            this.reactiveUtils.watch(() => this._mapView.popup?.visible, (open) => {
                setTimeout(() => {
                    this.selectedIds = open ? [this._mapView.popup.selectedFeature?.getObjectId()] : [];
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
            "selectedFeaturesIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "number[]",
                    "resolved": "number[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                }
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
            }
        };
    }
    static get states() {
        return {
            "_graphics": {},
            "_hideFooter": {},
            "_hideTable": {},
            "_layer": {},
            "_mapInfo": {},
            "_mapView": {},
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
                "method": "featureOrRecordSubmitted",
                "name": "featureOrRecordSubmitted",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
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
                "propName": "appLayout",
                "methodName": "appLayoutWatchHandler"
            }, {
                "propName": "open",
                "methodName": "openWatchHandler"
            }, {
                "propName": "_graphics",
                "methodName": "_graphicsWatchHandler"
            }, {
                "propName": "_mapView",
                "methodName": "mapViewWatchHandler"
            }];
    }
    static get listeners() {
        return [{
                "name": "mapChanged",
                "method": "mapChanged",
                "target": "window",
                "capture": false,
                "passive": false
            }, {
                "name": "layerSelectionChange",
                "method": "layerSelectionChange",
                "target": "window",
                "capture": false,
                "passive": false
            }, {
                "name": "idsFound",
                "method": "idsFound",
                "target": "window",
                "capture": false,
                "passive": false
            }, {
                "name": "closeEdit",
                "method": "closeEdit",
                "target": "window",
                "capture": false,
                "passive": false
            }];
    }
}
