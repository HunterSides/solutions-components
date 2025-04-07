import { c as m } from "../../chunks/runtime.js";
import { d as b, e as u, f as g } from "../../chunks/mapViewUtils.js";
import { s as h } from "../../chunks/publicNotificationStore.js";
import { u as _ } from "../../chunks/useT9n.js";
import { html as a, nothing as n } from "lit";
import { createRef as d, ref as c } from "lit-html/directives/ref.js";
import { LitElement as f, createEvent as r, noShadowRoot as L, safeStyleMap as y, safeClassMap as p } from "@arcgis/lumina";
import { css as w } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const I = w`@layer{/** @license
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
 */:host{display:block}.map-layer-picker-container{width:100%;align-items:center}.map-layer-picker{position:relative;width:100%;display:inline-block}.padding-bottom-1{padding-bottom:1rem}.layer-picker-dropdown{height:100%;width:100%}.max-width-350{max-width:350px}.height-100{height:100%}.disabled{cursor:default!important;user-select:none;opacity:var(--calcite-opacity-disabled);pointer-events:none}.no-bottom-margin{--calcite-label-margin-bottom: 0px}.layer-picker-label-container{align-items:center;display:inline-flex;height:100%;padding-inline-start:1rem;padding-inline-end:1rem}.padding-start-1{padding-inline-start:1rem}.cursor-default{cursor:default}}`;
