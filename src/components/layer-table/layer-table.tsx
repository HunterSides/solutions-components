/**
 * @license
 * Copyright 2025 Esri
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

import type T9nStrings from './assets/t9n/messages.en.json';
import { loadModules } from '../../utils/loadModules';
import { getFeatureLayerView, getLayerOrTable, goToSelection } from '../../utils/mapViewUtils';
import { queryFeaturesByGlobalID } from '../../utils/queryUtils';
import * as downloadUtils from '../../utils/downloadUtils';
import { AppLayout, EditType, IColumnsInfo, IDeleteIds, IExportInfos, ILayerDef, IMapClick, IMapInfo, IToolInfo, IToolSizeInfo, TooltipPlacement } from '../../utils/interfaces';
import { LayerExpression } from '@arcgis/instant-apps-components';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './layer-table.css';
import type { MapLayerPicker } from '../map-layer-picker/map-layer-picker';
import type { MapPicker } from '../map-picker/map-picker';

declare global {
  interface DeclareElements {
    'layer-table': LayerTable;
  }
}

export class LayerTable extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listenOn<CustomEvent>(window, 'beforeMapInfoChange', this.beforeMapInfoChange, { capture: true });
    this.listenOn<CustomEvent>(window, 'editorInitialized', this.editorInitialized);
    this.listenOn(window, 'closeEdit', this.closeEdit);
    this.listenOn<CustomEvent>(window, 'selectionChanged', this.selectionChanged);
    this.listenOn<CustomEvent>(window, 'beforeLayerSelectionChange', this.beforeLayerSelectionChange);
    this.listenOn<CustomEvent>(window, 'layerSelectionChange', this.layerSelectionChange);
    this.listenOn<CustomEvent>(window, 'editsComplete', this.editsComplete);
    this.listenOn<CustomEvent>(window, 'facilityChanged', this.facilityChanged);
    this.listenOn<CustomEvent>(window, 'levelChanged', this.levelChanged);
    this.listenOn<CustomEvent>(window, 'siteChanged', this.siteChanged);
    this.listenOn(window, 'noLayersFound', this.noLayersFound);
    this.listenOn(window, 'clearSelection', this.clearSelection);
  }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('appLayout')) {
      this.appLayoutWatchHandler();
    }

    if (changes.has('defaultOid')) {
      this.defaultOidWatchHandler();
    }

    if (changes.has('defaultGlobalId')) {
      this.defaultGlobalIdWatchHandler();
    }

    if (changes.has('enableCSV')) {
      this.enableCSVWatchHandler();
    }

    if (changes.has('enableInlineEdit')) {
      this.enableInlineEditWatchHandler();
    }

    if (changes.has('enableShare')) {
      this.enableShareWatchHandler();
    }

    if (changes.has('_controlsThatFit')) {
      this._controlsThatFitWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapHidden')) {
      this.mapHiddenWatchHandler();
    }

    if (changes.has('isMobile')) {
      this.isMobileWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }

    if (changes.has('_layer')) {
      this._layerWatchHandler();
    }

    //if (changes.has('selectedIds') && (this.hasUpdated || this.selectedIds?.length > 0)) {
    if (changes.has('selectedIds') &&
      (this.hasUpdated || JSON.stringify(changes.get("selectedIds")) !== JSON.stringify(this.selectedIds))) {
      this.selectedIdsWatchHandler();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** AppLayout: the current app layout */
  @property() appLayout: AppLayout;

  /** string: Global ID of the feature to select */
  @property() defaultGlobalId: string[] | undefined;

  /** string: when provided this layer ID will be used when the app loads */
  @property() defaultLayerId: string;

  /** number: when provided this will be used to select a feature in the table by default */
  @property() defaultOid: number[] | undefined;

  /** boolean: when true the layer table will auto refresh the data */
  @property() enableAutoRefresh: boolean;

  /** boolean: when true the layer table will support drag/drop of columns to adjust order */
  @property() enableColumnReorder = true;

  /** boolean: when true the export to csv button will be available */
  @property() enableCSV: boolean;

  /** boolean: when true edits can be applied directly within the table */
  @property() enableInlineEdit: boolean;

  /** boolean: when true the share widget will be available */
  @property() enableShare: boolean;

  /**
   * boolean: when true we will honor field order and visibility that may have been defined
   * in the map viewer if no field order is defined in the mapInfo.
   *
   * Field order defined in the mapInfo as would be the case for Instant App configurations
   * will always override this map level setting.
   */
  @property() honorMapFieldSettings: boolean;

  /** When true the component will render an optimized view for mobile devices */
  @property() isMobile: boolean;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** boolean: when true the map is hidden and map specific controls should be hidden */
  @property() mapHidden: boolean;

  /** IMapInfo: key configuration details about the current map */
  @property() mapInfo: IMapInfo;

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** boolean: When true only editable layers that support the update capability will be available */
  @property() onlyShowUpdatableLayers: boolean;

  /** number[]: A list of ids that are currently selected */
  @property() selectedIds: number[] = [];

  /** boolean: When true the share options will include embed option */
  @property() shareIncludeEmbed: boolean;

  /** boolean: When true the share options will include social media sharing */
  @property() shareIncludeSocial: boolean;

  /** boolean: when true the table will be sorted by objectid in descending order by default */
  @property() showNewestFirst: boolean;

  /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
  @property() zoomAndScrollToSelected: boolean;

  /** number: default scale to zoom to when zooming to a single point feature */
  @property() zoomToScale: number;

  /** boolean: create filter modal optional (default true) boolean value to create filter modal in layer table */
  @property() createFilterModal: boolean = true;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** number[]: A list of all IDs for the current layer */
  @state() _allIds: number[] = [];

  /** IToolSizeInfo[]: The controls that currently fit based on toolbar size */
  @state() _controlsThatFit: IToolSizeInfo[];

  /** boolean: When true a loading indicator will be shown beside the button text */
  @state() _csvExporting = false;

  /** boolean: When true a loading indicator will be shown in place of the layer table */
  @state() _fetchingData = false;

  /** boolean: When true an indicator will be shown on the action */
  @state() _filterActive = false;

  /** boolean: When true the filter component will be displayed */
  @state() _filterOpen = false;

  /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @state() _layer: __esri.FeatureLayer | undefined;

  /** boolean: When true the select all will be displayed in an active state */
  @state() _selectAllActive = false;

  /** boolean: When true the show/hide fields list is forced open */
  @state() _showHideOpen = false;

  /** boolean: When true only selected records will be shown in the table */
  @state() _showOnlySelected = false;

  /** IToolInfo[]: Key details used for creating the tools */
  @state() _toolInfos: IToolInfo[];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "layer-table"});

  /** any[] Contains full text search info object */
  @state() _fullTextSearchInfo: any[];

  /** string Placeholder string to show fields included in full text search */
  @state() _searchPlaceHolder: string = '';

  /** number Total number of records currently displayed in the table. This takes into account all active filters. */
  @state() _size: number = 0;

  /** boolean: When true a loading indicator will be shown in place of the layer table */
  @state() _queryingData = false;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** esri/widgets/FeatureTable: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FeatureTable.html */
  protected FeatureTable: typeof import('esri/widgets/FeatureTable');

  /** esri/widgets/FeatureTable/support/TableTemplate: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FeatureTable-support-TableTemplate.html */
  protected TableTemplate: typeof import('esri/widgets/FeatureTable/support/TableTemplate');

  /** IColumnsInfo: Key/value pair with fieldname/(visible in table) */
  protected _columnsInfo: IColumnsInfo;

  /** number: The id of the most recently selected row from the table */
  protected _currentId: number;

  /** boolean: When false alerts will be shown to indicate that the layer must have editing enabled for edit actions */
  protected _editEnabled: boolean;

  /** boolean: When true the default filter provided via url param has been honored and should now be ignored */
  protected _defaultFilterHonored = false;

  /** boolean: When true the default global id provided via url param has been honored and should now be ignored */
  protected _defaultGlobalIdHonored = false;

  /** boolean: When true the default OID provided via url param has been honored and should now be ignored */
  protected _defaultOidHonored = false;

  /** IToolSizeInfo[]: The default list of tool size info for tools that should display outside of the dropdown */
  protected _defaultVisibleToolSizeInfos: IToolSizeInfo[] | undefined;

  /** string: The current layers definition expression */
  protected _definitionExpression: string | nullish;

  protected _deleteDialog: any;

  /** boolean: When false alerts will be shown to indicate that the layer must have delete and editing enabled */
  protected _deleteEnabled: boolean;

  /**
   * esri/widgets/Editor: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html
   * The Editor instance
   */
  protected _editor: __esri.Editor;

  /** HTMLInstantAppsFilterListElement: Component from Instant Apps that supports interacting with the current filter config */
  protected _filterList = createRef<HTMLInstantAppsFilterListElement>();

  /** string: The current floor expression */
  protected _floorExpression: string | undefined;

  /** string: The name of the floor field for the current layer */
  protected _floorField: string | undefined;

  /** string: The name of the floor facility */
  protected _floorFacility: string;

  /** string: The name of the floor level */
  protected _floorLevel: string;

  /** string: The name of the floor site */
  protected _floorSite: string;

  /** LayerExpression[]: All layer expressions from the current filter config for the currently selected layer */
  protected _layerExpressions: LayerExpression[];

  /** boolean: When true the table has been successfully loaded */
  protected _loaded = false;

  /** IHandle: The map click handle */
  protected _mapClickHandle: IHandle;

  /** boolean: When true the observer has been set and we don't need to set it again */
  protected _observerSet = false;

  /** number: The id of the previous current id and is used for multi select */
  protected _previousCurrentId: number;

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** IHandle: The layers refresh handle */
  protected _refreshHandle: IHandle;

  /** ResizeObserver: The observer that watches for toolbar size changes */
  protected _resizeObserver: ResizeObserver;

  /** HTMLCalciteCheckboxElement: Element to force selection of all records */
  protected _selectAllElement: HTMLCalciteCheckboxElement;

  /** boolean: When true the current selection was done via the map and we will ignore shift->Select */
  protected _selectionFromMap = false;

  /** HTMLInstantAppsSocialShareElement: Element to support app sharing to social media */
  protected _shareNode = createRef<HTMLInstantAppsSocialShareElement>();

  /** HTMLCalciteDropdownElement: Dropdown the will support show/hide of table columns */
  protected _showHideDropdown = createRef<HTMLCalciteDropdownElement>();

  /** HTMLCalciteDropdownElement: Dropdown the will support overflow tools that won't fit in the current display */
  protected _moreDropdown = createRef<HTMLCalciteDropdownElement>();

  /** esri/widgets/FeatureTable: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-FeatureTable.html */
  protected _table: __esri.FeatureTable;

  /** HTMLDivElement: Element to hold the FeatureTable */
  protected _tableNode: HTMLDivElement;

  /** any: Timeout used to limit redundancy for toolbar resizing */
  protected _timeout: any;

  /** HTMLDivElement: The toolbars containing node */
  protected _toolbar = createRef<HTMLDivElement>();

  /** IToolSizeInfo[]: Id and Width for the current tools */
  protected _toolbarSizeInfos: IToolSizeInfo[];

  /** string the current search expression */
  protected _searchExpression: string | undefined;

  /** boolean: When true we will not evaluate if the editor has any pending edits */
  protected _skipEditCheck = false;

  /** __esri.Handle: highlight handle for the current feature */
  protected _currentFeatureHighlightHandle: __esri.Handle;

  /** __esri.Handle: highlight handle for the default features */
  protected _defaultFeaturesHandle: __esri.Handle;

  /** __esri.Handle: highlight handle for temporary / hovered feature */
  protected _temporaryFeatureHandle: __esri.Handle;

  /** __esri.Handle: handle for the filter by extent */
  protected _filterByExtentHandle: __esri.Handle | undefined;

  /** number[]: selected features from table */
  protected _tempSelectedIds: number[];

  /** number[]: out of extent oids which are selected but now out of extent */
  protected _outOFExtentOids: number[] = [];

  /** boolean: When true allow table to update the records */
  protected _shouldUpdateTableOnExtentChange: boolean = true;

  /** any: layer view of the selected layer */
  protected _selectedLayerView: any;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Update the url params when the appLayout changes */
  private appLayoutWatchHandler(): void {
    this._updateShareUrl();
  }

  /** Handle url defaults when defaultOid is set */
  private async defaultOidWatchHandler(): Promise<void> {
    await this._handleDefaults();
  }

  /** Handle url defaults when defaultGlobalId is set */
  private async defaultGlobalIdWatchHandler(): Promise<void> {
    await this._handleDefaults();
  }

  /** Reset the toolInfos when export csv is enabled/disabled */
  private enableCSVWatchHandler(): void {
    if (this._toolInfos?.length > 0) {
      this._initToolInfos();
    }
  }

  /** Update the table when enableInlineEdit is enabled/disabled */
  private enableInlineEditWatchHandler(): void {
    if (this._table) {
      this._table.editingEnabled = this._editEnabled && this.enableInlineEdit;
    }
  }

  /** Update the toolbar when the share button is enabled/disabled */
  private enableShareWatchHandler(): void {
    // this should be caught by component did render and is when I test locally
    // however have had reported case where it is not somehow on devext so adding explicit check here
    if (this._toolbar.value) {
      this._updateToolbar();
    }
  }

  /** watch for changes to the list of controls that will currently fit in the display */
  private _controlsThatFitWatchHandler(): void {
    const ids = this._controlsThatFit
      ? this._controlsThatFit.reduce((prev, cur) => {
          prev.push(cur.id);
          return prev;
        }, [] as any[])
      : [];
    this._toolInfos = this._toolInfos?.reduce((prev, cur) => {
      if (cur && this._controlsThatFit) {
        const id = this._getId(cur.icon);
        cur.isOverflow = ids.indexOf(id) < 0;
        prev.push(cur);
      }
      return prev;
    }, [] as any);
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Reset the toolInfos when mapHidden prop changes so we can show/hide any map dependant tool(s) */
  private mapHiddenWatchHandler(): void {
    if (this._toolInfos?.length > 0) {
      this._initToolInfos();
    }
  }

  /** When isMobile is false we need to init the tool infos for the dynamic toolbar */
  private isMobileWatchHandler(): void {
    if (!this._toolInfos && !this.isMobile) {
      this._initToolInfos();
    }
  }

  /** watch for changes in map view and get the first layer */
  private async mapViewWatchHandler(): Promise<void> {
    if (this._mapClickHandle) {
      this._mapClickHandle.remove();
    }
    if (this.mapView) {
      this._floorExpression = undefined;
      this._searchExpression = undefined;
      // highlight group for selections
      (this.mapView as any).highlights = [
        {
          name: 'default',
          color: '#00FFFF',
        },
        {
          name: 'current-selection',
          color: '#ff00ff',
        },
        {
          name: 'temporary',
          color: '#FFFF00',
        },
      ];
      this._updateShareUrl();
      this._mapClickHandle = this.reactiveUtils.on(
        () => this.mapView,
        'click',
        event => {
          void this._mapClicked(event);
        },
      );
    }
  }

  /** watch for changes in layer view and verify if it has editing enabled */
  private async _layerWatchHandler(): Promise<void> {
    this._fetchingData = true;
    await this._layer?.when(async () => {
      this._definitionExpression = this._layer?.definitionExpression;
      this._floorField = this._layer?.floorInfo?.floorField;
      this._updateFloorDefinitionExpression();
      await this._resetTable();
      if (this.createFilterModal) {
        this._initLayerExpressions();
      }
      this._updateShareUrl();
      this._fetchingData = false;
    });
  }

  /** watch for selection changes */
  private async selectedIdsWatchHandler(): Promise<void> {
    this._updateShareUrl();
    this._validateEnabledActions();
    if (this._selectAllActive && this.selectedIds.length !== this._allIds.length) {
      this._selectAllActive = false;
    }
    if (this.selectedIds.length > 0) {
      (this._table as any).rowHighlightIds.removeAll();
      (this._table as any).rowHighlightIds.add(this.selectedIds[0]);
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /** Closes the filter */
  @method()
  async closeFilter(): Promise<void> {
    await this._closeFilter();
  }

  /** Reset the filter */
  @method()
  async filterReset(): Promise<void> {
    if (this._filterByExtentHandle) {
      this._table.filterGeometry = undefined;
      this._filterByExtentHandle.remove();
      this._filterByExtentHandle = undefined;
    }
    await this._handleFilterListReset();
  }

  /** Updates the filter */
  @method()
  async filterUpdate(filterActive: boolean, keepTableUpdatingOnMapExtentChange?: boolean): Promise<void> {
    await this._handleFilterUpdate(filterActive);
    if (keepTableUpdatingOnMapExtentChange) {
      this._shouldUpdateTableOnExtentChange = true;
      this._handleTableOnMapExtent();
    } else if (keepTableUpdatingOnMapExtentChange === false) {
      this._table.filterGeometry = undefined;
      this._filterByExtentHandle?.remove();
      this._filterByExtentHandle = undefined;
      // update all the ids when filter is unchecked or toggled off
      await this._updateAllIds();
    }
  }

  /** Validate if the table should update */
  @method()
  async validateTableUpdate(shouldUpdateTableOnExtentChange: boolean): Promise<void> {
    this._shouldUpdateTableOnExtentChange = shouldUpdateTableOnExtentChange;
  }

  /** Validate if the editor has any pending edits */
  @method()
  async validateActiveEdits(): Promise<boolean> {
    return this._validateActiveEdits([], this.selectedIds);
  }

  /** refresh the feature table */
  @method()
  async refresh(): Promise<void> {
    if (this._table) {
      await this._refresh();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when a layer is selected */
  featureSelectionChange = createEvent<number[]>();

  /** Emitted on demand when filter action is clicked */
  toggleFilter = createEvent();

  /** Emitted on demand when when the delete dialog should be shown */
  showDelete = createEvent<IDeleteIds>();

  /** Listen for changes to map info and load the appropriate map */
  private async beforeMapInfoChange(evt: CustomEvent): Promise<void> {
    const mapPicker: MapPicker['el'] = evt.detail.ref;
    const mapInfo: IMapInfo = evt.detail.mapInfo;
    const hasPendingEdits = this._hasPendingEdits();
    if (hasPendingEdits) {
      evt.preventDefault();
      const editsDiscarded = await this._validateActiveEdits([], this.selectedIds);
      await mapPicker.setMapByID(editsDiscarded ? mapInfo.id : evt.detail.currentId, !editsDiscarded);
    }
  }

  /**
   * Get the Editor instance after it's been initialized
   *
   * @param evt CustomEvent that contains the editor instance
   * @returns a promise when the operation has completed
   */
  private async editorInitialized(evt: CustomEvent): Promise<void> {
    this._shouldUpdateTableOnExtentChange = false;
    this._editor = evt.detail;
  }

  /**
   * Respond to and close the edit record display
   *
   * @returns a promise when the operation has completed
   */
  private async closeEdit(): Promise<void> {
    this._shouldUpdateTableOnExtentChange = true;
    if (this._filterByExtentHandle) {
      this._handleTableOnMapExtent();
    }
  }

  /**
   * Scroll and zoom to the selected feature from the Features widget.
   *
   * @param evt CustomEvent the graphic for the current selection
   */
  private async selectionChanged(evt: CustomEvent): Promise<void> {
    const g: __esri.Graphic = evt.detail.selectedFeature[0];
    const oid = Number(g.getObjectId());
    //Highlight the current selected feature in the table using rowHighlightIds
    const table = this._table as any;
    if (table.rowHighlightIds.length) {
      table.rowHighlightIds.removeAll();
    }
    table.rowHighlightIds.add(oid);
    this._highlightFeatures(oid);
    if (this.zoomAndScrollToSelected) {
      const i: number = this._table.viewModel.getObjectIdIndex(oid);
      this._table.scrollToIndex(i);
      const layer = g.layer;
      const layerViews = this.mapView.allLayerViews.toArray();
      let layerView: __esri.FeatureLayerView;
      layerViews.some(async lv => {
        if (lv.layer.title === layer?.title && lv.layer.type === 'feature') {
          layerView = lv as __esri.FeatureLayerView;
          await goToSelection([oid], layerView, this.mapView, true, undefined, this.zoomToScale);
          return true;
        } else {
          return false;
        }
      });
    }
  }

  /**
   * Handles before layer selection change
   *
   * @param evt CustomEvent the id for the current layer
   */
  private async beforeLayerSelectionChange(evt: CustomEvent): Promise<void> {
    const hasPendingEdits = this._hasPendingEdits();
    if (hasPendingEdits) {
      evt.preventDefault();
      const mapLayerPicker: MapLayerPicker['el'] = evt.detail.ref;
      const editsDiscarded = await this._validateActiveEdits([], this.selectedIds);
      return evt.detail.selectedIds
        ? await mapLayerPicker.setLayerByIds(editsDiscarded ? evt.detail.newIds : evt.detail.currentIds, true)
        : await mapLayerPicker.setLayerById(editsDiscarded ? evt.detail.newId : evt.detail.currentId, true);
    }
  }

  /**
   * Handles layer selection change to show new table
   *
   * @param evt CustomEvent the id for the current layer
   */
  private async layerSelectionChange(evt: CustomEvent): Promise<void> {
    await this._layerSelectionChanged(evt);
  }

  /** Refresh the table when edits are completed */
  private async editsComplete(evt: CustomEvent): Promise<void> {
    const editType: EditType = evt.detail;
    if (editType === 'delete' || editType === 'add') {
      this._allIds = await this.queryAllIds();
    }
    await this._refresh();
  }

  /** Refresh the table when floor filter facility is changed */
  private async facilityChanged(evt: CustomEvent): Promise<void> {
    this._floorFacility = evt.detail;
    this._updateFloorDefinitionExpression();
  }

  /** Refresh the table when floor filter level is changed */
  private async levelChanged(evt: CustomEvent): Promise<void> {
    this._floorLevel = evt.detail;
    this._updateFloorDefinitionExpression();
  }

  /** Refresh the table when floor filter site is changed */
  private async siteChanged(evt: CustomEvent): Promise<void> {
    this._floorSite = evt.detail;
    this._updateFloorDefinitionExpression();
  }

  /** Refresh the table when */
  private async noLayersFound(): Promise<void> {
    this._layer = undefined;
    this._allIds = [];
    this._clearSelection();
  }

  /** Clears the selection from table */
  private async clearSelection(): Promise<void> {
    const editsDiscarded = await this._validateActiveEdits([], this.selectedIds);
    if (editsDiscarded) {
      this._clearSelection();
    }
  }

  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
    await this._initModules();
    this._initToolInfos();
    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(() => this._onResize());
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    const tableNodeClass = this._fetchingData ? 'display-none' : '';
    const loadingClass = this._fetchingData ? '' : 'display-none';
    const scrimClass = this._queryingData ? '' : 'display-none';
    const total = this._size.toString();
    const selected = this.selectedIds.length.toString();
    const tableHeightClass = this.isMobile ? 'height-full' : 'height-full-adjusted';
    const showSearch = this._canShowFullTextSearch();
    this._validateActiveActions();
    return (
      <div>
        <calcite-scrim class={scrimClass} loading={this._queryingData} />
        <calcite-shell>
          {this._getTableControlRow('header')}
          <div class={`width-full ${tableHeightClass}`}>
            <calcite-panel class="height-full width-full">
              {showSearch && (
                <div class={'search-container border-bottom'}>
                  <calcite-input
                    class={'search'}
                    clearable
                    icon="search"
                    oncalciteInputChange={evt => void this._searchTextChanged(evt)}
                    placeholder={this._searchPlaceHolder}
                    title={this._searchPlaceHolder}
                    type="search"
                  />
                </div>
              )}

              <calcite-loader class={loadingClass} label={this._translations.fetchingData || ""} scale="l" />
              <div class={tableNodeClass} ref={this.onTableNodeCreate} />
            </calcite-panel>
          </div>
          {!this.isMobile ? (
            <div class="bottom-left text-color height-19" id="solutions-selected-count-div">
              {(this._translations.recordsSelected || "").replace('{{total}}', total).replace('{{selected}}', selected)}
            </div>
          ) : undefined}
        </calcite-shell>
        {this.createFilterModal && this._filterModal()}
      </div>
    );
  }

  /** Called once after the component is loaded */
  loaded(): void {
    if (!this.isMobile && !this._observerSet && this._toolbar.value) {
      this._resizeObserver.observe(this._toolbar.value);
      this._observerSet = true;
    }
  }

  /** Called after the component is rendered */
  override updated(): void {
    // need to be called after each render to get the clicked mouseEvent
    document.onclick = e => this._handleDocumentClick(e);
    this._updateToolbar();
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
   * @protected
   */
  protected async _initModules(): Promise<void> {
    const [FeatureTable, reactiveUtils, TableTemplate] = await loadModules([
      'esri/widgets/FeatureTable',
      'esri/core/reactiveUtils',
      'esri/widgets/FeatureTable/support/TableTemplate',
    ]);
    this.FeatureTable = FeatureTable;
    this.reactiveUtils = reactiveUtils;
    this.TableTemplate = TableTemplate;
  }

  /**
   * Search using the fullTextSearch on layer and filter the table
   *
   * @param event The input change event
   */
  protected async _searchTextChanged(event: any): Promise<void> {
    this._fullTextSearchInfo.forEach(searchInfo => {
      searchInfo.searchTerm = event.target.value;
    });
    void this._searchFullText();
  }

  /** Search using the fullTextSearch on layer and filter the table */
  protected async _searchFullText(): Promise<void> {
    let selectedIds: any[] = [];
    let showSelected = false;
    if (this._showOnlySelected) {
      selectedIds = this._tempSelectedIds;
      showSelected = true;
    } else {
      const editsDiscarded = await this._validateActiveEdits([], this.selectedIds);
      if (editsDiscarded) {
        this._clearSelection();
        this._tempSelectedIds = [];
      } else {
        return;
      }
    }
    //always clear previous search definition
    if (this._searchExpression) {
      this._clearSearchDefinitionExpression();
    }
    let searchedIds: any[] = [];
    if (this._fullTextSearchInfo?.length && this._fullTextSearchInfo[0].searchTerm) {
      const searchQueryParams: any = this._layer?.createQuery();
      (searchQueryParams as any).fullText = this._fullTextSearchInfo;
      searchedIds = this._layer ? await this._layer.queryObjectIds(searchQueryParams) : [];
      if (showSelected && selectedIds?.length) {
        searchedIds = searchedIds.filter(id => selectedIds.includes(id));
      }
      await this._updateSearchDefinitionExpression(searchedIds?.length ? searchedIds : [-1]);
    }
    // highlight the feature only when selected feature is present in applied filter
    if (showSelected && searchedIds?.length) {
      this._showOnlySelected = true;
      this._table.highlightIds.addMany(searchedIds.reverse());
    }
    //Added timeout and table.refresh() to avoid the issue in which we see empty table records after searching in combination to filter/reset filter
    await new Promise(resolve => setTimeout(resolve, 800));
    await this._updateAllIds();
  }

  /** Clears the applied search expression on the layer */
  protected _clearSearchDefinitionExpression(): void {
    const defExp = this._layer?.definitionExpression;
    //remove previous search expression first
    if (this._searchExpression && defExp && defExp?.indexOf(this._searchExpression) > -1 && this._layer) {
      // eslint-disable-next-line unicorn/prefer-ternary
      if (defExp?.indexOf(' AND (' + this._searchExpression) > -1) {
        this._layer.definitionExpression = defExp.replace(` AND (${this._searchExpression})`, '');
      } else {
        this._layer.definitionExpression = defExp.replace(this._searchExpression, '');
      }
    }
    this._searchExpression = undefined;
  }

  /**
   * Update the search expression in layer
   *
   * @param searchedIds Array of objectIds satisfying the full search text
   */
  protected async _updateSearchDefinitionExpression(searchedIds: number[]): Promise<void> {
    const defExp = this._layer?.definitionExpression;
    if (this._layer) {
      if (searchedIds?.length && defExp) {
        const searchExp = `objectId in(${searchedIds})`;
        this._layer.definitionExpression =
          this._searchExpression &&defExp?.indexOf(this._searchExpression) > -1 ?
            defExp.replace(this._searchExpression, searchExp) : defExp ? `${defExp} AND (${searchExp})` : searchExp;
        this._searchExpression = searchExp;
      } else {
        this._clearSearchDefinitionExpression();
      }
    }
  }

  /** Validates if full text search is enabled and and indexes for fullTextSearch available on the layer */
  protected _canShowFullTextSearch(): boolean {
    return (this._layer as any)?.capabilities?.query?.supportsFullTextSearch &&
      (this._layer as any).indexes.items.filter((i: any) => i.indexType == 'FullText').length > 0;
  }

  /** Create list of full text search info */
  protected _getFullTextSearchInfo(): void {
    this._fullTextSearchInfo = [];
    //combine all the fullText index
    if ((this._layer as any)?.capabilities?.query?.supportsFullTextSearch) {
      const fullTextIndexes = (this._layer as any).indexes?.filter((i: any) => i.indexType == 'FullText');
      if (fullTextIndexes?.length) {
        //create the search placeholder text
        const onFields: any[] = [];
        fullTextIndexes.forEach((index: any) => {
          onFields.push(...index.fields.split(','));
        });
        //get field alias for fields
        const fieldAlias: string[] = [];
        onFields.forEach(fieldName => {
          //We splitting the fields array so we get leading/trailing spaces, hence trim the fieldName
          const fieldInfo = this._layer?.getField(fieldName.trim());
          if (fieldInfo?.alias) {
            fieldAlias.push(fieldInfo.alias);
          }
        });
        this._searchPlaceHolder = (this._translations.searchPlaceholder || "").replace('{{fields}}', fieldAlias.join(', '));
        this._fullTextSearchInfo.push({
          onFields: ['*'],
          searchTerm: '',
          searchType: 'prefix',
        });
      }
    }
  }

  /** Update the toolbar when its size changes */
  protected _onResize(): void {
    this._updateToolbar();
  }

  /**
   * Gets a row of controls that can be used for various interactions with the table
   *
   * @param slot string optional slot to display the control within
   * @returns The dom node that contains the controls
   */
  protected _getTableControlRow(slot?: string): JsxNode {
    const id = 'more-table-options';
    return (
      <div class={`display-flex height-51-px border-bottom`} ref={this._toolbar} slot={slot}>
        {this._getActionBar()}
        {!this.isMobile ? this._getDropdown(id) : undefined}
        {this.enableShare && !this.isMobile ? this._getShare('share') : undefined}
      </div>
    );
  }

  /**
   * Gets a row of controls that can be used for various interactions with the table
   *
   * @param slot string optional slot to display the control within
   * @returns The dom node that contains the controls
   */
  protected _getActionBar(): JsxNode {
    const containerClass = this.isMobile ? 'width-full' : '';
    const mobileClass = this.isMobile ? 'border-top' : '';
    return (
      <calcite-action-bar
        class={containerClass}
        expandDisabled={true}
        expanded={true}
        id={this._getId('bar')}
        layout="horizontal"
      >
        <div
          class={`border-end ${containerClass} ${mobileClass}`}
          id="solutions-map-layer-picker-container"
        >
          <map-layer-picker
            appearance="transparent"
            defaultLayerId={this.defaultLayerId}
            display="inline-flex"
            height={50}
            isMobile={this.isMobile}
            locale={this.locale}
            mapView={this.mapView}
            onlyShowUpdatableLayers={this.onlyShowUpdatableLayers}
            placeholderIcon="layers"
            scale="l"
            selectedIds={this._layer ? [this._layer?.id] : []}
            showSingleLayerAsLabel={true}
            showTables={true}
            type="dropdown"
          />
        </div>
        {!this.isMobile ? this._getActions() : undefined}
      </calcite-action-bar>
    );
  }

  /**
   * Get the actions that are used for various interactions with the table
   *
   * @returns VNode[] the action nodes
   */
  protected _getActions(): JsxNode {
    const actions = this._getActionItems();
    return actions?.reduce((prev, cur) => {
      if (cur && !cur.isOverflow) {
        prev.push(
          cur.isDanger ? (
            this._getDangerAction(cur.icon, cur.label, cur.func, cur.disabled)
          ) : cur.isSublist && this._table?.columns?.length > 0 ? (
            <calcite-dropdown
              closeOnSelectDisabled={true}
              id={this._getId(cur.icon)}
              oncalciteDropdownBeforeClose={() => this._forceShowHide()}
              ref={this._showHideDropdown}
            >
              {this._getAction(
                  cur.active,
                  this._showHideOpen ? 'chevron-down' : cur.icon,
                  cur.indicator,
                  cur.label,
                  cur.func,
                  cur.disabled,
                  cur.loading ? true : false,
                  'trigger'
                )}
              {this._showHideOpen ? this._getFieldlist() : undefined}
            </calcite-dropdown>
          ) : (
            this._getAction(
              cur.active,
              cur.icon,
              cur.indicator,
              cur.label,
              cur.func,
              cur.disabled,
              cur.loading ? true : false
            )
          ),
        );
      }
      return prev;
    }, [] as any[]);
  }

  /**
   * Get the list of fields as dropdown items and store the current selected state so
   * we can show/hide the appropriate fields
   *
   * @returns Node with the fields as dropdown items
   */
  private _getFieldlist(): JsxNode {
    return this._columnsInfo ? (
      <calcite-dropdown-group selectionMode="multiple">
        {Object.keys(this._columnsInfo).map(k => {
          const selected = this._columnsInfo[k];
          return (
            <calcite-dropdown-item
              id={`layer-table-${k.toLowerCase().replaceAll(' ', '')}`}
              label={k}
              onClick={e => {
                const target = e.target as HTMLCalciteDropdownItemElement;
                this._columnsInfo[target.label] = !target.selected;
                if (target.selected) {
                  this._table.hideColumn(target.label);
                } else {
                  this._table.showColumn(target.label);
                }
              }}
              selected={selected}
            >
              {k}
            </calcite-dropdown-item>
          );
        })}
      </calcite-dropdown-group>
    ) : undefined;
  }

  /** Update actions enabled prop based on number of selected indexes */
  private _validateEnabledActions(): void {
    const featuresSelected = this._featuresSelected();
    const showMultipleEdits = this.selectedIds.length > 1 && this._layer?.capabilities?.operations?.supportsUpdate;
    const selectionDependant = ['zoom-to-object', 'pencil', 'trash', 'erase', 'selected-items-filter'];
    this._toolInfos?.forEach(ti => {
      if (ti && selectionDependant.indexOf(ti.icon) > -1) {
        // disable the pencil icon if multiple features are not selected
        // For other icons disable them if any feature is not selected
        ti.disabled = ti.icon === 'pencil' ? !showMultipleEdits : !featuresSelected;
      }
    });
  }

  /** Update actions active prop based on a stored value */
  private _validateActiveActions(): void {
    const activeDependant = ['filter', 'list-check-all', 'selected-items-filter'];
    this._toolInfos?.forEach(ti => {
      if (ti && activeDependant.indexOf(ti.icon) > -1) {
        if (ti.icon === 'filter') {
          ti.indicator = this._filterActive;
        }
        if (ti.icon === 'list-check-all') {
          ti.active = this._selectAllActive;
        }
        if (ti.icon === 'selected-items-filter') {
          ti.active = this._showOnlySelected;
          ti.label = this._showOnlySelected ? (this._translations.showAll || "") : (this._translations.showSelected || "");
        }
      }
    });
  }

 /**
   * Get the full list of toolInfos.
   * Order is important. They should be listed in the order they should display in the UI from
   * Left to Right for the action bar and Top to Bottom for the dropdown.
   */
 protected _initToolInfos(): void {
  const featuresSelected = this._featuresSelected();
  // hide multiple edits for R03
  const showMultipleEdits = this.selectedIds.length > 1 && this._layer?.capabilities?.operations?.supportsUpdate && false;
  const showZoom = !this.mapHidden && !this._layer?.isTable;
  const featuresEmpty = this._featuresEmpty();
  const showFilterIcon = !this._layer?.isTable || this._hasFilterExpressions();
  if (this._translations) {
    const toolInfos:IToolInfo[] = [];

    if (showZoom) {
      toolInfos.push({
        active: false,
        icon: 'zoom-to-object',
        indicator: false,
        label: this._translations.zoom || "",
        func: () => this._zoom(),
        disabled: !featuresSelected,
        isOverflow: false,
      });
    }

    if (showFilterIcon) {
      toolInfos.push({
        active: false,
        icon: 'filter',
        indicator: false,
        label: this._translations.filters || "",
        func: () => (this.createFilterModal ? this._toggleFilter() : this.toggleFilter.emit()),
        disabled: false,
        isOverflow: false,
      });
    }

    if (showMultipleEdits) {
      toolInfos.push({
        active: false,
        icon: 'pencil',
        indicator: false,
        label: this._translations.editMultiple || "",
        func: () => alert(this._translations.editMultiple),
        disabled: !showMultipleEdits,
        isOverflow: false,
      });
    }

    if (this._deleteEnabled) {
      toolInfos.push({
        active: false,
        icon: 'trash',
        indicator: false,
        label: this._translations.delete || "",
        func: () => this._showDelete(),
        disabled: !featuresSelected,
        isDanger: true,
        isOverflow: false,
      });
    }

    toolInfos.push({
      active: false,
      icon: 'erase',
      indicator: false,
      label: this._translations.clearSelection || "",
      func: () => void this.clearSelection(),
      disabled: !featuresSelected,
      isOverflow: false,
    });
    toolInfos.push({
      active: false,
      icon: 'selected-items-filter',
      indicator: false,
      label: (this._showOnlySelected ? this._translations.showAll : this._translations.showSelected) || "",
      func: () => this._toggleShowSelected(),
      disabled: !featuresSelected,
      isOverflow: false,
    });
    toolInfos.push({
      active: false,
      icon: 'list-check-all',
      indicator: false,
      func: async () => await this._selectAll(),
      label: this._translations.selectAll || "",
      disabled: featuresEmpty,
      isOverflow: false,
    });
    toolInfos.push({
      active: false,
      icon: 'compare',
      indicator: false,
      func: async () => await this._switchSelected(),
      label: this._translations.switchSelected || "",
      disabled: featuresEmpty,
      isOverflow: false,
    });
    toolInfos.push({
      active: false,
      icon: 'refresh',
      indicator: false,
      func: () => this._refresh(),
      label: this._translations.refresh || "",
      disabled: false,
      isOverflow: false,
    });

    if (this.enableCSV) {
      toolInfos.push({
        active: false,
        icon: 'export',
        indicator: false,
        func: () => void this._exportToCSV(),
        label: this._translations.exportCSV || "",
        loading: this._csvExporting,
        disabled: featuresEmpty,
        isOverflow: false,
      });
    }

    toolInfos.push({
      active: false,
      icon: this._showHideOpen ? 'chevron-down' : 'chevron-right',
      indicator: false,
      func: () => this._toggleShowHide(),
      label: this._translations.showHideColumns || "",
      disabled: false,
      isOverflow: false,
      isSublist: true,
    });

    this._toolInfos = toolInfos;
    this._defaultVisibleToolSizeInfos = undefined;
  }
}

  /**
   * Applies a definition expression when floor field and level are available
   *
   * @returns boolean
   */
  protected _updateFloorDefinitionExpression(): void {
    if (this._floorField && this._floorLevel) {
      const floorExp = `${this._floorField} = '${this._floorLevel}'`;
      const defExp = this._layer?.definitionExpression;
      if (this._layer) {
      this._layer.definitionExpression =
        defExp && this._floorExpression && defExp?.indexOf(this._floorExpression) > -1 ?
          defExp.replace(this._floorExpression, floorExp) : defExp ? `${defExp} AND (${floorExp})` : floorExp;
      }
      this._floorExpression = floorExp;
    }
  }

  /**
   * Returns true when one ore more features are selected
   *
   * @returns boolean
   */
  protected _featuresSelected(): boolean {
    return this.selectedIds.length > 0;
  }

  /**
   * Return true when we have no features
   *
   * @returns boolean
   */
  protected _featuresEmpty(): boolean {
    return this._allIds.length === 0;
  }

  /**
   * Return true when we have at least 1 layer expression for the current layer
   *
   * @returns boolean
   */
  protected _hasFilterExpressions(): boolean {
    let layerExpressions = [];
    const id = this._layer?.id;
    if (this.mapInfo?.filterConfig?.layerExpressions && id !== undefined) {
      layerExpressions = this.mapInfo.filterConfig.layerExpressions.filter(exp => exp.id === id);
    }
    return layerExpressions.length > 0;
  }

  /** Add/Remove tools from the action bar and dropdown based on available size */
  protected _updateToolbar(): void {
    if (this._timeout) {
      clearTimeout(this._timeout);
    }

    if (!this.isMobile && this._toolbar.value && this._toolInfos) {
      this._timeout = setTimeout(() => {
        clearTimeout(this._timeout);

        this._setToolbarSizeInfos();

        const toolbarWidth = this._toolbar.value?.offsetWidth;
        let controlsWidth = this._toolbarSizeInfos.reduce((prev, cur) => {
          prev += cur.width;
          return prev;
        }, 0);

        const skipControls = ['solutions-more', 'solutions-map-layer-picker-container', 'map-picker', 'solutions-action-share'];
        if (toolbarWidth !== undefined && controlsWidth > toolbarWidth) {
          if (this._toolbarSizeInfos.length > 0) {
            const controlsThatFit = [...this._toolbarSizeInfos]
              .reverse()
              .reduce((prev, cur) => {
                if (skipControls.indexOf(cur.id) < 0) {
                  if (controlsWidth > toolbarWidth) {
                    controlsWidth -= cur.width;
                  } else {
                    prev.push(cur);
                  }
                }
                return prev;
              }, [] as any[])
              .reverse();

            this._setControlsThatFit(controlsThatFit, skipControls);
          }
        } else {
          if (this._defaultVisibleToolSizeInfos) {
            const currentTools = this._toolbarSizeInfos.reduce((prev, cur) => {
              prev.push(cur.id);
              return prev;
            }, [] as any[]);

            let forceFinish = false;
            const controlsThatFit = [...this._defaultVisibleToolSizeInfos].reduce((prev, cur) => {
              if (!forceFinish && skipControls.indexOf(cur.id) < 0 &&
                (currentTools.indexOf(cur.id) > -1 || (toolbarWidth !== undefined && controlsWidth + cur.width <= toolbarWidth))) {
                if (currentTools.indexOf(cur.id) < 0) {
                  controlsWidth += cur.width;
                }
                prev.push(cur);
              } else if (skipControls.indexOf(cur.id) < 0 &&
                toolbarWidth !== undefined && controlsWidth + cur.width > toolbarWidth) {
                // exit the first time we evalute this as true...otherwise it will add the next control that will fit
                // and not preserve the overall order of controls
                forceFinish = true;
              }
              return prev;
            }, [] as any[]);

            this._setControlsThatFit(controlsThatFit, skipControls);
          }
        }
      }, 100);
    }
  }

  /**
   * Validate if controls that fit the current display has changed or
   * is different from what is currently displayed
   */
  private _setControlsThatFit(controlsThatFit: IToolSizeInfo[], skipControls: string[]): void {
    let update = JSON.stringify(controlsThatFit) !== JSON.stringify(this._controlsThatFit);
    const actionbar = document.getElementById('solutions-action-bar');
    actionbar?.childNodes?.forEach((n: any) => {
      if (n.nodeType !== 1) {
        return;
      }
      if (n.id && skipControls.indexOf(n.id) < 0 && !update) {
        update = this._controlsThatFit.map(c => {
          return c.id
      }).indexOf(n.id) < 0;
      }
    });
    if (update) {
      this._controlsThatFit = [...controlsThatFit];
    }
  }

  /** Get the id and size for the toolbars current items */
  protected _setToolbarSizeInfos(): void {
    let hasWidth = false;
    this._toolbarSizeInfos = [];
    this._toolbar.value?.childNodes.forEach((c: any) => {
      // added this to avoid non-element nodes
      if (c.nodeType !== 1) {
        return;
      }
      // handle the action bar
      if (c.id === 'solutions-action-bar') {
        c.childNodes.forEach((actionbarChild: any) => {
          if (actionbarChild.id && actionbarChild.offsetWidth > 0) {
            this._toolbarSizeInfos.push({
              id: actionbarChild.id,
              width: actionbarChild.offsetWidth,
            });
          }
          if (!hasWidth) {
            hasWidth = actionbarChild.offsetWidth > 0;
          }
        });
      } else if (!c.referenceElement && c.id) {
        // skip tooltips
        this._toolbarSizeInfos.push({
          id: c.id,
          width: c.offsetWidth,
        });
        if (!hasWidth) {
          hasWidth = c.offsetWidth > 0;
        }
      }
    });
    if (hasWidth && !this._defaultVisibleToolSizeInfos) {
      this._defaultVisibleToolSizeInfos = [...this._toolbarSizeInfos];
    }
  }

  /**
   * Get a list of toolInfos that should display outside of the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should not display in the overflow dropdown
   */
  protected _getActionItems(): IToolInfo[] {
    return this._toolInfos?.filter(toolInfo => toolInfo && !toolInfo.isOverflow) || [];
  }

  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @param id string the id for the dropdown and its tooltip
   * @returns VNode the dropdown node
   */
  protected _getDropdown(id: string): JsxNode {
    const dropdownItems = this._getDropdownItems();
    return dropdownItems.length > 0 ? (
      <calcite-dropdown
        closeOnSelectDisabled={true}
        disabled={this._layer === undefined}
        id="solutions-more"
        oncalciteDropdownBeforeClose={() => this._forceShowHide()}
        ref={this._moreDropdown}
      >
        <calcite-action
          appearance="solid"
          id={id}
          label=""
          onClick={() => this._closeShowHide()}
          slot="trigger"
          text=""
        >
          <calcite-button
            appearance="transparent"
            iconEnd="chevron-down"
            kind="neutral"
          >
            {this._translations.more}
          </calcite-button>
        </calcite-action>
        <calcite-dropdown-group selectionMode="none">
          {dropdownItems.reduce((prev, cur: IToolInfo) => {
            prev.push(
              <calcite-dropdown-group
                class={`${cur.disabled ? 'disabled' : ''} ${cur.icon === 'trash' ? 'delete-red' : ''}`}
                selectionMode={'none'}
              >
                <calcite-dropdown-item
                  disabled={cur.loading}
                  iconStart={cur.isSublist && this._showHideOpen ? 'chevron-down' : cur.loading ? '' : cur.icon}
                  id={`layer-table-${cur.icon}`}
                  onClick={cur.func}
                >
                  {cur.loading ? (
                    <div class={'display-flex'}>
                      <calcite-loader
                        inline={true}
                        label={cur.label}
                        scale="m"
                      />
                      {cur.label}
                    </div>
                  ) : (
                    cur.label
                  )}
                </calcite-dropdown-item>
              </calcite-dropdown-group>
            );
            return prev;
          }, [] as JsxNode[])}
        </calcite-dropdown-group>
        {this._showHideOpen ? this._getFieldlist() : undefined}
      </calcite-dropdown>
    ) : undefined;
  }

  /**
   * Get a list of toolInfos that should display in the dropdown
   *
   * @returns IToolInfo[] the list of toolInfos that should display in the dropdown
   */
  protected _getDropdownItems(): IToolInfo[] {
    return this._toolInfos?.filter(toolInfo => toolInfo && toolInfo.isOverflow);
  }

  /**
   * Get an action and tooltip
   *
   * @param icon string the name of the icon to display, will also be used as the id
   * @param label string the text to display and label the action
   * @param func any the function to execute
   * @param disabled boolean when true the user will not be able to interact with the action
   * @returns VNode The node representing the DOM element that will contain the action
   */
  protected _getAction(
    active: boolean,
    icon: string,
    indicator: boolean,
    label: string,
    func: any,
    disabled: boolean,
    loading: boolean,
    slot?: string
  ): JsxNode {
    const _disabled = this._layer === undefined ? true : disabled;
    return (
      <div class={'display-flex'} id={this._getId(icon)} slot={slot}>
        <calcite-action
          active={active}
          appearance="solid"
          disabled={_disabled}
          icon={icon}
          id={`layer-table-${icon}`}
          indicator={indicator}
          label={label}
          loading={loading}
          onClick={func}
          text={label}
          textEnabled={true}
        />
        {this._getToolTip('bottom', icon, label)}
      </div>
    );
  }

  /**
   * Show the delete dialog
   *
   * @param
   */
  protected _showDelete(): void {
    this.showDelete.emit({
      ids: this._getIds(),
    });
  }

  /**
   * Get an action and tooltip for share
   *
   * @param icon string the name of the icon to display, will also be used in its id
   * @returns VNode The node representing the DOM element that will contain the action
   */
  protected _getShare(icon: string): JsxNode {
    return (
      <div class="share-action" id={this._getId(icon)}>
        {/* <instant-apps-social-share
          autoUpdateShareUrl={false}
          class="instant-app-share"
          embed={this.shareIncludeEmbed}
          flipRtl={true}
          popoverButtonIconScale="s"
          ref={this._shareNode}
          scale="m"
          shareButtonColor="neutral"
          shareButtonType="action"
          socialMedia={this.shareIncludeSocial}
          view={this.mapView}
        /> */}
        {this._getToolTip('bottom', icon, this._translations.share || "")}
      </div>
    );
  }

  /** Called each time the values that are used for custom url params change */
  private _updateShareUrl(): void {
    const url = this._shareNode.value?.shareUrl;
    if (!url) {
      return;
    }
    const urlObj = new URL(url);

    //set the additional search params
    if (this.mapInfo?.id) {
      urlObj.searchParams.set('webmap', this.mapInfo.id);
    } else {
      urlObj.searchParams.delete('webmap');
    }

    if (this._layer?.id) {
      urlObj.searchParams.set('layer', this._layer.id);
    } else {
      urlObj.searchParams.delete('layer');
    }

    if (this.selectedIds?.length > 0) {
      urlObj.searchParams.set('oid', this.selectedIds.join(','));
    } else {
      urlObj.searchParams.delete('oid');
    }

    urlObj.searchParams.set('applayout', this.appLayout);

    if (this._shareNode.value) {
      this._shareNode.value.shareUrl = urlObj.href;
    }
  }

  /**
   * Get a tooltip
   *
   * @param label string accessible name for the component
   * @param placement string where the tooltip should display
   * @param referenceElement string the element the tooltip will be associated with
   * @param text string the text to display in the tooltip
   * @returns VNode The tooltip node
   */
  protected _getToolTip(
    placement: TooltipPlacement,
    referenceElement: string,
    text: string
  ): JsxNode {
    return document.getElementById(referenceElement) ? (
      <calcite-tooltip
        placement={placement}
        referenceElement={referenceElement}
      >
        <span>{text}</span>
      </calcite-tooltip>
    ) : undefined;
  }

  /**
   * Get an id with a prefix to the user supplied value
   *
   * @param id the unique value for the id
   * @returns the new id with the prefix value
   */
  protected _getId(id: string): string {
    return `solutions-action-${id}`;
  }

  /**
   * Get an action with danger color icon and text
   *
   * @param icon string the name of the icon to display, will also be used as the id
   * @param label string the text to display and label the action
   * @param func any the function to execute
   * @param disabled boolean when true the user will not be able to interact with the action
   * @returns VNode The node representing the DOM element that will contain the action
   */
  private _getDangerAction(
    icon: string,
    label: string,
    func: any,
    disabled: boolean
  ): JsxNode {
    const _disabled = this._layer === undefined ? true : disabled;
    return (
      <div class="display-flex" id={this._getId(icon)}>
        {
          <calcite-action
            appearance="solid"
            disabled={_disabled}
            id={icon}
            onClick={func}
            text=""
          >
            <calcite-button
              appearance="transparent"
              iconStart={icon}
              kind="danger"
            >
              {label}
            </calcite-button>
          </calcite-action>
        }
        {this._getToolTip('bottom', icon, label)}
      </div>
    );
  }

  /**
   * Return all currently selected IDs from the table
   *
   * @returns number[] the selected ids
   */
  protected _getIds(): number[] {
    return this._table?.highlightIds?.map(id => parseInt(id.toString(), 10)).toArray();
  }

  /**
   * Store a reference to the table node after it's first created
   * and initializes the FeatureTable
   *
   * @param node HTMLDivElement The node representing the DOM element that will contain the widget.
   */
  private onTableNodeCreate(node: HTMLDivElement) {
    this._tableNode = node;
  }

  /**
   * Initialize the FeatureTable
   *
   * @param node HTMLDivElement The node representing the DOM element that will contain the widget.
   */
  protected async _getTable(
    node: HTMLDivElement,
    columnTemplates?: __esri.FieldColumnTemplate[]
  ): Promise<void> {
    if (this._layer) {
      await this._layer.when(() => {
        this._table = new this.FeatureTable({
          autoRefreshEnabled: this.enableAutoRefresh,
          layer: this._layer,
          view: this.mapView,
          columnReorderingEnabled: this.enableColumnReorder,
          editingEnabled: this._editEnabled && this.enableInlineEdit,
          highlightEnabled: false,
          multiSortEnabled: false,
          attachmentsEnabled: true,
          visibleElements: {
            columnDescriptions: false,
            header: false,
            menu: false,
            progress: false,
          },
          tableTemplate: {
            columnTemplates,
          },
          container: node,
        } as __esri.FeatureTableProperties);
      });

      await this._table.when(() => {
        this._table.viewModel.addHandles(
          this._table.highlightIds.on('change', evt => {
            void this._handleOnChange(evt);
          }));
        this._table.viewModel.addHandles(
          this._table.on('cell-pointerover', this.tempHighlightOnHover.bind(this))
        );
        this._table.viewModel.addHandles(
          this._table.on('cell-pointerout', this._removeTempHighlight.bind(this))
        );
        this.listenOn(this._tableNode, 'mouseleave', this._removeTempHighlight);

        //Add handle to watch size of the table and update the state to reflect the total count
        this._table.viewModel.addHandles(
          this.reactiveUtils.watch(
            () => (this._table as any).size,
            size => {
              this._size = size;
            },
          ));
      });
    }
  }

  protected async _handleOnChange(evt: any): Promise<void> {
    const handleOnChange = await this._validateActiveEdits([...evt.added], [...evt.removed]);

    if (!handleOnChange) {
      return;
    }

    const ids = [...this._getIds()];
    this.selectedIds = ids.reverse();
    this._tempSelectedIds = [...this.selectedIds];
    this._finishOnChange();
    this._selectionFromMap = false;
    this._highlightFeatures(this.selectedIds[0]);
  }

  /**
   * Validate if the editor has any pending edits
   *
   * @param added ids added as a result of selection change
   * @param removed ids removed as a result of selection change
   * @returns a promise with a boolean value that represents if selection change should be handled normally
   */
  protected async _validateActiveEdits(added: number[], removed: number[]): Promise<boolean> {
    let handleOnChange = true;
    if (this._editor && !this._skipEditCheck) {
      const hasPendingEdits = this._hasPendingEdits();
      if (hasPendingEdits) {
        let continueEditing = false;
        try {
          this._editor.viewModel.activeWorkflow && await this._editor.viewModel.activeWorkflow.cancel({
            force: false,
          });
        } catch (error: any) {
          continueEditing = error?.name === 'workflow:cancel-denied';
        }
        if (continueEditing) {
          handleOnChange = false;
          this._skipEditCheck = true;
          if (added.length > 0) {
            this._table.highlightIds.removeMany(added);
          } else if (removed.length > 0) {
            this._table.highlightIds.addMany(removed);
          }
        }
      }
    } else {
      handleOnChange = !this._skipEditCheck;
      this._skipEditCheck = false;
    }
    this._shouldUpdateTableOnExtentChange = handleOnChange;
    return handleOnChange;
  }

  /** Check if the editor has any pending edits */
  protected _hasPendingEdits(): boolean {
    const vmHasEdits = (this._editor?.viewModel as any)?.hasPendingEdits;
    const awHasEdits = (this._editor?.activeWorkflow as any)?.activeWorkflow?.hasPendingEdits;
    return vmHasEdits || awHasEdits;
  }

  /** Handle any updates after a selection change has occured and emit the results */
  protected _finishOnChange(): void {
    if (this._showOnlySelected) {
      if (this._featuresSelected()) {
        this._table.filterBySelectionEnabled = true;
      } else {
        this._toggleShowSelected();
      }
    }
    this.featureSelectionChange.emit(this.selectedIds);
  }

  /**
   * Highlight feature when hovered over table row
   *
   * @param e The Feature table pointer over event
   */
  protected tempHighlightOnHover(e: __esri.FeatureTableCellPointeroverEvent): void {
    this._removeTempHighlight();
    if (this._selectedLayerView) {
      const temporaryFeature = e.feature;
      this._temporaryFeatureHandle = this._selectedLayerView?.highlight([temporaryFeature], { name: 'temporary' });
    }
  }

  /** Clears the temporary highlight */
  protected _removeTempHighlight(): void {
    if (this._temporaryFeatureHandle) {
      this._temporaryFeatureHandle.remove();
    }
  }

  /**
   * Highlights the current and secondary features on map
   *
   * @param currentFeatureId selected current feature id
   */
  protected _highlightFeatures(currentFeatureId: number): void {
    this._clearHighlights();
    if (this._selectedLayerView) {
      this._currentFeatureHighlightHandle = this._selectedLayerView?.highlight([currentFeatureId], { name: 'current-selection' });
      if (this.selectedIds.length > 1) {
        const secondaryFeatures = this.selectedIds.filter(id => id !== currentFeatureId);
        this._defaultFeaturesHandle = this._selectedLayerView?.highlight(secondaryFeatures, { name: 'default' });
      }
    }
  }

  /** Clears the highlights */
  protected _clearHighlights(): void {
    this._removeTempHighlight();
    if (this._currentFeatureHighlightHandle) {
      this._currentFeatureHighlightHandle.remove();
    }
    if (this._defaultFeaturesHandle) {
      this._defaultFeaturesHandle.remove();
    }
  }

  /** Reset the tables column templates when we get new column config */
  protected _resetColumnTemplates(): void {
    if (this._layer) {
      const columnTemplates = this._getColumnTemplates(this._layer?.id, this._layer?.fields);
      if (columnTemplates?.length === 0) {
        this._tableNode?.classList.add('display-none');
      } else {
        this._tableNode?.classList.remove('display-none');
      }
      const tableColumnTemplates = this._table?.tableTemplate?.columnTemplates;
      const hasChange =
        (tableColumnTemplates && columnTemplates && tableColumnTemplates.length !== columnTemplates.length) ||
        columnTemplates?.some((ct, i) => {
          if (tableColumnTemplates && tableColumnTemplates[i]) {
            return JSON.stringify(tableColumnTemplates[i]) !== JSON.stringify(ct);
          } else {
            return false;
          }
        });
      if (this._table && columnTemplates && (hasChange || !this._columnsInfo)) {
        this._table.tableTemplate = new this.TableTemplate({
          columnTemplates,
        });
        const fieldNames = columnTemplates.map(f => f.fieldName);
        this._initColumnsInfo(fieldNames);
      }
    }
  }

  /** Reset basic table props */
  protected async _resetTable(): Promise<void> {
    this._loaded = false;
    this._clearSelection();
    this._allIds = await this.queryAllIds();

    if (!this._table && this._layer) {
      const columnTemplates = this._getColumnTemplates(this._layer.id, this._layer?.fields);
      await this._getTable(this._tableNode, columnTemplates);
    } else {
      this._table.view = this.mapView;
      this._table.layer = this._layer;
    }

    await this._initLayerRefresh();
    this._checkEditEnabled();
    this._table.editingEnabled = this._editEnabled && this.enableInlineEdit;
    await this._table.when();

    // This is a workaround.
    // In some cases the first time the app is loaded this._table.state === "loaded" is not being hit.
    // When this issue occurs we will wait for 1 second and attempt to finish the loading process
    setTimeout(() => {
      if (!this._loaded) {
        void this.finishLoading();
      }
    }, 1000);

    await this.reactiveUtils
      .once(() => this._table.state === 'loaded')
      .then(async () => {
        await this.finishLoading();
      });
  }

  /** Finish the table loading tasks */
  protected async finishLoading(): Promise<void> {
    try {
      this._loaded = true;
      this._table.highlightIds.removeAll();
      (this._table as any).objectIds.removeAll();
      this._resetColumnTemplates();
      this._showOnlySelected = false;
      await this._handleDefaults();
      await this._sortTable();
      this._initToolInfos();
      this._controlsThatFitWatchHandler();
      this._updateToolbar();
      // TODO do not understand why this is lost when we reset the table...for now just add back
      // maybe safer way for temp workaround would be to check/stroe the classlist when the table is created
      const tableNodeClasses = ["esri-feature-table", "esri-widget"];
      tableNodeClasses.forEach(c => {
        if (!this._tableNode.classList.contains(c)) {
          this._tableNode.classList.add(c);
        }
      });
    } catch (e) {
      console.log(e);
    }
  }

  /** Update the current IDs when that layers data is modified */
  protected async _initLayerRefresh(): Promise<void> {
    if (this._refreshHandle) {
      this._refreshHandle.remove();
    }
    if (this._layer) {
      this._refreshHandle = this._layer.on("refresh", (evt: any) => {
        if (evt.dataChanged) {
          void this._updateAllIds();
        }
      });
    }
  }

  /** Reset _allIds when the layers data has changed and refresh the selection ids and table */
  protected async _updateAllIds(): Promise<void> {
    const allIds = await this.queryAllIds();
    const selectedIds = this.selectedIds.filter(id => this._allIds.indexOf(id) > -1);
    if (JSON.stringify(allIds) !== JSON.stringify(this._allIds) ||
      JSON.stringify(this.selectedIds) !== JSON.stringify(selectedIds)) {
      this._allIds = allIds;
      this.selectedIds = selectedIds;
      await this._refresh();
    }
  }

  /** Handle default OID or GlobalID from url parameters */
  protected async _handleDefaults(): Promise<void> {
    if (!this._defaultOidHonored && this.defaultOid && this.defaultOid?.length > 0 && this.defaultOid[0] > -1 && this._table) {
      await this._selectDefaultFeature(this.defaultOid);
      this._defaultOidHonored = true;
      this.defaultOid = undefined;
      this._showOnlySelected = false;
      this._toggleShowSelected();
    }

    if (!this._defaultGlobalIdHonored && this.defaultGlobalId && this.defaultGlobalId?.length > 0 && this._table && this._layer) {
      const features = await queryFeaturesByGlobalID(this.defaultGlobalId, this._layer);
      const oids = features?.length > 0 ? features.map(f => Number(f.getObjectId())) : undefined;
      if (oids) {
        await this._selectDefaultFeature(oids);
      }
      this._defaultGlobalIdHonored = true;
      this.defaultGlobalId = undefined;
      this._showOnlySelected = false;
      this._toggleShowSelected();
    }
  }

  /**
   * Store the column names and current hidden status to support show/hide of columns
   *
   * @param fieldNames optional list of names from new config options
   */
  protected _initColumnsInfo(fieldNames?: string[]): void {
    // this._table.columns is not reflecting correct list when new
    // tableTemplate.columnTemplates have been defined on an existing FeatureTable
    // TODO review for better solution post 2024 R01 release
    const columnsInfo = this._table?.columns.reduce((prev, cur: any) => {
      if (!fieldNames || fieldNames?.indexOf(cur.name) > -1) {
        prev[cur.name] = !cur.hidden;
      }
      return prev;
    }, {} as any);

    const oldColumnNames = this._table?.columns.map((c: any) => c.name);
    const newColumnNames = fieldNames ? fieldNames.filter(n => oldColumnNames.indexOf(n) < 0) : [];
    newColumnNames.forEach(c => {
      columnsInfo[c] = true;
    });

    this._columnsInfo = fieldNames
      ? fieldNames.reduce((prev, cur) => {
          prev[cur] = columnsInfo[cur];
          return prev;
        }, {} as any)
      : columnsInfo;
  }

  /** Select the feature that was specified via url params */
  protected async _selectDefaultFeature(oids: number[]): Promise<void> {
    if (oids.length > 0) {
      this._table.highlightIds.addMany(oids);
      // This is messed up and only make this worse
      //const i = this._table.viewModel.getObjectIdIndex(oids[0]);
      //this._table.viewModel.scrollToIndex(i);
    }
  }

  /** Verify edit capabilities of the layer */
  protected _checkEditEnabled(): void {
    this._editEnabled = this._layer?.editingEnabled && this._layer?.capabilities?.operations.supportsUpdate ? true : false;
    this._deleteEnabled = this._layer?.editingEnabled && this._layer?.capabilities?.operations.supportsDelete ? true : false;
  }

  /** Sort the table with the configured field and the sort order */
  protected async _sortTable(): Promise<void> {
    //By default sort the table using objectIdField and in descending order
    let sortField = this._layer?.objectIdField;
    let sortOrder: 'asc' | 'desc' = 'desc';
    let configuredLayer;
    const optionLayers = this.mapInfo?.layerOptions?.layers;
    const id = this._layer?.id;
    //get the sortField and sortOrder from the configuration
    if (optionLayers && optionLayers.length > 0 && id !== undefined) {
      configuredLayer = optionLayers.filter(layer => layer.id === id);
      if (configuredLayer && configuredLayer.length > 0) {
        configuredLayer = configuredLayer[0];
        //if sort field is defined and sortField is available in the fields then use it
        if (configuredLayer.sortField && configuredLayer.fields?.includes(configuredLayer.sortField)) {
          sortField = configuredLayer.sortField;
        }
        //use sort order if configured
        sortOrder = configuredLayer?.sortOrder ? configuredLayer.sortOrder : 'desc';
      }
    }
    if (this._table && this._layer) {
      await this._table.when();
      await this._layer.when(() => {
        if (sortField) {
          this._table.sortColumn(sortField, sortOrder);
        }
      });
    }
  }

  /** Open show/hide dropdown */
  protected _forceShowHide(): void {
    if (this._showHideDropdown.value) {
      this._showHideDropdown.value.open = this._showHideOpen;
    }
    if (this._moreDropdown.value) {
      this._moreDropdown.value.open = this._showHideOpen;
    }
  }

  /** Toggle show/hide dropdown */
  protected _toggleShowHide(): void {
    this._showHideOpen = !this._showHideOpen;
  }

  /** Open show/hide dropdown */
  protected _closeShowHide(): void {
    this._showHideOpen = false;
  }

  /**
   * Close show/hide dropdown when the user clicks outside of it
   *
   * @param e clicked event from mouse
   * @protected
   */
  protected _handleDocumentClick(e: MouseEvent): void {
    const id = (e.target as any)?.id;
    if (id.startsWith('layer-table-') && this._moreDropdown.value) {
      this._moreDropdown.value.open = true;
    } else if (this._showHideOpen && Object.keys(this._columnsInfo).indexOf(id) < 0 && id !== 'chevron-right') {
      this._closeShowHide();
      if (this._moreDropdown.value) {
        this._moreDropdown.value.open = false;
      }
      if (this._showHideDropdown.value) {
        this._showHideDropdown.value.open = false;
      }
    }
  }

  /**
   * Show filter component in modal
   *
   * @returns node to interact with any configured filters for the current layer
   * @protected
   */
  protected _filterModal(): JsxNode {
    return (
      <calcite-dialog
        class="filter-content-space"
        heading={this._translations?.filter?.replace('{{title}}', this._layer?.title || "")}
        id="solutions-filter-dialog"
        kind="brand"
        modal={true}
        oncalciteDialogClose={() => void this._closeFilter()}
        open={this._filterOpen}
        widthScale="s"
      >
        {/* <instant-apps-filter-list
          autoUpdateUrl={false}
          closeBtn={true}
          closeBtnOnClick={() => void this._closeFilter()}
          comboboxOverlayPositioning="fixed"
          layerExpressions={this._layerExpressions}
          onfilterListReset={() => void this._handleFilterListReset()}
          onfilterUpdate={() => this._filterList?.value?.filterCount &&
            void this._handleFilterUpdate(this._filterList?.value?.filterCount > 0)}
          ref={this._filterList}
          view={this.mapView}
          zoomBtn={false}
        /> */}
      </calcite-dialog>
    );
  }

  /**
   * Reset the filter active prop
   *
   * @protected
   */
  protected async _handleFilterListReset(): Promise<void> {
    this._filterActive = false;
    this._updateShareUrl();
    await this._searchFullText();
  }

  /**
   * Check if the layers definitionExpression has been modified
   *
   * @protected
   */
  protected async _handleFilterUpdate(active: boolean): Promise<void> {
    if (this._floorExpression && this._layer) {
      const defExp = this._layer.definitionExpression;
      const regEx = new RegExp(`${this._floorField} = ['].+[']`, 'gm');
      this._layer.definitionExpression =
        defExp && this._floorField && defExp.indexOf(`${this._floorField} = '`) > -1
          ? defExp.replace(regEx, this._floorExpression)
          : defExp
            ? `${defExp} AND (${this._floorExpression})`
            : this._floorExpression;
    }

    this._filterActive = active;

    this._updateShareUrl();
    await this._searchFullText();
  }

  /** Update the table when extent is changed */
  protected _handleTableOnMapExtent(): void {
    if (this._table) {
      this._filterByExtentHandle = this.reactiveUtils.when(
        () => this.mapView.stationary,
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        async () => {
          if (this._shouldUpdateTableOnExtentChange) {
            //Added timeout while updating table records to avoid the issue in which we see empty table records
            // when extent is changed
            await new Promise(resolve => setTimeout(resolve, 800));
            this._table.filterGeometry = this.mapView.extent;
            const query = {
              geometry: this.mapView.extent,
            };
            const objectIdsInExtent = this._layer && await this._layer.queryObjectIds(query);
            // remove the highlight of features which are not in the map extent
            const outOids = this.selectedIds.filter(id => !objectIdsInExtent?.includes(id));
            const restoreOids = this._outOFExtentOids.filter(id => objectIdsInExtent?.includes(id));
            if (outOids.length > 0) {
              if (this._table && (this._table?.viewModel as any)?.attachmentsViewOptions?.objectId) {
                this._table.viewModel.hideAttachmentsView();
              }
              this._table.highlightIds.removeMany(outOids);
              this._outOFExtentOids = [...this._outOFExtentOids, ...outOids];
            }
            if (restoreOids.length > 0) {
              // Merge this two array and then highlight the feature to maintain the current feature selection
              // while restoring highlighted features
              this.selectedIds = [...new Set([...this.selectedIds, ...restoreOids])];
              this._table.highlightIds.removeAll();
              this._table.highlightIds.addMany(this.selectedIds.reverse());
              this._outOFExtentOids = this._outOFExtentOids.filter(oid => !restoreOids.includes(oid));
            }
          }
          this._allIds = await this.queryAllIds();
        },
        {
          initial: true,
        },
      );
    }
  }

  /**
   * Close the filter modal
   *
   * @protected
   */
  protected async _closeFilter(): Promise<void> {
    if (this._filterOpen) {
      // reset allIds
      this._allIds = await this.queryAllIds();
      this._filterOpen = false;
    }
  }

  /**
   * Query the layer for applied filter
   *
   * @returns Promise with the featureSet from the layer that match the provided ids
   */
  protected async queryAllIds(): Promise<number[]> {
    if (this._layer) {
      const query: any = this._layer.createQuery();
      query.geometry = this._filterByExtentHandle ? this.mapView.extent : null;
      query.where = this._layer.definitionExpression || '1=1';
      return await this._layer.queryObjectIds(query);
    } else {
      return [];
    }
  }

  /**
   * Handle map click events to keep table and map click selection in sync
   *
   * @param evt IMapClick map click event details
   * @protected
   */
  protected async _mapClicked(evt: IMapClick): Promise<void> {
    const opts = {
      include: this._layer,
    };
    const hitTestResult = await this.mapView.hitTest(evt.screenPoint, opts);
    if (hitTestResult.results.length > 0) {
      hitTestResult.results.forEach((result: any) => {
        const id = Number((result.graphic as __esri.Graphic).getObjectId());
        const index = this._table.highlightIds.indexOf(id);
        if (index < 0) {
          this._selectionFromMap = true;
          this._table.highlightIds.add(id);
        }
      });
      if (this._showOnlySelected) {
        this._table.filterBySelectionEnabled = true;
      }
    } else {
      await this.clearSelection();
    }
  }

  /**
   * Select or deselect all rows
   *
   * @protected
   */
  protected async _selectAll(): Promise<void> {
    const ids = this._allIds;
    const addedIds = ids.filter(id => this.selectedIds.indexOf(id) < 0);
    const editsDiscarded = await this._validateActiveEdits(addedIds, this.selectedIds);
    if (editsDiscarded) {
      this._table.highlightIds.removeAll();
      this._table.highlightIds.addMany(ids);
      this.selectedIds = ids;
      this._finishOnChange();
      this._selectAllActive = true;
    } else {
      this._skipEditCheck = false;
    }
  }

  /**
   * Toggle the show only selected flag
   *  When showOnly is true only the selected features will be shown in the table
   *
   * @protected
   */
  protected _toggleShowSelected(): void {
    this._showOnlySelected = !this._showOnlySelected;
    this._table.filterBySelectionEnabled = this._showOnlySelected;
  }

  /**
   * Clears the selected indexes
   *
   * @protected
   */
  protected _clearSelection(): void {
    this.selectedIds = [];
    this._outOFExtentOids = [];
    if (this._table && (this._table?.viewModel as any)?.attachmentsViewOptions?.objectId) {
      this._table.viewModel.hideAttachmentsView();
    }
    this._table?.highlightIds.removeAll();
    this._clearHighlights();
    (this._table as any)?.rowHighlightIds.removeAll();
    this._finishOnChange();
  }

  /**
   * When true the filter modal will be displayed
   *
   * @protected
   */
  protected _toggleFilter(): void {
    this._filterOpen = !this._filterOpen;
  }

  /**
   * Store any filters for the current layer.
   * Should only occur on layer change
   *
   * @protected
   */
  protected _initLayerExpressions(): void {
    const layerExpressions = this.mapInfo?.filterConfig?.layerExpressions;
    this._layerExpressions = layerExpressions ? layerExpressions.filter(exp => exp.id === this._layer?.id) : [];
    if (this._filterList.value) {
      this._filterList.value.layerExpressions = this._layerExpressions;
      this._filterActive =
        this._layerExpressions.filter(lyrExp => {
          return lyrExp.expressions.filter(exp => exp.active).length > 0;
        }).length > 0;
    }
  }

  /**
   * Select all rows that are not currently selectd
   *
   * @protected
   */
  protected async _switchSelected(): Promise<void> {
    const currentIndexes = [...this.selectedIds];
    const ids = this._allIds
      .reduce((prev, _cur) => {
        if (currentIndexes.indexOf(_cur) < 0) {
          prev.push(_cur);
        }
        return prev;
      }, [] as any [])
      .sort((a, b) => a - b);
    const editsDiscarded = await this._validateActiveEdits(ids, currentIndexes);
    if (editsDiscarded) {
      this._table.highlightIds.removeAll();
      this._table.highlightIds.addMany(ids);
      this.selectedIds = ids;
      this._finishOnChange();
    } else {
      this._skipEditCheck = false;
    }
  }

  /**
   * Export all selected rows as CSV
   *
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  protected async _exportToCSV(): Promise<void> {
    const exportInfos: IExportInfos = {};
    const ids = this._getIds();
    if (this._layer && this._layer.title) {
      exportInfos[this._layer.id] = {
        selectionSetNames: [this._layer.title],
        ids,
        layer: this._layer,
      };
    }
    const fields = this._table.columns.toArray().reduce((prev, cur) => {
      if (!(cur as any).hidden) {
        const name = (cur as any)?.name || (cur as any)?.fieldName;
        if (name) {
          prev.push(name.toLocaleLowerCase());
        }
      }
      return prev;
    }, [] as string []);

    this._updateToolInfoLoading('export', true);
    this._csvExporting = true;

    await downloadUtils.downloadCSV(
      this.mapView.map,
      exportInfos,
      false, // formatUsingLayerPopup
      false, // removeDuplicates
      true, // addColumnTitle
      fields,
      true,
      true,
    );

    this._updateToolInfoLoading('export', false);
    this._csvExporting = false;
  }

  /**
   * Set the loading prop in the stored toolInfos
   *
   * @protected
   */
  protected _updateToolInfoLoading(name: string, isLoading: boolean): void {
    this._toolInfos.some(tool => {
      if (tool?.icon === name) {
        tool.loading = isLoading;
        return true;
      } else {
        return false;
      }
    });
  }

  /**
   * Refreshes the table and maintains the current scroll position
   *
   * @protected
   */
  protected async _refresh(): Promise<void> {
    const editsDiscarded = await this._validateActiveEdits([], this.selectedIds);
    if (editsDiscarded) {
      await this._table?.refresh();
      this._allIds = await this.queryAllIds();
      this.featureSelectionChange.emit(this.selectedIds);
    }
  }

  /**
   * Zoom to all selected features
   *
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  protected async _zoom(): Promise<void> {
    if (this._layer) {
      await goToSelection(
        this.selectedIds,
        this._selectedLayerView,
        this.mapView,
        true,
        undefined,
        this.zoomToScale
      );
    }
  }

  /**
   * Handles layer selection change to show new table
   *
   * @param evt CustomEvent the id for the current layer
   * @returns a promise that will resolve when the operation is complete
   * @protected
   */
  protected async _layerSelectionChanged(evt: CustomEvent): Promise<void> {
    const id: string = evt.detail[0];
    if (id !== this._layer?.id || this._featuresEmpty()) {
      this._fetchingData = true;
      const layer = await getLayerOrTable(this.mapView, id);
      layer &&
        (await layer.when(async () => {
          this._selectedLayerView = !layer.isTable ? await getFeatureLayerView(this.mapView, layer.id) : null;
          if (this._table && (this._table?.viewModel as any)?.attachmentsViewOptions?.objectId) {
            this._table.viewModel.hideAttachmentsView();
          }
          this._shouldUpdateTableOnExtentChange = true;
          this._layer = layer;
          this._getFullTextSearchInfo();
        }));
    }
    this._fetchingData = false;
  }

  /**
   * Get any column templates for the current map
   *
   * @param id item ID of the current map
   * @returns a list of column templates if they exist
   * @protected
   */
  protected _getColumnTemplates(
    id: string,
    fieldInfos: __esri.Field[]
  ): __esri.FieldColumnTemplate[] {
    let layerOption: ILayerDef | undefined;
    this.mapInfo?.layerOptions?.layers.some(l => {
      if (l.id === id) {
        layerOption = l;
        return true;
      } else {
        return false;
      }
    });
    const attributeTableTemplateElements = (this._layer as any)?.attributeTableTemplate?.elements;
    let mapFieldOrder = [];
    if (attributeTableTemplateElements?.length > 0 && this.honorMapFieldSettings) {
      mapFieldOrder = attributeTableTemplateElements.map((e: any) => e.fieldName);
    }

    const fieldOrder =
      layerOption?.fields && layerOption?.fieldOrder
        ? layerOption.fieldOrder.filter(f => layerOption?.fields && layerOption.fields.indexOf(f) > -1)
        : mapFieldOrder.length > 0
          ? mapFieldOrder
          : undefined;

    let columnTemplates;
    if (fieldInfos) {
      columnTemplates = fieldInfos.reduce((prev, cur) => {
        const template = {
          type: 'field',
          fieldName: cur.name,
          label: cur.alias,
          menuConfig: this._getMenuConfig(cur.name),
        } as __esri.FieldColumnTemplate;
        if (layerOption && layerOption?.fields) {
          if (layerOption.fields.indexOf(cur.name) > -1) {
            prev.push(template);
          }
        } else {
          if (mapFieldOrder.length > 0) {
            if (mapFieldOrder.indexOf(cur.name) > -1) {
              prev.push(template);
            }
          } else {
            prev.push(template);
          }
        }
        return prev;
      }, [] as __esri.FieldColumnTemplate[]);
    }

    if (columnTemplates) {
    return fieldOrder ? columnTemplates?.sort(this._sortFields.bind(this, fieldOrder)) : columnTemplates;
    } else {
      return [];
    }
  }

  private _sortFields(sorter: string[], a: __esri.FieldColumnTemplate, b: __esri.FieldColumnTemplate): number {
    return sorter?.indexOf(a.fieldName) - sorter.indexOf(b.fieldName);
  }

  /**
   * Get the menu config that adds the ability to hide the current column
   *
   * @protected
   */
  protected _getMenuConfig(name: string): any {
    return {
      items: [
        {
          label: this._translations.hideField,
          icon: 'view-hide',
          autoCloseMenu: true,
          clickFunction: () => {
            this._handleHideClick(name);
          },
        },
      ],
    };
  }

  /**
   * Hide the table column for the provided name
   *
   * @protected
   */
  protected _handleHideClick(name: string): void {
    this._columnsInfo[name] = false;
    this._table.hideColumn(name);
    if (this._table.tableTemplate) {
      this._table.tableTemplate.columnTemplates.forEach((columnTemplate: any) => {
        if (columnTemplate.fieldName === name) {
          columnTemplate.visible = false;
        }
      });
    }
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof LayerTable_T9n;
  // }
}
