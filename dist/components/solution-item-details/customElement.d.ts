/// <reference types="../../index.d.ts" />
import { IItemGeneralized } from '@esri/solution-common';
import { IItemTemplateEdit } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionItemDetails extends LitElement {
    /** A template's itemId. */
    itemId: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
}
