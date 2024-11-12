import { Component, Element, Host, h, Prop, State, Watch, Event, EventEmitter } from "@stencil/core";
import { IMapChange, IMapInfo } from "../../utils/interfaces";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { IPopupUtils } from "../../utils/interfaces";
import { getAllLayers } from "../../utils/mapViewUtils";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  @Prop() mapView: __esri.MapView;

  @Prop({ mutable: true }) selectedLayerIds: string[] = [];

  @State() ids: string[] = [];

  @State() selectedName = "";

  @State() _webMapInfo: IMapInfo;

  @State() _graphics: __esri.Graphic[];

  @State() _layer: __esri.FeatureLayer;

  @State() _numSelected = 0;

  @State() _layerIds: string[];

  @State() _editRecordOpen = false;

  @State() selectedIds = [];

  protected Features: typeof import("esri/widgets/Features");

  protected _editEnabled: boolean = true;

  protected _features: __esri.Features;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected _mapChange: IMapChange;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected _mapDiv: HTMLDivElement;

  @Event() selectionChanged: EventEmitter<{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }>;

  @Watch("mapView")
  async mapViewWatchHandler(): Promise<void> {
    this.ids = ["b5826bf43c46464685510f3ae5722aa0"];
    this._layerIds = ["b5826bf43c46464685510f3ae5722aa0"];
    if (this.ids.length > 0) {
      await this._setSelectedLayer();
    }
    return await this._initFeaturesWidget();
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
    const [Features, reactiveUtils, Editor, WebMap, MapView, Home] = await loadModules([
      "esri/widgets/Features",
      "esri/core/reactiveUtils",
      "esri/widgets/Editor",
      "esri/WebMap",
      "esri/views/MapView",
      "esri/widgets/Home"
    ]);
    this.Features = Features;
    this.reactiveUtils = reactiveUtils;
    this.Editor = Editor;
    this.WebMap = WebMap;
    this.MapView = MapView;
    this.Home = Home;
  }

  async featureSelectionChange(
    ids: number[]
  ): Promise<void> {
    console.log("featureSelectionChange")
    this._graphics = await this._getFeaturesByIds(ids);
    this._numSelected = ids?.length;
  }

  async componentWillLoad(): Promise<void> {
    console.log("componentWillLoad")
    await this._initModules();
  }

  async componentWillRender(): Promise<void> {
    console.log("componentWillRender")

    if (this.ids.length > 0 || this.selectedLayerIds.length === 1) {
      const id = this.selectedLayerIds.length === 1 ? this.selectedLayerIds[0] : this.ids[0];
      if (id !== this.selectedLayerIds[0]) {
        await this._setSelectedLayer();
      }
      else {
        const layer = await getLayerOrTable(this.mapView, this.selectedLayerIds[0]);
        this.selectedName = layer?.title;
      }
    }
  }

  render() {
    const mapHeightClass = this.mapInfos?.length > 1 ? "map-height" : "height-full";
    let style: any = 50 > 0 ? { "height": `${"50"}px` } : {};
    style = { ...style, "display": "inline-flex" }
    const editButtonClass = (this._editRecordOpen) ? "display-none" : "";
    // const nextBackDisabled = this._features?.features?.length < 2;
    // const nextBackClass = "";

    const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
    return (
      <Host>
        <calcite-shell class="position-relative height-full width-full">
          <calcite-panel
            class={`width-full height-full border-width-0`}
            loading={false}
          >
            <calcite-panel class={"width-full height-full position-absolute"}>
              <div class={`width-full height-full overflow-hidden display-flex`}>
                <div class={`height-full position-relative width-1-3 overflow-hidden`}>
                  <div class={`adjusted-height-50 overflow-hidden`} id="card-mapView">
                    <div class={"width-full"} />
                    <div class={`${mapHeightClass}`} ref={(el) => (this._mapDiv = el)} />
                  </div>
                  <div class={`calcite-mode-dark height-full position-relative z-index-0 position-sticky`}>
                    <calcite-panel>
                      <div class={`width-50 height-full calcite-mode-light`}>
                        <div class={`height-50 width-full`}>
                          <div class="overflow-auto height-full">
                            <calcite-shell class={"position-relative " + featuresClass}>
                              <div class="position-static z-index-500 s-500">
                                <calcite-shell style={{ position: 'absolute' }}>
                                  <div
                                    class={"esri-widget feature-node height-full position-absolute"}
                                    id={this._featuresNodeId}
                                  />
                                  <div class={`${editButtonClass} width-100`} slot="footer">
                                    <div class="display-flex top-border padding-1-2">
                                      <calcite-button
                                        appearance="solid"
                                        id="solutions-edit"
                                        onClick={() => {
                                          if (this._editEnabled) {
                                            this._editRecordOpen = true;
                                            this.open = true
                                          }
                                        }}
                                        width="full"
                                      >
                                        {"EDIT"}
                                      </calcite-button>
                                    </div>
                                    {/* {!nextBackDisabled && <div class={`display-flex padding-1-2 button-container top-border ${nextBackClass}`} />} */}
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

  async componentDidLoad(): Promise<void> {
    console.log("componentDidLoad")
    const webMapInfo = {
      id: "fb0ad517392a4e2a8a57f6d5256a6e3d",
      name: "Structures"
    } as any;

    this._webMapInfo = webMapInfo
    const id = this._webMapInfo.id;
    if (!this.mapView) {
      const webMap = new this.WebMap({
        portalItem: { id }
      });

      this.mapView = new this.MapView({
        container: this._mapDiv,
        map: webMap,
        resizeAlign: "center"
      });

      await this.mapView.when(async () => {
        this._mapChange = {
          id: id,
          mapView: this.mapView
        };
        await this._mapChange.mapView.when(async () => {
          this.mapInfos.some(mi => {
            if (mi.id === this._mapChange.id) {
              return true;
            }
          });

          this.mapView = this._mapChange.mapView;

          this.mapView.popupEnabled = true;

          this.ids = ["b5826bf43c46464685510f3ae5722aa0"];
          this._layerIds = ["b5826bf43c46464685510f3ae5722aa0"];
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
        });
      });
    }

    if (this._graphics?.length > 0) {
      await this.setGraphics()
    }
  }

  protected async _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]> {
    const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
    return featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    this._editRecordOpen = false;
    this.open = false;
  }

  protected async setGraphics(): Promise<void> {
    if (!this._features) {
      await this._initFeaturesWidget();
    }
    if (this._graphics.length > 0) {
      this._layer = (this._graphics[0]?.layer as __esri.FeatureLayer);
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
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
        console.log("-------------------------------------------------------------------------------------")
        this._features.view = this.mapView;
        this._features.visibleElements.actionBar = false;
        this._features.visibleElements.closeButton = false;
        this._features.visibleElements.heading = true;
      }
    });
  }

  async _setSelectedLayer(): Promise<void> {
    this.selectedName = "School";
    this.selectedLayerIds = ["b5826bf43c46464685510f3ae5722aa0"];
    const id: string = this.selectedLayerIds[0];
    this._layer = await getLayerOrTable(this.mapView, id);

    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }
}
