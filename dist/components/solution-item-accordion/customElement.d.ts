/// <reference types="../../index.d.ts" />
import { ISolutionItemHover, ISolutionItemSelected, ISolutionTypeHover, ITemplateInfo } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, ToElement, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionItemAccordion extends LitElement {
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /**
     * Specifies the selection mode of the item-type lists used in the component, where:
     *   "multiple" allows any number of selections,
     *   "single" allows only one selection,
     *   "single-persist" allows one selection and prevents de-selection, and
     *   "none" does not allow any selections (default)
     */
    listSelectionMode: 'multiple' | 'single' | 'single-persist' | 'none';
    /** ITemplateInfo[]: Collection of template infos */
    templateInfos: ITemplateInfo[];
    /** Collapses all items in the accordion. */
    collapseAll(): Promise<void>;
    /**
     * Deselects all items in the accordion and closes the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     */
    deselectAll(): Promise<void>;
    /**
     * Selects an item in the accordion and expands the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     *
     * @param id the id of the item to select
     */
    selectItem(id: string): Promise<void>;
    readonly solutionItemHover: TargetedEvent<this, ISolutionItemHover>;
    readonly solutionItemSelect: TargetedEvent<this, ISolutionItemSelected>;
    readonly solutionTypeHover: TargetedEvent<this, ISolutionTypeHover>;
}
