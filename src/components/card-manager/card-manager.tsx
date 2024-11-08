import { Component, Element, Host, h, Listen, Prop, State, Event, EventEmitter } from "@stencil/core";
import { queryFeaturesByID } from "../../utils/queryUtils";
import { getLayerOrTable } from "../../utils/mapViewUtils";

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

  protected _createFeature: HTMLCreateFeatureElement;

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
  }

  async componentWillLoad(): Promise<void> {
    if (this.selectedFeaturesIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
    }
  }

  render() {

    console.log(`this._showSubmitBtn: ${this._showSubmitBtn}`)

    const featuresClass = this._graphics?.length > 0 ? "" : "display-none";
    const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? "" : "display-none";
    const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? "display-none" : "";
    const heading = "createFeature";
    const guideMsg = this.customInfoText ? this.customInfoText : this.selectingFeatureFromMap ? "selectFeaturesFromMapToStart" : "selectFeaturesToStart"
    const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
    return (
      <Host>
        <div class="overflow-auto height-full">
          <calcite-shell class={"position-relative " + featuresClass}>
            <div class="position-static z-index-500">
              <info-card
                graphics={this._graphics}
                isLoading={this._cardLoading}
                mapView={this.mapView}
              />
            </div>
          </calcite-shell >
          <calcite-shell class={"position-relative " + messageClass}>
            <calcite-flow-item>
              <calcite-panel>
                <div class={"padding-1"}>
                  <calcite-notice icon={this.selectingFeatureFromMap ? "map" : "table"} iconFlipRtl open>
                    <div slot="message">{guideMsg}</div>
                  </calcite-notice>
                </div>
                {!this.isMobile && showCreateFeatureOrRecordBtn && <calcite-button
                  disabled={!this.layer}
                  onClick={() => this._createFeatureBtnClicked()}
                  slot="footer"
                  width="full">
                  {"createFeature"}
                </calcite-button>}
              </calcite-panel>
            </calcite-flow-item>
          </calcite-shell>

          <calcite-shell class={"position-relative " + createFeatureClass}>
            <calcite-flow-item>
              <calcite-panel
                heading={heading}>
                <calcite-action
                  class="back-button hydrated"
                  icon="chevron-left"
                  onClick={this._backFromCreateFeature.bind(this)}
                  scale="s"
                  slot="header-actions-start"
                  text="" />
                {this.getEditorComponent()}
                {this._showSubmitBtn && <calcite-button
                  appearance="solid"
                  class={"footer-top-button footer-button"}
                  onClick={() => void this._createFeature.submit()}
                  slot="footer"
                  width="full">
                  {"create"}
                </calcite-button>}
              </calcite-panel>
            </calcite-flow-item>
          </calcite-shell>
        </div>
      </Host>
    );
  }

  protected getEditorComponent(): Node {
    console.log("getEditorComponent")
    return (
      <div>
        {this._showCreateFeatureComponent && <create-feature
          customizeSubmit
          locale={this.locale}
          mapView={this.mapView}
          onDrawComplete={() => { this._showSubmitBtn = true }}
          onEditingAttachment={(evt) => { this._showSubmitBtn = !evt.detail }}
          onProgressStatus={() => {
            setTimeout(() => {
              this._isFeatureCreated = false;
            }, 2000)
          }}
          onSuccess={this._featureCreated.bind(this)}
          ref={el => this._createFeature = el}
          selectedLayerId={this.layer?.id}
          showGuidingMsgWhileDrawing={false}
        />}
      </div>
    )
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
    if (this._createFeature) {
      this._showCreateFeatureComponent = false;
      this.backFromCreateWorkFlow.emit();
    }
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
}
