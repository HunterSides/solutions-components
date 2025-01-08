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
import { Host, h } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
import { highlightFeatures, getFeatureLayerView, goToSelection } from "../../utils/mapViewUtils";
import { getQueryGeoms, queryFeaturesByGeometry, queryObjectIds } from "../../utils/queryUtils";
import { EWorkflowType } from "../../utils/interfaces";
import state from "../../utils/publicNotificationStore";
import { getComponentClosestLanguage, getLocaleComponentStrings } from "../../utils/locale";
export class MapSelectTools {
    constructor() {
        /**
         * number[]: the oids of the selected features
         */
        this._selectedIds = [];
        /**
         * string: A label to help uniquely identify the selection set
         */
        this._selectionLabel = "";
        /**
         * esri/Graphic[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html
         */
        this._graphics = [];
        /**
         * {<layer id>: Graphic[]}: Collection of graphics returned from queries to the layer
         */
        this._featuresCollection = {};
        this.bufferColor = [227, 139, 79, 0.8];
        this.bufferOutlineColor = [255, 255, 255];
        this.customLabelEnabled = undefined;
        this.enabledLayerIds = [];
        this.enableLayerFeatures = true;
        this.enableLayerFeaturesOnLoad = false;
        this.enableSearchDistance = true;
        this.enableSearchDistanceOnLoad = false;
        this.enableSketchTools = true;
        this.defaultBufferDistance = undefined;
        this.defaultBufferUnit = undefined;
        this.geometries = [];
        this.isUpdate = false;
        this.layerViews = [];
        this.locale = undefined;
        this.mapView = undefined;
        this.noResultText = undefined;
        this.searchConfiguration = undefined;
        this.selectionSet = undefined;
        this.selectionLayerIds = [];
        this.selectLayerView = undefined;
        this.sketchLineSymbol = undefined;
        this.sketchPointSymbol = undefined;
        this.sketchPolygonSymbol = undefined;
        this.searchDistanceEnabled = false;
        this.useLayerFeaturesEnabled = false;
        this._numSelected = 0;
        this._searchTerm = undefined;
        this._selectionLoading = false;
        this._translations = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Called each time the geometries prop is changed.
     *
     * @returns Promise when complete
     */
    async watchGeometriesHandler(newValue, oldValue) {
        if (newValue !== oldValue) {
            const isEmpty = newValue.length === 0;
            await this._clearResults(isEmpty, isEmpty);
            if (newValue.length > 0) {
                return this._highlightWithOIDsOrGeoms();
            }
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
    async mapViewWatchHandler(v, oldV) {
        if (v && v !== oldV) {
            await this._init();
        }
    }
    /**
     * Called each time the searchConfiguration prop is changed.
     *
     * @returns Promise when complete
     */
    async watchSearchConfigurationHandler(newValue, oldValue) {
        if (JSON.stringify(newValue) !== JSON.stringify(oldValue)) {
            await this._initSearchWidget();
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Clear any selection results
     *
     * @returns Promise when the results have been cleared
     */
    async clearSelection() {
        return this._clearResults(true, true);
    }
    /**
     * Get the new selection set
     *
     * @returns Promise with the new selection set
     */
    async getSelection() {
        var _a, _b;
        // Allow any non whitespace
        if (!/\S+/gm.test(this._selectionLabel)) {
            await this._updateLabel();
        }
        return {
            id: this.isUpdate ? this.selectionSet.id : Date.now(),
            searchResult: this._searchResult,
            buffer: this._bufferGeometry,
            distance: (_a = this._bufferTools) === null || _a === void 0 ? void 0 : _a.distance,
            download: true,
            unit: (_b = this._bufferTools) === null || _b === void 0 ? void 0 : _b.unit,
            label: this._selectionLabel,
            selectedIds: this._selectedIds,
            layerView: this.selectLayerView,
            geometries: this.geometries,
            graphics: this._graphics,
            selectLayers: this.layerViews,
            skipGeomOIDs: this._skipGeomOIDs,
            searchDistanceEnabled: this.searchDistanceEnabled,
            workflowType: this._workflowType,
            useLayerFeaturesEnabled: this.useLayerFeaturesEnabled,
            sketchGraphic: this._sketchGraphic
        };
    }
    /**
     * Handle changes to the search configuration
     */
    searchConfigurationChangeChanged(event) {
        this.searchConfiguration = event.detail;
    }
    /**
     * Handle changes to the buffer distance value
     */
    async distanceChanged(event) {
        await this._distanceChanged(event.detail);
    }
    /**
     * Handle changes to the buffer unit
     */
    async unitChanged(event) {
        if (event.detail.newValue !== event.detail.oldValue) {
            this._unit = event.detail.newValue;
            await this._updateLabel();
        }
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
     * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
     */
    async componentDidLoad() {
        await this._init();
    }
    /**
     * Renders the component.
     */
    render() {
        const mapToolsClass = this.enableSketchTools ? "" : "display-none";
        const mapToolsContainerClass = this.enableSketchTools ? "padding-top-1" : "";
        return (h(Host, { key: 'a5001c196db1464bffa746310638b2853ff5fdf9' }, this._getMapLayerPicker(), h("div", { key: '3e023a81f76bdd371c84d9ecb42e97a9160c6f89', class: "border-bottom" }), h("div", { key: 'c6be571bee2d2c1fe82407aee9a1cf9f1f27280d', class: "padding-top-sides-1" }, h("div", { key: 'aaf5992f616728f6be5be034700ac09b9b5b733f', class: "search-widget", ref: (el) => { this._searchElement = el; } }), h("div", { key: 'a86b4e147b7baf4b93272bed7f189a47faf65ab8', class: mapToolsContainerClass }, h("map-draw-tools", { key: '9b3c2faaa8f612d055189206e2baeb868d55dceb', active: true, class: mapToolsClass, editGraphicsEnabled: !this.useLayerFeaturesEnabled, graphics: this._graphics, locale: this.locale, mapView: this.mapView, onSketchGraphicsChange: (evt) => void this._sketchGraphicsChanged(evt), pointSymbol: this.sketchPointSymbol, polygonSymbol: this.sketchPolygonSymbol, polylineSymbol: this.sketchLineSymbol, ref: (el) => { this._drawTools = el; } })), this.enableSearchDistance ? this._getBufferOptions() : undefined, this.enableLayerFeatures ? this._getUseLayerFeaturesOptions() : undefined, this._getNumSelected()), h("div", { key: '73b3039f0861046a3f955872180b64c15bd5c5d9', class: "border-bottom" }), this._getNameInput()));
    }
    /**
     * Renders the buffer tools component.
     */
    _getBufferOptions() {
        var _a, _b, _c;
        if (this.enableSearchDistanceOnLoad) {
            this.searchDistanceEnabled = true;
            this.enableSearchDistanceOnLoad = false;
        }
        const showBufferToolsClass = this.searchDistanceEnabled ? "search-distance" : "div-not-visible";
        const bufferDistance = typeof ((_a = this.selectionSet) === null || _a === void 0 ? void 0 : _a.distance) === "number" ? this.selectionSet.distance : this.defaultBufferDistance;
        return (h("div", null, h("div", { class: "padding-top-1 display-flex" }, h("calcite-label", { class: "label-margin-0 w-100", layout: "inline-space-between" }, h("div", { class: "tooltip-container" }, this._translations.searchDistance, h("calcite-icon", { class: "padding-start-1-2 icon", flipRtl: !(((_b = this.locale) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === "he"), icon: "question", id: "search-distance-icon", scale: "s" }))), h("calcite-popover", { closable: true, label: "", referenceElement: "search-distance-icon" }, h("span", { class: "tooltip-message" }, this._translations.useSearchDistanceTootip)), h("calcite-switch", { checked: this.searchDistanceEnabled, onCalciteSwitchChange: () => this.searchDistanceEnabled = !this.searchDistanceEnabled })), h("div", { class: showBufferToolsClass }, h("buffer-tools", { disabled: !this.searchDistanceEnabled, distance: bufferDistance, geometries: this.geometries, locale: this.locale, onBufferComplete: (evt) => void this._bufferComplete(evt), ref: (el) => this._bufferTools = el, unit: ((_c = this.selectionSet) === null || _c === void 0 ? void 0 : _c.unit) || this.defaultBufferUnit }))));
    }
    /**
     * Renders the map layer picker component.
     */
    _getUseLayerFeaturesOptions() {
        var _a;
        if (this.enableLayerFeaturesOnLoad) {
            this.useLayerFeaturesEnabled = true;
            this.enableLayerFeaturesOnLoad = false;
        }
        const useLayerFeaturesClass = this.useLayerFeaturesEnabled ? "div-visible" : "div-not-visible";
        return (h("div", null, h("div", { class: "padding-top-1 display-flex" }, h("calcite-label", { class: "label-margin-0 w-100", layout: "inline-space-between" }, h("div", { class: "tooltip-container" }, this._translations.useLayerFeatures, h("calcite-icon", { class: "padding-start-1-2 icon", flipRtl: !(((_a = this.locale) === null || _a === void 0 ? void 0 : _a.toLowerCase()) === "he"), icon: "question", id: "use-layer-features-icon", scale: "s" }))), h("calcite-popover", { closable: true, label: "", referenceElement: "use-layer-features-icon" }, h("span", { class: "tooltip-message" }, this._translations.useLayerFeaturesTooltip)), h("calcite-switch", { checked: this.useLayerFeaturesEnabled, onCalciteSwitchChange: () => { this._useLayerFeaturesEnabledChanged(); } })), h("div", { class: useLayerFeaturesClass + " padding-top-1" }, h("map-layer-picker", { enabledLayerIds: this.selectionLayerIds, locale: this.locale, mapView: this.mapView, onLayerSelectionChange: (evt) => { void this._layerSelectionChange(evt); }, selectedIds: this.layerViews.map(l => l.layer.id), showTables: false }))));
    }
    /**
     * Renders the number of selected features
     */
    _getNumSelected() {
        const locale = getComponentClosestLanguage(this.el);
        const selectionLoading = locale && locale === "en" ?
            `${this._translations.selectionLoading}...` : this._translations.selectionLoading;
        return (h("div", { class: "padding-top-1 padding-bottom-1", style: { "align-items": "end", "display": "flex" } }, this._selectionLoading ? (h("div", null, h("calcite-loader", { class: "info-blue", inline: true, label: selectionLoading, scale: "m", type: "indeterminate" }))) : (h("calcite-icon", { class: "info-blue padding-end-1-2", icon: "feature-layer", scale: "s" })), h("calcite-input-message", { class: "info-blue", scale: "m" }, this._selectionLoading ? selectionLoading :
            this.noResultText && this._numSelected === 0 ? this.noResultText :
                this._translations.selectedFeatures.replace("{{n}}", this._numSelected.toString()))));
    }
    /**
     * Renders the custom label input
     */
    _getNameInput() {
        const nameLabelClass = this.customLabelEnabled ? "" : "display-none";
        return (h("div", { class: "padding-sides-1 padding-top-1 " + nameLabelClass }, h("calcite-label", { class: "font-bold" }, this._translations.listName, h("calcite-input", { onInput: () => {
                this._selectionLabel = this._labelName.value;
            }, placeholder: this._translations.listNamePlaceholder, ref: (el) => { this._labelName = el; }, value: this._selectionLabel || "" }))));
    }
    /**
     * Create the UI element that will expose the addressee layers
     *
     * @returns addressee layer list node
     * @protected
     */
    _getMapLayerPicker() {
        return (h("div", { class: "display-flex padding-sides-1 padding-bottom-1" }, h("calcite-label", { class: "font-bold width-full label-margin-0" }, this._translations.inputLayer, h("map-layer-picker", { enabledLayerIds: this.enabledLayerIds, locale: this.locale, mapView: this.mapView, onLayerSelectionChange: (evt) => void this._inputLayerSelectionChange(evt), selectedIds: this.selectLayerView ? [this.selectLayerView.layer.id] : this.selectionSet ? [this.selectionSet.layerView.layer.id] : [], showTables: false }))));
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
        const [esriRequest, GraphicsLayer, Graphic, Search, geometryEngine, FeatureLayer] = await loadModules([
            "esri/request",
            "esri/layers/GraphicsLayer",
            "esri/Graphic",
            "esri/widgets/Search",
            "esri/geometry/geometryEngine",
            "esri/layers/FeatureLayer"
        ]);
        this._esriRequest = esriRequest;
        this.GraphicsLayer = GraphicsLayer;
        this.Graphic = Graphic;
        this.Search = Search;
        this._geometryEngine = geometryEngine;
        this.FeatureLayer = FeatureLayer;
    }
    /**
     * Initialize the graphics layer, selection set, and search widget
     *
     * @returns Promise when the operation has completed
     */
    async _init() {
        this._initGraphicsLayer();
        await this._initSelectionSet();
        await this._initSearchWidget();
    }
    /**
     * Initialize the state of the component with any stored values in a selection set
     *
     * @protected
     */
    async _initSelectionSet() {
        var _a, _b, _c, _d;
        if (this.selectionSet) {
            this._searchTerm = (_a = this.selectionSet.searchResult) === null || _a === void 0 ? void 0 : _a.name;
            this._searchResult = this.selectionSet.searchResult;
            this._selectLayers = this.selectionSet.selectLayers;
            this._selectedIds = this.selectionSet.selectedIds;
            this._skipGeomOIDs = this.selectionSet.skipGeomOIDs;
            this.searchDistanceEnabled = this.selectionSet.searchDistanceEnabled;
            this.useLayerFeaturesEnabled = this.selectionSet.useLayerFeaturesEnabled;
            this._distance = this.selectionSet.searchDistanceEnabled ? this.selectionSet.distance : 0;
            this._unit = this.selectionSet.unit;
            this._workflowType = this.selectionSet.workflowType;
            this.selectLayerView = this.selectionSet.layerView;
            this._sketchGraphic = this.selectionSet.sketchGraphic;
            this.geometries = [
                ...((_b = this.selectionSet) === null || _b === void 0 ? void 0 : _b.geometries) || []
            ];
            // restore graphics from geometries to avoid issues with temp modifications to graphics that were aborted
            this._graphics = this.geometries.map(geometry => {
                const symbol = geometry.type === "point" ? this.sketchPointSymbol :
                    geometry.type === "polyline" ? this.sketchLineSymbol : this.sketchPolygonSymbol;
                return new this.Graphic({
                    geometry,
                    symbol
                });
            });
            this._selectionLabel = (_c = this.selectionSet) === null || _c === void 0 ? void 0 : _c.label;
            if (!this.useLayerFeaturesEnabled) {
                await ((_d = this._drawTools) === null || _d === void 0 ? void 0 : _d.updateGraphics());
            }
            await goToSelection(this.selectionSet.selectedIds, this.selectionSet.layerView, this.mapView, false);
        }
    }
    /**
     * Initialize the search widget
     *
     * @protected
     */
    async _initSearchWidget() {
        if (this.mapView && this._searchElement) {
            const searchConfiguration = this._getSearchConfig(this.searchConfiguration, this.mapView);
            const searchOptions = Object.assign({ view: this.mapView, container: this._searchElement, searchTerm: this._searchTerm }, searchConfiguration);
            this._searchWidget = new this.Search(searchOptions);
            this._searchWidget.popupEnabled = false;
            this._searchWidget.resultGraphicEnabled = false;
            this._searchWidget.on("search-clear", () => {
                const clearLabel = this._searchClearLabel();
                void this._clearResults(false, clearLabel);
            });
            this._searchWidget.on("select-result", (searchResults) => {
                void this._selectResult(searchResults.result);
            });
            await this._searchWidget.when(() => {
                var _a;
                this._searchWidget.allPlaceholder = ((_a = this.searchConfiguration) === null || _a === void 0 ? void 0 : _a.allPlaceholder) &&
                    this.searchConfiguration.allPlaceholder.toLowerCase() !== "find address or place" ?
                    this.searchConfiguration.allPlaceholder : this._translations.placeholder;
            });
        }
    }
    /**
     * Handle the result from the search widget.
     *
     * @param url the url of the layer view
     *
     * @returns the url of the views source
     * @protected
     */
    async _selectResult(result) {
        var _a, _b, _c, _d;
        if (result) {
            this._searchResult = result;
            const resultFeature = result.feature;
            const resultLayer = resultFeature === null || resultFeature === void 0 ? void 0 : resultFeature.layer;
            const selectLayer = this.selectLayerView.layer;
            const oid = resultFeature === null || resultFeature === void 0 ? void 0 : resultFeature.getObjectId();
            let resultLayerSourceUrl;
            if ((_a = resultLayer === null || resultLayer === void 0 ? void 0 : resultLayer.sourceJSON) === null || _a === void 0 ? void 0 : _a.isView) {
                resultLayerSourceUrl = await this._getViewSourceUrl(resultLayer.url);
            }
            let selectLayerSourceUrl;
            if ((_b = selectLayer === null || selectLayer === void 0 ? void 0 : selectLayer.sourceJSON) === null || _b === void 0 ? void 0 : _b.isView) {
                selectLayerSourceUrl = await this._getViewSourceUrl(selectLayer.url);
            }
            const rUrl = (_c = resultLayer === null || resultLayer === void 0 ? void 0 : resultLayer.url) === null || _c === void 0 ? void 0 : _c.toLowerCase();
            const rSourceUrl = resultLayerSourceUrl === null || resultLayerSourceUrl === void 0 ? void 0 : resultLayerSourceUrl.toLowerCase();
            const sUrl = (_d = selectLayer === null || selectLayer === void 0 ? void 0 : selectLayer.url) === null || _d === void 0 ? void 0 : _d.toLowerCase();
            const sSourceUrl = selectLayerSourceUrl === null || selectLayerSourceUrl === void 0 ? void 0 : selectLayerSourceUrl.toLowerCase();
            const useOIDs = rUrl && sUrl &&
                (rUrl === sUrl || rUrl === sSourceUrl || rSourceUrl === sUrl || rSourceUrl === sSourceUrl) &&
                !isNaN(oid);
            const oids = useOIDs ? [oid] : undefined;
            this._workflowType = EWorkflowType.SEARCH;
            void this._updateLabel();
            const graphics = [result.feature];
            this._updateSelection(graphics, useOIDs, oids);
            this._drawTools.graphics = graphics;
            this._searchWidget.resultGraphic.visible = false;
        }
        else {
            const clearLabel = this._searchClearLabel();
            void this._clearResults(false, clearLabel);
        }
    }
    /**
     * Get the source url for a view. This function supports single source views only.
     *
     * @param url the url of the layer view
     *
     * @returns the url of the views source
     * @protected
     */
    async _getViewSourceUrl(url) {
        var _a, _b;
        let sourceUrl = "";
        const resultLayerSourcesUrl = `${url}/sources?f=json`;
        try {
            const request = await this._esriRequest(resultLayerSourcesUrl, {
                query: {
                    f: "json"
                }
            });
            if (((_b = (_a = request === null || request === void 0 ? void 0 : request.data) === null || _a === void 0 ? void 0 : _a.services) === null || _b === void 0 ? void 0 : _b.length) === 1) {
                sourceUrl = request.data.services[0].url;
            }
        }
        catch (error) {
            console.log(error);
        }
        return sourceUrl;
    }
    /**
     * Check if the current label should be cleared
     *
     * @returns true when the current label is based on search result
     * @protected
     */
    _searchClearLabel() {
        var _a;
        return ((_a = this._searchResult) === null || _a === void 0 ? void 0 : _a.name) && this._labelName.value.indexOf(this._searchResult.name) > -1;
    }
    /**
     * Initialize the search widget based on user defined configuration
     *
     * @param searchConfiguration search configuration defined by the user
     * @param view the current map view
     *
     * @protected
     */
    _getSearchConfig(searchConfiguration, view) {
        const sources = searchConfiguration === null || searchConfiguration === void 0 ? void 0 : searchConfiguration.sources;
        if ((sources === null || sources === void 0 ? void 0 : sources.length) > 0) {
            searchConfiguration = Object.assign(Object.assign({}, searchConfiguration), { includeDefaultSources: false });
            sources.forEach((source) => {
                var _a, _b;
                const isLayerSource = source.hasOwnProperty("layer");
                if (isLayerSource) {
                    const layerSource = source;
                    const layerId = (_a = layerSource.layer) === null || _a === void 0 ? void 0 : _a.id;
                    const layerFromMap = layerId ? view.map.findLayerById(layerId) : null;
                    const layerUrl = (_b = layerSource === null || layerSource === void 0 ? void 0 : layerSource.layer) === null || _b === void 0 ? void 0 : _b.url;
                    if (layerFromMap) {
                        layerSource.layer = layerFromMap;
                    }
                    else if (layerUrl) {
                        layerSource.layer = new this.FeatureLayer(layerUrl);
                    }
                }
            });
            sources === null || sources === void 0 ? void 0 : sources.forEach((source) => {
                const isLocatorSource = source.hasOwnProperty("locator");
                if (isLocatorSource) {
                    const locatorSource = source;
                    if ((locatorSource === null || locatorSource === void 0 ? void 0 : locatorSource.name) === "ArcGIS World Geocoding Service") {
                        const outFields = locatorSource.outFields || ["Addr_type", "Match_addr", "StAddr", "City"];
                        locatorSource.outFields = outFields;
                        locatorSource.singleLineFieldName = "SingleLine";
                    }
                    locatorSource.url = locatorSource.url;
                    delete locatorSource.url;
                }
            });
        }
        else {
            searchConfiguration = Object.assign(Object.assign({}, searchConfiguration), { includeDefaultSources: true });
        }
        return searchConfiguration;
    }
    /**
     * Initialize the graphics layer used to store any buffer grapghics
     *
     * @protected
     */
    _initGraphicsLayer() {
        const title = this._translations.bufferLayer;
        if (this.mapView) {
            const bufferIndex = this.mapView.map.layers.findIndex((l) => l.title === title);
            if (bufferIndex > -1) {
                this._bufferGraphicsLayer = this.mapView.map.layers.getItemAt(bufferIndex);
            }
            else {
                this._bufferGraphicsLayer = new this.GraphicsLayer({ title, listMode: "hide" });
                state.managedLayers[title] = "buffer";
                const sketchIndex = this.mapView.map.layers.findIndex((l) => l.title === this._translations.sketchLayer);
                if (sketchIndex > -1) {
                    this.mapView.map.layers.add(this._bufferGraphicsLayer, sketchIndex);
                }
                else {
                    this.mapView.map.layers.add(this._bufferGraphicsLayer);
                }
            }
        }
    }
    /**
     * Handle changes in the sketch graphics
     *
     * @param event stores the graphics that will be used to select features
     * @param forceUpdate when true the drawn graphic will be used to select features from
     * use layer features layer...then the selected layer features will be used to select from the main input layer
     *
     */
    async _sketchGraphicsChanged(event, forceUpdate = false) {
        const graphics = event.detail.graphics;
        if (graphics.length > 0 && graphics[0]) {
            if (!forceUpdate) {
                this._sketchGraphic = graphics[0];
            }
            this._workflowType = this.useLayerFeaturesEnabled ? EWorkflowType.SELECT : EWorkflowType.SKETCH;
            if (this._workflowType === EWorkflowType.SKETCH) {
                await this._drawTools.updateGraphics();
            }
            await this._updateLabel();
            this._clearSearchWidget();
            if (this.useLayerFeaturesEnabled && !forceUpdate) {
                // Will only ever be a single graphic
                const geometries = Array.isArray(graphics) ? graphics.map(g => g.geometry) : this.geometries;
                await this._selectLayerFeatures(geometries[0]);
            }
            else {
                const oids = graphics.reduce((prev, cur) => {
                    var _a;
                    if ((_a = cur === null || cur === void 0 ? void 0 : cur.layer) === null || _a === void 0 ? void 0 : _a.objectIdField) {
                        prev.push(cur.attributes[cur.layer.objectIdField]);
                    }
                    else if (cur.getObjectId) {
                        prev.push(cur.getObjectId());
                    }
                    return prev;
                }, []);
                const useOIDs = event.detail.useOIDs && oids.length > 0;
                this._updateSelection(graphics, useOIDs, oids);
                if (useOIDs) {
                    await this._highlightFeatures(oids);
                }
            }
        }
        else {
            await this._clearResults(true, true);
        }
    }
    /**
     * Highlight the features in the map based on OIDs when skipOIDs have been defined
     *
     * @protected
     */
    async _highlightWithOIDsOrGeoms() {
        var _a;
        if (((_a = this._skipGeomOIDs) === null || _a === void 0 ? void 0 : _a.length) > 0) {
            this._selectedIds = this._skipGeomOIDs;
            return this._highlightFeatures(this._selectedIds);
        }
        else {
            return this._geomQuery(this.geometries);
        }
    }
    /**
     * Highlight the features in the map
     *
     * @param ids the ids that should be highlighted
     *
     * @protected
     */
    async _highlightFeatures(ids) {
        state.removeHandles();
        if (ids.length > 0) {
            state.highlightHandles.push(await highlightFeatures(ids, this.selectLayerView, this.mapView));
        }
        this._numSelected = ids.length;
        this.selectionSetChange.emit(ids.length);
    }
    /**
     * Query the selectLayerView based on any user drawn geometries or buffers
     *
     * @param geometries Array of geometries used for the selection of ids from the select layer view
     *
     * @returns Promise when the selection is complete and the graphics have been highlighted
     */
    async _selectFeatures(geometries) {
        this._selectionLoading = true;
        this._selectedIds = await queryObjectIds(geometries, this.selectLayerView.layer);
        this._selectionLoading = false;
        // stored as graphics now in addition to the geoms
        this._drawTools.graphics = this._graphics;
        await this._highlightFeatures(this._selectedIds);
    }
    /**
     * Query the selectLayerView based on any user drawn geometries or buffers
     *
     * @param evt CustomEvent that contains the result of the buffer
     *
     * @protected
     */
    async _bufferComplete(evt) {
        this._bufferGeometry = Array.isArray(evt.detail) ?
            evt.detail[0] : evt.detail;
        let oldValue = this._bufferTools.distance;
        let newValue = 0;
        if (this._bufferGeometry) {
            // Create a symbol for rendering the graphic
            const symbol = {
                type: "simple-fill",
                color: this.bufferColor,
                outline: {
                    color: this.bufferOutlineColor,
                    width: 1
                }
            };
            // Add the geometry and symbol to a new graphic
            const polygonGraphic = new this.Graphic({
                geometry: this._bufferGeometry,
                symbol
            });
            this._bufferGraphicsLayer.removeAll();
            this._bufferGraphicsLayer.add(polygonGraphic);
            await this._selectFeatures([this._bufferGeometry]);
            await this.mapView.goTo(polygonGraphic.geometry.extent);
            // We need to swap the values again if they were previously
            // set based on disable of buffer tools when the tools have a value
            newValue = oldValue;
            oldValue = 0;
        }
        else {
            if (this._bufferGraphicsLayer) {
                this._bufferGraphicsLayer.removeAll();
            }
            await this._highlightWithOIDsOrGeoms();
        }
        // mock this b/c the tools can store a value that is different than what is shown in the map
        // this occurs when a distance is set but then buffer is disabled
        await this._distanceChanged({
            oldValue,
            newValue
        });
    }
    /**
     * Fetch a single geometry for each potential geometry type
     *
     * @param geometries All current selection geometries
     *
     * @protected
     */
    _geomQuery(geometries) {
        const queryGeoms = getQueryGeoms(geometries, this._geometryEngine);
        return this._selectFeatures(queryGeoms);
    }
    /**
     * Clear all stored values and general state for the component
     *
     * @param clearSearchWidget Optional boolean for clearing the search widget (default is true)
     * @param clearLabel Optional boolean for clearing the search label (default is true)
     *
     * @protected
     */
    async _clearResults(clearSearchWidget = true, clearLabel = false) {
        var _a;
        this._selectedIds = [];
        this._distance = undefined;
        this._unit = undefined;
        if (clearLabel) {
            this._selectionLabel = "";
            if (this._labelName) {
                this._labelName.value = "";
            }
        }
        if (this._bufferGraphicsLayer) {
            this._bufferGraphicsLayer.removeAll();
        }
        if (clearSearchWidget && this._searchWidget) {
            this._clearSearchWidget();
        }
        state.removeHandles();
        // checking for clear as it would throw off tests
        if ((_a = this._drawTools) === null || _a === void 0 ? void 0 : _a.clear) {
            this._graphics = [];
            await this._drawTools.clear();
        }
        this._numSelected = this._selectedIds.length;
        this.selectionSetChange.emit(this._numSelected);
    }
    /**
     * Clear all the search widget and any stored search result
     *
     * @protected
     */
    _clearSearchWidget() {
        this._searchWidget.clear();
        this._searchResult = undefined;
    }
    /**
     * Fetch a single geometry for the current geometry type
     *
     * @param type worflow type
     * @param graphics graphics to be used for selection
     * @param label selection label
     * @param useOIDs indicates if the OIDs should override the geometry for selection
     * @param oids list of IDs to select when useOIDs is true
     *
     * @protected
     */
    _updateSelection(graphics, useOIDs, oids) {
        this._selectedIds = useOIDs && oids ? oids : this._selectedIds;
        // see https://github.com/Esri/solutions-components/issues/148
        this._skipGeomOIDs = useOIDs ? oids : undefined;
        this.geometries = Array.isArray(graphics) ? graphics.map(g => g.geometry) : this.geometries;
        this._graphics = graphics;
    }
    /**
     * Updates the label for the selection set
     *
     * @protected
     */
    async _updateLabel() {
        var _a, _b;
        if (this.enableSearchDistance) {
            const hasSketch = this._selectionLabel.indexOf(this._translations.sketch) > -1;
            const hasSelect = this._selectionLabel.indexOf(this._translations.select) > -1;
            const hasSearch = this._selectionLabel.indexOf((_a = this._searchResult) === null || _a === void 0 ? void 0 : _a.name) > -1;
            const label = this._workflowType === EWorkflowType.SEARCH ? (_b = this._searchResult) === null || _b === void 0 ? void 0 : _b.name :
                this._workflowType === EWorkflowType.SELECT ?
                    this._translations.select : this._translations.sketch;
            const _unit = !this._unit ? this._bufferTools.unit : this._unit;
            const unit = await this._bufferTools.getTranslatedUnit(_unit);
            const distance = isNaN(this._distance) ? this._bufferTools.distance : this._distance;
            this._selectionLabel = hasSketch || hasSelect || hasSearch || !this._selectionLabel ?
                `${label} ${distance} ${unit}` : this._selectionLabel;
            this._labelName.value = this._selectionLabel;
        }
    }
    /**
     * Gets the layer views from the map when the layer selection changes
     *
     * @returns Promise resolving when function is done
     *
     * @protected
     */
    async _layerSelectionChange(evt) {
        if (Array.isArray(evt.detail) && evt.detail.length > 0) {
            const layerPromises = evt.detail.map(id => {
                return getFeatureLayerView(this.mapView, id);
            });
            return Promise.all(layerPromises).then((layerViews) => {
                this.layerViews = layerViews;
                this._featuresCollection = {};
                if (this._sketchGraphic) {
                    void this._sketchGraphicsChanged({
                        detail: {
                            graphics: [this._sketchGraphic],
                            useOIDs: false
                        }
                    });
                }
            });
        }
    }
    /**
     * Fetch the layer from the map
     *
     * @param evt layer selection change event
     *
     * @returns Promise when the function has completed
     * @protected
     */
    async _inputLayerSelectionChange(evt) {
        var _a;
        const id = ((_a = evt === null || evt === void 0 ? void 0 : evt.detail) === null || _a === void 0 ? void 0 : _a.length) > 0 ? evt.detail[0] : "";
        if (!this.selectLayerView || id !== this.selectLayerView.layer.id) {
            this.selectLayerView = await getFeatureLayerView(this.mapView, id);
            await this._updateLabel();
            this._bufferGeometry ? await this._selectFeatures([this._bufferGeometry]) :
                await this._highlightWithOIDsOrGeoms();
        }
    }
    /**
     * Handle changes to the buffer distance value
     */
    async _distanceChanged(detail) {
        if (detail.newValue !== detail.oldValue) {
            this._distance = detail.newValue;
            await this._updateLabel();
        }
    }
    /**
     * Select features based on the input geometry
     *
     * @param geom the geometry used for selection
     *
     * @returns Promise resolving when function is done
     *
     * @protected
     */
    async _selectLayerFeatures(geom) {
        this._selectionLoading = true;
        const queryFeaturePromises = this.layerViews.map(layerView => {
            this._featuresCollection[layerView.layer.id] = [];
            return queryFeaturesByGeometry(0, layerView.layer, geom, this._featuresCollection);
        });
        return Promise.all(queryFeaturePromises).then(async (response) => {
            this._selectionLoading = false;
            let graphics = [];
            response.forEach(r => {
                Object.keys(r).forEach(k => {
                    graphics = graphics.concat(r[k]);
                });
            });
            let hasOID = false;
            graphics.forEach((g) => {
                var _a;
                const geom = g.geometry;
                g.symbol = geom.type === "point" ?
                    this.sketchPointSymbol : geom.type === "polyline" ?
                    this.sketchLineSymbol : geom.type === "polygon" ?
                    this.sketchPolygonSymbol : undefined;
                hasOID = ((_a = g === null || g === void 0 ? void 0 : g.layer) === null || _a === void 0 ? void 0 : _a.hasOwnProperty("objectIdField")) || g.hasOwnProperty("getObjectId");
            });
            // OIDs are used when the addressee layer and the current "use layer features" layer are the same
            const layerViewLayer = this.layerViews[0].layer;
            const selectLayerViewLayer = this.selectLayerView.layer;
            const useOIDs = hasOID && layerViewLayer.url === selectLayerViewLayer.url &&
                selectLayerViewLayer.layerId === layerViewLayer.layerId;
            await this._sketchGraphicsChanged({
                detail: {
                    graphics,
                    useOIDs
                }
            }, true);
        });
    }
    /**
     * Store use layer features value and re-select features based on the original sketch graphic
     *
     * @protected
     */
    _useLayerFeaturesEnabledChanged() {
        this.useLayerFeaturesEnabled = !this.useLayerFeaturesEnabled;
        if (this._sketchGraphic) {
            void this._sketchGraphicsChanged({
                detail: {
                    graphics: [this._sketchGraphic],
                    useOIDs: false
                }
            });
        }
    }
    /**
     * Fetches the component's translations
     *
     * @protected
     */
    async _getTranslations() {
        const translations = await getLocaleComponentStrings(this.el);
        this._translations = translations[0];
    }
    static get is() { return "map-select-tools"; }
    static get originalStyleUrls() {
        return {
            "$": ["map-select-tools.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["map-select-tools.css"]
        };
    }
    static get properties() {
        return {
            "bufferColor": {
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
                    "text": "string | number[] |  object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html"
                },
                "getter": false,
                "setter": false,
                "attribute": "buffer-color",
                "reflect": false,
                "defaultValue": "[227, 139, 79, 0.8]"
            },
            "bufferOutlineColor": {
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
                    "text": "string | number[] | object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html"
                },
                "getter": false,
                "setter": false,
                "attribute": "buffer-outline-color",
                "reflect": false,
                "defaultValue": "[255, 255, 255]"
            },
            "customLabelEnabled": {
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
                    "text": "boolean: When true the user can define a name for each notification list"
                },
                "getter": false,
                "setter": false,
                "attribute": "custom-label-enabled",
                "reflect": false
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
                    "text": "string[]: Optional list of enabled layer ids\r\n If empty all layers will be available"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "enableLayerFeatures": {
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
                    "text": "boolean: When true users will be allowed to optionally use features from a layer as the selection geometry"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-layer-features",
                "reflect": false,
                "defaultValue": "true"
            },
            "enableLayerFeaturesOnLoad": {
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
                    "text": "boolean: When true the use features from a layer options will be enabled when the component loads"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-layer-features-on-load",
                "reflect": false,
                "defaultValue": "false"
            },
            "enableSearchDistance": {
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
                    "text": "boolean: When true users will be allowed to optionally create a buffer around the selection geometry"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-search-distance",
                "reflect": false,
                "defaultValue": "true"
            },
            "enableSearchDistanceOnLoad": {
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
                    "text": "boolean: When true the serach distance options will be enabled when the component loads"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-search-distance-on-load",
                "reflect": false,
                "defaultValue": "false"
            },
            "enableSketchTools": {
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
                    "text": "boolean: When true sketch tools will be provided to allow users to draw a selection geometry"
                },
                "getter": false,
                "setter": false,
                "attribute": "enable-sketch-tools",
                "reflect": false,
                "defaultValue": "true"
            },
            "defaultBufferDistance": {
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
                    "text": "number: The default value to show for the buffer distance"
                },
                "getter": false,
                "setter": false,
                "attribute": "default-buffer-distance",
                "reflect": false
            },
            "defaultBufferUnit": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "DistanceUnit",
                    "resolved": "\"feet\" | \"kilometers\" | \"meters\" | \"miles\"",
                    "references": {
                        "DistanceUnit": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::DistanceUnit"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "number: The default value to show for the buffer unit"
                },
                "getter": false,
                "setter": false,
                "attribute": "default-buffer-unit",
                "reflect": false
            },
            "geometries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.Geometry[]",
                    "resolved": "Geometry[]",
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
                    "text": "esri/geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry.html"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "isUpdate": {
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
                    "text": "boolean: When true a new label is not generated for the stored selection set"
                },
                "getter": false,
                "setter": false,
                "attribute": "is-update",
                "reflect": false,
                "defaultValue": "false"
            },
            "layerViews": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.FeatureLayerView[]",
                    "resolved": "FeatureLayerView[]",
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
                    "text": "esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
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
                    "text": "string: The current user locale."
                },
                "getter": false,
                "setter": false,
                "attribute": "locale",
                "reflect": false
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
            "noResultText": {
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
                    "text": "string: The value to show for no results\r\nwhen left empty the default text \"0 selected features from {layerTitle}\" will be shown"
                },
                "getter": false,
                "setter": false,
                "attribute": "no-result-text",
                "reflect": false
            },
            "searchConfiguration": {
                "type": "unknown",
                "mutable": true,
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
            "selectionSet": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ISelectionSet",
                    "resolved": "ISelectionSet",
                    "references": {
                        "ISelectionSet": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISelectionSet"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "utils/interfaces/ISelectionSet: Used to store key details about any selections that have been made."
                },
                "getter": false,
                "setter": false
            },
            "selectionLayerIds": {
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
                    "text": "string[]: List of layer ids that should be shown as potential selection layers\r\nwhen skectching with \"Use layer features\" option"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "selectLayerView": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.FeatureLayerView",
                    "resolved": "FeatureLayerView",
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
                    "text": "esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html"
                },
                "getter": false,
                "setter": false
            },
            "sketchLineSymbol": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.SimpleLineSymbol",
                    "resolved": "SimpleLineSymbol",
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
                    "text": "esri/symbols/SimpleLineSymbol | JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html"
                },
                "getter": false,
                "setter": false
            },
            "sketchPointSymbol": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.SimpleMarkerSymbol",
                    "resolved": "SimpleMarkerSymbol",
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
                    "text": "esri/symbols/SimpleMarkerSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html"
                },
                "getter": false,
                "setter": false
            },
            "sketchPolygonSymbol": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.SimpleFillSymbol",
                    "resolved": "SimpleFillSymbol",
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
                    "text": "esri/symbols/SimpleFillSymbol | JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html"
                },
                "getter": false,
                "setter": false
            },
            "searchDistanceEnabled": {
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
                    "text": "boolean: when true buffer tools controls are enabled"
                },
                "getter": false,
                "setter": false,
                "attribute": "search-distance-enabled",
                "reflect": false,
                "defaultValue": "false"
            },
            "useLayerFeaturesEnabled": {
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
                    "text": "boolean: when true drawn graphics will be used to select features"
                },
                "getter": false,
                "setter": false,
                "attribute": "use-layer-features-enabled",
                "reflect": false,
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "_numSelected": {},
            "_searchTerm": {},
            "_selectionLoading": {},
            "_translations": {}
        };
    }
    static get events() {
        return [{
                "method": "selectionSetChange",
                "name": "selectionSetChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on demand when the selection set changes."
                },
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "clearSelection": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Clear any selection results",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise when the results have been cleared"
                        }]
                }
            },
            "getSelection": {
                "complexType": {
                    "signature": "() => Promise<ISelectionSet>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "ISelectionSet": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISelectionSet"
                        }
                    },
                    "return": "Promise<ISelectionSet>"
                },
                "docs": {
                    "text": "Get the new selection set",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise with the new selection set"
                        }]
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "geometries",
                "methodName": "watchGeometriesHandler"
            }, {
                "propName": "locale",
                "methodName": "localeWatchHandler"
            }, {
                "propName": "mapView",
                "methodName": "mapViewWatchHandler"
            }, {
                "propName": "searchConfiguration",
                "methodName": "watchSearchConfigurationHandler"
            }];
    }
    static get listeners() {
        return [{
                "name": "searchConfigurationChange",
                "method": "searchConfigurationChangeChanged",
                "target": "window",
                "capture": false,
                "passive": false
            }, {
                "name": "distanceChanged",
                "method": "distanceChanged",
                "target": "window",
                "capture": false,
                "passive": false
            }, {
                "name": "unitChanged",
                "method": "unitChanged",
                "target": "window",
                "capture": false,
                "passive": false
            }];
    }
}
