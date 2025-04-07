/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class EditCard extends LitElement {
    /** When true the geometry of the current feature will be editable */
    enableEditGeometry: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** The index of the current graphic */
    graphicIndex: number;
    /** esri/Graphic[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
    graphics: __esri.Graphic[];
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** When true the component is displayed */
    open: boolean;
    /** Emitted on demand when the Editor widget should be closed */
    readonly closeEdit: TargetedEvent<this, undefined>;
    /** Emit the Editor when it is initialized */
    readonly editorInitialized: TargetedEvent<this, __esri.Editor>;
    /** Emitted on demand when edits are completed on current edit layer */
    readonly editsComplete: TargetedEvent<this, undefined>;
    /**
     * Emitted on demand when the editor is closed to handle
     * things like attachment updates that don't fire the standard edit update event when complete
     */
    readonly refreshGraphics: TargetedEvent<this, __esri.Graphic[]>;
}
