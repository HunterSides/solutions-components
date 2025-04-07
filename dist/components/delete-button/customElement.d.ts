/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ButtonType, EditType } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class DeleteButton extends LitElement {
    /** calcite-dialog: Use this prop when using the button within a parent like a dropdown that would constrain the dialog and that is not desired */
    deleteDialog: any;
    /** ButtonType (button | action): Support usage as action or button */
    buttonType: ButtonType;
    /** boolean: This overrides internal enable/disable logic that is based on checks if the layer supports delete */
    disabled: boolean;
    /** string: The icon to display in the component */
    icon: string;
    /** number[]: The ids that would be deleted */
    ids: number[];
    /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
    layer: __esri.FeatureLayer;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** Emitted on demand when features have been deleted */
    readonly editsComplete: TargetedEvent<this, EditType>;
}
