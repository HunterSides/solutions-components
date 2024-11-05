import { Component, Element, Event, EventEmitter, Host, h, Listen, Prop, State, Watch } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
import EditCard_T9n from "../../assets/t9n/edit-card/resources.json"
import { getLocaleComponentStrings } from "../../utils/locale";
import { getAllLayers } from "../../utils/mapViewUtils";

@Component({
  tag: 'edit-card',
  styleUrl: 'edit-card.css',
  shadow: false,
})
export class EditCard {

  @Element() el: HTMLEditCardElement;

  @Prop() enableEditGeometry = false;

  @Prop({ mutable: true }) graphics: __esri.Graphic[];

  @Prop() locale: string;

  @Prop() mapView: __esri.MapView;

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  @State() _translations: typeof EditCard_T9n;

  protected _layerEditHandle: __esri.WatchHandle;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _layer: __esri.FeatureLayer | __esri.SubtypeSublayer;

  protected _editContainer: HTMLDivElement;

  protected _editControlElements: any[];

  protected _editingDisabled: boolean;

  protected _shouldClose = false;

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  @Watch("graphics")
  async graphicsWatchHandler(): Promise<void> {
    console.log("graphicsWatchHandler")
    if (this.graphics.length === 0 && this.open) {
      await this._closeEdit(true);
    }
  }

  @Watch("open")
  async openWatchHandler(v: boolean): Promise<void> {
    console.log("openWatchHandler")
    if (v && this.graphics?.length > 0 && this.graphicIndex > -1) {
      await this._initEditorWidget();
      if (this.graphicIndex > -1 && this.graphics.length > 0 && this.open && !this._shouldClose) {
        await this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]);
        this._shouldClose = true;
      }
    }
    if (!v) {
      await this._closeEdit(true);
    }
  }

  @Event() closeEdit: EventEmitter<void>;

  @Listen("featureSelectionChange", { target: "window" })
  async featureSelectionChange(): Promise<void> {
    console.log("featureSelectionChange")

    if (this.open) {
      await this._closeEdit(false);
    }
  }

  async componentWillLoad(): Promise<void> {
    console.log("componentWillLoad")
    const [Editor, reactiveUtils] = await loadModules([
      "esri/widgets/Editor",
      "esri/core/reactiveUtils"
    ]);
    this.Editor = Editor;
    this.reactiveUtils = reactiveUtils;
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof EditCard_T9n;
  }

  async componentWillRender(): Promise<void> {
    console.log("componentWillRender")

    if (this.graphics?.length > 0 && this.graphics[0]?.layer) {
      this._layer = this.graphics[0].layer as __esri.FeatureLayer | __esri.SubtypeSublayer;
    }
  }

  render() {
    console.log("render")
    return (
      <Host>
        <div class="position-absolute">
          <div class="position-absolute">
            <div
              class="position-absolute"
              id="feature-form"
              ref={(el) => this._editContainer = el}
            />
          </div>
        </div>
      </Host>
    );
  }

  protected async _initEditorWidget(): Promise<void> {
    console.log("_initEditorWidget")

    if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
      if (this._editor) {
        this._editor.destroy();
      }
      const container = document.createElement("div");
      const layers = await getAllLayers(this.mapView)
      const layerInfos = layers.map(layer => {
        return {
          layer,
          geometryUpdatesEnabled: this.enableEditGeometry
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
  }

  protected async _closeEdit(
    destroyOnClose: boolean
  ): Promise<void> {
    console.log("_closeEdit")

    this._shouldClose = true;
    if (destroyOnClose && this._editor?.activeWorkflow) {
      if ((this._editor.activeWorkflow as any)?.activeWorkflow?.hasPendingEdits) {
        await this._editor.activeWorkflow.reset();
        await this._editor.cancelWorkflow();
      }
      this._editor.destroy();
    }

    this._shouldClose = false;
    this.closeEdit.emit();
  }
}
