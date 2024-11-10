import { Component, Element, Host, h, Listen, Prop, State, Event, EventEmitter, Watch } from "@stencil/core";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { getLayerOrTable } from "../../utils/mapViewUtils";
import { loadModules } from "../../utils/loadModules";
import { PopupUtils } from "../../utils/popupUtils";
import { IPopupUtils } from "../../utils/interfaces";
import { getAllLayers } from "../../utils/mapViewUtils";

@Component({
  tag: "card-manager",
  styleUrl: "card-manager.css",
  shadow: false,
})
export class CardManager {

  @Element() el: HTMLCardManagerElement;

  @Prop() customInfoText: string;

  @Prop() enableEditGeometry = false;

  @Prop() isMobile: boolean;

  @Prop({ mutable: true }) layer: __esri.FeatureLayer;

  @Prop() locale: string;

  @Prop() mapView: __esri.MapView;

  @Prop() zoomAndScrollToSelected: boolean;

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

  @Listen("featureSelectionChange", { target: "window" })
  async featureSelectionChange(
    evt: CustomEvent
  ): Promise<void> {
    console.log("featureSelectionChange")
    if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
      void this._backFromCreateFeature();
    }
    const ids = evt.detail;
    this._graphics = await this._getFeaturesByIds(ids);
  }

  @Listen("layerSelectionChange", { target: "window" })
  async layerSelectionChange(
    evt: CustomEvent
  ): Promise<void> {
    if (this._showCreateFeatureComponent) {
      void this._backFromCreateFeature();
    }
    const id: string = evt.detail[0];
    this.layer = await getLayerOrTable(this.mapView, id);

    this._showListView = false;
    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }

  async componentWillLoad(): Promise<void> {
    await this._initModules();
    if (this.selectedFeaturesIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
    }

    this._popupUtils = new PopupUtils();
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

  render() {

    console.log(`this._showSubmitBtn: ${this._showSubmitBtn}`)
    const featureNodeClass = this.isLoading || this._editRecordOpen ? "visibility-hidden" : "position-absolute";
    const editButtonClass = (!this.isLoading && this._editRecordOpen) || this._showListView ? "display-none" : "";
    const nextBackDisabled = this._features?.features?.length < 2;
    const nextBackClass = "";

    const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
    return (
      <Host>
        <div class="overflow-auto height-full">
          <calcite-shell class={"position-relative " + featuresClass}>
            <div class="position-static z-index-500">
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
                <div class="position-absolute" style={{ 'width': "500", "height": "500" , "margin-left": "100px"}}>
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
      </Host>
    );
  }

  protected async _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]> {
    // only query if we have some ids...query with no ids will result in all features being returned
    const featureSet = ids.length > 0 ? await queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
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

  protected async setGraphics(): Promise<void> {
    if (!this._features) {
      await this._initFeaturesWidget();
    }
    if (this._graphics.length > 0) {
      this._layer = (this._graphics[0]?.layer as __esri.FeatureLayer);
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities.operations.supportsUpdate;
      this._mobileTitle = await this._popupUtils.getPopupTitle(this._graphics[0], this.mapView.map);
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
    console.log("_openEditRecord")
    if (this._editEnabled) {
      this._editRecordOpen = true;
      this.open = true
      void this.openWatchHandler(true)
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

  protected _layer: __esri.FeatureLayer;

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

  async componentDidLoad() {
    if (this._graphics?.length > 0) {
      await this.setGraphics()
    }
  }
}
