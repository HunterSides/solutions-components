/// <reference types="../../index.d.ts" />
import { IVariableItem } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionVariables extends LitElement {
    /** Contains the public value for this component. */
    value: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    readonly solutionVariableSelected: TargetedEvent<this, {
        itemId: string;
        value: string;
    }>;
}
