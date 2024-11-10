import { Component, Element, Host, h, Listen, Prop, State, VNode, Watch, Event, EventEmitter, Fragment } from "@stencil/core";
import CrowdsourceManager_T9n from "../../assets/t9n/crowdsource-manager/resources.json";
import { getLocaleComponentStrings } from "../../utils/locale";
import { AppLayout, ELayoutMode, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, theme } from "../../utils/interfaces";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { LayerExpression } from "@esri/instant-apps-components";
import { loadModules } from "../../utils/loadModules";

import { queryFeaturesByID } from "../../utils/queryUtils";
import { PopupUtils } from "../../utils/popupUtils";
import { IPopupUtils } from "../../utils/interfaces";
import { getAllLayers } from "../../utils/mapViewUtils";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop({ mutable: true }) appLayout: AppLayout;

  @Prop() appProxies: any;

  @Prop() basemapConfig: IBasemapConfig;

  @Prop() coverPageEnabled: boolean;

  protected async _initModules(): Promise<void> {
    const [Features, reactiveUtils, Editor] = await loadModules([
      "esri/widgets/Features",
      "esri/core/reactiveUtils",
      "esri/widgets/Editor"
    ]);
    this.Features = Features;
    this.reactiveUtils = reactiveUtils;
    this.Editor = Editor;
  }

  @Prop() customInfoText: string;

  @Prop() defaultAppLayout: AppLayout;

  @Prop() defaultCenter = "";

  @Prop() defaultGlobalId = "";

  @Prop() defaultLayer = "";

  @Prop() defaultLevel = "";

  @Prop() defaultOid = "";

  @Prop() defaultWebmap = "";

  @Prop() introductionWindowEnabled = false;

  @Prop() enableAutoRefresh = false;

  @Prop() enableBasemap = true;

  @Prop() enableColumnReorder = true;

  @Prop() enableCSV = true;

  @Prop() enableFloorFilter = true;

  @Prop() enableFullscreen = true;

  @Prop() enableHome = true;

  @Prop() enableLegend = true;

  @Prop() enableSearch = true;

  @Prop() enableShare = false;

  @Prop() enableZoom = true;

  @Prop() locale: string;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop() onlyShowUpdatableLayers = true;

  @Prop() popupHeaderColor: string;

  @Prop() popupHeaderHoverColor: string;

  @Prop() popupHeaderHoverTextColor: string;

  @Prop() popupHeaderTextColor: string;

  @Prop() searchConfiguration: ISearchConfiguration;

  @Prop() shareIncludeEmbed: boolean;

  @Prop() shareIncludeSocial: boolean;

  @Prop() showNewestFirst = true;

  @Prop() theme: theme = "light";

  @Prop() zoomAndScrollToSelected = false;

  @Prop() zoomToScale: number;

  @State() _enableCreateFeatures = true;

  @State() _hideFooter = false;

  @State() _hideTable = false;

  @State() _isMobile = false;

  @State() _isPortraitMobile = false;

  @State() _translations: typeof CrowdsourceManager_T9n;

  @State() _layer: __esri.FeatureLayer;

  @State() _layoutMode: ELayoutMode = ELayoutMode.GRID;

  @State() _mapInfo: IMapInfo;

  @State() _mapView: __esri.MapView;

  @State() _panelOpen = true;

  @State() _numSelected = 0;

  @State() _filterOpen = false;

  @State() _showInformationHeader = true;

  @State() _layerIds: string[];

  protected _defaultAppLayoutHonored = false;

  protected _defaultCenterHonored = false;

  protected _defaultLevelHonored = false;

  protected _mapChange: IMapChange;

  protected _resizeObserver: ResizeObserver;

  protected _shouldSetMapView = false;

  protected _layerExpressions: LayerExpression[];

  protected _filterList: HTMLInstantAppsFilterListElement;

  protected _mapCard: HTMLMapCardElement;

  protected _isMapViewOnLoad = false;

  @Watch("appLayout")
  appLayoutWatchHandler(
    newAppLayout: AppLayout,
    oldAppLayout: AppLayout
  ): void {
    if (newAppLayout !== oldAppLayout) {
      this._setActiveLayout(newAppLayout);
      // update the layer if table selected while switching to map view
      if (this.appLayout === "mapView" && this._layer?.isTable) {
        void this._mapCard.updateLayer()
      }
      if (this._isMapViewOnLoad) {
        this._isMapViewOnLoad = false;
      }
    }
  }

  @Watch("enableZoom")
  enableZoomWatchHandler(): void {
    this._initMapZoom();
  }

  @Watch("locale")
  async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    await this._getTranslations();
  }

  @Event() showIntroductionWindow: EventEmitter<void>;

  @Event() showCoverPage: EventEmitter<void>;

  @Listen("popupClosed", { target: "window" })
  async popupClosed(): Promise<void> {
    if (this._isPortraitMobile) {
      this.showHideMapPopupAndTable(false);
    }
  }

  @Listen("layoutChanged", { target: "window" })
  async layoutChanged(
    evt: CustomEvent
  ): Promise<void> {
    this._layoutMode = evt.detail;
  }

  @Listen("mapChanged", { target: "window" })
  async mapChanged(
    evt: CustomEvent
  ): Promise<void> {
    this._mapChange = evt.detail;
    await this._mapChange.mapView.when(async () => {
      await this._setMapView();
    });
  }

  @Prop() enableEditGeometry = false;

  @Prop() isMobile: boolean;

  @Prop() selectedFeaturesIds: number[];

  @Prop() enableCreateFeatures = true;

  @Prop() selectingFeatureFromMap: boolean

  @State() _cardLoading = false;

  @State() _graphics: __esri.Graphic[];

  @State() _showCreateFeatureComponent = false;

  @State() _showSubmitBtn = false;

  protected _isFeatureCreated: boolean = false;

  @Event() createWorkFlowStarted: EventEmitter<void>;

  @Event() backFromCreateWorkFlow: EventEmitter<void>;

  @Event() featureOrRecordSubmitted: EventEmitter<void>;

  async featureSelectionChange(
    ids: number[]
  ): Promise<void> {
    console.log("featureSelectionChange")
    if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
      void this._backFromCreateFeature();
    }
    this._graphics = await this._getFeaturesByIds(ids);
    this._numSelected = ids?.length;
  }

  @Listen("layerSelectionChange", { target: "window" })
  async layerSelectionChange(
    evt: CustomEvent
  ): Promise<void> {
    if (this._showCreateFeatureComponent) {
      void this._backFromCreateFeature();
    }
    const id: string = evt.detail[0];
    this._layer = await getLayerOrTable(this._mapView, id);

    this._showListView = false;
    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }

  @Listen("idsFound", { target: "window" })
  async idsFound(
    evt: CustomEvent
  ): Promise<void> {
    this._layerIds = evt.detail.layerIds;
  }

  async componentWillLoad(): Promise<void> {
    await this._getTranslations();
    await this._initModules();
    this._resizeObserver = new ResizeObserver(() => this._onResize());
    if (this.selectedFeaturesIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
    }

    this._popupUtils = new PopupUtils();
  }

  render() {
    // only avoid border when we have a header color that is not white
    const borderClass = this.popupHeaderColor && this.popupHeaderColor !== "#FFFFFF" ? "border-width-0" : "";
    return (
      <Host>
        <calcite-shell class="position-relative height-full width-full">
          <calcite-panel
            class={`width-full height-full ${borderClass}`}
            loading={false}
          >
            {this._getBody(this._layoutMode, this._panelOpen, this._hideTable)}
          </calcite-panel>
          {this._getFooter()}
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
    this._resizeObserver.observe(this.el);
    if (!this._defaultAppLayoutHonored && this.defaultAppLayout) {
      this._defaultAppLayoutHonored = true;
      this.appLayout = this.defaultAppLayout;
    } else if (!this.appLayout) {
      this.appLayout = 'splitView';
    }
    this._isMapViewOnLoad = this.appLayout === 'mapView';
    this._setActiveLayout(this.appLayout);
    if (this._graphics?.length > 0) {
      await this.setGraphics()
    }
  }

  protected _getFooter(): VNode {
    const hasSelectedFeatures = this._numSelected > 0;
    return this._isPortraitMobile && hasSelectedFeatures && !this._hideFooter ? (
      <div class={`width-100`} slot="footer">
        <div class="display-flex padding-1-2">
          <calcite-button
            appearance="solid"
            id="solutions-show"
            onClick={() => this.showHideMapPopupAndTable(true)}
            width="full"
          >
            {this._translations.view.replace("{{n}}", this._numSelected.toString())}
          </calcite-button>
        </div>
      </div>
    ) : undefined;
  }

  protected _setActiveLayout(
    appLayout: AppLayout
  ): void {
    //When going to splitView layout the panel should be open
    if (appLayout === 'splitView' && !this._panelOpen) {
      this._toggleLayout();
    }
    //Move the map node based on the selected layout
    //for mapView layout show map in full view and or all other layout show in the card view
    //for tableView the map will be hidden using css
    if (appLayout === 'mapView') {
      this._showMapInFullView();
    } else {
      this._showMapInCardView();
    }
  }

  protected _getDividerIcon(
    layoutMode: ELayoutMode,
    panelOpen: boolean
  ): string {
    let icon = "";
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        icon = (panelOpen ? "chevrons-up" : "chevrons-down");
        break;
      case ELayoutMode.VERTICAL:
        icon = (panelOpen ? "chevrons-left" : "chevrons-right");
        break;
      case ELayoutMode.GRID:
        icon = (panelOpen ? "chevrons-left" : "chevrons-right");
        break;
    }
    return icon;
  }

  protected _getMapSizeClass(
    layoutMode: ELayoutMode,
    panelOpen: boolean,
    hideTable: boolean
  ): string {
    let sizeClass = "";
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        sizeClass = `${panelOpen && !hideTable ? "height-1-2 display-grid" : panelOpen && hideTable ? "height-full" : "height-0"} width-full position-relative`;
        break;
      case ELayoutMode.GRID:
        sizeClass = `height-full position-relative ${panelOpen ? "width-1-3" : "width-0"}`;
        break;
      case ELayoutMode.VERTICAL:
        sizeClass = `height-full position-relative ${panelOpen ? "width-1-2" : "width-0"}`;
        break;
    }
    return sizeClass;
  }

  protected _getTableSizeClass(
    layoutMode: ELayoutMode,
    panelOpen: boolean
  ): string {
    let sizeClass = "";
    switch (layoutMode) {
      case ELayoutMode.HORIZONTAL:
        sizeClass = `${panelOpen ? "height-1-2" : "height-full"} width-full display-flex flex-column`;
        break;
      case ELayoutMode.GRID:
        sizeClass = `${panelOpen ? "width-2-3" : "width-full"} height-full display-flex`;
        break;
      case ELayoutMode.VERTICAL:
        sizeClass = `${panelOpen ? "width-1-2" : "width-full"} height-full display-flex`;
        break;
    }
    return sizeClass;
  }

  protected _getBody(
    layoutMode: ELayoutMode,
    panelOpen: boolean,
    hideTable: boolean
  ): VNode {
    console.log("getBody")
    const contentClass = layoutMode === ELayoutMode.HORIZONTAL ? "" : "display-flex";
    const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    return (
      <calcite-panel class={"width-full height-full position-absolute"}>
        <div class={`width-full height-full overflow-hidden ${contentClass}`}>
          {this._getMapAndCard(layoutMode, panelOpen, hideTable)}
          {this._getTable(layoutMode, panelOpen, hideTable)}
        </div>
        {this.coverPageEnabled &&
          <div class="floating-container" onClick={this.coverPageButtonClick.bind(this)}>
            <calcite-button
              appearance="solid"
              class={`floating-button ${themeClass}`}
              icon-start="content-minimal"
              kind="neutral"
              label=""
              round
              scale="l"
              split-child="primary"
              width="auto" />
          </div>
        }
        {this.introductionWindowEnabled &&
          <div class="floating-container" onClick={this.infoButtonClick.bind(this)}>
            <calcite-button
              appearance="solid"
              class={`floating-button ${themeClass}`}
              icon-start="information-letter"
              kind="neutral"
              label=""
              round
              scale="l"
              split-child="primary"
              width="auto" />
          </div>
        }
      </calcite-panel>
    );
  }

  protected infoButtonClick(): void {
    this.showIntroductionWindow.emit();
  }

  protected coverPageButtonClick(): void {
    this.showCoverPage.emit();
  }

  protected _getMapAndCard(
    layoutMode: ELayoutMode,
    panelOpen: boolean,
    hideTable: boolean
  ): VNode {
    const mapSizeClass = this._getMapSizeClass(layoutMode, panelOpen, hideTable);
    const borderRight = !this._isPortraitMobile && this._isMobile ? "border-right" : "";
    return (
      <div class={`${mapSizeClass} overflow-hidden ${borderRight}`}>
        {this._getMapNode(panelOpen)}
        {this._getPopupExpandNode()}
      </div>
    );
  }

  protected _getMapNode(
    panelOpen: boolean
  ): VNode {
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const mapContainerClass = (isMapLayout || isTableLayout) ? "position-absolute-0" : this._layoutMode === ELayoutMode.HORIZONTAL && (!this._isPortraitMobile || panelOpen) ? "" : "adjusted-height-50";
    const hasMapAndLayer = this.defaultWebmap && this.defaultLayer;
    return (
      <div class={`${mapContainerClass} overflow-hidden`} id="card-mapView">
        <map-card
          appProxies={this.appProxies}
          class="width-full"
          defaultLayerId={hasMapAndLayer ? this.defaultLayer : ""}
          defaultWebmapId={this.defaultWebmap}
          hidden={!this._isPortraitMobile && isTableLayout}
          mapInfo={this._mapInfo}
          mapInfos={this.mapInfos?.filter(mapInfo => mapInfo.visible !== false)}
          mapWidgetsIndex={0}
          onlyShowUpdatableLayers={this.onlyShowUpdatableLayers}
          ref={(el) => this._mapCard = el}
          selectedFeaturesIds={this?.selectedIds}
          selectedLayer={this._layer}
        />
      </div>
    );
  }

  protected _getPopupExpandNode(): VNode {
    const popupNodeClass = this._isMobile ? "height-full" : "height-full position-relative z-index-0";
    const headerClass = this._isPortraitMobile && this._showInformationHeader ? "display-none height-0" : "";
    const headerTheme = this.popupHeaderColor ? "" : !this._isPortraitMobile ? "calcite-mode-dark" : "calcite-mode-light";
    const containerClass = this._isPortraitMobile && this._hideTable ? "position-absolute-0 width-full height-full" : this._isPortraitMobile ? "display-none height-0" : "";
    const tableViewClass = this.mapInfos?.length > 1 && this.appLayout === "tableView" ? "position-relative top-51" : "";
    // position-sticky added to avoid an issue where this dialog would overlap the delete message modal in some small screens
    return (
      <div class={`${headerTheme} ${popupNodeClass} ${containerClass} ${tableViewClass} position-sticky`}
        style={{
          '--calcite-color-foreground-1': this.popupHeaderColor, /* background color that will be displayed on the popup header */
          '--calcite-color-foreground-2': this.popupHeaderHoverColor, /* background color that will be displayed on button when hovered */
          '--calcite-color-text-3': this.popupHeaderTextColor, /* font color that will be displayed on button */
          '--calcite-color-text-2': this.popupHeaderTextColor, /* font color that will be displayed on popup header text*/
        }}>
        <calcite-panel>
          {
            (!this._isPortraitMobile && this._showInformationHeader) || (this._numSelected > 0 && !this._isPortraitMobile) ? (
              <div
                class={`display-flex align-items-center ${headerClass}`}
                slot="header-content"
              >
                <calcite-icon icon="information" scale="s" />
                <div class="padding-inline-start-75">
                  {this._translations.information}
                </div>
              </div>
            ) : <div />
          }
          {this._getCardNode()}
        </calcite-panel>
      </div>
    );
  }

  protected _getCardNode(): VNode {
    console.log("_getCardNode")
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isMapLayout || isTableLayout ? "height-full" : (this._numSelected > 0 && !this._isMobile) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : !this._isPortraitMobile ? "height-50" : "height-full";
    const themeClass = this.theme === "dark" ? "calcite-mode-dark" : "calcite-mode-light";
    const featureNodeClass = this.isLoading || this._editRecordOpen ? "visibility-hidden" : "position-absolute";
    const editButtonClass = (!this.isLoading && this._editRecordOpen) || this._showListView ? "display-none" : "";
    const nextBackDisabled = this._features?.features?.length < 2;
    const nextBackClass = "";

    const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
    return (
      <div class={`width-50 height-full ${themeClass}`}>
        {/* <card-manager

          customInfoText={this.customInfoText}
          enableCreateFeatures={this._enableCreateFeatures && !this._isMobile}
          enableEditGeometry={this?._mapInfo?.enableEditGeometry}
          isMobile={this._isPortraitMobile}
          layer={this._layer}
          locale={this.locale}
          mapView={this?._mapView}
          onBackFromCreateWorkFlow={() => {
            this._showInformationHeader = true;
          }}
          onCreateWorkFlowStarted={() => {
            this.appLayout = this._layer.isTable ? "tableView" : "mapView";
            this._showInformationHeader = false;
          }}
          selectedFeaturesIds={this.selectedIds}
          selectingFeatureFromMap={this.appLayout === "mapView"}
          zoomAndScrollToSelected={this.zoomAndScrollToSelected}
        /> */}
        <div class={`${cardManagerHeight} width-full`}>
          <div class="overflow-auto height-full">
            <calcite-shell class={"position-relative " + featuresClass}>
              <div class="position-static z-index-500 s-500">
                <calcite-shell style={{ position: this.position }}>
                  <div
                    class={"esri-widget feature-node " + featureNodeClass}
                    id={this._featuresNodeId}
                  />
                  <div class={`${editButtonClass} width-100`} slot="footer">
                    <div class="display-flex top-border padding-1-2">
                      <calcite-button
                        appearance="solid"
                        id="solutions-edit"
                        onClick={() => this._openEditRecord()}
                        width="full"
                      >
                        {"EDIT"}
                      </calcite-button>
                    </div>
                    {this.paginationEnabled && !nextBackDisabled && <div class={`display-flex padding-1-2 button-container top-border ${nextBackClass}`} />}
                  </div>
                  <div class="position-absolute" style={{ 'width': "500", "height": "500", "margin-left": "100px" }}>
                    <div class="position-absolute">
                      <div
                        class="position-absolute"
                        id="feature-form"
                        ref={(el) => this._editContainer = el}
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

  protected _getTable(
    layoutMode: ELayoutMode,
    panelOpen: boolean,
    hideTable: boolean
  ): VNode {
    const isMapLayout = this.appLayout === 'mapView';
    const tableClass = hideTable && this._isPortraitMobile ? "visibility-hidden" : isMapLayout ? "display-none" : "";
    const mapClass = isMapLayout ? "height-full width-full z-index-0" : "display-none";
    const tableSizeClass = this._getTableSizeClass(layoutMode, panelOpen)
    const toggleLayout = layoutMode === ELayoutMode.HORIZONTAL ? "horizontal" : "vertical";
    const toggleSlot = layoutMode === ELayoutMode.HORIZONTAL ? "header" : "panel-start";
    return (
      <calcite-shell class={`${tableSizeClass} border-bottom`}>
        {
          !this._isMobile ? (
            <calcite-action-bar
              class="border-sides"
              expandDisabled={true}
              layout={toggleLayout}
              slot={toggleSlot}
            >
              {this.getActions(layoutMode, panelOpen)}
            </calcite-action-bar>
          ) : undefined
        }
        <div class={`width-full height-full position-relative z-index-0 ${tableClass}`}/>
        <div class={mapClass} id="full-map-view" />
      </calcite-shell>
    );
  }

  protected async _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]> {
    // only query if we have some ids...query with no ids will result in all features being returned
    const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this._mapView?.spatialReference) : [];
    // https://github.com/Esri/solutions-components/issues/365
    return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
  }

  protected _createFeatureBtnClicked(): void {
    this._showCreateFeatureComponent = true;
    this.createWorkFlowStarted.emit();
  }

  protected async _backFromCreateFeature(): Promise<void> {
    this._showSubmitBtn = false;
  }

  protected _featureCreated(): void {
    this._showCreateFeatureComponent = false;
    this._showSubmitBtn = false;
    this._isFeatureCreated = true;
    this.featureOrRecordSubmitted.emit();
    setTimeout(() => {
      this._showCreateFeatureComponent = true;
    }, 50);
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    await this.closeEdit();
  }

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  @Watch("open")
  async openWatchHandler(v: boolean): Promise<void> {
    console.log("openWatchHandler")
    if (v && this._graphics?.length > 0 && this.graphicIndex > -1) {
      if (this._mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
        if (this._editor) {
          this._editor.destroy();
        }
        const container = document.createElement("div");
        const layers = await getAllLayers(this._mapView)
        const layerInfos = layers.map(layer => {
          return {
            layer,
            geometryUpdatesEnabled: true
          } as __esri.LayerInfo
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

  protected async setGraphics(): Promise<void> {
    if (!this._features) {
      await this._initFeaturesWidget();
    }
    if (this._graphics.length > 0) {
      this._layer = (this._graphics[0]?.layer as __esri.FeatureLayer);
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
      this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this._mapView.map);
      this._features.open({
        features: this._graphics
      });
    } else {
      this._features.clear();
      this._features.close();
    }
  }

  protected async _initFeaturesWidget(): Promise<void> {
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
        this._features.viewModel.highlightEnabled = this.highlightEnabled;

        this.reactiveUtils.watch(
          () => this._features.selectedFeatureIndex,
          (i) => {
            if (i > -1) {
              this.selectionChanged.emit({ selectedFeature: [this._features.selectedFeature], selectedFeatureIndex: this._features.selectedFeatureIndex });
            }
          });
      } else {
        this._features.view = this._mapView;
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

  @Prop() allowEditing?: boolean = true;

  @Prop() highlightEnabled?: boolean = true;

  @Prop() paginationEnabled?: boolean = true;

  @Prop() position? = 'absolute';

  @State() _alertOpen = false;

  @State() _editRecordOpen = false;

  @State() _mobileTitle = "";

  @State() _showListView = false;

  @Prop() isLoading: boolean = false;

  protected Features: typeof import("esri/widgets/Features");

  protected _editEnabled: boolean = true;

  protected _features: __esri.Features;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  @Watch("_graphics")
  async _graphicsWatchHandler(): Promise<void> {
    await this.setGraphics()
    if (this._graphics.length === 0 && this.open) {
      await this._closeEdit();
    }
  }

  @Watch("_mapView")
  async mapViewWatchHandler(): Promise<void> {
    return await this._initFeaturesWidget();
  }

  @Event() selectionChanged: EventEmitter<{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }>;

  @Listen("closeEdit", { target: "window" })
  async closeEdit(): Promise<void> {
    this._editRecordOpen = false;
  }

  protected getActions(
    layoutMode: ELayoutMode,
    panelOpen: boolean,
  ): Node {
    const icon = this._getDividerIcon(layoutMode, panelOpen);
    const tooltip = panelOpen ? this._translations.close : this._translations.open;
    const id = "toggle-layout";
    return (
      <Fragment>
        <calcite-action
          active={this.appLayout === 'splitView'}
          class="toggle-node"
          icon={"browser"}
          id={"browser-action"}
          onClick={() => { this.appLayout = "splitView" }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          reference-element={"browser-action"}
        >
          <span>{this._translations.splitView}</span>
        </calcite-tooltip>

        <calcite-action
          active={this.appLayout === 'tableView'}
          class="toggle-node"
          icon={"dock-left"}
          id={"dock-left-action"}
          onClick={() => { this.appLayout = "tableView" }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          reference-element={"dock-left-action"}
        >
          <span>{this._translations.tableView}</span>
        </calcite-tooltip>

        <calcite-action
          active={this.appLayout === 'mapView'}
          class="toggle-node"
          disabled={this._layerIds?.length === 0}
          icon={"browser-map"}
          id={"browser-map-action"}
          onClick={() => { this.appLayout = "mapView" }}
          text=""
        />
        <calcite-tooltip
          placement="right"
          reference-element={"browser-map-action"}
        >
          <span>{this._translations.mapView}</span>
        </calcite-tooltip>

        <calcite-action
          class="toggle-node"
          icon={icon}
          id={id}
          onClick={() => this._toggleLayout()}
          slot="actions-end"
          text=""
        />
        <calcite-tooltip
          placement="bottom"
          reference-element={id}
        >
          <span>{tooltip}</span>
        </calcite-tooltip>

      </Fragment>
    )
  }

  protected _initLayerExpressions(): void {
    const layerExpressions = this._mapInfo?.filterConfig?.layerExpressions;
    this._layerExpressions = layerExpressions ? layerExpressions.filter(
      (exp) => exp.id === this._layer?.id) : [];
    this._filterList.layerExpressions = this._layerExpressions;
    this._layerExpressions.filter(lyrExp => {
      return lyrExp.expressions.filter(exp => exp.active).length > 0
    }).length > 0;
  }

  protected _onResize(): void {
    const isMobile = this.el.offsetWidth < 1024;
    const forceOpen = !this._isMobile && isMobile;
    this._isMobile = isMobile;
    if (forceOpen) {
      this._panelOpen = true;
    }
    if (this._isMobile) {
      this.showHideMapPopupAndTable(!this._isMobile);
      this._isPortraitMobile = !!window.matchMedia("(orientation: portrait)").matches;
      this.appLayout = "splitView";
    } else {
      this._isPortraitMobile = false;
    }
    this._layoutMode = this._isPortraitMobile ? ELayoutMode.HORIZONTAL : ELayoutMode.GRID;
  }

  protected _toggleLayout(): void {
    this._panelOpen = !this._panelOpen;
  }

  protected _showMapInCardView(): void {
    if (this.appLayout !== "mapView") {
      const fullMapView = document.getElementById('full-map-view')?.childNodes[0];
      const splitMapClass = document.getElementById('card-mapView');
      if (fullMapView) {
        splitMapClass.appendChild(fullMapView);
      }
    }
  }

  protected _showMapInFullView(): void {
    const splitMap = document.getElementById('card-mapView')?.childNodes[0];
    const fullMapViewClass = document.getElementById('full-map-view');
    if (splitMap) {
      fullMapViewClass.appendChild(splitMap);
    }
  }

  protected showHideMapPopupAndTable(
    show: boolean
  ): void {
    this._hideTable = show;
    this._hideFooter = show;
  }

  protected _getMapInfo(
    id: string
  ): IMapInfo {
    let mapInfo: IMapInfo;
    this.mapInfos.some(mi => {
      if (mi.id === id) {
        mapInfo = mi;
        return true;
      }
    })
    return { ...mapInfo };
  }

  protected async _setMapView(): Promise<void> {
    this._mapInfo = this._getMapInfo(this._mapChange.id);
    this._enableCreateFeatures = this._mapInfo.enableCreateFeatures;
    this._mapView = this._mapChange.mapView;
    this._initMapZoom();
    this._mapView.popupEnabled = true;
    const center = !this.defaultCenter || this._defaultCenterHonored ?
      undefined : this.defaultCenter?.split(";").map(v => parseFloat(v));
    const zoom = !this.defaultLevel || this._defaultLevelHonored ?
      undefined : parseInt(this.defaultLevel, 10);
    if (center && zoom) {
      await this._mapView.goTo({
        center,
        zoom
      });
      this._defaultCenterHonored = true;
      this._defaultLevelHonored = true;
    }

    await this._mapView.when(() => {
      this.reactiveUtils.watch(
        () => this._mapView.popup?.visible,
        (open) => {
          setTimeout(() => {
            this.selectedIds = open ? [this._mapView.popup.selectedFeature?.getObjectId()] : [];
            void this.featureSelectionChange(this.selectedIds)
          }, 500)

        }
      );
    });
  }

  @State() selectedIds = [];

  protected _initMapZoom(): void {
    if (!this.enableZoom) {
      this._mapView.ui.remove("zoom");
    } else if (this.enableZoom) {
      this._mapView.ui.add({
        component: "zoom",
        position: "top-left",
        index: 0
      });
    }
  }

  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof CrowdsourceManager_T9n;
  }

}
