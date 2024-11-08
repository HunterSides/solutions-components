import { Component, Event, EventEmitter, Host, h, Listen, Prop, State, Watch } from "@stencil/core";
import { loadModules } from "../../utils/loadModules";
import { PopupUtils } from "../../utils/popupUtils";
import { IPopupUtils } from "../../utils/interfaces";
import { getAllLayers } from "../../utils/mapViewUtils";

@Component({
  tag: "info-card",
  styleUrl: "info-card.css",
  shadow: false,
})
export class InfoCard {

  @Prop() graphics: __esri.Graphic[];

  @Prop() mapView: __esri.MapView;

  @Prop() allowEditing?: boolean = true;

  @Prop() highlightEnabled?: boolean = true;

  @Prop() paginationEnabled?: boolean = true;

  @Prop() position? = 'absolute';

  @State() _alertOpen = false;

  @State() _editRecordOpen = false;

  @State() _mobileTitle = "";

  @State() _showListView = false;

  @Prop() isLoading: boolean;

  protected Features: typeof import("esri/widgets/Features");

  protected _editEnabled: boolean;

  protected _features: __esri.Features;

  protected _layer: __esri.FeatureLayer;

  protected _popupUtils: IPopupUtils;

  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  protected reactiveUtils: typeof import("esri/core/reactiveUtils");

  @Watch("graphics")
  async graphicsWatchHandler(): Promise<void> {
    await this.setGraphics()
    if (this.graphics.length === 0 && this.open) {
      await this._closeEdit();
    }
  }

  @Watch("mapView")
  async mapViewWatchHandler(): Promise<void> {
    return await this._initFeaturesWidget();
  }

  @Event() popupClosed: EventEmitter<void>;

  @Event() selectionChanged: EventEmitter<{ selectedFeature: __esri.Graphic[], selectedFeatureIndex: number }>;

  @Listen("closeEdit", { target: "window" })
  async closeEdit(): Promise<void> {
    this._editRecordOpen = false;
  }

  @Listen("layerSelectionChange", { target: "window" })
  async layerSelectionChange(): Promise<void> {
    this._showListView = false;
    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }

  async componentWillLoad(): Promise<void> {
    await this._initModules();
    this._popupUtils = new PopupUtils();
  }

  async componentDidLoad() {
    if (this.graphics?.length > 0) {
      await this.setGraphics()
    }
  }

  render() {
    console.log(`=================${this.allowEditing}=================`)
    console.log(`=================${this.isLoading}=================`)
    console.log(`=================${this.paginationEnabled}=================`)
    const featureNodeClass = this.isLoading || this._editRecordOpen ? "visibility-hidden" : "position-absolute";
    const editButtonClass = (!this.isLoading && this._editRecordOpen) || this._showListView ? "display-none" : "";
    const nextBackDisabled = this._features?.features?.length < 2;
    const nextBackClass = "";
    return (
      <Host>
        <calcite-shell style={{ position: this.position }}>
          <div
            class={"esri-widget feature-node " + featureNodeClass}
            id={this._featuresNodeId}
          />
          <div class={`${editButtonClass} width-100`} slot="footer">
            {this.allowEditing &&
              <div class="display-flex top-border padding-1-2">
                <calcite-button
                  appearance="solid"
                  id="solutions-edit"
                  onClick={() => this._openEditRecord()}
                  width="full"
                >
                  {"edit"}
                </calcite-button>
              </div>}
            {this.paginationEnabled && !nextBackDisabled && <div class={`display-flex padding-1-2 button-container top-border ${nextBackClass}`}/>}
          </div>
          <div class="position-absolute" style={{'width': "500", "height": "500"}}>
          <div class="position-absolute">
            <div
              class="position-absolute"
              id="feature-form"
              ref={(el) => this._editContainer = el}
            />
          </div>
        </div>
        </calcite-shell>
      </Host>
    );
  }

  protected async _closeEdit(): Promise<void> {
    if (this._editor?.activeWorkflow) {
      this._editor.destroy();
    }
    await this.closeEdit();
  }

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

  @Prop({ mutable: true }) open = false;

  @Prop() graphicIndex = 0;

  protected Editor: typeof import("esri/widgets/Editor");

  protected _editor: __esri.Editor;

  protected _editContainer: HTMLDivElement;

  @Watch("open")
  async openWatchHandler(v: boolean): Promise<void> {
    if (v && this.graphics?.length > 0 && this.graphicIndex > -1) {
      if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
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
      if (this.graphicIndex > -1 && this.graphics.length > 0 && this.open) {
        void this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]);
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
    if (this.graphics.length > 0) {
      this._layer = (this.graphics[0]?.layer as __esri.FeatureLayer);
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
      this._mobileTitle = await this._popupUtils.getPopupTitle(this.graphics[0], this.mapView.map);
      this._features.open({
        features: this.graphics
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
        this._features.viewModel.highlightEnabled = this.highlightEnabled;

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
    if (this._editEnabled) {
      this._editRecordOpen = true;
      this.open = true
    } else {
      this._alertOpen = true;
    }
  }
}
