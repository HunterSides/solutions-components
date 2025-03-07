// TODO: [MIGRATION] manually remove this Stencil import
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
import { getLayerOrTable, getMapLayerHash, getMapTableHash } from '../../utils/mapViewUtils';
import s from '../../utils/publicNotificationStore';
import { IBeforeLayerSelectionChange, ILayerAndTableIds, ILayerHashInfo, IMapItemHash } from '../../utils/interfaces';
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
import { styles } from './map-layer-picker.css';

declare global {
  interface DeclareElements {
    'map-layer-picker': MapLayerPicker;
  }
}

export class MapLayerPicker extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Overrides
  //
  //--------------------------------------------------------------------------

  static override styles = styles;
  static override shadowRootOptions = noShadowRoot;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** "transparent" | "solid": controls the button appearance when using the "dropdown" type */
  @property() appearance: 'transparent' | 'solid' = 'transparent';

  /** string: when provided this layer ID will be used when the app loads */
  @property() defaultLayerId = '';

  /** "inline-flex" | "inline-block": controls the display style of the dropdown */
  @property() display: 'inline-flex' | 'inline-block' = 'inline-block';

  /**
   * string[]: Optional list of enabled layer ids
   *  If empty all layers will be available
   */
  @property() enabledLayerIds: string[] = [];

  /**
   * string[]: Optional list of enabled table ids
   *  If empty all tables will be available
   */
  @property() enabledTableIds: string[] = [];

  /**
   * number: optional fixed height value for the control.
   * Specified as pixel height.
   */
  @property() height: number;

  /** When true the component will render an optimized view for mobile devices */
  @property() isMobile: boolean;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** boolean: When true only editable layers that support the update capability will be available */
  @property() onlyShowUpdatableLayers: boolean;

  /** string: optional placeholder icon used with "combobox" type */
  @property() placeholderIcon = '';

  /** string[]: list of layer ids that have been selected by the end user */
  @property() selectedIds: string[] = [];

  /** "s" | "m" | "l": scale to render the component */
  @property() scale: 's' | 'm' | 'l' = 'm';

  /** boolean: when true standalone tables will also be available */
  @property() showTables: boolean;

  /** boolean: when true table will shown as disabled */
  @property() showTablesDisabled: boolean;

  /**
   * boolean: when true a map with a single layer will show a label rather than a dropdown
   * Used in conjunction with _hasMultipleLayers
   */
  @property() showSingleLayerAsLabel = false;

  /** "select" | "combobox" | "dropdown": type of component to leverage */
  @property() type: 'select' | 'combobox' | 'dropdown' = 'select';

  /**
   * boolean: when true only the selected dropdown item will be rendered
   * temp workaround for https://devtopia.esri.com/WebGIS/arcgis-portal-app-templates/issues/11659
   */

  //--------------------------------------------------------------------------

  //

  //  State (internal)

  //

  //--------------------------------------------------------------------------
  @state() force = false;

  /**
   * boolean: when true the map contains more than one valid layers
   * Used in conjunction with showSingleLayerAsLabel
   */
  @state() _hasMultipleLayers = true;

  /** boolean: when true the map contains valid layers and all expected tools will be enabled */
  @state() _hasValidLayers = true;

  /** boolean: when true the layer dropdown is open */
  @state() _isDropdownOpen: boolean;

  /** string[]: list of layer and table (if showTables is true) ids from the map */
  @state() ids: string[] = [];

  /** string: current layer name to display when using "dropdown" type */
  @state() selectedName: string | nullish = '';

  /** T9nStrings: Strings for the UI */
  @state() _translations = useT9n<typeof T9nStrings>({name: "map-layer-picker"});

  /** boolean: When true the default layer has been loaded once and should no longer be used */

  //--------------------------------------------------------------------------

  //

  //  Properties (protected)

  //

  //--------------------------------------------------------------------------
  protected defaultLayerHonored = false;

  protected _layerElement: any;

  /** HTMLCalciteSelectElement: The html element for selecting layers */
  protected _layerSelectElement = createRef<HTMLCalciteSelectElement>();

  /** HTMLCalciteComboboxElement: The html element for selecting layers */
  protected _layerComboboxElement = createRef<HTMLCalciteComboboxElement>();

  /** IMapItemHash: id/name lookup */
  protected _layerNameHash: IMapItemHash;

  /** boolean: when true we will not test for any active edits on layer selection change */
  protected _skipEditCheck = false;

  /** IMapItemHash: id/name lookup */
  protected _tableNameHash: IMapItemHash;

  /** Fetch translations when the locale is updated */

  //--------------------------------------------------------------------------

  //

  //  Watch handlers

  //

  //--------------------------------------------------------------------------
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
  }

  /** Called each time the mapView prop is changed. */

  private async mapViewWatchHandler(): Promise<void> {
    await this._setLayers();
    if (this.ids.length > 0) {
      this._hasValidLayers = true;
      this._hasMultipleLayers = this.ids.length > 1;
      this._setSelectedLayer(this.ids[0]);
    } else {
      this._hasValidLayers = false;
      this.noLayersFound.emit();
    }
  }

  /** Set the layer by id */

  //--------------------------------------------------------------------------

  //

  //  Methods (public)

  //

  //--------------------------------------------------------------------------
  @method()
  async setLayerById(id: string, skipEditCheck = false): Promise<void> {
    this._skipEditCheck = skipEditCheck;
    if (!skipEditCheck || (skipEditCheck && id !== this.selectedIds[0])) {
      this._setSelectedLayer(id);
    } else if (skipEditCheck && id === this.selectedIds[0]) {
      // temp workaround should be removed when they add a cancelable event for dropdown items like calciteBeforeItemSelect
      this.force = true;
      setTimeout(() => {
        this.force = false;
      }, 10);
    }
    this._skipEditCheck = false;
  }

  /** Set the layers by ids */
  @method()
  async setLayerByIds(ids: string[], skipEditCheck = false): Promise<void> {
    this._skipEditCheck = skipEditCheck;
    this._layerSelectionChange(ids);
    this._skipEditCheck = false;
  }

  /** updates the layers */
  @method()
  async updateLayer(): Promise<void> {
    this._setSelectedLayer(this.ids[0]);
  }

  /** Emitted before a new map is loaded */

  //--------------------------------------------------------------------------

  //

  //  Events (public)

  //

  //--------------------------------------------------------------------------
  beforeLayerSelectionChange = createEvent<IBeforeLayerSelectionChange>();

  /** Emitted on demand when valid layers are found */
  idsFound = createEvent<ILayerAndTableIds>();

  /** Emitted on demand when no valid layers are found */
  noLayersFound = createEvent();

  /** Emitted on demand when a layer is selected */
  layerSelectionChange = createEvent<string[]>();

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    await this._setLayers();
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override async willUpdate(changes: PropertyValues<this>): Promise<void> {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }

    if (changes.has('type')) {
      this._layerElement = this.type === "select" ? this._layerSelectElement : this._layerComboboxElement;
    }

    if (this.ids.length > 0 || this.selectedIds.length === 1) {
      const id = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
      if (id !== this.selectedIds[0]) {
        this._setSelectedLayer(id);
      }
      // update the layer name when changing the layout (for crowdsource manager)
      else {
        const layer = await getLayerOrTable(this.mapView, this.selectedIds[0]);
        this.selectedName = layer?.title;
      }
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    const id = 'map-layer-picker';
    let style: any = this.height > 0 ? { height: `${this.height.toString()}px` } : {};
    style = { ...style, display: this.display };
    return (
      <div class="map-layer-picker-container" style={style}>
        <div class="map-layer-picker" style={style}>
          {!this._hasValidLayers
            ? this._getInvalidPlaceholder()
            : !this._hasMultipleLayers && this.showSingleLayerAsLabel
              ? this._getSingleLayerPlaceholder()
              : this.type === 'combobox'
                ? this._getCombobox(id)
                : this.type === 'select'
                  ? this._getSelect(id)
                  : this._getDropdown(id)}
        </div>
      </div>
    );
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  loaded(): void {
    if (this.ids.length > 0 || this.selectedIds.length === 1) {
      const id = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
      if (this.type === 'select') {
        if (this._layerElement.value) {
          this._layerElement.value.value = id;
        }
      } else if (this.type === 'dropdown') {
        this.selectedName =
          Object.keys(this._layerNameHash).indexOf(id) > -1 ? this._layerNameHash[id].name : Object.keys(this._tableNameHash).indexOf(id) > -1 ? this._tableNameHash[id].name : '';
      }
    }
  }

  /**
   * Create a notice to inform the user that no layers were found
   *
   * @returns Calcite Notice component with the message
   */

  //--------------------------------------------------------------------------

  //

  //  Functions (protected)

  //

  //--------------------------------------------------------------------------
  protected _getInvalidPlaceholder(): JsxNode {
    return (
      <div>
        <calcite-notice class="height-100" icon="exclamation-mark-triangle" id="no-valid-layers" kind="danger" open>
          <div slot="message">{this._translations.noLayersFound}</div>
        </calcite-notice>
        <calcite-tooltip label={this._translations.enableEditUpdate} placement="bottom" referenceElement="no-valid-layers">
          <span>{this._translations.enableEditUpdate}</span>
        </calcite-tooltip>
      </div>
    );
  }

  /**
   * Show layer name as a label with icon
   *
   * @returns Calcite label with the layer name and icon
   */
  protected _getSingleLayerPlaceholder(): JsxNode {
    const itemTypeIcon = this._getItemTypeIcon();
    return (
      <div class="layer-picker-label-container cursor-default">
        <calcite-icon icon={itemTypeIcon} scale="s" />
        <calcite-label class="no-bottom-margin padding-start-1">{this.selectedName}</calcite-label>
      </div>
    );
  }

  /**
   * Create a list of layers from the map
   * Used for selecting a single layer.
   *
   * @param id the id for the select component used to support the tooltip
   * @returns Calcite Select component with the ids of the layers from the map
   */
  private _getSelect(id: string): JsxNode {
    return (
      <calcite-select id={id} label="" oncalciteSelectChange={() => this._layerSelectionChange()} ref={this._layerElement} scale={this.scale}>
        {this._getMapLayerOptions()}
      </calcite-select>
    );
  }

  /**
   * Create a list of layer ids from the map
   * Used for selecting multiple layers
   *
   * @param id the id for the combobox component used to support the tooltip
   * @returns Calcite ComboBox component with the ids of the layers from the map
   */
  private _getCombobox(id: string): JsxNode {
    return (
      <calcite-combobox
        clearDisabled={true}
        id={id}
        label=""
        oncalciteComboboxChange={() => this._layerSelectionChange()}
        placeholderIcon={this.placeholderIcon}
        ref={this._layerElement}
        scale={this.scale}
        selectionMode="single"
      >
        {this._getMapLayerOptions()}
      </calcite-combobox>
    );
  }

  /**
   * Hydrate a dropdown component with items to display the layer names
   *
   * @param id the id for the dropdown component used to support the tooltip
   * @returns Array of Dropdown items with layer names
   */
  private _getDropdown(id: string): JsxNode {
    return (
      <calcite-dropdown
        class="layer-picker-dropdown"
        oncalciteDropdownBeforeClose={() => (this._isDropdownOpen = false)}
        oncalciteDropdownBeforeOpen={() => (this._isDropdownOpen = true)}
      >
        {this.isMobile ? this._getDropdownButton() : this._getActionDropdownButton(id)}
        <calcite-dropdown-group selectionMode="single">{this._getMapLayerOptions()}</calcite-dropdown-group>
      </calcite-dropdown>
    );
  }

  /**
   * Get the button that will open the dropdown list wrapped in an action
   *
   * @returns the node for the action and button
   */
  protected _getActionDropdownButton(id: string): JsxNode {
    return (
      <calcite-action id={id} slot="trigger" text="">
        {this._getDropdownButton()}
      </calcite-action>
    );
  }

  /**
   * Get the button that will open the dropdown list
   *
   * @returns the node for the button
   */
  protected _getDropdownButton(): JsxNode {
    const itemTypeIcon = this._getItemTypeIcon();
    const buttonClass = this.isMobile ? '' : 'max-width-350';
    const buttonSlot = this.isMobile ? 'trigger' : '';
    const buttonIcon = this._isDropdownOpen ? 'chevron-up' : 'chevron-down';
    return (
      <calcite-button
        alignment="icon-end-space-between"
        appearance={this.appearance}
        class={buttonClass}
        iconEnd={buttonIcon}
        iconStart={itemTypeIcon}
        kind="neutral"
        slot={buttonSlot}
        width="full"
      >
        <div>{this.selectedName}</div>
      </calcite-button>
    );
  }

  /**
   * Get the appropriate icon based on the selected layer or table
   *
   * @returns a string for the appropriate icon
   */
  private _getItemTypeIcon(): string {
    let itemTypeIcon = 'layers';
    if (this.selectedIds.length > 0 && this._layerNameHash) {
      const id = this.selectedIds[0];
      itemTypeIcon = Object.keys(this._layerNameHash).indexOf(id) > -1 ? 'layers' : 'table';
    }
    return itemTypeIcon;
  }

  /**
   * Get the appropriate type of dom nodes for each valid layer or table
   *
   * @returns Array of dom nodes with the names of the layers and optionally of the tables
   */
  private _getMapLayerOptions(): JsxNode {
    return this.ids.reduce((prev, cur) => {
      if (this._validLayer(cur)) {
        prev.push(this._getItem(cur, 'layer'));
      } else if (this._validTable(cur)) {
        prev.push(this._getItem(cur, 'table'));
      }
      return prev;
    }, [] as any);
  }

  /**
   * Get the appropriate type of dom node for the current layer or table id
   *
   * @returns A dom node with the name of the layer or table
   */
  private _getItem(id: string, itemType: 'layer' | 'table'): JsxNode {
    const item = itemType === 'layer' ? this._layerNameHash[id] : this._tableNameHash[id];
    const disabled = this.onlyShowUpdatableLayers ? !item.supportsUpdate : false;
    const name = item.name;
    const selected = this.selectedIds.indexOf(id) > -1;
    return this.type === 'combobox' ? (
      <calcite-combobox-item disabled={disabled} selected={selected} textLabel={name} value={id} />
    ) : this.type === 'select' ? (
      <calcite-option disabled={disabled} label={name} selected={selected} value={id} />
    ) : (this.force && selected) || !this.force ? (
      <calcite-dropdown-group class={disabled ? 'disabled' : ''} selectionMode={disabled ? 'none' : 'single'}>
        <calcite-dropdown-item
          disabled={itemType === 'table' && this.showTablesDisabled}
          iconStart={itemType}
          onClick={disabled ? undefined : () => void this._setSelectedLayer(id)}
          selected={selected}
        >
          {name}
        </calcite-dropdown-item>
      </calcite-dropdown-group>
    ) : null;
  }

  /** Store the layer name based on the user selection */
  private _setSelectedLayer(id: string): void {
    let item;
    const hasDefaultLayer = this.defaultLayerId && !this.defaultLayerHonored;
    if (hasDefaultLayer) {
      item = this._getLayerFromHash(this.defaultLayerId);
      this.defaultLayerHonored = item !== undefined;
      id = this.defaultLayerHonored ? this.defaultLayerId : id;
    }
    item = item ? item : this._getLayerFromHash(id);

    if (!this._skipEditCheck) {
      const evt = this.beforeLayerSelectionChange.emit({
        currentId: this.selectedIds[0],
        newId: id,
        ref: this.el,
      });

      if (evt.defaultPrevented) {
        return;
      }
    }
    this.selectedName = item?.name;
    this.selectedIds = [id];
    this.layerSelectionChange.emit(this.selectedIds);
  }

  /**
   * Fetch layer hash info for the given id
   *
   * @returns ILayerHashInfo for the id
   */
  protected _getLayerFromHash(id: string): ILayerHashInfo {
    return Object.keys(this._layerNameHash).indexOf(id) > -1 ? this._layerNameHash[id] : Object.keys(this._tableNameHash).indexOf(id) > -1 ? this._tableNameHash[id] : undefined as any; // TODO
  }

  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   */
  private async _setLayers(): Promise<void> {
    if (this.mapView) {
      await this._initLayerTableHash();
      const layerIds = this.onlyShowUpdatableLayers ? this._getEditableIds(this._layerNameHash) : Object.keys(this._layerNameHash);
      const tableIds = this.showTables ? (this.onlyShowUpdatableLayers ? this._getEditableIds(this._tableNameHash) : Object.keys(this._tableNameHash)) : [];
      this.ids = [
        ...layerIds.reverse().filter(n => (this.enabledLayerIds?.length > 0 ? this.enabledLayerIds.reverse().indexOf(n) > -1 : true)),
        ...tableIds.reverse().filter(n => (this.enabledTableIds?.length > 0 ? this.enabledTableIds.reverse().indexOf(n) > -1 : true)),
      ];
      this.idsFound.emit({
        layerIds,
        tableIds,
      });
    }
  }

  /**
   * Fetch the ids of all layers that support edits with the update capability
   *
   * @returns array of layer ids
   */
  protected _getEditableIds(hash: IMapItemHash): string[] {
    return Object.keys(hash).reduce((prev, cur) => {
      if (hash[cur].supportsUpdate) {
        prev.push(cur);
      }
      return prev;
    }, [] as any);
  }

  /**
   * Create a layer id:title hash for layer name display
   *
   * @returns Promise when the operation has completed
   */
  protected async _initLayerTableHash(): Promise<void> {
    this._layerNameHash = await getMapLayerHash(this.mapView, this.onlyShowUpdatableLayers);
    this._tableNameHash = this.showTables ? await getMapTableHash(this.mapView, this.onlyShowUpdatableLayers) : {};
  }

  /**
   * Evaluate if the id exists in the current hash and verify if it should be excluded
   *
   * @returns boolean when true the layer will be used in the current layer picker type
   */
  protected _validLayer(id: string): boolean {
    const name = this._layerNameHash[id]?.name;
    return name !== undefined && Object.keys(s.managedLayers).indexOf(name) < 0 && (this.enabledLayerIds.length > 0 ? this.enabledLayerIds.indexOf(id) > -1 : true);
  }

  /**
   * Evaluate if the id exists in the current hash and verify if it should be excluded
   *
   * @returns boolean when true the table will be used in the current layer picker type
   */
  protected _validTable(id: string): boolean {
    const name = this._tableNameHash[id]?.name;
    const validName = name && this.showTables;
    // TODO
    return validName ? (s.managedTables as any).indexOf(name) < 0 && (this.enabledTableIds.length > 0 ? this.enabledTableIds.indexOf(id) > -1 : true) : validName !== undefined;
  }

  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   */
  private _layerSelectionChange(ids?: string[]): void {
    if (this._layerElement.value) {
      const _ids = ids ? ids : Array.isArray(this._layerElement.value.value) ? this._layerElement.value.value : [this._layerElement.value.value];
      if (JSON.stringify(_ids) !== JSON.stringify([''])) {
        if (!this._skipEditCheck) {
          const evt = this.beforeLayerSelectionChange.emit({
            currentIds: this.selectedIds,
            newIds: _ids,
            ref: this.el,
          });
          if (evt.defaultPrevented) {
            return;
          }
        }
        this.selectedIds = _ids;
        this.layerSelectionChange.emit(this.selectedIds);
      }
    }
  }
}
