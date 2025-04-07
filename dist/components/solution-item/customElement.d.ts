/// <reference types="../../index.d.ts" />
import { UserSession } from '@esri/solution-common';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionItem extends LitElement {
    /** Credentials for requests */
    authentication: UserSession;
    /** A template's itemId. */
    itemId: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** Contains the solution based variables */
    solutionVariables: string;
    /** Contains the organization based variables */
    organizationVariables: string;
}
