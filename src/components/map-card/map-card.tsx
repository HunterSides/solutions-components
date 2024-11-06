import { Component, Element, Event, EventEmitter, Host, h, Listen, Prop, State, Watch, Method } from "@stencil/core";
import MapCard_T9n from "../../assets/t9n/map-card/resources.json"
import { loadModules } from "../../utils/loadModules";
import { AppLayout, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, IToolInfo, IToolSizeInfo, theme } from "../../utils/interfaces";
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

  @Prop() appLayout: AppLayout;

  @Prop() appProxies: any;

  @Prop() defaultWebmapId = "";

  @Prop() defaultLayerId: string;

  @Prop() enableHome: boolean;

  @Prop() enableLegend: boolean;

  @Prop() enableFloorFilter: boolean;

  @Prop() enableFullscreen: boolean;

  @Prop() enableShare = false;

  @Prop() enableSingleExpand = true;

  @Prop() enableSearch: boolean;

  @Prop() enableBasemap: boolean;

  @Prop() basemapConfig: IBasemapConfig;

  @Prop() hidden: boolean;

  @Prop() homeZoomIndex = 3;

  @Prop() homeZoomPosition: __esri.UIPosition = "top-left";

  @Prop() homeZoomToolsSize: "s" | "m" | "l" = "m";

  @Prop() locale: string;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop() mapWidgetsIndex = 0;

  @Prop() mapWidgetsPosition: __esri.UIPosition = "top-right";

  @Prop() mapWidgetsSize: "s" | "m" | "l" = "m";

  @Prop() mapView: __esri.MapView;

  @Prop() stackTools = true;

  @Prop() theme: theme;

  @Prop() toolOrder: string[];

  @Prop() shareIncludeEmbed: boolean;

  @Prop() shareIncludeSocial: boolean;

  @Prop() selectedFeaturesIds: number[];

  @Prop() selectedLayer: __esri.FeatureLayer;

  @Prop() zoomToScale: number;

  @Prop() onlyShowUpdatableLayers: boolean;

  @Prop() isMobile: boolean;

  @Prop() mapInfo: IMapInfo;

  @State() _translations: typeof MapCard_T9n;

  @State() _searchConfiguration: ISearchConfiguration;

  @State() _webMapInfo: IMapInfo;

  @State() _showHideOpen = false;

  @State() _toolInfos: IToolInfo[];

  @State() _controlsThatFit: IToolSizeInfo[];

  protected esriConfig: typeof import("esri/config");

  protected Home: typeof import("esri/widgets/Home");

  protected MapView: typeof import("esri/views/MapView");

  protected WebMap: typeof import("esri/WebMap");

  protected _defaultWebmapHonored = false;

  protected _homeWidget: __esri.Home;

  protected _loadedId = "";

  protected _mapDiv: HTMLDivElement;

  protected _mapPicker: HTMLMapPickerElement;

  protected _mapTools: HTMLMapToolsElement;

  protected _moreDropdown: HTMLCalciteDropdownElement;

  protected _mapListExpanded = false;

  protected _filterActive = false;

  protected _definitionExpression: string;

  protected _mapLayerPicker: HTMLMapLayerPickerElement;

  protected _resizeObserver: ResizeObserver;

  protected _shareNode: HTMLInstantAppsSocialShareElement;

  protected _showHideDropdown: HTMLCalciteDropdownElement;

  protected _toolbar: HTMLDivElement;

  protected _timeout: any;

  protected _toolbarSizeInfos: IToolSizeInfo[];

  protected _defaultVisibleToolSizeInfos: IToolSizeInfo[];

  protected _observerSet = false;

  @Watch("locale")
  async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    await this._getTranslations();
  }

  @Watch("selectedLayer")
  async selectedLayerWatchHandler(): Promise<void> {
    await this.selectedLayer?.when(async () => {
      this._definitionExpression = this.selectedLayer.definitionExpression;
    })
  }

  @Watch("_controlsThatFit")
  _controlsThatFitWatchHandler(): void {
    const ids = this._controlsThatFit ? this._controlsThatFit.reduce((prev, cur) => {
      prev.push(cur.id)
      return prev;
    }, []) : [];
    this._toolInfos = this._toolInfos?.map(ti => {
      if (ti && this._controlsThatFit) {
        const id = `solutions-action-${ti.icon}`;
        ti.isOverflow = ids.indexOf(id) < 0;
        return ti;
      }
    })
  }

  @Method()
  async resetFilter(): Promise<void> {
    this._filterActive = false;
  }

  @Method()
  async updateFilterState(
    active: boolean
  ): Promise<void> {
    console.log(`oldthis._definitionExpression !== this.selectedLayer.definitionExpression}`)
    this._filterActive = active;
  }

  @Method()
  async updateLayer(): Promise<void> {
    void this._mapLayerPicker.updateLayer();
  }

  @Event() mapChanged: EventEmitter<IMapChange>;

  @Event() beforeMapChanged: EventEmitter<void>;

  @Event() toggleFilter: EventEmitter<void>;

  @Event() clearSelection: EventEmitter<void>;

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
        <div class={`${mapContainerClass} width-full`}
          ref={(el) => this._toolbar = el}>
        <map-picker
          isMapLayout={false}
          locale={this.locale}
          mapInfos={this.mapInfos}
          ref={(el) => this._mapPicker = el} />

        <div class={`mapView-header display-flex display-none`}>
          <div class={`border-end display-block`} id="solutions-map-layer-picker-container">
            {this.mapView && <map-layer-picker
              appearance="transparent"
              defaultLayerId={this.defaultLayerId}
              display="inline-flex"
              height={50}
              isMobile={this.isMobile}
              locale={this.locale}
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

  async componentDidRender(): Promise<void> {
    document.onclick = (e) => this._handleDocumentClick(e);
  }

  async componentDidLoad(): Promise<void> {
    if (!this.isMobile && !this._observerSet) {
      this._resizeObserver.observe(this._toolbar);
      this._observerSet = true;
    }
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
      this._searchConfiguration = this._webMapInfo.searchConfiguration;

      this.beforeMapChanged.emit();

      await this.mapView.when(() => {
        this.mapView.ui.add(this._mapTools, { position: this.mapWidgetsPosition, index: this.mapWidgetsIndex });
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
      // Map is the same so no need to reload but we need to update for any changes from the config
      this._searchConfiguration = this._webMapInfo.searchConfiguration;
      this.beforeMapChanged.emit();
      this.mapChanged.emit({
        id: id,
        mapView: this.mapView
      });
    }
  }

  protected _handleDocumentClick(
    e: MouseEvent
  ): void {
    const id = (e.target as any)?.id;
    if (id === "solutions-subset-list") {
      this._moreDropdown.open = true;
    } else if (this._showHideOpen && id !== "solutions-subset-list" && id !== "solutions-more" && id !== "chevron-down") {
      if (this._moreDropdown) {
        this._showHideOpen = false;
        this._moreDropdown.open = false;
      }
    }
    // if clicked on map picker then toggle the dropdown
    if ((e.target as any).tagName === 'MAP-PICKER') {
      this._mapListExpanded = !this._mapListExpanded
      void this._mapPicker.toggle(this._mapListExpanded);
    }
    // if clicked on other place then just close the dropdown
    if ((e.target as any).tagName !== 'MAP-PICKER') {
      this._mapListExpanded = false;
      void this._mapPicker.close();
    }
  }

  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof MapCard_T9n;
  }

}
