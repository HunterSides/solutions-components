/// <reference types="../../index.d.ts" />
import { IInventoryItem } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

/** TODO: [MIGRATION] This component had a `@Component()` decorator with a "assetsDirs" prop. It needs to be migrated manually.
 * Please refer to https://qawebgis.esri.com/components/lumina/assets */
export declare class SolutionContents extends LitElement {
    /** Contains the current item that is selected. */
    selectedItemId: string;
    /** Contains the public value for this component. */
    templateHierarchy: IInventoryItem[];
    /**
     * Publishes the `solutionItemSelected` event containing `solutionItem` of the selected item.
     *
     * Also toggles the expanded state of the tree item.
     *
     * @param solutionItem the selected solution item to emit
     * @param evt MouseEvent or undefined
     */
    readonly solutionItemSelected: TargetedEvent<this, string>;
}
