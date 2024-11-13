import { Component, Element, Host, h, Prop, State, Watch } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop({ mutable: true }) open = false;

  @Prop() mapView: __esri.MapView;

  @State() _graphics: __esri.Graphic[];

  @State() _layer: __esri.FeatureLayer;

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

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  protected _mapDiv: HTMLDivElement;

  @Watch("open")
  async openWatchHandler(v: boolean): Promise<void> {
    console.log("openWatchHandler")
    if (v && this._graphics?.length > 0) {
      if (this.mapView && this._graphics && this._graphics.length > 0 && this._graphics[0]) {
        if (this._editor) {
          this._editor.destroy();
        }
        const container = document.createElement("div");
        //const layers = await this.getAllLayers(this.mapView);
        // const layerInfos = layers.map(layer => {
        //   return {
        //     layer,
        //     geometryUpdatesEnabled: true
        //   } as __esri.LayerInfo
        // });
        const l = this.getLayerOrTable(this.mapView, "b5826bf43c46464685510f3ae5722aa0")
        const layerInfos = [{
            layer: l,
            geometryUpdatesEnabled: true
          }] as any;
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
      if (this._graphics.length > 0 && this.open) {
        void this._editor.startUpdateWorkflowAtFeatureEdit(this._graphics[0]);
      }
    }
    if (!v) {
      await this._closeEdit();
    }
  }

  @Watch("_graphics")
  async _graphicsWatchHandler(): Promise<void> {
    if (this._graphics.length > 0) {
      this._layer = (this._graphics[0]?.layer as __esri.FeatureLayer);
      this._features.open({
        features: this._graphics
      });
    } else {
      this._features.clear();
      this._features.close();
      if (this.open) {
        await this._closeEdit();
      }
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
                    <div class={`${mapHeightClass}`} ref={(el) => (this._mapDiv = el)} />
                  </div>
                  <div class={`calcite-mode-dark height-full position-relative z-index-0 position-sticky`}>
                    <calcite-panel>
                      <calcite-shell class={"position-relative " + featuresClass}>
                        <div class="position-static z-index-500 s-500">
                          <calcite-shell style={{ position: 'absolute' }}>
                            <div
                              class={"esri-widget feature-node height-full position-absolute"}
                              id={this._featuresNodeId}
                            />
                            <div class={`${editButtonClass} width-100`} slot="footer">
                              <calcite-button
                                appearance="solid"
                                id="solutions-edit"
                                onClick={() => {
                                  this._editRecordOpen = true;
                                  this.open = true
                                }}
                                width="full"
                              >
                                {"EDIT"}
                              </calcite-button>
                            </div>
                            <div
                              id="feature-form"
                              ref={(el) => this._editContainer = el}
                              style={{ 'width': "500", "height": "500", "z-index": "1" }}
                            />
                          </calcite-shell>
                        </div>
                      </calcite-shell >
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
    if (!this.mapView) {
      const webMap = new this.WebMap({
        portalItem: { id: "fb0ad517392a4e2a8a57f6d5256a6e3d" }
      });

      this.mapView = new this.MapView({
        container: this._mapDiv,
        map: webMap,
        resizeAlign: "center"
      });

      await this.mapView.when(async () => {
        this.mapView.popupEnabled = true;

        this.reactiveUtils.watch(
          () => this.mapView.popup?.visible,
          (open) => {
            setTimeout(() => {
              this.selectedIds = open ? [this.mapView.popup.selectedFeature?.getObjectId()] : [];
              void this._what();
            }, 500)
          }
        );

        this._layer = await this.getLayerOrTable(this.mapView, "b5826bf43c46464685510f3ae5722aa0");

        if (this._features?.viewModel) {
          (this._features.viewModel as any).featureMenuOpen = false;
          this._features.close();
        }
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

  async _what(): Promise<void> {
    const ids = this.selectedIds;
    const featureSet = ids.length > 0 ? await this.queryFeaturesByID(ids, this._layer, [], true, this.mapView?.spatialReference) : [];
    this._graphics = featureSet.sort((a, b) => ids.indexOf(a.getObjectId()) - ids.indexOf(b.getObjectId()));
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    this._editRecordOpen = false;
    this.open = false;
  }

  async getLayerOrTable(
    mapView: __esri.MapView,
    id: string
  ): Promise<__esri.FeatureLayer> {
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

  async getAllLayers(
    mapView: __esri.MapView
  ): Promise<__esri.Layer[]> {
    const layers = mapView.map.allLayers.toArray();
    let layerViewPromises;
    await mapView.when(() => {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      layerViewPromises = layers.map(l => mapView.whenLayerView(l));
    });
    await Promise.allSettled(layerViewPromises);
    return layers;
  }

  async queryFeaturesByID(
    ids: number[],
    layer: __esri.FeatureLayer,
    graphics: __esri.Graphic[],
    returnGeometry: boolean,
    outSpatialReference?: __esri.SpatialReference,
    fields?: string[]
  ): Promise<__esri.Graphic[]> {
    const num = layer.capabilities?.query.maxRecordCount;
    const start = 0;

    if (ids.length === 0) {
      ids = await layer.queryObjectIds();
    }

    const q = layer.createQuery();
    q.returnGeometry = returnGeometry;
    q.objectIds = ids.slice(start, num);

    if (outSpatialReference) {
      q.outSpatialReference = outSpatialReference;
    }
    if (fields) {
      q.outFields = fields;
    }

    const result = await layer.queryFeatures(q);

    graphics = graphics.concat(
      result.features
    );

    const remainingIds = ids.slice(num, ids.length);
    return remainingIds.length > 0 ?
      this.queryFeaturesByID(remainingIds, layer, graphics, returnGeometry, outSpatialReference, fields) :
      Promise.resolve(graphics);
  }
}
