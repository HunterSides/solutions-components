/// <reference types="../../index.d.ts" />
import { IResourcePath } from '../../utils/interfaces';
import { UserSession } from '@esri/solution-common';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionResourceItem extends LitElement {
    /** Credentials for requests */
    authentication: UserSession;
    /**
     * A template's itemId.
     * This is used to get the correct model from a store in the json-editor
     */
    itemId: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
}
