/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IConsentResponse } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class ConsentManager extends LitElement {
    /** string: The app id for the amazon tracking instance */
    amazonAppId: string;
    /** string: The app name for the amazon tracking instance */
    amazonAppName: string;
    /** string: The user pool id for the amazon tracking instance */
    amazonUserPoolID: string;
    /** string: The version for the amazon tracking instance */
    amazonVersion: string;
    /**
     * string: The name to use for the variable stored in the browsers local storge that
     * will keep track of the users choice for consent
     * TODO: [MIGRATION] This property was marked as required in your Stencil component. If you didn't mean it to be required, feel free to remove `@required` tag.
     * Otherwise, read the documentation about required properties: https://qawebgis.esri.com/components/lumina/properties#string-properties
     *
     * @required
     */
    firstUseVar: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** string[]: Any ids for the analytics configured to receive events from the telemety instance */
    measurementIds: string[];
    /** esri/portal/Portal: https://developers.arcgis.com/javascript/latest/api-reference/esri-portal-Portal.html */
    portal: __esri.Portal | undefined;
    /** Initialize and return the telemetry instance if consent has been granted */
    getInstance(): Promise<any | undefined>;
    /** Emitted on demand when the user accepts or denies consent */
    readonly consentGranted: TargetedEvent<this, IConsentResponse>;
}
