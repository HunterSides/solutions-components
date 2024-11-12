import { Component, Element, Host, h, Listen, Prop, State, VNode, Watch, Event, EventEmitter } from "@stencil/core";
import { AppLayout, IMapChange, IMapInfo } from "../../utils/interfaces";
import { getLayerOrTable } from "../../utils/mapViewUtils";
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

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop() selectedFeaturesIds: number[];

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  @State() _graphics: __esri.Graphic[];

  @State() _hideFooter = false;

  @State() _hideTable = false;

  @State() _layer: __esri.FeatureLayer;

  @State() _mapInfo: IMapInfo;

  @State() _mapView: __esri.MapView;

  @State() _panelOpen = true;

  @State() _numSelected = 0;

  @State() _showInformationHeader = true;

  @State() _layerIds: string[];

  @State() _alertOpen = false;

  @State() _editRecordOpen = false;

  @State() _mobileTitle = "";

  @State() selectedIds = [];

  protected Features: typeof import("esri/widgets/Features");

  protected _editEnabled: boolean = true;

  protected _features: __esri.Features;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected _mapChange: IMapChange;

  protected _shouldSetMapView = false;

  protected _filterList: HTMLInstantAppsFilterListElement;

  protected _mapCard: HTMLMapCardElement;

  protected _isMapViewOnLoad = false;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  @Event() featureOrRecordSubmitted: EventEmitter<void>;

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

  @Watch("appLayout")
  appLayoutWatchHandler(
    newAppLayout: AppLayout,
    oldAppLayout: AppLayout
  ): void {
    if (newAppLayout !== oldAppLayout) {
      if (this.appLayout === "mapView" && this._layer?.isTable) {
        void this._mapCard.updateLayer()
      }
      if (this._isMapViewOnLoad) {
        this._isMapViewOnLoad = false;
      }
    }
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

  async featureSelectionChange(
    ids: number[]
  ): Promise<void> {
    console.log("featureSelectionChange")
    this._graphics = await this._getFeaturesByIds(ids);
    this._numSelected = ids?.length;
  }

  @Listen("layerSelectionChange", { target: "window" })
  async layerSelectionChange(
    evt: CustomEvent
  ): Promise<void> {
    const id: string = evt.detail[0];
    this._layer = await getLayerOrTable(this._mapView, id);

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
    await this._initModules();
    if (this.selectedFeaturesIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
    }

    this._popupUtils = new PopupUtils();
  }

  render() {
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
                    <map-card
                      appProxies={this.appProxies}
                      class="width-full"
                      defaultLayerId={""}
                      defaultWebmapId={""}
                      hidden={false}
                      mapInfo={this._mapInfo}
                      mapInfos={this.mapInfos?.filter(mapInfo => mapInfo.visible !== false)}
                      mapWidgetsIndex={0}
                      onlyShowUpdatableLayers={true}
                      ref={(el) => this._mapCard = el}
                      selectedFeaturesIds={this?.selectedIds}
                      selectedLayer={this._layer}
                    />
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
    if (this._graphics?.length > 0) {
      await this.setGraphics()
    }
  }

  protected _getCardNode(): VNode {
    console.log("_getCardNode")
    const isMapLayout = this.appLayout === 'mapView';
    const isTableLayout = this.appLayout === 'tableView';
    const cardManagerHeight = isTableLayout && this.mapInfos?.length > 1 ? "adjusted-height-100-51" : isMapLayout || isTableLayout ? "height-full" : (this._numSelected > 0) ? "height-50" : !this._showInformationHeader ? "adjusted-height-50_25" : "height-50";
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
                        style={{ 'width': "500", "height": "500" }}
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
    // only query if we have some ids...query with no ids will result in all features being returned
    const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this._mapView?.spatialReference) : [];
    // https://github.com/Esri/solutions-components/issues/365
    return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    await this.closeEdit();
  }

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
        this._features.viewModel.highlightEnabled = true;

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

  protected async _setMapView(): Promise<void> {
    let mapInfo: IMapInfo;
    this.mapInfos.some(mi => {
      if (mi.id === this._mapChange.id) {
        mapInfo = mi;
        return true;
      }
    });
    this._mapInfo = { ...mapInfo }

    this._mapView = this._mapChange.mapView;

    this._mapView.popupEnabled = true;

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
}
