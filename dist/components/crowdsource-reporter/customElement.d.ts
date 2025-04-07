/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { ILayerExpression, ILayerItemsHash, IMapChange, IMapClick, IMapInfo, IReportingOption, IReportingOptions, ISearchConfiguration, ISortingInfo, theme } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
import { CreateRelatedFeature } from '../create-related-feature/customElement.js';
import { LayerList } from '../layer-list/customElement.js';
import { FeatureList } from '../feature-list/customElement.js';
import { FeatureDetails } from '../feature-details/customElement.js';
import { CreateFeature } from '../create-feature/customElement.js';

export declare class CrowdsourceReporter extends LitElement {
    /** string: Semicolon delimited numbers that will be used as the maps center point from URL params */
    center: string;
    /** string: User configurable text to display for the comment button */
    commentButtonText: string;
    /** string: User configurable nessage to display when a comment is submitted */
    commentSubmittedMessage: string;
    /** string: Item ID of the web map that should be selected by default */
    defaultWebmap: string;
    /** string: The text that will display under the title on the landing page */
    description: string;
    /** boolean: When true the anonymous users will be allowed to submit reports and comments */
    enableAnonymousAccess: boolean;
    /** boolean: When true the anonymous users will be allowed to submit comments */
    enableAnonymousComments: boolean;
    /** boolean: When true the user will be allowed to submit comments */
    enableComments: boolean;
    /** boolean: when true the home widget will be available */
    enableHome: boolean;
    /** boolean: When true the user will be provided a login page */
    enableLogin: boolean;
    /** boolean: When true the user will be allowed to submit new reports */
    enableNewReports: boolean;
    /** boolean: when true the search widget will be available */
    enableSearch: boolean;
    /** When true the snapping options will be exposed */
    enableSnapping: boolean;
    /** boolean: when true the zoom widget will be available */
    enableZoom: boolean;
    /** boolean: When true the application will be in mobile mode, controls the mobile or desktop view */
    isMobile: boolean;
    /** ILayerExpression[]: Array of layer expressions for layers (filter configuration) */
    layerExpressions: ILayerExpression[];
    /** string: Layer id of the feature from URL params */
    layerId: string;
    /** string: Id of the zoom level from URL params */
    level: string;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** string: The text that will display at the top of the landing page */
    loginTitle: string;
    /** IMapInfo[]: array of map infos (name and id) */
    mapInfos: IMapInfo[];
    /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
    mapView: __esri.MapView;
    /** string: Object id of the feature from URL params */
    objectId: string;
    /** string: The word(s) to display in the reports submit button */
    reportButtonText: string;
    /** IReportingOptions: Key options for reporting */
    reportingOptions: IReportingOptions;
    /** string: The word(s) to display in the reports header */
    reportsHeader: string;
    /** string: The message to display when the report has been submitted */
    reportSubmittedMessage: string;
    /** ISearchConfiguration: Configuration details for the Search widget */
    searchConfiguration: ISearchConfiguration;
    /** boolean: When true the comments from all users will be visible */
    showComments: boolean;
    /** boolean: When true the profile image of the comment creator will be shown in the comments list */
    showUserImageInCommentsList: boolean;
    /** boolean: When true the feature symbology of the feature will shown in the features list */
    showFeatureSymbol: boolean;
    /** boolean: To show only those features which are created by the logged in user */
    showMyReportsOnly?: boolean;
    /** string: Text to be displayed that will allow user to know they can submit new reports */
    submitNewReportsMessage: string;
    /** theme: "light" | "dark" theme to be used */
    theme: theme;
    /** number: default scale to zoom to when zooming to a single point feature */
    zoomToScale: number;
    /** string: selected floor level */
    floorLevel: string;
    /** boolean: When false comment will shown in single line in the comments list */
    showFullCommentTitle: boolean;
    /** boolean: When true only the features from current extent will be shown */
    filterByMapExtent: boolean;
    /** string: sorting option to show the feature list */
    sortOption: string;
    /** Method to update layerExpressions with the translated values */
    updateLayerExpressionsT9n(t9nLayerExpressions: ILayerExpression[]): Promise<void>;
    /** Emitted when toggle panel button is clicked in reporter */
    readonly togglePanel: TargetedEvent<this, {
        panelState: boolean;
        isFormOpen: boolean;
    }>;
}
