/// <reference types="../../index.d.ts" />
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionTemplateData extends LitElement {
    /**
     * Contains the public value for this component.
     *
     * When working with a resource item this should contain an IResourceItem
     *
     * When working with a json type item this should contain the data and vars
     */
    /** This needs to be unique for props vs data of an item */
    instanceid: string;
    /**
     * A template's itemId.
     * This is used to get the correct model from a store in the json-editor
     */
    itemId: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    organizationVariables: string;
    /** Contains the solution based variables */
    solutionVariables: string;
    /** Used to show/hide the variable containers */
    varsOpen: boolean;
}
