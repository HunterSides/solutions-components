/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ISearchConfiguration } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

type ICurrentPage = 'templatePicker' | 'drawing' | 'featureForm';
export declare class CreateFeature extends LitElement {
    /**
     * boolean: Set this to true when have a custom submit button in the app.
     * This will hide the header and footer elements of the editor and user needs to execute the submit method manually.
     */
    customizeSubmit?: boolean;
    /** boolean: When true the Search box will be displayed */
    enableSearch?: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** string: selected floor level */
    floorLevel: string;
    /** string: selected floor level */
    formElements: any;
    /** boolean: When true the application will be in mobile mode, controls the mobile or desktop view */
    isMobile: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /** string: Layer id of the feature layer in which the new feature is to be created */
    selectedLayerId: string;
    /** boolean: When true the notice message with the current state should be shown */
    showGuidingMsg?: boolean;
    /** string: Text to be displayed that will allow user to know they can submit new reports */
    submitNewReportsMessage: string;
    /**
     * Submit the created feature
     *
     * @returns Promise that resolves when the operation is complete
     */
    submit(): Promise<void>;
    /**
     * refresh the feature form
     *
     * @returns Promise that resolves when the operation is complete
     */
    refresh(floorLevel: string): Promise<void>;
    /** Emitted on demand when the feature is created successfully */
    readonly success: TargetedEvent<this, undefined>;
    /** Emitted on demand when the feature creation is failed */
    readonly fail: TargetedEvent<this, Error>;
    /** Emitted on demand when drawing is completed */
    readonly drawComplete: TargetedEvent<this, undefined>;
    /** Emitted on demand when editing attachments */
    readonly editingAttachment: TargetedEvent<this, boolean>;
    /** Emitted on demand when editor panel changes */
    readonly progressStatus: TargetedEvent<this, number>;
    /** Emitted on switched form mobile to desktop or vice versa */
    readonly modeChanged: TargetedEvent<this, undefined>;
}
export {};
