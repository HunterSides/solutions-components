/// <reference types="../../index.d.ts" />
import { IFeatureServiceEnabledStatus } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class SolutionSpatialRef extends LitElement {
    /** When true, all but the main switch are disabled to prevent interaction. */
    enabled: boolean;
    /** When true, a default value is used for feature services. */
    enableDefault: boolean;
    /** List of services the spatial reference should apply to */
    featureServices: IFeatureServiceEnabledStatus[];
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    readonly featureServiceSpatialReferenceChange: TargetedEvent<this, IFeatureServiceEnabledStatus>;
    readonly enableDefaultSpatialReferenceChange: TargetedEvent<this, {
        defaultWkid: string;
    }>;
    readonly enabledSpatialReferenceChange: TargetedEvent<this, {
        enabled: boolean;
    }>;
    /**
     * Provides access to protected methods for unit testing.
     *
     * @param methodName Name of protected method to run
     * @param _arg1 First argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `solutionItemId`
     * @param _arg2 Second argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `templates`
     * @param _arg3 Third argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `authentication`
     * @returns
     */
    _testAccess(methodName: string, _arg1?: any, _arg2?: any, _arg3?: any): Promise<any>;
}
