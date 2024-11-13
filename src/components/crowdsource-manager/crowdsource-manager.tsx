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

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected _editor: __esri.Editor;

  protected _layers: __esri.FeatureLayer[];

  protected _mapDiv: HTMLDivElement;

  async componentWillLoad(): Promise<void> {
    const [Editor, WebMap, MapView] = await loadModules([
      "esri/widgets/Editor",
      "esri/WebMap",
      "esri/views/MapView"
    ]);
    this.Editor = Editor;
    this.WebMap = WebMap;
    this.MapView = MapView;
  }

  render() {
    return (
      <Host>
        <div class="width-full height-full display-flex flex-column">
          <div class="width-full height-full" ref={(el) => this._mapDiv = el} />
        </div>
      </Host>
    );
  }

  async componentDidLoad(): Promise<void> {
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
    });
  }

  _initEditorWidget(
    layers: __esri.FeatureLayer[]
  ): void {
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
}