class v extends f {
  constructor() {
    super(...arguments), this.appearance = "transparent", this.defaultLayerId = "", this.display = "inline-block", this.enabledLayerIds = [], this.enabledTableIds = [], this.placeholderIcon = "", this.selectedIds = [], this.scale = "m", this.showSingleLayerAsLabel = !1, this.type = "select", this.force = !1, this._hasMultipleLayers = !0, this._hasValidLayers = !0, this.ids = [], this.selectedName = "", this._translations = _({ name: "map-layer-picker" }), this.defaultLayerHonored = !1, this._layerSelectElement = d(), this._layerComboboxElement = d(), this._skipEditCheck = !1, this.beforeLayerSelectionChange = r(), this.idsFound = r(), this.noLayersFound = r(), this.layerSelectionChange = r();
  }
  static {
    this.properties = { appearance: 1, defaultLayerId: 1, display: 1, enabledLayerIds: 0, enabledTableIds: 0, height: 9, isMobile: 5, locale: 1, mapView: 0, onlyShowUpdatableLayers: 5, placeholderIcon: 1, selectedIds: 0, scale: 1, showTables: 5, showTablesDisabled: 5, showSingleLayerAsLabel: 5, type: 1, force: 16, _hasMultipleLayers: 16, _hasValidLayers: 16, _isDropdownOpen: 16, ids: 16, selectedName: 16, _translations: 16 };
  }
  static {
    this.styles = I;
  }
  static {
    this.shadowRootOptions = L;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("type") && (this._layerElement = this.type === "select" ? this._layerSelectElement : this._layerComboboxElement);
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called each time the mapView prop is changed. */
  async mapViewWatchHandler() {
    await this._setLayers(), this.ids?.length > 0 ? (this._hasValidLayers = !0, this._hasMultipleLayers = this.ids.length > 1, this._setSelectedLayer(this.ids[0])) : (this._hasValidLayers = !1, this.noLayersFound.emit());
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Set the layer by id */
  async setLayerById(e, t = !1) {
    this._skipEditCheck = t, !t || t && e !== this.selectedIds[0] ? this._setSelectedLayer(e) : t && e === this.selectedIds[0] && (this.force = !0, setTimeout(() => {
      this.force = !1;
    }, 10)), this._skipEditCheck = !1;
  }
  /** Set the layers by ids */
  async setLayerByIds(e, t = !1) {
    this._skipEditCheck = t, this._layerSelectionChange(e), this._skipEditCheck = !1;
  }
  /** updates the layers */
  async updateLayer() {
    this._setSelectedLayer(this.ids[0]);
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._setLayers();
  }
  /** Renders the component. */
  render() {
    const e = "map-layer-picker";
    let t = this.height > 0 ? { height: `${this.height.toString()}px` } : {};
    return t = { ...t, display: this.display }, a`<div class="map-layer-picker-container" style=${y(t)}><div class="map-layer-picker" style=${y(t)}>${this._hasValidLayers ? !this._hasMultipleLayers && this.showSingleLayerAsLabel ? this._getSingleLayerPlaceholder() : this.type === "combobox" ? this._getCombobox(e) : this.type === "select" ? this._getSelect(e) : this._getDropdown(e) : this._getInvalidPlaceholder()}</div></div>`;
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  loaded() {
    if (this.ids?.length > 0 || this.selectedIds?.length === 1) {
      const e = this.selectedIds.length === 1 ? this.selectedIds[0] : this.ids[0];
      this.type === "select" ? this._layerElement.value && (this._layerElement.value.value = e) : this.type === "dropdown" && (this.selectedName = Object.keys(this._layerNameHash).indexOf(e) > -1 ? this._layerNameHash[e].name : Object.keys(this._tableNameHash).indexOf(e) > -1 ? this._tableNameHash[e].name : "");
    }
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Create a notice to inform the user that no layers were found
   *
   * @returns Calcite Notice component with the message
   */
  _getInvalidPlaceholder() {
    return a`<div><calcite-notice class="height-100" icon=exclamation-mark-triangle id=no-valid-layers kind=danger open><div slot=message>${this._translations.noLayersFound}</div></calcite-notice><calcite-tooltip .label=${this._translations.enableEditUpdate} placement=bottom reference-element=no-valid-layers><span>${this._translations.enableEditUpdate}</span></calcite-tooltip></div>`;
  }
  /**
   * Show layer name as a label with icon
   *
   * @returns Calcite label with the layer name and icon
   */
  _getSingleLayerPlaceholder() {
    const e = this._getItemTypeIcon();
    return a`<div class="layer-picker-label-container cursor-default"><calcite-icon .icon=${e} scale=s></calcite-icon><calcite-label class="no-bottom-margin padding-start-1">${this.selectedName}</calcite-label></div>`;
  }
  /**
   * Create a list of layers from the map
   * Used for selecting a single layer.
   *
   * @param id the id for the select component used to support the tooltip
   * @returns Calcite Select component with the ids of the layers from the map
   */
  _getSelect(e) {
    return a`<calcite-select id=${e ?? n} label @calciteSelectChange=${() => this._layerSelectionChange()} .scale=${this.scale} ${c(this._layerElement)}>${this._getMapLayerOptions()}</calcite-select>`;
  }
  /**
   * Create a list of layer ids from the map
   * Used for selecting multiple layers
   *
   * @param id the id for the combobox component used to support the tooltip
   * @returns Calcite ComboBox component with the ids of the layers from the map
   */
  _getCombobox(e) {
    return a`<calcite-combobox clear-disabled id=${e ?? n} label @calciteComboboxChange=${() => this._layerSelectionChange()} .placeholderIcon=${this.placeholderIcon} .scale=${this.scale} selection-mode=single ${c(this._layerElement)}>${this._getMapLayerOptions()}</calcite-combobox>`;
  }
  /**
   * Hydrate a dropdown component with items to display the layer names
   *
   * @param id the id for the dropdown component used to support the tooltip
   * @returns Array of Dropdown items with layer names
   */
  _getDropdown(e) {
    return a`<calcite-dropdown class="layer-picker-dropdown" @calciteDropdownBeforeClose=${() => this._isDropdownOpen = !1} @calciteDropdownBeforeOpen=${() => this._isDropdownOpen = !0}>${this.isMobile ? this._getDropdownButton() : this._getActionDropdownButton(e)}<calcite-dropdown-group selection-mode=single>${this._getMapLayerOptions()}</calcite-dropdown-group></calcite-dropdown>`;
  }
  /**
   * Get the button that will open the dropdown list wrapped in an action
   *
   * @returns the node for the action and button
   */
  _getActionDropdownButton(e) {
    return a`<calcite-action id=${e ?? n} slot=trigger text>${this._getDropdownButton()}</calcite-action>`;
  }
  /**
   * Get the button that will open the dropdown list
   *
   * @returns the node for the button
   */
  _getDropdownButton() {
    const e = this._getItemTypeIcon(), t = this.isMobile ? "" : "max-width-350", s = this.isMobile ? "trigger" : "", i = this._isDropdownOpen ? "chevron-up" : "chevron-down";
    return a`<calcite-button alignment=icon-end-space-between .appearance=${this.appearance} class=${p(t)} .iconEnd=${i} .iconStart=${e} kind=neutral slot=${s ?? n} width=full><div>${this.selectedName}</div></calcite-button>`;
  }
  /**
   * Get the appropriate icon based on the selected layer or table
   *
   * @returns a string for the appropriate icon
   */
  _getItemTypeIcon() {
    let e = "layers";
    if (this.selectedIds.length > 0 && this._layerNameHash) {
      const t = this.selectedIds[0];
      e = Object.keys(this._layerNameHash).indexOf(t) > -1 ? "layers" : "table";
    }
    return e;
  }
  /**
   * Get the appropriate type of dom nodes for each valid layer or table
   *
   * @returns Array of dom nodes with the names of the layers and optionally of the tables
   */
  _getMapLayerOptions() {
    return this.ids.reduce((e, t) => (this._validLayer(t) ? e.push(this._getItem(t, "layer")) : this._validTable(t) && e.push(this._getItem(t, "table")), e), []);
  }
  /**
   * Get the appropriate type of dom node for the current layer or table id
   *
   * @returns A dom node with the name of the layer or table
   */
  _getItem(e, t) {
    const s = t === "layer" ? this._layerNameHash[e] : this._tableNameHash[e], i = this.onlyShowUpdatableLayers ? !s.supportsUpdate : !1, o = s.name, l = this.selectedIds.indexOf(e) > -1;
    return this.type === "combobox" ? a`<calcite-combobox-item .disabled=${i} .selected=${l} .textLabel=${o} .value=${e}></calcite-combobox-item>` : this.type === "select" ? a`<calcite-option .disabled=${i} .label=${o} .selected=${l} .value=${e}></calcite-option>` : this.force && l || !this.force ? a`<calcite-dropdown-group class=${p(i ? "disabled" : "")} .selectionMode=${i ? "none" : "single"}><calcite-dropdown-item .disabled=${t === "table" && this.showTablesDisabled} .iconStart=${t} @click=${i ? void 0 : () => void this._setSelectedLayer(e)} .selected=${l}>${o}</calcite-dropdown-item></calcite-dropdown-group>` : null;
  }
  /** Store the layer name based on the user selection */
  async _setSelectedLayer(e) {
    if (e !== this.selectedIds[0]) {
      let t;
      if (this.defaultLayerId && !this.defaultLayerHonored && (t = this._getLayerFromHash(this.defaultLayerId), this.defaultLayerHonored = t !== void 0, e = this.defaultLayerHonored ? this.defaultLayerId : e), t = t || this._getLayerFromHash(e), !this._skipEditCheck && this.beforeLayerSelectionChange.emit({
        currentId: this.selectedIds[0],
        newId: e,
        ref: this.el
      }).defaultPrevented)
        return;
      this.selectedName = t?.name, this.selectedIds = [e], this.layerSelectionChange.emit(this.selectedIds);
    } else {
      const t = await b(this.mapView, this.selectedIds[0]);
      this.selectedName = t?.title;
    }
  }
  /**
   * Fetch layer hash info for the given id
   *
   * @returns ILayerHashInfo for the id
   */
  _getLayerFromHash(e) {
    return Object.keys(this._layerNameHash).indexOf(e) > -1 ? this._layerNameHash[e] : Object.keys(this._tableNameHash).indexOf(e) > -1 ? this._tableNameHash[e] : void 0;
  }
  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   */
  async _setLayers() {
    if (this.mapView) {
      await this._initLayerTableHash();
      const e = this.onlyShowUpdatableLayers ? this._getEditableIds(this._layerNameHash) : Object.keys(this._layerNameHash), t = this.showTables ? this.onlyShowUpdatableLayers ? this._getEditableIds(this._tableNameHash) : Object.keys(this._tableNameHash) : [];
      this.ids = [
        ...e.reverse().filter((s) => this.enabledLayerIds?.length > 0 ? this.enabledLayerIds.reverse().indexOf(s) > -1 : !0),
        ...t.reverse().filter((s) => this.enabledTableIds?.length > 0 ? this.enabledTableIds.reverse().indexOf(s) > -1 : !0)
      ], this.idsFound.emit({
        layerIds: e,
        tableIds: t
      });
    }
  }
  /**
   * Fetch the ids of all layers that support edits with the update capability
   *
   * @returns array of layer ids
   */
  _getEditableIds(e) {
    return Object.keys(e).reduce((t, s) => (e[s].supportsUpdate && t.push(s), t), []);
  }
  /**
   * Create a layer id:title hash for layer name display
   *
   * @returns Promise when the operation has completed
   */
  async _initLayerTableHash() {
    this._layerNameHash = await u(this.mapView, this.onlyShowUpdatableLayers), this._tableNameHash = this.showTables ? await g(this.mapView, this.onlyShowUpdatableLayers) : {};
  }
  /**
   * Evaluate if the id exists in the current hash and verify if it should be excluded
   *
   * @returns boolean when true the layer will be used in the current layer picker type
   */
  _validLayer(e) {
    const t = this._layerNameHash[e]?.name;
    return t !== void 0 && Object.keys(h.managedLayers).indexOf(t) < 0 && (this.enabledLayerIds.length > 0 ? this.enabledLayerIds.indexOf(e) > -1 : !0);
  }
  /**
   * Evaluate if the id exists in the current hash and verify if it should be excluded
   *
   * @returns boolean when true the table will be used in the current layer picker type
   */
  _validTable(e) {
    const t = this._tableNameHash[e]?.name, s = t && this.showTables;
    return s ? h.managedTables.indexOf(t) < 0 && (this.enabledTableIds.length > 0 ? this.enabledTableIds.indexOf(e) > -1 : !0) : s !== void 0;
  }
  /**
   * Fetch the ids of the layers from the map
   *
   * @returns Promise when the operation has completed
   */
  _layerSelectionChange(e) {
    if (this._layerElement.value) {
      const t = e || (Array.isArray(this._layerElement.value.value) ? this._layerElement.value.value : [this._layerElement.value.value]);
      if (JSON.stringify(t) !== JSON.stringify([""])) {
        if (!this._skipEditCheck && this.beforeLayerSelectionChange.emit({
          currentIds: this.selectedIds,
          newIds: t,
          ref: this.el
        }).defaultPrevented)
          return;
        this.selectedIds = t, this.layerSelectionChange.emit(this.selectedIds);
      }
    }
  }
}
m("map-layer-picker", v);
export {
  v as MapLayerPicker
};
