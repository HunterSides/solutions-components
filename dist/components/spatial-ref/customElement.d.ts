/// <reference types="../../index.d.ts" />
import { ISpatialRefRepresentation, IValueChange } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SpatialRef extends LitElement {
    /** The wkid that will be used as the default when no user selection has been made. */
    defaultWkid: number;
    /** When true, all are disabled to prevent interaction. */
    disabled: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** Contains the public value for this component, which is a wkid or a wkt. */
    value: string;
    readonly spatialReferenceChange: TargetedEvent<this, IValueChange>;
    /**
     * Returns the spatial reference description of the supplied value.
     * (Exposes protected method `_createSpatialRefDisplay` for testing.)
     *
     * @param value WKID or WKT or null for default
     * @returns If component is using a WKID, description using WKID; otherwise, the WKT; defaults to 102100
     */
    createSpatialRefDisplay(value: string): Promise<ISpatialRefRepresentation>;
    /**
     * Returns the current spatial reference description.
     * (Exposes protected variable `spatialRef` for testing.)
     */
    getSpatialRef(): Promise<ISpatialRefRepresentation>;
    /**
     * Converts a WKID into a spatial reference description.
     * (Exposes protected method `_wkidToDisplay` for testing.)
     *
     * @param wkid WKID to look up
     * @returns Description, or "WKID &lt;wkid&gt;" if a description doesn't exist for the WKID
     */
    wkidToDisplay(wkid: number): Promise<string>;
}
