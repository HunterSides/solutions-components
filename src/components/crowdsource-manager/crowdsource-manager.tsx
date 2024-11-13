import { Component, Element, Host, h, Prop } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop() mapView: __esri.MapView;

  protected Editor: typeof import("esri/widgets/Editor");

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected _editor: __esri.Editor;

  protected _layers: __esri.FeatureLayer[];

  protected _btn: any;

  protected _mapDiv: HTMLDivElement;

  async componentWillLoad(): Promise<void> {
console.log("componentWillLoad")

    const [reactiveUtils, Editor, WebMap, MapView, Home] = await loadModules([
      "esri/core/reactiveUtils",
      "esri/widgets/Editor",
      "esri/WebMap",
      "esri/views/MapView",
      "esri/widgets/Home"
    ]);
    this.reactiveUtils = reactiveUtils;
    this.Editor = Editor;
    this.WebMap = WebMap;
    this.MapView = MapView;
    this.Home = Home;
  }

  render() {
    return (
      <Host>
        <div class="width-full height-full display-flex flex-column">
          <div class="width-full height-full" ref={(el) => this._mapDiv = el} />
          <calcite-button
          class="width-100px height-50px"
            disabled
            id="btn"
            onClick={() => void this._btnClick()}
            ref={(el) => this._btn = el}
          >
            Start Update Workflow
          </calcite-button>
        </div>
      </Host>
    );
  }

  async componentDidLoad(): Promise<void> {
console.log("componentDidLoad")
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

      this._layers = this.mapView.map.allLayers.toArray() as __esri.FeatureLayer[];
      const layerViewPromises = this._layers.map((l) => this.mapView.whenLayerView(l));
      await Promise.allSettled(layerViewPromises);

      this._initEditorWidget(this._layers);

      this.reactiveUtils.watch(
        () => this.mapView.popup?.visible,
        (open) => {
          setTimeout(() => {
            this._btn.disabled = !open;
          }, 500)
        }
      );
    });
  }

  _initEditorWidget(
    layers: __esri.FeatureLayer[]
  ): void {
console.log("_initEditorWidget")

    if (this._editor) {
      this._editor.destroy();
    }
    const layerInfos = layers.map((layer) => {
      return {
        layer,
        geometryUpdatesEnabled: true
      } as any;
    });

    this._editor = new this.Editor({
      allowedWorkflows: "update",
      view: this.mapView,
      layerInfos,
      visibleElements: {
        snappingControls: false
      }
    });
    this.mapView.ui.add(this._editor, "top-right");
  }

  async _btnClick(): Promise<void> {
    console.log(this.mapView.popup.selectedFeature);

    this._initEditorWidget(this._layers);

    await this._editor.startUpdateWorkflowAtFeatureEdit(this.mapView.popup.selectedFeature);
  }

}
