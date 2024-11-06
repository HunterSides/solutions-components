import { Component, Element, Event, EventEmitter, Host, h, Listen, Prop, State, Watch, Method } from "@stencil/core";
import MapCard_T9n from "../../assets/t9n/map-card/resources.json"
import { loadModules } from "../../utils/loadModules";
import { IMapChange, IMapInfo, IToolSizeInfo } from "../../utils/interfaces";
import { joinAppProxies } from "templates-common-library-esm/functionality/proxy";
import { getLocaleComponentStrings } from "../../utils/locale";
import "@esri/instant-apps-components/dist/components/instant-apps-social-share";

@Component({
  tag: "map-card",
  styleUrl: "map-card.css",
  shadow: false,
})
export class MapCard {

  @Element() el: HTMLMapCardElement;

  @Prop() appProxies: any;

  @Prop() defaultWebmapId = "";

  @Prop() defaultLayerId: string;

  @Prop() hidden: boolean;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop() mapWidgetsIndex = 0;

  @Prop() mapView: __esri.MapView;

  @Prop() selectedFeaturesIds: number[];

  @Prop() selectedLayer: __esri.FeatureLayer;

  @Prop() onlyShowUpdatableLayers: boolean;

  @Prop() mapInfo: IMapInfo;

  @State() _translations: typeof MapCard_T9n;

  @State() _webMapInfo: IMapInfo;

  protected esriConfig: typeof import("esri/config");

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected _defaultWebmapHonored = false;

  protected _loadedId = "";

  protected _mapDiv: HTMLDivElement;

  protected _mapPicker: HTMLMapPickerElement;

  protected _mapListExpanded = false;

  protected _definitionExpression: string;

  protected _mapLayerPicker: HTMLMapLayerPickerElement;

  protected _timeout: any;

  protected _defaultVisibleToolSizeInfos: IToolSizeInfo[];

  @Watch("selectedLayer")
  async selectedLayerWatchHandler(): Promise<void> {
    await this.selectedLayer?.when(async () => {
      this._definitionExpression = this.selectedLayer.definitionExpression;
    })
  }

  @Method()
  async updateLayer(): Promise<void> {
    void this._mapLayerPicker.updateLayer();
  }

  @Event() mapChanged: EventEmitter<IMapChange>;

  @Event() beforeMapChanged: EventEmitter<void>;

  @Listen("mapInfoChange", { target: "window" })
  async mapInfoChange(
    evt: CustomEvent
  ): Promise<void> {
    await this._loadMap(evt.detail);
  }

  @Listen("noLayersFound", { target: "window" })
  noLayersFound(): void {
    this.selectedLayer = undefined;
    this.selectedFeaturesIds = [];
  }

  async componentWillLoad(): Promise<void> {
    await this._getTranslations();
    await this._initModules();
  }

  render() {
    const mapContainerClass = "";
    const mapClass = this.hidden ? "visibility-hidden-1" : "";
    const mapHeightClass = this.mapInfos?.length > 1 ? "map-height" : "height-full";
    const progressClass = "display-none"
    return (
      <Host>
        <div class={`${mapContainerClass} width-full`}>
        <map-picker
          isMapLayout={false}
          mapInfos={this.mapInfos}
          ref={(el) => this._mapPicker = el} />

        <div class={`mapView-header display-flex display-none`}>
          <div class={`border-end display-block`} id="solutions-map-layer-picker-container">
            {this.mapView && <map-layer-picker
              appearance="transparent"
              defaultLayerId={this.defaultLayerId}
              display="inline-flex"
              height={50}
              mapView={this.mapView}
              onlyShowUpdatableLayers={this.onlyShowUpdatableLayers}
              placeholderIcon="layers"
              ref={(el) => this._mapLayerPicker = el}
              scale="l"
              selectedIds={this.selectedLayer ? [this.selectedLayer.id] : []}
              showSingleLayerAsLabel={true}
              showTables={true}
              showTablesDisabled={true}
              type="dropdown"
            />}
          </div>
        </div>
        </div>
        {/* added calcite progress below header actions to match bottom-border with the split/table view */}
        <calcite-progress class={progressClass} value={0} />
        <div class={`${mapHeightClass} ${mapClass}`} ref={(el) => (this._mapDiv = el)} />
      </Host>
    );
  }

  protected async _initModules(): Promise<void> {
    const [WebMap, MapView, Home, esriConfig] = await loadModules([
      "esri/WebMap",
      "esri/views/MapView",
      "esri/widgets/Home",
      "esri/config"
    ]);
    this.WebMap = WebMap;
    this.MapView = MapView;
    this.Home = Home;
    this.esriConfig = esriConfig;
  }

  protected async _loadMap(
    webMapInfo: IMapInfo
  ): Promise<void> {
    // on the first render use the default webmap id if provided otherwise use the first child of the provided mapInfos
    const loadDefaultMap = !this._defaultWebmapHonored && this.defaultWebmapId;
    const defaultMap = this.mapInfos?.filter(i => i.id === this.defaultWebmapId);

    const mapConfigChanged = JSON.stringify(webMapInfo) !== JSON.stringify(this._webMapInfo);

    this._webMapInfo = loadDefaultMap && defaultMap ? defaultMap[0] :
      !webMapInfo?.id && this.mapInfos.length > 0 ? this.mapInfos[0] : webMapInfo;

    const id = this._webMapInfo.id;
    const isDefaultMap = loadDefaultMap && webMapInfo?.id === this.defaultWebmapId;

    if ((this._loadedId !== id && !loadDefaultMap) || isDefaultMap) {
      const webMap = new this.WebMap({
        portalItem: { id }
      });

      if (this.appProxies) {
        await webMap.load();
        await joinAppProxies(webMap, this.esriConfig, this.appProxies);
      }

      this.mapView = new this.MapView({
        container: this._mapDiv,
        map: webMap,
        resizeAlign: "center"
      });

      this._loadedId = id;
      this.beforeMapChanged.emit();

      await this.mapView.when(() => {
        this._defaultWebmapHonored = isDefaultMap ? true : this._defaultWebmapHonored;
        this.mapChanged.emit({
          id: id,
          mapView: this.mapView
        });
      });
    } else if (loadDefaultMap) {
      this._defaultWebmapHonored = true;
      void this._mapPicker.setMapByID(id);
    } else if (mapConfigChanged) {
      this.beforeMapChanged.emit();
      this.mapChanged.emit({
        id: id,
        mapView: this.mapView
      });
    }
  }

  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof MapCard_T9n;
  }
}
