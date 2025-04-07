/// <reference types="../../index.d.ts" />
import { UserSession } from '@esri/solution-common';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class StoreManager extends LitElement {
    /** Contains source json as a string */
    value: string;
    /** Templates for the current solution */
    templates: any[];
    /** Credentials for requests */
    authentication: UserSession;
    readonly stateLoaded: TargetedEvent<this, any>;
    /**
     * Returns the store info for the supplied property name.
     *
     * @param propName Name of the property to return
     */
    getStoreInfo(propName: string): Promise<any>;
}
