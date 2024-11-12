import { Component, Element, Host, h, Listen, Prop, State, VNode, Watch, Event, EventEmitter } from "@stencil/core";
import { AppLayout, IMapChange, IMapInfo } from "../../utils/interfaces";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";

import { queryFeaturesByID } from "../../utils/queryUtils";
import { PopupUtils } from "../../utils/popupUtils";
import { IPopupUtils } from "../../utils/interfaces";
import { getAllLayers } from "../../utils/mapViewUtils";

import { getMapLayerHash, getMapTableHash } from "../../utils/mapViewUtils";
import state from "../../utils/publicNotificationStore";
import { ILayerHashInfo, IMapItemHash } from "../../utils/interfaces";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop({ mutable: true }) appLayout: AppLayout;

  @Prop() appProxies: any;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  @Prop() defaultWebmapId = "";

  @Prop() defaultLayerId: string;

  @Prop() hidden: boolean;

  @Prop() mapWidgetsIndex = 0;

  @Prop() enabledLayerIds: string[] = [];

  @Prop() enabledTableIds: string[] = [];

  @Prop() mapView: __esri.MapView;

  @Prop({ mutable: true }) selectedLayerIds: string[] = [];

  @Prop() showTables: boolean;

  @Prop() showTablesDisabled: boolean;

  @Prop() showSingleLayerAsLabel = false;

  @Prop() type: "select" | "combobox" | "dropdown" = "select";

  @State() _hasMultipleLayers = true;

  @State() _hasValidLayers = true;

  @State() _isDropdownOpen: boolean;

  @State() ids: string[] = [];

  @State() selectedName = "";

  @State() _webMapInfo: IMapInfo;

  @State() _graphics: __esri.Graphic[];

  @State() _hideFooter = false;

  @State() _hideTable = false;

  @State() _layer: __esri.FeatureLayer;

  @State() _mapInfo: IMapInfo;

  @State() _panelOpen = true;

  @State() _numSelected = 0;

  @State() _showInformationHeader = true;

  @State() _layerIds: string[];

  @State() _alertOpen = false;

  @State() _editRecordOpen = false;

  @State() _mobileTitle = "";

  @State() selectedIds = [];

  protected defaultLayerHonored = false;

  protected _layerElement: any;

  protected _layerNameHash: IMapItemHash;

  protected _tableNameHash: IMapItemHash;

  protected _loadedId = "";

  protected Features: typeof import("esri/widgets/Features");

  protected _editEnabled: boolean = true;

  protected _features: __esri.Features;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected _mapChange: IMapChange;

  protected _shouldSetMapView = false;

  protected _isMapViewOnLoad = false;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  protected esriConfig: typeof import("esri/config");

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected _defaultWebmapHonored = false;

  protected _mapDiv: HTMLDivElement;

  protected _mapListExpanded = false;

  protected _timeout: any;

  @Event() selectionChanged: EventEmitter<{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }>;

  @Listen("closeEdit", { target: "window" })
  async closeEdit(): Promise<void> {
    this._editRecordOpen = false;
  }

  @Watch("_webMapInfo")
  _webMapInfoWatchHandler(v: IMapInfo, oldV: IMapInfo): void {
    console.log("_webMapInfoWatchHandler")
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._loadedId = v?.id;
      void this.mapInfoChange(v);
    }
  }

  @Watch("mapInfos")
  async mapInfosWatchHandler(v: IMapInfo[], oldV: IMapInfo[]): Promise<void> {
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._webMapSelected(v[0]);
    }
  }

  @Watch("mapView")
  async mapViewWatchHandler(): Promise<void> {
    await this._setLayers();
    if (this.ids.length > 0) {
      this._hasValidLayers = true;
      this._hasMultipleLayers = this.ids.length > 1;
      this._setSelectedLayer(this.ids[0]);
    }
    return await this._initFeaturesWidget();
  }

  @Watch("appLayout")
  appLayoutWatchHandler(
    newAppLayout: AppLayout,
    oldAppLayout: AppLayout
  ): void {
    if (newAppLayout !== oldAppLayout) {
      if (this.appLayout === "mapView" && this._layer?.isTable) {
        this._setSelectedLayer(this.ids[0]);
      }
      if (this._isMapViewOnLoad) {
        this._isMapViewOnLoad = false;
      }
    }
  }

  @Watch("open")
  async openWatchHandler(v: boolean): Promise<void> {
    console.log("openWatchHandler")
    if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
      if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
        if (this._editor) {
          this._editor.destroy();
        }
        const container = document.createElement("div");
        const layers = await getAllLayers(this.mapView)
        const layerInfos = layers.map(layer => {
          return {
            layer,
            geometryUpdatesEnabled: true
          } as __esri.LayerInfo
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

  @Watch("_graphics")
  async _graphicsWatchHandler(): Promise<void> {
    await this.setGraphics()
    if (this._graphics.length === 0 && this.open) {
      await this._closeEdit();
    }
  }

  protected async _initModules(): Promise<void> {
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

  async mapChanged(
    evt: any
  ): Promise<void> {
    console.log("mapChanged")
    this._mapChange = evt;
    await this._mapChange.mapView.when(async () => {
      await this._setMapView();
    });
  }

  async featureSelectionChange(
    ids: number[]
  ): Promise<void> {
    console.log("featureSelectionChange")
    this._graphics = await this._getFeaturesByIds(ids);
    this._numSelected = ids?.length;
  }

  async layerSelectionChange(
    evt: any
  ): Promise<void> {
    console.log("layerSelectionChange")

    const id: string = evt[0];
    this._layer = await getLayerOrTable(this.mapView, id);

    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }

  async componentWillLoad(): Promise<void> {
    console.log("componentWillLoad")
    await this._initModules();
    this._popupUtils = new PopupUtils();
  }

  async componentWillRender(): Promise<void> {
    console.log("componentWillRender")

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
    const progressClass = "display-none"
    const id = "map-layer-picker";
    let style: any = 50 > 0 ? { "height": `${"50"}px` } : {};
    style = { ...style, "display": "inline-flex" }
    return (
      <Host>
        <calcite-shell class="position-relative height-full width-full">
          <calcite-panel
            class={`width-full height-full border-width-0`}
            loading={false}
          >
            <calcite-panel class={"width-full height-full position-absolute"}>
              <div class={`width-full height-full overflow-hidden display-flex`}>
                <div class={`height-full position-relative ${this._panelOpen ? "width-1-3" : "width-0"} overflow-hidden`}>
                  <div class={`adjusted-height-50 overflow-hidden`} id="card-mapView">
                    {/* <map-card
                      mapInfos={this.mapInfos?.filter(mapInfo => mapInfo.visible !== false)}
                    /> */}
                    <div class={"width-full"}>
                      <div class={`width-full`}>
                        {/* <map-picker
                        mapInfos={this.mapInfos}
                        ref={(el) => this._mapPicker = el} /> */}
                        {this._getToolbar()}
                        {this._getMapNameList(this._mapListExpanded)}

                      <div class={`mapView-header display-flex display-none`}>
                        <div class={`border-end display-block`} id="solutions-map-layer-picker-container">
                          {this.mapView &&
                          // <map-layer-picker
                          //   selectedIds={this._layer ? [this._layer.id] : []}
                          //   showSingleLayerAsLabel={true}
                          //   showTables={true}
                          //   showTablesDisabled={true}
                          //   type="dropdown"
                          // />
                          <div class="map-layer-picker-container" style={style}>
                          <div class="map-layer-picker" style={style}>
                            {
                                !this._hasMultipleLayers && this.showSingleLayerAsLabel ? this._getSingleLayerPlaceholder() :
                                  this.type === "combobox" ? this._getCombobox(id) :
                                    this.type === "select" ? this._getSelect(id) : this._getDropdown(id)
                            }
                          </div>
                        </div>
                          }
                        </div>
                      </div>
                    </div>
                    </div>
                    {/* added calcite progress below header actions to match bottom-border with the split/table view */}
                    <calcite-progress class={progressClass} value={0} />
                    <div class={`${mapHeightClass} ${mapClass}`} ref={(el) => (this._mapDiv = el)} />
                  </div>
                  <div class={`calcite-mode-dark height-full position-relative z-index-0 position-sticky`}>
                    <calcite-panel>
                      {
                        (this._showInformationHeader) || (this._numSelected > 0) ? (
                          <div
                            class={`display-flex align-items-center`}
                            slot="header-content"
                          >
                            <calcite-icon icon="information" scale="s" />
                            <div class="padding-inline-start-75">
                              {"information"}
                            </div>
                          </div>
                        ) : <div />
                      }
                      {this._getCardNode()}
                    </calcite-panel>
                  </div>
                </div>
              </div>
            </calcite-panel>
          </calcite-panel>
        </calcite-shell>
      </Host>
    );
  }

  async componentDidRender() {
    if (this._shouldSetMapView) {
      this._shouldSetMapView = false;
      if (this._mapChange) {
        await this._setMapView();
      }
    }
  }

  async componentDidLoad(): Promise<void> {
    this.appLayout = 'splitView';
    console.log("componentDidLoad")
    const webMapInfo = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : undefined;
    if (webMapInfo) {
      this._webMapSelected(webMapInfo);
    }
    if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
      const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
      if (this.type === "select") {
        this._layerElement.value = id;
      } else if (this.type === "dropdown") {
        this.selectedName = Object.keys(this._layerNameHash).indexOf(id) > -1 ?
          this._layerNameHash[id].name : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
            this._tableNameHash[id].name : "";
      }
    }
    if (this._graphics?.length > 0) {
      await this.setGraphics()
    }
  }

  protected _getCardNode(): VNode {
    console.log("_getCardNode")
    const isTableLayout = this.appLayout === 'tableView';
    const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isTableLayout ? "height-full" : (this._numSelected > 0) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : "height-50";
    const themeClass = "calcite-mode-light";
    const featureNodeClass = "position-absolute";
    const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
    const nextBackDisabled = this._features?.features?.length < 2;
    const nextBackClass = "";

    const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
    return (
      <div class={`width-50 height-full ${themeClass}`}>
        <div class={`${cardManagerHeight} width-full`}>
          <div class="overflow-auto height-full">
            <calcite-shell class={"position-relative " + featuresClass}>
              <div class="position-static z-index-500 s-500">
                <calcite-shell style={{ position: 'absolute' }}>
                  <div
                    class={"esri-widget feature-node height-full" + featureNodeClass}
                    id={this._featuresNodeId}
                  />
                  <div class={`${editButtonClass} width-100`} slot="footer">
                    <div class="display-flex top-border padding-1-2">
                      <calcite-button
                        appearance="solid"
                        id="solutions-edit"
                        onClick={() => {
                          this._openEditRecord()
                        }}
                        width="full"
                      >
                        {"EDIT"}
                      </calcite-button>
                    </div>
                    {!nextBackDisabled && <div class={`display-flex padding-1-2 button-container top-border ${nextBackClass}`} />}
                  </div>
                  <div class="position-absolute" style={{ 'width': "500", "height": "500", "margin-left": "100px" }}>
                    <div class="position-absolute">
                      <div
                        class="position-absolute"
                        id="feature-form"
                        ref={(el) => this._editContainer = el}
                        style={{ 'width': "500", "height": "500", "z-index": "1" }}
                      />
                    </div>
                  </div>
                </calcite-shell>
              </div>
            </calcite-shell >
          </div>
        </div>
      </div>
    );
  }

  protected async _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]> {
    const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
    return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    await this.closeEdit();
  }

  protected async setGraphics(): Promise<void> {
    if (!this._features) {
      await this._initFeaturesWidget();
    }
    if (this._graphics.length > 0) {
      this._layer = (this._graphics[0]?.layer as __esri.FeatureLayer);
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
      this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this.mapView.map);
      this._features.open({
        features: this._graphics
      });
    } else {
      this._features.clear();
      this._features.close();
    }
  }

  protected async _initFeaturesWidget(): Promise<void> {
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

        this.reactiveUtils.watch(
          () => this._features.selectedFeatureIndex,
          (i) => {
            if (i > -1) {
              this.selectionChanged.emit({ selectedFeature: [this._features.selectedFeature], selectedFeatureIndex: this._features.selectedFeatureIndex });
            }
          });
      } else {
        this._features.view = this.mapView;
        this._features.visibleElements.actionBar = false;
        this._features.visibleElements.closeButton = false;
        this._features.visibleElements.heading = true;
      }
    });
  }

  protected _openEditRecord(): void {
    console.log("_openEditRecord")
    if (this._editEnabled) {
      this._editRecordOpen = true;
      this.open = true
    } else {
      this._alertOpen = true;
    }
  }

  async mapInfoChange(
    evt: any
  ): Promise<void> {
    const webMapInfo = evt as IMapInfo;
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

  protected _getMapPicker(): VNode {
    const id = "map-picker-expand-toggle";
    const mapListIcon = this._mapListExpanded ? "chevron-up" : "chevron-down";
    return (
      <div class="width-full">
        <calcite-button
          alignment="icon-end-space-between"
          appearance="transparent"
          class="width-full height-full"
          iconEnd={mapListIcon}
          iconStart="map"
          id={id}
          kind="neutral"
          onClick={() => this._chooseMap()}
          width="full"
        >
          {this._webMapInfo?.name}
        </calcite-button>
      </div>
    );
  }

  protected _getToolbar(): VNode {
    return (
      <div class="display-flex border-right">
        <calcite-action-bar
          class="border-bottom-1 action-bar-size"
          expand-disabled
          layout="horizontal"
          slot="header"
        >
          {this._getMapPicker()}
        </calcite-action-bar>
      </div>
    );
  }

  protected _getMapNameList(
    show: boolean
  ): VNode {
    const width = "width-full";
    const listClass = show ? `map-list border-bottom-1 adjusted-height ${width}` : "display-none";
    return (
      <div class={listClass}>
        <calcite-list
          id="mapList"
          selectionAppearance="border"
          selectionMode="single"
        >
          {this.mapInfos.map(mapInfo => {
            return (
              <calcite-list-item
                label={mapInfo.name}
                onClick={() => this._webMapSelected(mapInfo)}
                selected={mapInfo.id === this._loadedId}
                value={mapInfo.id}
              />
            )
          })}
        </calcite-list>
      </div>
    );
  }

  protected _webMapSelected(
    webMapInfo: IMapInfo
  ): void {
    this._mapListExpanded = false;
    this._webMapInfo = webMapInfo;
  }

  protected _chooseMap(): void {
    this._mapListExpanded = !this._mapListExpanded;
  }

  protected _getSingleLayerPlaceholder(): VNode {
    const itemTypeIcon = this._getItemTypeIcon();
    return (
      <div class="layer-picker-label-container cursor-default">
        <calcite-icon icon={itemTypeIcon} scale="s" />
        <calcite-label class="no-bottom-margin padding-start-1">
          {this.selectedName}
        </calcite-label>
      </div>
    );
  }

  _getSelect(
    id: string
  ): VNode {
    return (
      <calcite-select
        id={id}
        label=""
        onCalciteSelectChange={() => this._layerSelectionChange()}
        ref={(el) => { this._layerElement = el }}
        scale={"l"}
      >
        {this._getMapLayerOptions()}
      </calcite-select>
    );
  }

  _getCombobox(
    id: string
  ): VNode {
    return (
      <calcite-combobox
        clearDisabled={true}
        id={id}
        label=""
        onCalciteComboboxChange={() => this._layerSelectionChange()}
        placeholder-icon={"layers"}
        ref={(el) => { this._layerElement = el }}
        scale={"l"}
        selection-mode="single"
      >
        {this._getMapLayerOptions()}
      </calcite-combobox>
    );
  }

  _getDropdown(
    id: string
  ): VNode {
    return (
      <calcite-dropdown
        class="layer-picker-dropdown"
        onCalciteDropdownBeforeClose={() => this._isDropdownOpen = false}
        onCalciteDropdownBeforeOpen={() => this._isDropdownOpen = true}
      >
        {this._getActionDropdownButton(id)}
        <calcite-dropdown-group selection-mode="single">
          {this._getMapLayerOptions()}
        </calcite-dropdown-group>
      </calcite-dropdown>
    );
  }

  protected _getActionDropdownButton(
    id: string
  ): VNode {
    return (
      <calcite-action id={id} slot="trigger" text="">
        {this._getDropdownButton()}
      </calcite-action>
    )
  }

  protected _getDropdownButton(): VNode {
    const itemTypeIcon = this._getItemTypeIcon();
    const buttonClass = "max-width-350";
    const buttonSlot = "";
    const buttonIcon = this._isDropdownOpen ? "chevron-up" : "chevron-down";
    return (
      <calcite-button
        alignment="icon-end-space-between"
        appearance="transparent"
        class={buttonClass}
        iconEnd={buttonIcon}
        iconStart={itemTypeIcon}
        kind="neutral"
        slot={buttonSlot}
        width="full"
      >
        <div>
          {this.selectedName}
        </div>
      </calcite-button>
    )
  }

  _getItemTypeIcon(): string {
    let itemTypeIcon = "layers";
    if (this.selectedLayerIds.length > 0) {
      const id = this.selectedLayerIds[0];
      itemTypeIcon = Object.keys(this._layerNameHash).indexOf(id) > -1 ? "layers" : "table";
    }
    return itemTypeIcon;
  }

  _getMapLayerOptions(): VNode[] {
    return this.ids.reduce((prev, cur) => {
      if (this._validLayer(cur)) {
        prev.push(this._getItem(cur, "layer"));
      } else if (this._validTable(cur)) {
        prev.push(this._getItem(cur, "table"));
      }
      return prev;
    }, []);
  }

  _getItem(
    id: string,
    itemType: "layer" | "table"
  ): VNode {
    const item = itemType === "layer" ? this._layerNameHash[id] : this._tableNameHash[id];
    const disabled = !item.supportsUpdate;
    const name = item.name;
    const selected = this.selectedLayerIds.indexOf(id) > -1;
    return this.type === "combobox" ? (
      <calcite-combobox-item
        disabled={disabled}
        selected={selected}
        textLabel={name}
        value={id}
      />
    ) :
      this.type === "select" ? (
        <calcite-option
          disabled={disabled}
          label={name}
          selected={selected}
          value={id}
        />
      ) : (
        <calcite-dropdown-group
          class={disabled ? "disabled" : ""}
          selectionMode={disabled ? "none" : "single"}
        >
          <calcite-dropdown-item
            disabled={itemType === 'table' && this.showTablesDisabled}
            icon-start={itemType}
            onClick={disabled ? undefined : () => void this._setSelectedLayer(id)}
            selected={selected}
          >
            {name}
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      );
  }

  _setSelectedLayer(
    id: string
  ): void {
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

  protected _getLayerFromHash(
    id: string
  ): ILayerHashInfo {
    return Object.keys(this._layerNameHash).indexOf(id) > -1 ?
      this._layerNameHash[id] : Object.keys(this._tableNameHash).indexOf(id) > -1 ?
        this._tableNameHash[id] : undefined;
  }

  async _setLayers(): Promise<void> {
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

  protected _getEditableIds(
    hash: IMapItemHash
  ): string[] {
    return Object.keys(hash).reduce((prev, cur) => {
      if (hash[cur].supportsUpdate) {
        prev.push(cur);
      }
      return prev;
    }, []);
  }

  protected async _initLayerTableHash(): Promise<void> {
    this._layerNameHash = await getMapLayerHash(this.mapView, true);
    this._tableNameHash = this.showTables ? await getMapTableHash(
      this.mapView, true) : {};
  }

  protected _validLayer(
    id: string
  ): boolean {
    const name = this._layerNameHash[id]?.name;
    return name && Object.keys(state.managedLayers).indexOf(name) < 0 && (this.enabledLayerIds.length > 0 ?
      this.enabledLayerIds.indexOf(id) > -1 : true);
  }

  protected _validTable(
    id: string
  ): boolean {
    const name = this._tableNameHash[id]?.name;
    const validName = name && this.showTables;
    return validName ? state.managedTables.indexOf(name) < 0 &&
      (this.enabledTableIds.length > 0 ? this.enabledTableIds.indexOf(id) > -1 : true) : validName;
  }

  _layerSelectionChange(): void {
    const ids = Array.isArray(this._layerElement.value) ? this._layerElement.value : [this._layerElement.value];
    if (JSON.stringify(ids) !== JSON.stringify([""])) {
      this.selectedLayerIds = ids;
      void this.layerSelectionChange(this.selectedLayerIds);
    }
  }

  protected async _setMapView(): Promise<void> {
    let mapInfo: IMapInfo;
    this.mapInfos.some(mi => {
      if (mi.id === this._mapChange.id) {
        mapInfo = mi;
        return true;
      }
    });
    this._mapInfo = { ...mapInfo }

    this.mapView = this._mapChange.mapView;

    this.mapView.popupEnabled = true;

    await this._setLayers();
    if (this.selectedIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedIds);
    }

    await this.mapView.when(() => {
      this.reactiveUtils.watch(
        () => this.mapView.popup?.visible,
        (open) => {
          setTimeout(() => {
            this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
            void this.featureSelectionChange(this.selectedIds)
          }, 500)

        }
      );
    });
  }
}
