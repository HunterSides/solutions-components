/** @license
 * Copyright 2022 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Component, Element, Event, EventEmitter, Host, h, Listen, Prop, State, Watch, Method } from "@stencil/core";
import MapCard_T9n from "../../assets/t9n/map-card/resources.json"
import { loadModules } from "../../utils/loadModules";
import { AppLayout, IBasemapConfig, IMapChange, IMapInfo, ISearchConfiguration, IToolInfo, IToolSizeInfo, theme } from "../../utils/interfaces";
import { joinAppProxies } from "templates-common-library-esm/functionality/proxy";
import { getLocaleComponentStrings } from "../../utils/locale";
import "@esri/instant-apps-components/dist/components/instant-apps-social-share";

// TODO navigation and accessability isn't right for the map list
//   tab does not go into the list when it's open
//   focus is not set when it opens
// TODO clarify what the List button is supposed to do
// TODO map list button tooltip does not work
// TODO map list should close if the user clicks something else...hope this will be easy when I figure out how to set focus when it opens

@Component({
  tag: "map-card",
  styleUrl: "map-card.css",
  shadow: false,
})
export class MapCard {
  //--------------------------------------------------------------------------
  //
  //  Host element access
  //
  //--------------------------------------------------------------------------

  @Element() el: HTMLMapCardElement;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /**
   * AppLayout: the current app layout
   */
  @Prop() appLayout: AppLayout;

  /**
   * Array of objects containing proxy information for premium platform services.
   */
  @Prop() appProxies: any;

  /**
   * string: Item ID of the web map that should be selected by default when the app loads
   */
  @Prop() defaultWebmapId = "";

  /**
   * string: when provided this layer ID will be used when the app loads
   */
  @Prop() defaultLayerId: string;

  /**
   * boolean: when true the home widget will be available
   */
  @Prop() enableHome: boolean;

  /**
   * boolean: when true the legend widget will be available
   */
  @Prop() enableLegend: boolean;

  /**
   * boolean: when true the floor filter widget will be available
   */
  @Prop() enableFloorFilter: boolean;

  /**
   * boolean: when true the fullscreen widget will be available
   */
  @Prop() enableFullscreen: boolean;

  /**
   * boolean: when true the share widget will be available
   */
  @Prop() enableShare = false;

  /**
   * boolean: when true map tools will be displayed within a single expand/collapse widget
   * when false widgets will be loaded individually into expand widgets
   */
  @Prop() enableSingleExpand = true;

  /**
   * boolean: when true the search widget will be available
   */
  @Prop() enableSearch: boolean;

  /**
   * boolean: when true the basemap widget will be available
   */
  @Prop() enableBasemap: boolean;

  /**
   * IBasemapConfig: List of any basemaps to filter out from the basemap widget
   */
  @Prop() basemapConfig: IBasemapConfig;

  /**
   * boolean: When true the map display will be hidden
   */
  @Prop() hidden: boolean;

  /**
   * number: The placement index of the home and zoom components. This index shows where to place the component relative to other components.
   * For example a value of 0 would place it topmost when position is top-*, leftmost for bottom-left and right most for bottom-right.
   */
  @Prop() homeZoomIndex = 3;

  /**
   * __esri.UIPosition: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-ui-UI.html#UIPosition
   * The position details for the Home and Zoom tools
   */
  @Prop() homeZoomPosition: __esri.UIPosition = "top-left";

  /**
   * "s" | "m" | "l": Used for Zoom and Home tools
   */
  @Prop() homeZoomToolsSize: "s" | "m" | "l" = "m";

  /**
   * string: Locale to use for translation of stings in the UI
   */
  @Prop() locale: string;

  /**
   * IMapInfo[]: array of map infos (name and id)
   */
  @Prop() mapInfos: IMapInfo[] = [];

  /**
   * number: The placement index of the map widgets (legend, basemap, fullscreen etc). This index shows where to place the component relative to other components.
   * For example a value of 0 would place it topmost when position is top-*, leftmost for bottom-left and right most for bottom-right.
   */
  @Prop() mapWidgetsIndex = 0;

  /**
   * __esri.UIPosition: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-ui-UI.html#UIPosition
   * The position details for the Home and Zoom tools
   */
  @Prop() mapWidgetsPosition: __esri.UIPosition = "top-right";

  /**
   * "s" | "m" | "l": Used for optional map tool widget
   */
  @Prop() mapWidgetsSize: "s" | "m" | "l" = "m";

  /**
   * esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
   */
  @Prop() mapView: __esri.MapView;

  /**
   * boolean: When true the map widget tools will have no margin between them.
   * When false the map widget tools will have a margin between them.
   */
  @Prop() stackTools = true;

  /**
   * theme: "light" | "dark" theme to be used
   */
  @Prop() theme: theme;

  /**
   *
   * Valid tools: "legend", "search", "fullscreen", "basemap", "floorfilter"
   */
  @Prop() toolOrder: string[];

  /**
   * boolean: When true the share options will include embed option
   */
  @Prop() shareIncludeEmbed: boolean;

  /**
   * boolean: When true the share options will include social media sharing
   */
  @Prop() shareIncludeSocial: boolean;

  /**
   * number[]: A list of ids that are currently selected
   */
  @Prop() selectedFeaturesIds: number[];

  /**
   * __esri.FeatureLayer: Selected layer
   */
  @Prop() selectedLayer: __esri.FeatureLayer;

  /**
   * number: default scale to zoom to when zooming to a single point feature
   */
  @Prop() zoomToScale: number;

  /**
   * boolean: When true only editable layers that support the update capability will be available
   */
  @Prop() onlyShowUpdatableLayers: boolean;

  /**
   * When true the component will render an optimized view for mobile devices
   */
  @Prop() isMobile: boolean;

  /**
   * IMapInfo: key configuration details about the current map
   */
  @Prop() mapInfo: IMapInfo;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @State() _translations: typeof MapCard_T9n;

  /**
   * ISearchConfiguration: Configuration details for the Search widget
   */
  @State() _searchConfiguration: ISearchConfiguration;

  /**
   * IMapInfo: id and name of the map to display
   */
  @State() _webMapInfo: IMapInfo;

  /**
   * boolean: When true the show/hide fields list is forced open
   */
  @State() _showHideOpen = false;

  /**
   * IToolInfo[]: Key details used for creating the tools
   */
  @State() _toolInfos: IToolInfo[];

  /**
   * IToolSizeInfo[]: The controls that currently fit based on toolbar size
   */
  @State() _controlsThatFit: IToolSizeInfo[];

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * esri/config: https://developers.arcgis.com/javascript/latest/api-reference/esri-config.html
   */
  protected esriConfig: typeof import("esri/config");

  /**
   * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
   */
  protected Home: typeof import("esri/widgets/Home");

  /**
   * esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html
   */
  protected MapView: typeof import("esri/views/MapView");

  /**
   * esri/WebMap: https://developers.arcgis.com/javascript/latest/api-reference/esri-WebMap.html
   */
  protected WebMap: typeof import("esri/WebMap");

  /**
   * boolean: When true the default map provided via url params has been loaded and should no longer override other maps
   */
  protected _defaultWebmapHonored = false;

  /**
   * esri/widgets/Home: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Home.html
   */
  protected _homeWidget: __esri.Home;

  /**
   * string: the id of map currently displayed
   */
  protected _loadedId = "";

  /**
   * HTMLDivElement: the container div for the map
   */
  protected _mapDiv: HTMLDivElement;

  /**
   * HTMLMapPickerElement: map layer picker element
   */
  protected _mapPicker: HTMLMapPickerElement;

  /**
   * HTMLMapToolsElement: the container div for the map tools
   */
  protected _mapTools: HTMLMapToolsElement;

  /**
   * HTMLCalciteDropdownElement: Dropdown the will support overflow tools that won't fit in the current display
   */
  protected _moreDropdown: HTMLCalciteDropdownElement;

  /**
   * boolean: When true the show/hide fields list is forced open
   */
  protected _mapListExpanded = false;

  /**
   * boolean: When true an indicator will be shown on the action
   */
  protected _filterActive = false;

  /**
   * string: The current layers definition expression
   */
  protected _definitionExpression: string;

  /**
   * HTMLMapLayerPickerElement: The Map layer picker refrence element
   */
  protected _mapLayerPicker: HTMLMapLayerPickerElement;

  /**
   * ResizeObserver: The observer that watches for toolbar size changes
   */
  protected _resizeObserver: ResizeObserver;

  /**
   * HTMLInstantAppsSocialShareElement: Element to support app sharing to social media
   */
  protected _shareNode: HTMLInstantAppsSocialShareElement;

  /**
   * HTMLCalciteDropdownElement: Dropdown the will support show/hide of table columns
   */
  protected _showHideDropdown: HTMLCalciteDropdownElement;

  /**
   * HTMLDivElement: The toolbars containing node
   */
  protected _toolbar: HTMLDivElement;

  /**
   * any: Timeout used to limit redundancy for toolbar resizing
   */
  protected _timeout: any;

  /**
   * IToolSizeInfo[]: Id and Width for the current tools
   */
  protected _toolbarSizeInfos: IToolSizeInfo[];

  /**
   * IToolSizeInfo[]: The default list of tool size info for tools that should display outside of the dropdown
   */
  protected _defaultVisibleToolSizeInfos: IToolSizeInfo[];

  /**
   * boolean: When true the observer has been set and we don't need to set it again
   */
  protected _observerSet = false;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /**
   * Fetch translations when the locale is updated
   */
  @Watch("locale")
  async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    await this._getTranslations();
  }

  /**
   * watch for changes in layer view and verify if it has editing enabled
   */
  @Watch("selectedLayer")
  async selectedLayerWatchHandler(): Promise<void> {
    await this.selectedLayer?.when(async () => {
      this._definitionExpression = this.selectedLayer.definitionExpression;
    })
  }

  /**
   * watch for changes to the list of controls that will currently fit in the display
   */
  @Watch("_controlsThatFit")
  _controlsThatFitWatchHandler(): void {
    const ids = this._controlsThatFit ? this._controlsThatFit.reduce((prev, cur) => {
      prev.push(cur.id)
      return prev;
    }, []) : [];
    this._toolInfos = this._toolInfos?.map(ti => {
      if (ti && this._controlsThatFit) {
        const id = this._getId(ti.icon);
        ti.isOverflow = ids.indexOf(id) < 0;
        return ti;
      }
    })
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Reset the filter
   */
  @Method()
  async resetFilter(): Promise<void> {
    this._filterActive = false;
  }

  /**
   * updates the filter
   */
  @Method()
  async updateFilterState(
    active: boolean
  ): Promise<void> {
    console.log(`oldthis._definitionExpression !== this.selectedLayer.definitionExpression}`)
    this._filterActive = active;
  }

  /**
   * updates the layer in map layer picker
   */
  @Method()
  async updateLayer(): Promise<void> {
    void this._mapLayerPicker.updateLayer();
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Emitted when a new map is loaded
   */
  @Event() mapChanged: EventEmitter<IMapChange>;

  /**
   * Emitted before a new map is loaded
   */
  @Event() beforeMapChanged: EventEmitter<void>;

  /**
   * Emitted on demand when filter action is clicked
   */
  @Event() toggleFilter: EventEmitter<void>;

  /**
   * Emitted on demand when clear selection button is clicked
   */
  @Event() clearSelection: EventEmitter<void>;

  /**
   * Listen for changes to map info and load the appropriate map
   */
  @Listen("mapInfoChange", { target: "window" })
  async mapInfoChange(
    evt: CustomEvent
  ): Promise<void> {
    await this._loadMap(evt.detail);
  }

  /**
   * Listen for change when mapview doesn't contain any layer
   */
  @Listen("noLayersFound", { target: "window" })
  noLayersFound(): void {
    this.selectedLayer = undefined;
    this.selectedFeaturesIds = [];
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   */
  async componentWillLoad(): Promise<void> {
    await this._getTranslations();
    await this._initModules();
  }

  /**
   * Renders the component.
   */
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

  /**
   * Called each time after the component is loaded
   */
  async componentDidRender(): Promise<void> {
    document.onclick = (e) => this._handleDocumentClick(e);
  }

  /**
   * Called once after the component is loaded
   */
  async componentDidLoad(): Promise<void> {
    if (!this.isMobile && !this._observerSet) {
      this._resizeObserver.observe(this._toolbar);
      this._observerSet = true;
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   *
   * @protected
   */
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

  /**
   * Load the webmap for the provided webMapInfo
   *
   * @param webMapInfo the webmap id and name to load
   */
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

  /**
   * Close show/hide dropdown when the user clicks outside of it
   */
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

  protected _getId(
    id: string
  ): string {
    return `solutions-action-${id}`;
  }

  /**
 * Fetches the component's translations
 *
 * @returns Promise when complete
 * @protected
 */
  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof MapCard_T9n;
  }

}
