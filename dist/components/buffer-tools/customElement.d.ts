/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { DistanceUnit, IValueChange } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class BufferTools extends LitElement {
    /** string: The appearance of display. Can be a "slider" or "text" inputs for distance/value */
    appearance: 'slider' | 'text';
    /** number: The distance used for buffer */
    distance: number;
    /** esri/geometry/Geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Geometry.html */
    geometries: __esri.Geometry[];
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** number: The component's maximum selectable value. */
    max: number;
    /** number: The component's minimum selectable value. */
    min: number;
    /** number: Displays tick marks on the number line at a specified interval. */
    sliderTicks: number;
    /** boolean: option to control if buffer results should be unioned */
    unionResults: boolean;
    /** DistanceUnit: "feet"|"meters"|"miles"|"kilometers" */
    unit: DistanceUnit;
    disabled: boolean;
    /**
     * Get the translated unit for display
     *
     * @returns Promise resolving with the translated unit
     */
    getTranslatedUnit(unit: string): Promise<string>;
    /** Emitted on demand when a buffer is generated. */
    readonly bufferComplete: TargetedEvent<this, __esri.Polygon | __esri.Polygon[] | undefined>;
    /** Emitted on demand when the distance value changes */
    readonly distanceChanged: TargetedEvent<this, IValueChange>;
    /** Emitted on demand when the unit changes */
    readonly unitChanged: TargetedEvent<this, IValueChange>;
}
