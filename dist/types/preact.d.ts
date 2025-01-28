
import { JSXInternal } from "preact/src/jsx";
import { JSX } from "./components";

declare module "preact/src/jsx" {
  namespace JSXInternal {
    interface IntrinsicElements {
      
      "basemap-gallery": JSX.SolutionsBasemapGallery & JSXInternal.HTMLAttributes<HTMLSolutionsBasemapGalleryElement>

      "buffer-tools": Omit<JSX.SolutionsBufferTools, "onBufferComplete" | "onDistanceChanged" | "onUnitChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsBufferToolsElement> & {
        "onbufferComplete"?: (event: CustomEvent<any>) => void;
        "ondistanceChanged"?: (event: CustomEvent<any>) => void;
        "onunitChanged"?: (event: CustomEvent<any>) => void;
      }

      "card-manager": Omit<JSX.SolutionsCardManager, "onCreateWorkFlowStarted" | "onBackFromCreateWorkFlow" | "onFeatureOrRecordSubmitted"> & JSXInternal.HTMLAttributes<HTMLSolutionsCardManagerElement> & {
        "oncreateWorkFlowStarted"?: (event: CustomEvent<any>) => void;
        "onbackFromCreateWorkFlow"?: (event: CustomEvent<any>) => void;
        "onfeatureOrRecordSubmitted"?: (event: CustomEvent<any>) => void;
      }

      "consent-manager": Omit<JSX.SolutionsConsentManager, "onConsentGranted"> & JSXInternal.HTMLAttributes<HTMLSolutionsConsentManagerElement> & {
        "onconsentGranted"?: (event: CustomEvent<any>) => void;
      }

      "create-feature": Omit<JSX.SolutionsCreateFeature, "onSuccess" | "onFail" | "onDrawComplete" | "onEditingAttachment" | "onProgressStatus" | "onModeChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsCreateFeatureElement> & {
        "onsuccess"?: (event: CustomEvent<any>) => void;
        "onfail"?: (event: CustomEvent<any>) => void;
        "ondrawComplete"?: (event: CustomEvent<any>) => void;
        "oneditingAttachment"?: (event: CustomEvent<any>) => void;
        "onprogressStatus"?: (event: CustomEvent<any>) => void;
        "onmodeChanged"?: (event: CustomEvent<any>) => void;
      }

      "create-related-feature": Omit<JSX.SolutionsCreateRelatedFeature, "onSuccess" | "onFail" | "onIsActionPending" | "onFormReady"> & JSXInternal.HTMLAttributes<HTMLSolutionsCreateRelatedFeatureElement> & {
        "onsuccess"?: (event: CustomEvent<any>) => void;
        "onfail"?: (event: CustomEvent<any>) => void;
        "onisActionPending"?: (event: CustomEvent<any>) => void;
        "onformReady"?: (event: CustomEvent<any>) => void;
      }

      "crowdsource-manager": Omit<JSX.SolutionsCrowdsourceManager, "onShowIntroductionWindow" | "onShowCoverPage"> & JSXInternal.HTMLAttributes<HTMLSolutionsCrowdsourceManagerElement> & {
        "onshowIntroductionWindow"?: (event: CustomEvent<any>) => void;
        "onshowCoverPage"?: (event: CustomEvent<any>) => void;
      }

      "crowdsource-reporter": Omit<JSX.SolutionsCrowdsourceReporter, "onTogglePanel"> & JSXInternal.HTMLAttributes<HTMLSolutionsCrowdsourceReporterElement> & {
        "ontogglePanel"?: (event: CustomEvent<any>) => void;
      }

      "deduct-calculator": Omit<JSX.SolutionsDeductCalculator, "onDeductValueComplete"> & JSXInternal.HTMLAttributes<HTMLSolutionsDeductCalculatorElement> & {
        "ondeductValueComplete"?: (event: CustomEvent<any>) => void;
      }

      "delete-button": Omit<JSX.SolutionsDeleteButton, "onEditsComplete"> & JSXInternal.HTMLAttributes<HTMLSolutionsDeleteButtonElement> & {
        "oneditsComplete"?: (event: CustomEvent<any>) => void;
      }

