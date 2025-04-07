/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { EditType } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class DeleteDialog extends LitElement {
    /** number[]: The ids that would be deleted */
    ids: number[];
    /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
    layer: __esri.FeatureLayer;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** boolean: When true the delete dialog will be displayed */
    open: boolean;
    /** Emitted on demand when features have been deleted */
    readonly editsComplete: TargetedEvent<this, EditType>;
    /** Emitted on demand when features have been deleted */
    readonly deleteDialogClose: TargetedEvent<this, undefined>;
}
