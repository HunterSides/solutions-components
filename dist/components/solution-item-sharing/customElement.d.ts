/// <reference types="../../index.d.ts" />
import { IItemShare } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionItemSharing extends LitElement {
    /** A template's groupId. */
    groupId: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    getShareInfo(): Promise<any>;
}
