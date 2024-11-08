
import { JSXInternal } from "preact/src/jsx";
import { JSX } from "./components";

declare module "preact/src/jsx" {
  namespace JSXInternal {
    interface IntrinsicElements {
      
      "card-manager": Omit<JSX.SolutionsCardManager, "onCreateWorkFlowStarted" | "onBackFromCreateWorkFlow" | "onFeatureOrRecordSubmitted"> & JSXInternal.HTMLAttributes<HTMLSolutionsCardManagerElement> & {
        "oncreateWorkFlowStarted"?: (event: CustomEvent<any>) => void;
        "onbackFromCreateWorkFlow"?: (event: CustomEvent<any>) => void;
        "onfeatureOrRecordSubmitted"?: (event: CustomEvent<any>) => void;
      }

      "crowdsource-manager": Omit<JSX.SolutionsCrowdsourceManager, "onShowIntroductionWindow" | "onShowCoverPage" | "onFeatureSelectionChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsCrowdsourceManagerElement> & {
        "onshowIntroductionWindow"?: (event: CustomEvent<any>) => void;
        "onshowCoverPage"?: (event: CustomEvent<any>) => void;
        "onfeatureSelectionChange"?: (event: CustomEvent<any>) => void;
      }

      "edit-card": Omit<JSX.SolutionsEditCard, "onCloseEdit"> & JSXInternal.HTMLAttributes<HTMLSolutionsEditCardElement> & {
        "oncloseEdit"?: (event: CustomEvent<any>) => void;
      }

      "info-card": Omit<JSX.SolutionsInfoCard, "onPopupClosed" | "onSelectionChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsInfoCardElement> & {
        "onpopupClosed"?: (event: CustomEvent<any>) => void;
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

      "map-card": Omit<JSX.SolutionsMapCard, "onMapChanged" | "onBeforeMapChanged"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapCardElement> & {
        "onmapChanged"?: (event: CustomEvent<any>) => void;
        "onbeforeMapChanged"?: (event: CustomEvent<any>) => void;
      }

      "map-layer-picker": Omit<JSX.SolutionsMapLayerPicker, "onIdsFound" | "onNoLayersFound" | "onLayerSelectionChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapLayerPickerElement> & {
        "onidsFound"?: (event: CustomEvent<any>) => void;
        "onnoLayersFound"?: (event: CustomEvent<any>) => void;
        "onlayerSelectionChange"?: (event: CustomEvent<any>) => void;
      }

      "map-picker": Omit<JSX.SolutionsMapPicker, "onMapInfoChange"> & JSXInternal.HTMLAttributes<HTMLSolutionsMapPickerElement> & {
        "onmapInfoChange"?: (event: CustomEvent<any>) => void;
      };
    }
  }
}
  