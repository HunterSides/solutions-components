/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class JsonEditor extends LitElement {
    /** Contains a public value to indicate if the model has any changes. */
    hasChanges: boolean;
    /**
     * Contains a public value to indicate if the model has any errors
     * that would prevent saving it.
     */
    hasErrors: boolean;
    /**
     * Contains a unique identifier for when we have multiple instances of the editor.
     * For example when we want to show an item's data as well as an item's properties.
     */
    instanceid: any;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /**
     * Contains the public value for this component; it is not changed by the editor.
     * When changed, the change overwrites the contents of the editor.
     */
    value: any;
    /**
     * Gets the contents of the editor.
     *
     * @returns Promise resolving with the current contents of the editor
     */
    getEditorContents(): Promise<any>;
    /**
     * Frees the editor events and memory; to be called when the web component is no longer needed.
     *
     * Because the component lifecycle doesn't include an "onDestroy" event
     * (@see https://stenciljs.com/docs/component-lifecycle#disconnectedcallback)
     * and TypeScript/JavaScript does automatic garbage collection without a callback
     * hook until ES2021
     * (@see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry),
     * this cleanup call needs to be called manually.
     */
    prepareForDeletion(): Promise<void>;
    /**
     * Replaces the current selection with the supplied text, inserting if nothing is selected.
     *
     * @param replacement Text to use for replacement or insertion
     * @returns Promise resolving when function is done
     */
    replaceCurrentSelection(replacement: string): Promise<any>;
    /**
     * Resets the contents of the editor with the current `value`.
     *
     * @returns Promise resolving when function is done
     */
    reset(): Promise<any>;
}