      "delete-dialog": Omit<JSX.SolutionsDeleteDialog, "onEditsComplete" | "onDeleteDialogClose"> & JSXInternal.HTMLAttributes<HTMLSolutionsDeleteDialogElement> & {
        "oneditsComplete"?: (event: CustomEvent<any>) => void;
        "ondeleteDialogClose"?: (event: CustomEvent<any>) => void;
      }

      "edit-card": Omit<JSX.SolutionsEditCard, "onCloseEdit" | "onEditorInitialized" | "onEditsComplete" | "onRefreshGraphics"> & JSXInternal.HTMLAttributes<HTMLSolutionsEditCardElement> & {
        "oncloseEdit"?: (event: CustomEvent<any>) => void;
        "oneditorInitialized"?: (event: CustomEvent<any>) => void;
        "oneditsComplete"?: (event: CustomEvent<any>) => void;
        "onrefreshGraphics"?: (event: CustomEvent<any>) => void;
      }

      "feature-details": Omit<JSX.SolutionsFeatureDetails, "onLoadingStatus" | "onCommentSelect" | "onAddComment" | "onLikeOrDislikeClicked" | "onFeatureSelectionChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsFeatureDetailsElement> & {
        "onloadingStatus"?: (event: CustomEvent<any>) => void;
        "oncommentSelect"?: (event: CustomEvent<any>) => void;
        "onaddComment"?: (event: CustomEvent<any>) => void;
        "onlikeOrDislikeClicked"?: (event: CustomEvent<any>) => void;
        "onfeatureSelectionChange"?: (event: CustomEvent<any>) => void;
      }

      "feature-list": Omit<JSX.SolutionsFeatureList, "onFeatureSelect"> & JSXInternal.HTMLAttributes<HTMLSolutionsFeatureListElement> & {
        "onfeatureSelect"?: (event: CustomEvent<any>) => void;
      }

      "floor-filter": Omit<JSX.SolutionsFloorFilter, "onFacilityChanged" | "onLevelChanged" | "onSiteChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsFloorFilterElement> & {
        "onfacilityChanged"?: (event: CustomEvent<any>) => void;
        "onlevelChanged"?: (event: CustomEvent<any>) => void;
        "onsiteChanged"?: (event: CustomEvent<any>) => void;
      }

      "info-card": Omit<JSX.SolutionsInfoCard, "onPopupClosed" | "onClearSelection" | "onSelectionChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsInfoCardElement> & {
        "onpopupClosed"?: (event: CustomEvent<any>) => void;
        "onclearSelection"?: (event: CustomEvent<any>) => void;
        "onselectionChanged"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-app-guide": JSX.SolutionsInstantAppsAppGuide & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsAppGuideElement>

      "instant-apps-ckeditor-wrapper": Omit<JSX.SolutionsInstantAppsCkeditorWrapper, "onIsFocused" | "onDataChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsCkeditorWrapperElement> & {
        "onisFocused"?: (event: CustomEvent<any>) => void;
        "ondataChanged"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-control-panel": JSX.SolutionsInstantAppsControlPanel & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsControlPanelElement>

      "instant-apps-create": JSX.SolutionsInstantAppsCreate & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsCreateElement>

      "instant-apps-export": Omit<JSX.SolutionsInstantAppsExport, "onExportOutputUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsExportElement> & {
        "onexportOutputUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-export-views": Omit<JSX.SolutionsInstantAppsExportViews, "onExportOutputUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsExportViewsElement> & {
        "onexportOutputUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-filter-list": Omit<JSX.SolutionsInstantAppsFilterList, "onFilterListReset" | "onFilterUpdate"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsFilterListElement> & {
        "onfilterListReset"?: (event: CustomEvent<any>) => void;
        "onfilterUpdate"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-header": Omit<JSX.SolutionsInstantAppsHeader, "onInfoIsOpenChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsHeaderElement> & {
        "oninfoIsOpenChanged"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-interactive-legend": JSX.SolutionsInstantAppsInteractiveLegend & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendElement>

      "instant-apps-interactive-legend-classic": JSX.SolutionsInstantAppsInteractiveLegendClassic & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendClassicElement>

      "instant-apps-interactive-legend-count": JSX.SolutionsInstantAppsInteractiveLegendCount & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendCountElement>

      "instant-apps-interactive-legend-group-legend-element": JSX.SolutionsInstantAppsInteractiveLegendGroupLegendElement & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendGroupLegendElementElement>

      "instant-apps-interactive-legend-group-legend-element-caption": Omit<JSX.SolutionsInstantAppsInteractiveLegendGroupLegendElementCaption, "onGroupLayerCaptionElementExpandUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendGroupLegendElementCaptionElement> & {
        "ongroupLayerCaptionElementExpandUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-interactive-legend-layer-element": JSX.SolutionsInstantAppsInteractiveLegendLayerElement & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendLayerElementElement>

      "instant-apps-interactive-legend-layer-element-caption": Omit<JSX.SolutionsInstantAppsInteractiveLegendLayerElementCaption, "onLayerCaptionElementExpandUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendLayerElementCaptionElement> & {
        "onlayerCaptionElementExpandUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-interactive-legend-legend-element": JSX.SolutionsInstantAppsInteractiveLegendLegendElement & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendLegendElementElement>

      "instant-apps-interactive-legend-legend-element-caption": Omit<JSX.SolutionsInstantAppsInteractiveLegendLegendElementCaption, "onShowAllSelected" | "onLegendLayerExpandUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendLegendElementCaptionElement> & {
        "onshowAllSelected"?: (event: CustomEvent<any>) => void;
        "onlegendLayerExpandUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-interactive-legend-relationship": JSX.SolutionsInstantAppsInteractiveLegendRelationship & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsInteractiveLegendRelationshipElement>

      "instant-apps-keyboard-shortcuts": JSX.SolutionsInstantAppsKeyboardShortcuts & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsKeyboardShortcutsElement>

      "instant-apps-landing-page": Omit<JSX.SolutionsInstantAppsLandingPage, "onLandingPageOpen" | "onLandingPageClose"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsLandingPageElement> & {
        "onlandingPageOpen"?: (event: CustomEvent<any>) => void;
        "onlandingPageClose"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-language-switcher": Omit<JSX.SolutionsInstantAppsLanguageSwitcher, "onSelectedLanguageUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsLanguageSwitcherElement> & {
        "onselectedLanguageUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-language-translator": Omit<JSX.SolutionsInstantAppsLanguageTranslator, "onTranslatorDataUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsLanguageTranslatorElement> & {
        "ontranslatorDataUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-language-translator-item": Omit<JSX.SolutionsInstantAppsLanguageTranslatorItem, "onTranslatorItemDataUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsLanguageTranslatorItemElement> & {
        "ontranslatorItemDataUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-language-translator-search": Omit<JSX.SolutionsInstantAppsLanguageTranslatorSearch, "onSuggestionSelected"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsLanguageTranslatorSearchElement> & {
        "onsuggestionSelected"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-measurement": Omit<JSX.SolutionsInstantAppsMeasurement, "onMeasureActive"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsMeasurementElement> & {
        "onmeasureActive"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-measurement-tool": JSX.SolutionsInstantAppsMeasurementTool & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsMeasurementToolElement>

      "instant-apps-popover": JSX.SolutionsInstantAppsPopover & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsPopoverElement>

      "instant-apps-popovers": JSX.SolutionsInstantAppsPopovers & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsPopoversElement>

      "instant-apps-scoreboard": Omit<JSX.SolutionsInstantAppsScoreboard, "onScoreboardItemsUpdated"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsScoreboardElement> & {
        "onscoreboardItemsUpdated"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-sign-in": JSX.SolutionsInstantAppsSignIn & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsSignInElement>

      "instant-apps-social-share": JSX.SolutionsInstantAppsSocialShare & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsSocialShareElement>

      "instant-apps-splash": Omit<JSX.SolutionsInstantAppsSplash, "onSplashClose"> & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsSplashElement> & {
        "onsplashClose"?: (event: CustomEvent<any>) => void;
      }

      "instant-apps-time-filter": JSX.SolutionsInstantAppsTimeFilter & JSXInternal.HTMLAttributes<HTMLSolutionsInstantAppsTimeFilterElement>

      "json-editor": JSX.SolutionsJsonEditor & JSXInternal.HTMLAttributes<HTMLSolutionsJsonEditorElement>

      "layer-list": Omit<JSX.SolutionsLayerList, "onLayerSelect" | "onLayersListLoaded"> & JSXInternal.HTMLAttributes<HTMLSolutionsLayerListElement> & {
        "onlayerSelect"?: (event: CustomEvent<any>) => void;
        "onlayersListLoaded"?: (event: CustomEvent<any>) => void;
      }

      "layer-table": Omit<JSX.SolutionsLayerTable, "onFeatureSelectionChange" | "onToggleFilter" | "onShowDelete"> & JSXInternal.HTMLAttributes<HTMLSolutionsLayerTableElement> & {
        "onfeatureSelectionChange"?: (event: CustomEvent<any>) => void;
        "ontoggleFilter"?: (event: CustomEvent<any>) => void;
        "onshowDelete"?: (event: CustomEvent<any>) => void;
      }

      "map-card": Omit<JSX.SolutionsMapCard, "onMapChanged" | "onBeforeMapChanged" | "onToggleFilter" | "onClearSelection"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapCardElement> & {
        "onmapChanged"?: (event: CustomEvent<any>) => void;
        "onbeforeMapChanged"?: (event: CustomEvent<any>) => void;
        "ontoggleFilter"?: (event: CustomEvent<any>) => void;
        "onclearSelection"?: (event: CustomEvent<any>) => void;
      }

      "map-draw-tools": Omit<JSX.SolutionsMapDrawTools, "onSelectionLoadingChange" | "onSketchGraphicsChange" | "onDrawUndo" | "onDrawRedo"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapDrawToolsElement> & {
        "onselectionLoadingChange"?: (event: CustomEvent<any>) => void;
        "onsketchGraphicsChange"?: (event: CustomEvent<any>) => void;
        "ondrawUndo"?: (event: CustomEvent<any>) => void;
        "ondrawRedo"?: (event: CustomEvent<any>) => void;
      }

      "map-fullscreen": Omit<JSX.SolutionsMapFullscreen, "onFullscreenStateChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapFullscreenElement> & {
        "onfullscreenStateChange"?: (event: CustomEvent<any>) => void;
      }

      "map-layer-picker": Omit<JSX.SolutionsMapLayerPicker, "onBeforeLayerSelectionChange" | "onIdsFound" | "onNoLayersFound" | "onLayerSelectionChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapLayerPickerElement> & {
        "onbeforeLayerSelectionChange"?: (event: CustomEvent<any>) => void;
        "onidsFound"?: (event: CustomEvent<any>) => void;
        "onnoLayersFound"?: (event: CustomEvent<any>) => void;
        "onlayerSelectionChange"?: (event: CustomEvent<any>) => void;
      }

      "map-legend": JSX.SolutionsMapLegend & JSXInternal.HTMLAttributes<HTMLSolutionsMapLegendElement>

      "map-picker": Omit<JSX.SolutionsMapPicker, "onBeforeMapInfoChange" | "onMapInfoChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapPickerElement> & {
        "onbeforeMapInfoChange"?: (event: CustomEvent<any>) => void;
        "onmapInfoChange"?: (event: CustomEvent<any>) => void;
      }

      "map-search": JSX.SolutionsMapSearch & JSXInternal.HTMLAttributes<HTMLSolutionsMapSearchElement>

      "map-select-tools": Omit<JSX.SolutionsMapSelectTools, "onSelectionSetChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapSelectToolsElement> & {
        "onselectionSetChange"?: (event: CustomEvent<any>) => void;
      }

      "map-tools": JSX.SolutionsMapTools & JSXInternal.HTMLAttributes<HTMLSolutionsMapToolsElement>

      "pci-calculator": JSX.SolutionsPciCalculator & JSXInternal.HTMLAttributes<HTMLSolutionsPciCalculatorElement>

      "pdf-download": JSX.SolutionsPdfDownload & JSXInternal.HTMLAttributes<HTMLSolutionsPdfDownloadElement>

      "public-notification": Omit<JSX.SolutionsPublicNotification, "onSearchConfigurationChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsPublicNotificationElement> & {
        "onsearchConfigurationChange"?: (event: CustomEvent<any>) => void;
      }

      "refine-selection": Omit<JSX.SolutionsRefineSelection, "onSelectionLoadingChange" | "onSelectionSetsChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsRefineSelectionElement> & {
        "onselectionLoadingChange"?: (event: CustomEvent<any>) => void;
        "onselectionSetsChanged"?: (event: CustomEvent<any>) => void;
      }

      "solution-configuration": JSX.SolutionsSolutionConfiguration & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionConfigurationElement>

      "solution-contents": Omit<JSX.SolutionsSolutionContents, "onSolutionItemSelected"> & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionContentsElement> & {
        "onsolutionItemSelected"?: (event: CustomEvent<any>) => void;
      }

      "solution-item": JSX.SolutionsSolutionItem & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionItemElement>

      "solution-item-accordion": Omit<JSX.SolutionsSolutionItemAccordion, "onSolutionItemHover" | "onSolutionItemSelect" | "onSolutionTypeHover"> & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionItemAccordionElement> & {
        "onsolutionItemHover"?: (event: CustomEvent<any>) => void;
        "onsolutionItemSelect"?: (event: CustomEvent<any>) => void;
        "onsolutionTypeHover"?: (event: CustomEvent<any>) => void;
      }

      "solution-item-details": JSX.SolutionsSolutionItemDetails & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionItemDetailsElement>

      "solution-item-icon": JSX.SolutionsSolutionItemIcon & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionItemIconElement>

      "solution-item-sharing": JSX.SolutionsSolutionItemSharing & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionItemSharingElement>

      "solution-organization-variables": Omit<JSX.SolutionsSolutionOrganizationVariables, "onOrganizationVariableSelected"> & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionOrganizationVariablesElement> & {
        "onorganizationVariableSelected"?: (event: CustomEvent<any>) => void;
      }

      "solution-resource-item": JSX.SolutionsSolutionResourceItem & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionResourceItemElement>

      "solution-spatial-ref": Omit<JSX.SolutionsSolutionSpatialRef, "onFeatureServiceSpatialReferenceChange" | "onEnableDefaultSpatialReferenceChange" | "onEnabledSpatialReferenceChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionSpatialRefElement> & {
        "onfeatureServiceSpatialReferenceChange"?: (event: CustomEvent<any>) => void;
        "onenableDefaultSpatialReferenceChange"?: (event: CustomEvent<any>) => void;
        "onenabledSpatialReferenceChange"?: (event: CustomEvent<any>) => void;
      }

      "solution-template-data": JSX.SolutionsSolutionTemplateData & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionTemplateDataElement>

      "solution-variables": Omit<JSX.SolutionsSolutionVariables, "onSolutionVariableSelected"> & JSXInternal.HTMLAttributes<HTMLSolutionsSolutionVariablesElement> & {
        "onsolutionVariableSelected"?: (event: CustomEvent<any>) => void;
      }

      "spatial-ref": Omit<JSX.SolutionsSpatialRef, "onSpatialReferenceChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsSpatialRefElement> & {
        "onspatialReferenceChange"?: (event: CustomEvent<any>) => void;
      }

      "store-manager": Omit<JSX.SolutionsStoreManager, "onStateLoaded"> & JSXInternal.HTMLAttributes<HTMLSolutionsStoreManagerElement> & {
        "onstateLoaded"?: (event: CustomEvent<any>) => void;
      };
    }
  }
}
  