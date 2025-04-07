/// <reference types="../../index.d.ts" />
import { IInventoryItem, ISolutionSpatialReferenceInfo } from '../../utils/interfaces';
import { UserSession } from '@esri/solution-common';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { SolutionContents } from '../solution-contents/customElement.js';

export declare class SolutionConfiguration extends LitElement {
    /** Credentials for requests, which can be a serialized UserSession */
    authentication: UserSession;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    serializedAuthentication: string;
    /** Contains the current solution item id */
    solutionItemId: string | undefined;
    /** Used to show/hide loading indicator */
    showLoading: boolean;
    getSpatialReferenceInfo(): Promise<ISolutionSpatialReferenceInfo>;
    saveSolution(): Promise<void>;
    unloadSolution(): Promise<void>;
}
