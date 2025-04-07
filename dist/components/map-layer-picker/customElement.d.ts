/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IBeforeLayerSelectionChange, ILayerAndTableIds, ILayerHashInfo, IMapItemHash } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class MapLayerPicker extends LitElement {
    /** "transparent" | "solid": controls the button appearance when using the "dropdown" type */
    appearance: 'transparent' | 'solid';
    /** string: when provided this layer ID will be used when the app loads */
    defaultLayerId: string;
    /** "inline-flex" | "inline-block": controls the display style of the dropdown */
    display: 'inline-flex' | 'inline-block';
    /**
     * string[]: Optional list of enabled layer ids
     *  If empty all layers will be available
     */
    enabledLayerIds: string[];
    /**
     * string[]: Optional list of enabled table ids
     *  If empty all tables will be available
     */
    enabledTableIds: string[];
    /**
     * number: optional fixed height value for the control.
     * Specified as pixel height.
     */
    height: number;
    /** When true the component will render an optimized view for mobile devices */
    isMobile: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** boolean: When true only editable layers that support the update capability will be available */
    onlyShowUpdatableLayers: boolean;
    /** string: optional placeholder icon used with "combobox" type */
    placeholderIcon: string;
    /** string[]: list of layer ids that have been selected by the end user */
    selectedIds: string[];
    /** "s" | "m" | "l": scale to render the component */
    scale: 's' | 'm' | 'l';
    /** boolean: when true standalone tables will also be available */
    showTables: boolean;
    /** boolean: when true table will shown as disabled */
    showTablesDisabled: boolean;
    /**
     * boolean: when true a map with a single layer will show a label rather than a dropdown
     * Used in conjunction with _hasMultipleLayers
     */
    showSingleLayerAsLabel: boolean;
    /** "select" | "combobox" | "dropdown": type of component to leverage */
    type: 'select' | 'combobox' | 'dropdown';
    /** Set the layer by id */
    setLayerById(id: string, skipEditCheck?: boolean): Promise<void>;
    /** Set the layers by ids */
    setLayerByIds(ids: string[], skipEditCheck?: boolean): Promise<void>;
    /** updates the layers */
    updateLayer(): Promise<void>;
    /** Emitted before a new map is loaded */
    readonly beforeLayerSelectionChange: TargetedEvent<this, IBeforeLayerSelectionChange>;
    /** Emitted on demand when valid layers are found */
    readonly idsFound: TargetedEvent<this, ILayerAndTableIds>;
    /** Emitted on demand when no valid layers are found */
    readonly noLayersFound: TargetedEvent<this, undefined>;
    /** Emitted on demand when a layer is selected */
    readonly layerSelectionChange: TargetedEvent<this, string[]>;
}
