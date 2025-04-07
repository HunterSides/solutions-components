/// <reference types="../../index.d.ts" />
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

/** TODO: [MIGRATION] This component had a `@Component()` decorator with a "assetsDirs" prop.
 * It needs to be migrated manually. Please refer to https://qawebgis.esri.com/components/lumina/assets */
export declare class SolutionItemIcon extends LitElement {
    /** Indicate if this is portal */
    isPortal: boolean;
    /** The type for the item */
    type: string;
    /** The typeKeywords for the item */
    typeKeywords: string[];
}
