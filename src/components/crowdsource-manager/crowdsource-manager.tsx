import { Component, Element, Host, h, Prop, State, Watch } from "@stencil/core";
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

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  @Prop() mapView: __esri.MapView;

  @Prop({ mutable: true }) selectedLayerIds: string[] = [];

  @State() _graphics: __esri.Graphic[];

  @State() _layer: __esri.FeatureLayer;

  @State() _numSelected = 0;

  @State() _editRecordOpen = false;

  @State() selectedIds = [];

  protected Features: typeof import("esri/widgets/Features");

  protected Editor: typeof import("esri/widgets/Editor");

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected _editEnabled: boolean = true;

  protected _features: __esri.Features;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  protected _mapDiv: HTMLDivElement;

  @Watch("mapView")
  async mapViewWatchHandler(): Promise<void> {
    const id: string = this.selectedLayerIds[0];
    this._layer = await getLayerOrTable(this.mapView, id);

    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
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
    if (this._graphics.length === 0 && this.open) {
      await this._closeEdit();
    }
  }

  async componentWillLoad(): Promise<void> {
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

  render() {
    const mapHeightClass = "height-full";
    let style: any = 50 > 0 ? { "height": `${"50"}px` } : {};
    style = { ...style, "display": "inline-flex" }
    const editButtonClass = (this._editRecordOpen) ? "display-none" : "";;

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

    this.selectedLayerIds = ["b5826bf43c46464685510f3ae5722aa0"];

    const id = webMapInfo.id;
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
        this.mapView.popupEnabled = true;

        if (this.selectedIds?.length > 0) {
          this._graphics = await this._getFeaturesByIds(this.selectedIds);
        }
        this.reactiveUtils.watch(
          () => this.mapView.popup?.visible,
          (open) => {
            setTimeout(() => {
              this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
              void this._what();
            }, 500)
          }
        );
      });
    }
  }

  async _what(): Promise<void> {
    this._graphics = await this._getFeaturesByIds(this.selectedIds);
    this._numSelected = this.selectedIds?.length;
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
      }
    });
  }
}
