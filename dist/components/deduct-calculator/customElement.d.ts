/// <reference types="../../index.d.ts" />
import { ESeverity } from '../../utils/pciUtils';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class DeductCalculator extends LitElement {
    /** Emitted on demand when the user clicks to calculate the deduct value */
    readonly deductValueComplete: TargetedEvent<this, string>;
}
