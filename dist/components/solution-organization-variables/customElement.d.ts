/// <reference types="../../index.d.ts" />
import { IOrganizationVariableItem } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionOrganizationVariables extends LitElement {
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** Contains the public value for this component. */
    value: string;
    readonly organizationVariableSelected: TargetedEvent<this, {
        itemId: string;
        value: string;
    }>;
}
