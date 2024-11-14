import { Component, Element, Host, h, Prop } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";

@Component({
  tag: "crowdsource-manager",
  styleUrl: "crowdsource-manager.css",
  shadow: false,
})
export class CrowdsourceManager {

  @Element() el: HTMLCrowdsourceManagerElement;

  @Prop() view: __esri.MapView;

  @Prop() Editor;

  //protected Editor: typeof import("esri/widgets/Editor");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected TextContent: typeof import("esri/popup/content/TextContent");

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  protected editor: __esri.Editor;

  protected layers: __esri.FeatureLayer[];

  protected _mapDiv: HTMLDivElement;

  async componentWillLoad(): Promise<void> {
    const [WebMap, MapView, TextContent, reactiveUtils] = await loadModules([
      //"esri/widgets/Editor",
      "esri/WebMap",
      "esri/views/MapView",
      "esri/popup/content/TextContent",
      "esri/core/reactiveUtils"
    ]);
    //this.Editor = Editor;
    this.WebMap = WebMap;
    this.MapView = MapView;
    this.TextContent = TextContent;
    this.reactiveUtils = reactiveUtils;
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
    const map = new this.WebMap({
      portalItem: { id: "fb0ad517392a4e2a8a57f6d5256a6e3d" }
    });
    let editor, features, featureLayer;

    const editThisAction = {
      title: "Edit feature",
      id: "edit-this",
      className: "esri-icon-edit"
    };

    const template = {
      title: "Test",
      content: difficultyLevel,
      fieldInfos: [],
      actions: [editThisAction]
    };

    function difficultyLevel() {
      const textElement = new this.TextContent();
      textElement.text = "Not the point";
      return [textElement];
    }

    const view = new this.MapView({
      container: this._mapDiv,
      map: map
    });

    await view.when(async () => {
      const layers = view.map.allLayers.toArray();
      const layerViewPromises = layers.map((l) => view.whenLayerView(l));
      await Promise.allSettled(layerViewPromises);

      const layerInfos = layers.map((layer) => {
        if (layer.title === "School") {
          featureLayer = layer;
          (layer as any).popupTemplate = template;
        }

        return {
          layer,
          geometryUpdatesEnabled: true,
          enabled: true,
          updateEnabled: true,
          deleteEnabled: true,
          attributeUpdatesEnabled: true,
          attachmentsOnUpdateEnabled: true
        } as any;
      });

      editor = new this.Editor({
        view: view,
        visibleElements: { snappingControls: false },
        container: document.createElement("div"),
        layerInfos
      });

      function editThis() {
        if (!editor.activeWorkFlow) {
          view.popup.visible = false;
          editor.startUpdateWorkflowAtFeatureEdit(view.popup.selectedFeature);
          view.ui.add(editor, "top-right");
        }

        this.reactiveUtils.when(
          () => editor.viewModel.state === "ready",
          async () => {
            view.ui.remove(editor);
            await view.openPopup({
              fetchFeatures: true,
              shouldFocus: true
            });
          }
        );
      }

      this.reactiveUtils.on(
        () => view.popup,
        "trigger-action",
        (event) => {
          if (event.action.id === "edit-this") {
            editThis();
          }
        }
      );

      featureLayer.on("apply-edits", () => {
        view.ui.remove(editor);

        features.forEach((feature) => {
            feature.popupTemplate = template;
          });
          if (features) {
            void view.openPopup({
              features: features
            });
          }
          editor.viewModel.cancelWorkflow();
        });
    });

    this.reactiveUtils.watch(
      () => view.popup?.visible,
      () => {
        if (editor.viewModel.state === "editing-existing-feature") {
          view.closePopup();
        } else {
          features = view.popup.features;
        }
      }
    );
  }
}
