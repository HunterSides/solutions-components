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
import { EventEmitter, VNode } from "../../stencil-public-runtime";
import MapLayerPicker_T9n from "../../assets/t9n/map-layer-picker/resources.json";
import { ILayerAndTableIds, ILayerHashInfo, IMapItemHash } from "../../utils/interfaces";
export declare class MapLayerPicker {
    el: HTMLMapLayerPickerElement;
    appearance: "transparent" | "solid";
    defaultLayerId: string;
    display: "inline-flex" | "inline-block";
    enabledLayerIds: string[];
    enabledTableIds: string[];
    height: number;
    isMobile: boolean;
    locale: string;
    mapView: __esri.MapView;
    onlyShowUpdatableLayers: boolean;
    placeholderIcon: string;
    selectedIds: string[];
    scale: "s" | "m" | "l";
    showTables: boolean;
    showTablesDisabled: boolean;
    showSingleLayerAsLabel: boolean;
    type: "select" | "combobox" | "dropdown";
    _hasMultipleLayers: boolean;
    _hasValidLayers: boolean;
    _isDropdownOpen: boolean;
    ids: string[];
    selectedName: string;
    _translations: typeof MapLayerPicker_T9n;
    protected defaultLayerHonored: boolean;
    protected _layerElement: any;
    protected _layerNameHash: IMapItemHash;
    protected _tableNameHash: IMapItemHash;
    localeWatchHandler(): Promise<void>;
    mapViewWatchHandler(): Promise<void>;
    updateLayer(): Promise<void>;
    idsFound: EventEmitter<ILayerAndTableIds>;
    noLayersFound: EventEmitter<void>;
    layerSelectionChange: EventEmitter<string[]>;
    componentWillLoad(): Promise<void>;
    componentWillRender(): Promise<void>;
    render(): VNode;
    componentDidLoad(): Promise<void>;
    protected _getInvalidPlaceholder(): VNode;
    protected _getSingleLayerPlaceholder(): VNode;
    /**
     * Create a list of layers from the map
     * Used for selecting a single layer.
     *
     * @param id the id for the select component used to support the tooltip
     *
     * @returns Calcite Select component with the ids of the layers from the map
     */
    _getSelect(id: string): VNode;
    /**
     * Create a list of layer ids from the map
     * Used for selecting multiple layers
     *
     * @param id the id for the combobox component used to support the tooltip
     *
     * @returns Calcite ComboBox component with the ids of the layers from the map
     */
    _getCombobox(id: string): VNode;
    /**
     * Hydrate a dropdown component with items to display the layer names
     *
     * @param id the id for the dropdown component used to support the tooltip
     *
     * @returns Array of Dropdown items with layer names
     */
    _getDropdown(id: string): VNode;
    /**
     * Get the button that will open the dropdown list wrapped in an action
     *
     * @returns the node for the action and button
     */
    protected _getActionDropdownButton(id: string): VNode;
    /**
     * Get the button that will open the dropdown list
     *
     * @returns the node for the button
     */
    protected _getDropdownButton(): VNode;
    /**
     * Get the appropriate icon based on the selected layer or table
     *
     * @returns a string for the appropriate icon
     */
    _getItemTypeIcon(): string;
    /**
     * Get the appropriate type of dom nodes for each valid layer or table
     *
     * @returns Array of dom nodes with the names of the layers and optionally of the tables
     */
    _getMapLayerOptions(): VNode[];
    /**
     * Get the appropriate type of dom node for the current layer or table id
     *
     * @returns A dom node with the name of the layer or table
     */
    _getItem(id: string, itemType: "layer" | "table"): VNode;
    /**
     * Store the layer name based on the user selection
     */
    _setSelectedLayer(id: string): void;
    /**
     * Fetch layer hash info for the given id
     *
     * @returns ILayerHashInfo for the id
     */
    protected _getLayerFromHash(id: string): ILayerHashInfo;
    /**
     * Fetch the ids of the layers from the map
     *
     * @returns Promise when the operation has completed
     */
    _setLayers(): Promise<void>;
    /**
     * Fetch the ids of all layers that support edits with the update capability
     *
     * @returns array of layer ids
     */
    protected _getEditableIds(hash: IMapItemHash): string[];
    /**
     * Create a layer id:title hash for layer name display
     *
     * @returns Promise when the operation has completed
     */
    protected _initLayerTableHash(): Promise<void>;
    /**
     * Evaluate if the id exists in the current hash and verify if it should be excluded
     *
     * @returns boolean when true the layer will be used in the current layer picker type
     */
    protected _validLayer(id: string): boolean;
    /**
     * Evaluate if the id exists in the current hash and verify if it should be excluded
     *
     * @returns boolean when true the table will be used in the current layer picker type
     */
    protected _validTable(id: string): boolean;
    /**
     * Fetch the ids of the layers from the map
     *
     * @returns Promise when the operation has completed
     */
    _layerSelectionChange(): void;
    /**
     * Fetches the component's translations
     *
     * @returns Promise when complete
     * @protected
     */
    protected _getTranslations(): Promise<void>;
}
