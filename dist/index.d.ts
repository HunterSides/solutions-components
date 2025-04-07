import type { ArcgisSolutionAssistant } from "./components/arcgis-solution-assistant";
import type { BasemapGallery } from "./components/basemap-gallery";
import type { BufferTools } from "./components/buffer-tools";
import type { CardManager } from "./components/card-manager";
import type { ConsentManager } from "./components/consent-manager";
import type { CreateFeature } from "./components/create-feature";
import type { CreateRelatedFeature } from "./components/create-related-feature";
import type { CrowdsourceManager } from "./components/crowdsource-manager";
import type { CrowdsourceReporter } from "./components/crowdsource-reporter";
import type { DeductCalculator } from "./components/deduct-calculator";
import type { DeleteButton } from "./components/delete-button";
import type { DeleteDialog } from "./components/delete-dialog";
import type { EditCard } from "./components/edit-card";
import type { FeatureDetails } from "./components/feature-details";
import type { FeatureList } from "./components/feature-list";
import type { FloorFilter } from "./components/floor-filter";
import type { InfoCard } from "./components/info-card";
import type { JsonEditor } from "./components/json-editor";
import type { LayerList } from "./components/layer-list";
import type { LayerTable } from "./components/layer-table";
import type { MapCard } from "./components/map-card";
import type { MapDrawTools } from "./components/map-draw-tools";
import type { MapFullscreen } from "./components/map-fullscreen";
import type { MapLayerPicker } from "./components/map-layer-picker";
import type { MapLegend } from "./components/map-legend";
import type { MapPicker } from "./components/map-picker";
import type { MapSearch } from "./components/map-search";
import type { MapSelectTools } from "./components/map-select-tools";
import type { MapTools } from "./components/map-tools";
import type { PciCalculator } from "./components/pci-calculator";
import type { PdfDownload } from "./components/pdf-download";
import type { PublicNotification } from "./components/public-notification";
import type { RefineSelection } from "./components/refine-selection";
import type { SolutionConfiguration } from "./components/solution-configuration";
import type { SolutionContents } from "./components/solution-contents";
import type { SolutionItem } from "./components/solution-item";
import type { SolutionItemAccordion } from "./components/solution-item-accordion";
import type { SolutionItemDetails } from "./components/solution-item-details";
import type { SolutionItemIcon } from "./components/solution-item-icon";
import type { SolutionItemSharing } from "./components/solution-item-sharing";
import type { SolutionOrganizationVariables } from "./components/solution-organization-variables";
import type { SolutionResourceItem } from "./components/solution-resource-item";
import type { SolutionSpatialRef } from "./components/solution-spatial-ref";
import type { SolutionTemplateData } from "./components/solution-template-data";
import type { SolutionVariables } from "./components/solution-variables";
import type { SpatialRef } from "./components/spatial-ref";
import type { StoreManager } from "./components/store-manager";

/**
 * Place in this file any utility functions you wish to expose for the consumers
 * of your package
 */
export { getAssetPath, setAssetPath } from './runtime';


export interface ArcgisSolutionAssistantCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLArcgisSolutionAssistantElement;
  currentTarget: HTMLArcgisSolutionAssistantElement;
}
export interface BufferToolsCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLBufferToolsElement;
  currentTarget: HTMLBufferToolsElement;
}
export interface CardManagerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLCardManagerElement;
  currentTarget: HTMLCardManagerElement;
}
export interface ConsentManagerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLConsentManagerElement;
  currentTarget: HTMLConsentManagerElement;
}
export interface CreateFeatureCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLCreateFeatureElement;
  currentTarget: HTMLCreateFeatureElement;
}
export interface CreateRelatedFeatureCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLCreateRelatedFeatureElement;
  currentTarget: HTMLCreateRelatedFeatureElement;
}
export interface CrowdsourceManagerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLCrowdsourceManagerElement;
  currentTarget: HTMLCrowdsourceManagerElement;
}
export interface CrowdsourceReporterCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLCrowdsourceReporterElement;
  currentTarget: HTMLCrowdsourceReporterElement;
}
export interface DeductCalculatorCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLDeductCalculatorElement;
  currentTarget: HTMLDeductCalculatorElement;
}
export interface DeleteButtonCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLDeleteButtonElement;
  currentTarget: HTMLDeleteButtonElement;
}
export interface DeleteDialogCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLDeleteDialogElement;
  currentTarget: HTMLDeleteDialogElement;
}
export interface EditCardCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLEditCardElement;
  currentTarget: HTMLEditCardElement;
}
export interface FeatureDetailsCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLFeatureDetailsElement;
  currentTarget: HTMLFeatureDetailsElement;
}
export interface FeatureListCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLFeatureListElement;
  currentTarget: HTMLFeatureListElement;
}
export interface FloorFilterCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLFloorFilterElement;
  currentTarget: HTMLFloorFilterElement;
}
export interface InfoCardCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLInfoCardElement;
  currentTarget: HTMLInfoCardElement;
}
export interface LayerListCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLLayerListElement;
  currentTarget: HTMLLayerListElement;
}
export interface LayerTableCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLLayerTableElement;
  currentTarget: HTMLLayerTableElement;
}
export interface MapCardCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapCardElement;
  currentTarget: HTMLMapCardElement;
}
export interface MapDrawToolsCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapDrawToolsElement;
  currentTarget: HTMLMapDrawToolsElement;
}
export interface MapFullscreenCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapFullscreenElement;
  currentTarget: HTMLMapFullscreenElement;
}
export interface MapLayerPickerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapLayerPickerElement;
  currentTarget: HTMLMapLayerPickerElement;
}
export interface MapPickerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapPickerElement;
  currentTarget: HTMLMapPickerElement;
}
export interface MapSelectToolsCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLMapSelectToolsElement;
  currentTarget: HTMLMapSelectToolsElement;
}
export interface PublicNotificationCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLPublicNotificationElement;
  currentTarget: HTMLPublicNotificationElement;
}
export interface RefineSelectionCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLRefineSelectionElement;
  currentTarget: HTMLRefineSelectionElement;
}
export interface SolutionContentsCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSolutionContentsElement;
  currentTarget: HTMLSolutionContentsElement;
}
export interface SolutionItemAccordionCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSolutionItemAccordionElement;
  currentTarget: HTMLSolutionItemAccordionElement;
}
export interface SolutionOrganizationVariablesCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSolutionOrganizationVariablesElement;
  currentTarget: HTMLSolutionOrganizationVariablesElement;
}
export interface SolutionSpatialRefCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSolutionSpatialRefElement;
  currentTarget: HTMLSolutionSpatialRefElement;
}
export interface SolutionVariablesCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSolutionVariablesElement;
  currentTarget: HTMLSolutionVariablesElement;
}
export interface SpatialRefCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLSpatialRefElement;
  currentTarget: HTMLSpatialRefElement;
}
export interface StoreManagerCustomEvent<T> extends CustomEvent<T> {
  detail: T;
  target: HTMLStoreManagerElement;
  currentTarget: HTMLStoreManagerElement;
}

export { ToEvents, TargetedEvent } from "@arcgis/lumina";

declare global {
  interface HTMLElementTagNameMap {
    "arcgis-solution-assistant": HTMLArcgisSolutionAssistantElement;
    "basemap-gallery": HTMLBasemapGalleryElement;
    "buffer-tools": HTMLBufferToolsElement;
    "card-manager": HTMLCardManagerElement;
    "consent-manager": HTMLConsentManagerElement;
    "create-feature": HTMLCreateFeatureElement;
    "create-related-feature": HTMLCreateRelatedFeatureElement;
    "crowdsource-manager": HTMLCrowdsourceManagerElement;
    "crowdsource-reporter": HTMLCrowdsourceReporterElement;
    "deduct-calculator": HTMLDeductCalculatorElement;
    "delete-button": HTMLDeleteButtonElement;
    "delete-dialog": HTMLDeleteDialogElement;
    "edit-card": HTMLEditCardElement;
    "feature-details": HTMLFeatureDetailsElement;
    "feature-list": HTMLFeatureListElement;
    "floor-filter": HTMLFloorFilterElement;
    "info-card": HTMLInfoCardElement;
    "json-editor": HTMLJsonEditorElement;
    "layer-list": HTMLLayerListElement;
    "layer-table": HTMLLayerTableElement;
    "map-card": HTMLMapCardElement;
    "map-draw-tools": HTMLMapDrawToolsElement;
    "map-fullscreen": HTMLMapFullscreenElement;
    "map-layer-picker": HTMLMapLayerPickerElement;
    "map-legend": HTMLMapLegendElement;
    "map-picker": HTMLMapPickerElement;
    "map-search": HTMLMapSearchElement;
    "map-select-tools": HTMLMapSelectToolsElement;
    "map-tools": HTMLMapToolsElement;
    "pci-calculator": HTMLPciCalculatorElement;
    "pdf-download": HTMLPdfDownloadElement;
    "public-notification": HTMLPublicNotificationElement;
    "refine-selection": HTMLRefineSelectionElement;
    "solution-configuration": HTMLSolutionConfigurationElement;
    "solution-contents": HTMLSolutionContentsElement;
    "solution-item": HTMLSolutionItemElement;
    "solution-item-accordion": HTMLSolutionItemAccordionElement;
    "solution-item-details": HTMLSolutionItemDetailsElement;
    "solution-item-icon": HTMLSolutionItemIconElement;
    "solution-item-sharing": HTMLSolutionItemSharingElement;
    "solution-organization-variables": HTMLSolutionOrganizationVariablesElement;
    "solution-resource-item": HTMLSolutionResourceItemElement;
    "solution-spatial-ref": HTMLSolutionSpatialRefElement;
    "solution-template-data": HTMLSolutionTemplateDataElement;
    "solution-variables": HTMLSolutionVariablesElement;
    "spatial-ref": HTMLSpatialRefElement;
    "store-manager": HTMLStoreManagerElement;
  }

  interface HTMLArcgisSolutionAssistantElementEventMap {
    "arcgisCreateSolutionEvent": ArcgisSolutionAssistant["arcgisCreateSolutionEvent"]["detail"];
  }

  interface HTMLArcgisSolutionAssistantElement extends ArcgisSolutionAssistant {
    addEventListener<K extends keyof HTMLArcgisSolutionAssistantElementEventMap>(type: K, listener: (this: HTMLArcgisSolutionAssistantElement, ev: ArcgisSolutionAssistantCustomEvent<HTMLArcgisSolutionAssistantElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLArcgisSolutionAssistantElementEventMap>(type: K, listener: (this: HTMLArcgisSolutionAssistantElement, ev: ArcgisSolutionAssistantCustomEvent<HTMLArcgisSolutionAssistantElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLBasemapGalleryElement extends BasemapGallery {

  }
  interface HTMLBufferToolsElementEventMap {
    "bufferComplete": BufferTools["bufferComplete"]["detail"];
    "distanceChanged": BufferTools["distanceChanged"]["detail"];
    "unitChanged": BufferTools["unitChanged"]["detail"];
  }

  interface HTMLBufferToolsElement extends BufferTools {
    addEventListener<K extends keyof HTMLBufferToolsElementEventMap>(type: K, listener: (this: HTMLBufferToolsElement, ev: BufferToolsCustomEvent<HTMLBufferToolsElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLBufferToolsElementEventMap>(type: K, listener: (this: HTMLBufferToolsElement, ev: BufferToolsCustomEvent<HTMLBufferToolsElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLCardManagerElementEventMap {
    "backFromCreateWorkFlow": CardManager["backFromCreateWorkFlow"]["detail"];
    "createWorkFlowStarted": CardManager["createWorkFlowStarted"]["detail"];
    "featureOrRecordSubmitted": CardManager["featureOrRecordSubmitted"]["detail"];
  }

  interface HTMLCardManagerElement extends CardManager {
    addEventListener<K extends keyof HTMLCardManagerElementEventMap>(type: K, listener: (this: HTMLCardManagerElement, ev: CardManagerCustomEvent<HTMLCardManagerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLCardManagerElementEventMap>(type: K, listener: (this: HTMLCardManagerElement, ev: CardManagerCustomEvent<HTMLCardManagerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLConsentManagerElementEventMap {
    "consentGranted": ConsentManager["consentGranted"]["detail"];
  }

  interface HTMLConsentManagerElement extends ConsentManager {
    addEventListener<K extends keyof HTMLConsentManagerElementEventMap>(type: K, listener: (this: HTMLConsentManagerElement, ev: ConsentManagerCustomEvent<HTMLConsentManagerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLConsentManagerElementEventMap>(type: K, listener: (this: HTMLConsentManagerElement, ev: ConsentManagerCustomEvent<HTMLConsentManagerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLCreateFeatureElementEventMap {
    "drawComplete": CreateFeature["drawComplete"]["detail"];
    "editingAttachment": CreateFeature["editingAttachment"]["detail"];
    "fail": CreateFeature["fail"]["detail"];
    "modeChanged": CreateFeature["modeChanged"]["detail"];
    "progressStatus": CreateFeature["progressStatus"]["detail"];
    "success": CreateFeature["success"]["detail"];
  }

  interface HTMLCreateFeatureElement extends CreateFeature {
    addEventListener<K extends keyof HTMLCreateFeatureElementEventMap>(type: K, listener: (this: HTMLCreateFeatureElement, ev: CreateFeatureCustomEvent<HTMLCreateFeatureElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLCreateFeatureElementEventMap>(type: K, listener: (this: HTMLCreateFeatureElement, ev: CreateFeatureCustomEvent<HTMLCreateFeatureElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLCreateRelatedFeatureElementEventMap {
    "fail": CreateRelatedFeature["fail"]["detail"];
    "formReady": CreateRelatedFeature["formReady"]["detail"];
    "isActionPending": CreateRelatedFeature["isActionPending"]["detail"];
    "success": CreateRelatedFeature["success"]["detail"];
  }

  interface HTMLCreateRelatedFeatureElement extends CreateRelatedFeature {
    addEventListener<K extends keyof HTMLCreateRelatedFeatureElementEventMap>(type: K, listener: (this: HTMLCreateRelatedFeatureElement, ev: CreateRelatedFeatureCustomEvent<HTMLCreateRelatedFeatureElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLCreateRelatedFeatureElementEventMap>(type: K, listener: (this: HTMLCreateRelatedFeatureElement, ev: CreateRelatedFeatureCustomEvent<HTMLCreateRelatedFeatureElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLCrowdsourceManagerElementEventMap {
    "showCoverPage": CrowdsourceManager["showCoverPage"]["detail"];
    "showIntroductionWindow": CrowdsourceManager["showIntroductionWindow"]["detail"];
  }

  interface HTMLCrowdsourceManagerElement extends CrowdsourceManager {
    addEventListener<K extends keyof HTMLCrowdsourceManagerElementEventMap>(type: K, listener: (this: HTMLCrowdsourceManagerElement, ev: CrowdsourceManagerCustomEvent<HTMLCrowdsourceManagerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLCrowdsourceManagerElementEventMap>(type: K, listener: (this: HTMLCrowdsourceManagerElement, ev: CrowdsourceManagerCustomEvent<HTMLCrowdsourceManagerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLCrowdsourceReporterElementEventMap {
    "togglePanel": CrowdsourceReporter["togglePanel"]["detail"];
  }

  interface HTMLCrowdsourceReporterElement extends CrowdsourceReporter {
    addEventListener<K extends keyof HTMLCrowdsourceReporterElementEventMap>(type: K, listener: (this: HTMLCrowdsourceReporterElement, ev: CrowdsourceReporterCustomEvent<HTMLCrowdsourceReporterElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLCrowdsourceReporterElementEventMap>(type: K, listener: (this: HTMLCrowdsourceReporterElement, ev: CrowdsourceReporterCustomEvent<HTMLCrowdsourceReporterElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLDeductCalculatorElementEventMap {
    "deductValueComplete": DeductCalculator["deductValueComplete"]["detail"];
  }

  interface HTMLDeductCalculatorElement extends DeductCalculator {
    addEventListener<K extends keyof HTMLDeductCalculatorElementEventMap>(type: K, listener: (this: HTMLDeductCalculatorElement, ev: DeductCalculatorCustomEvent<HTMLDeductCalculatorElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLDeductCalculatorElementEventMap>(type: K, listener: (this: HTMLDeductCalculatorElement, ev: DeductCalculatorCustomEvent<HTMLDeductCalculatorElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLDeleteButtonElementEventMap {
    "editsComplete": DeleteButton["editsComplete"]["detail"];
  }

  interface HTMLDeleteButtonElement extends DeleteButton {
    addEventListener<K extends keyof HTMLDeleteButtonElementEventMap>(type: K, listener: (this: HTMLDeleteButtonElement, ev: DeleteButtonCustomEvent<HTMLDeleteButtonElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLDeleteButtonElementEventMap>(type: K, listener: (this: HTMLDeleteButtonElement, ev: DeleteButtonCustomEvent<HTMLDeleteButtonElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLDeleteDialogElementEventMap {
    "deleteDialogClose": DeleteDialog["deleteDialogClose"]["detail"];
    "editsComplete": DeleteDialog["editsComplete"]["detail"];
  }

  interface HTMLDeleteDialogElement extends DeleteDialog {
    addEventListener<K extends keyof HTMLDeleteDialogElementEventMap>(type: K, listener: (this: HTMLDeleteDialogElement, ev: DeleteDialogCustomEvent<HTMLDeleteDialogElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLDeleteDialogElementEventMap>(type: K, listener: (this: HTMLDeleteDialogElement, ev: DeleteDialogCustomEvent<HTMLDeleteDialogElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLEditCardElementEventMap {
    "closeEdit": EditCard["closeEdit"]["detail"];
    "editorInitialized": EditCard["editorInitialized"]["detail"];
    "editsComplete": EditCard["editsComplete"]["detail"];
    "refreshGraphics": EditCard["refreshGraphics"]["detail"];
  }

  interface HTMLEditCardElement extends EditCard {
    addEventListener<K extends keyof HTMLEditCardElementEventMap>(type: K, listener: (this: HTMLEditCardElement, ev: EditCardCustomEvent<HTMLEditCardElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLEditCardElementEventMap>(type: K, listener: (this: HTMLEditCardElement, ev: EditCardCustomEvent<HTMLEditCardElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLFeatureDetailsElementEventMap {
    "addComment": FeatureDetails["addComment"]["detail"];
    "commentSelect": FeatureDetails["commentSelect"]["detail"];
    "featureSelectionChange": FeatureDetails["featureSelectionChange"]["detail"];
    "likeOrDislikeClicked": FeatureDetails["likeOrDislikeClicked"]["detail"];
    "loadingStatus": FeatureDetails["loadingStatus"]["detail"];
  }

  interface HTMLFeatureDetailsElement extends FeatureDetails {
    addEventListener<K extends keyof HTMLFeatureDetailsElementEventMap>(type: K, listener: (this: HTMLFeatureDetailsElement, ev: FeatureDetailsCustomEvent<HTMLFeatureDetailsElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLFeatureDetailsElementEventMap>(type: K, listener: (this: HTMLFeatureDetailsElement, ev: FeatureDetailsCustomEvent<HTMLFeatureDetailsElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLFeatureListElementEventMap {
    "featureSelect": FeatureList["featureSelect"]["detail"];
  }

  interface HTMLFeatureListElement extends FeatureList {
    addEventListener<K extends keyof HTMLFeatureListElementEventMap>(type: K, listener: (this: HTMLFeatureListElement, ev: FeatureListCustomEvent<HTMLFeatureListElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLFeatureListElementEventMap>(type: K, listener: (this: HTMLFeatureListElement, ev: FeatureListCustomEvent<HTMLFeatureListElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLFloorFilterElementEventMap {
    "facilityChanged": FloorFilter["facilityChanged"]["detail"];
    "levelChanged": FloorFilter["levelChanged"]["detail"];
    "siteChanged": FloorFilter["siteChanged"]["detail"];
  }

  interface HTMLFloorFilterElement extends FloorFilter {
    addEventListener<K extends keyof HTMLFloorFilterElementEventMap>(type: K, listener: (this: HTMLFloorFilterElement, ev: FloorFilterCustomEvent<HTMLFloorFilterElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLFloorFilterElementEventMap>(type: K, listener: (this: HTMLFloorFilterElement, ev: FloorFilterCustomEvent<HTMLFloorFilterElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLInfoCardElementEventMap {
    "clearSelection": InfoCard["clearSelection"]["detail"];
    "popupClosed": InfoCard["popupClosed"]["detail"];
    "selectionChanged": InfoCard["selectionChanged"]["detail"];
  }

  interface HTMLInfoCardElement extends InfoCard {
    addEventListener<K extends keyof HTMLInfoCardElementEventMap>(type: K, listener: (this: HTMLInfoCardElement, ev: InfoCardCustomEvent<HTMLInfoCardElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLInfoCardElementEventMap>(type: K, listener: (this: HTMLInfoCardElement, ev: InfoCardCustomEvent<HTMLInfoCardElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLJsonEditorElement extends JsonEditor {

  }
  interface HTMLLayerListElementEventMap {
    "layerSelect": LayerList["layerSelect"]["detail"];
    "layersListLoaded": LayerList["layersListLoaded"]["detail"];
  }

  interface HTMLLayerListElement extends LayerList {
    addEventListener<K extends keyof HTMLLayerListElementEventMap>(type: K, listener: (this: HTMLLayerListElement, ev: LayerListCustomEvent<HTMLLayerListElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLLayerListElementEventMap>(type: K, listener: (this: HTMLLayerListElement, ev: LayerListCustomEvent<HTMLLayerListElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLLayerTableElementEventMap {
    "featureSelectionChange": LayerTable["featureSelectionChange"]["detail"];
    "showDelete": LayerTable["showDelete"]["detail"];
    "toggleFilter": LayerTable["toggleFilter"]["detail"];
  }

  interface HTMLLayerTableElement extends LayerTable {
    addEventListener<K extends keyof HTMLLayerTableElementEventMap>(type: K, listener: (this: HTMLLayerTableElement, ev: LayerTableCustomEvent<HTMLLayerTableElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLLayerTableElementEventMap>(type: K, listener: (this: HTMLLayerTableElement, ev: LayerTableCustomEvent<HTMLLayerTableElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapCardElementEventMap {
    "beforeMapChanged": MapCard["beforeMapChanged"]["detail"];
    "clearSelection": MapCard["clearSelection"]["detail"];
    "mapChanged": MapCard["mapChanged"]["detail"];
    "toggleFilter": MapCard["toggleFilter"]["detail"];
  }

  interface HTMLMapCardElement extends MapCard {
    addEventListener<K extends keyof HTMLMapCardElementEventMap>(type: K, listener: (this: HTMLMapCardElement, ev: MapCardCustomEvent<HTMLMapCardElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapCardElementEventMap>(type: K, listener: (this: HTMLMapCardElement, ev: MapCardCustomEvent<HTMLMapCardElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapDrawToolsElementEventMap {
    "drawRedo": MapDrawTools["drawRedo"]["detail"];
    "drawUndo": MapDrawTools["drawUndo"]["detail"];
    "selectionLoadingChange": MapDrawTools["selectionLoadingChange"]["detail"];
    "sketchGraphicsChange": MapDrawTools["sketchGraphicsChange"]["detail"];
  }

  interface HTMLMapDrawToolsElement extends MapDrawTools {
    addEventListener<K extends keyof HTMLMapDrawToolsElementEventMap>(type: K, listener: (this: HTMLMapDrawToolsElement, ev: MapDrawToolsCustomEvent<HTMLMapDrawToolsElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapDrawToolsElementEventMap>(type: K, listener: (this: HTMLMapDrawToolsElement, ev: MapDrawToolsCustomEvent<HTMLMapDrawToolsElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapFullscreenElementEventMap {
    "fullscreenStateChange": MapFullscreen["fullscreenStateChange"]["detail"];
  }

  interface HTMLMapFullscreenElement extends MapFullscreen {
    addEventListener<K extends keyof HTMLMapFullscreenElementEventMap>(type: K, listener: (this: HTMLMapFullscreenElement, ev: MapFullscreenCustomEvent<HTMLMapFullscreenElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapFullscreenElementEventMap>(type: K, listener: (this: HTMLMapFullscreenElement, ev: MapFullscreenCustomEvent<HTMLMapFullscreenElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapLayerPickerElementEventMap {
    "beforeLayerSelectionChange": MapLayerPicker["beforeLayerSelectionChange"]["detail"];
    "idsFound": MapLayerPicker["idsFound"]["detail"];
    "layerSelectionChange": MapLayerPicker["layerSelectionChange"]["detail"];
    "noLayersFound": MapLayerPicker["noLayersFound"]["detail"];
  }

  interface HTMLMapLayerPickerElement extends MapLayerPicker {
    addEventListener<K extends keyof HTMLMapLayerPickerElementEventMap>(type: K, listener: (this: HTMLMapLayerPickerElement, ev: MapLayerPickerCustomEvent<HTMLMapLayerPickerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapLayerPickerElementEventMap>(type: K, listener: (this: HTMLMapLayerPickerElement, ev: MapLayerPickerCustomEvent<HTMLMapLayerPickerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapLegendElement extends MapLegend {

  }
  interface HTMLMapPickerElementEventMap {
    "beforeMapInfoChange": MapPicker["beforeMapInfoChange"]["detail"];
    "mapInfoChange": MapPicker["mapInfoChange"]["detail"];
  }

  interface HTMLMapPickerElement extends MapPicker {
    addEventListener<K extends keyof HTMLMapPickerElementEventMap>(type: K, listener: (this: HTMLMapPickerElement, ev: MapPickerCustomEvent<HTMLMapPickerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapPickerElementEventMap>(type: K, listener: (this: HTMLMapPickerElement, ev: MapPickerCustomEvent<HTMLMapPickerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapSearchElement extends MapSearch {

  }
  interface HTMLMapSelectToolsElementEventMap {
    "selectionSetChange": MapSelectTools["selectionSetChange"]["detail"];
  }

  interface HTMLMapSelectToolsElement extends MapSelectTools {
    addEventListener<K extends keyof HTMLMapSelectToolsElementEventMap>(type: K, listener: (this: HTMLMapSelectToolsElement, ev: MapSelectToolsCustomEvent<HTMLMapSelectToolsElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLMapSelectToolsElementEventMap>(type: K, listener: (this: HTMLMapSelectToolsElement, ev: MapSelectToolsCustomEvent<HTMLMapSelectToolsElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLMapToolsElement extends MapTools {

  }
  interface HTMLPciCalculatorElement extends PciCalculator {

  }
  interface HTMLPdfDownloadElement extends PdfDownload {

  }
  interface HTMLPublicNotificationElementEventMap {
    "searchConfigurationChange": PublicNotification["searchConfigurationChange"]["detail"];
  }

  interface HTMLPublicNotificationElement extends PublicNotification {
    addEventListener<K extends keyof HTMLPublicNotificationElementEventMap>(type: K, listener: (this: HTMLPublicNotificationElement, ev: PublicNotificationCustomEvent<HTMLPublicNotificationElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLPublicNotificationElementEventMap>(type: K, listener: (this: HTMLPublicNotificationElement, ev: PublicNotificationCustomEvent<HTMLPublicNotificationElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLRefineSelectionElementEventMap {
    "selectionLoadingChange": RefineSelection["selectionLoadingChange"]["detail"];
    "selectionSetsChanged": RefineSelection["selectionSetsChanged"]["detail"];
  }

  interface HTMLRefineSelectionElement extends RefineSelection {
    addEventListener<K extends keyof HTMLRefineSelectionElementEventMap>(type: K, listener: (this: HTMLRefineSelectionElement, ev: RefineSelectionCustomEvent<HTMLRefineSelectionElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLRefineSelectionElementEventMap>(type: K, listener: (this: HTMLRefineSelectionElement, ev: RefineSelectionCustomEvent<HTMLRefineSelectionElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSolutionConfigurationElement extends SolutionConfiguration {

  }
  interface HTMLSolutionContentsElementEventMap {
    "solutionItemSelected": SolutionContents["solutionItemSelected"]["detail"];
  }

  interface HTMLSolutionContentsElement extends SolutionContents {
    addEventListener<K extends keyof HTMLSolutionContentsElementEventMap>(type: K, listener: (this: HTMLSolutionContentsElement, ev: SolutionContentsCustomEvent<HTMLSolutionContentsElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSolutionContentsElementEventMap>(type: K, listener: (this: HTMLSolutionContentsElement, ev: SolutionContentsCustomEvent<HTMLSolutionContentsElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSolutionItemElement extends SolutionItem {

  }
  interface HTMLSolutionItemAccordionElementEventMap {
    "solutionItemHover": SolutionItemAccordion["solutionItemHover"]["detail"];
    "solutionItemSelect": SolutionItemAccordion["solutionItemSelect"]["detail"];
    "solutionTypeHover": SolutionItemAccordion["solutionTypeHover"]["detail"];
  }

  interface HTMLSolutionItemAccordionElement extends SolutionItemAccordion {
    addEventListener<K extends keyof HTMLSolutionItemAccordionElementEventMap>(type: K, listener: (this: HTMLSolutionItemAccordionElement, ev: SolutionItemAccordionCustomEvent<HTMLSolutionItemAccordionElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSolutionItemAccordionElementEventMap>(type: K, listener: (this: HTMLSolutionItemAccordionElement, ev: SolutionItemAccordionCustomEvent<HTMLSolutionItemAccordionElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSolutionItemDetailsElement extends SolutionItemDetails {

  }
  interface HTMLSolutionItemIconElement extends SolutionItemIcon {

  }
  interface HTMLSolutionItemSharingElement extends SolutionItemSharing {

  }
  interface HTMLSolutionOrganizationVariablesElementEventMap {
    "organizationVariableSelected": SolutionOrganizationVariables["organizationVariableSelected"]["detail"];
  }

  interface HTMLSolutionOrganizationVariablesElement extends SolutionOrganizationVariables {
    addEventListener<K extends keyof HTMLSolutionOrganizationVariablesElementEventMap>(type: K, listener: (this: HTMLSolutionOrganizationVariablesElement, ev: SolutionOrganizationVariablesCustomEvent<HTMLSolutionOrganizationVariablesElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSolutionOrganizationVariablesElementEventMap>(type: K, listener: (this: HTMLSolutionOrganizationVariablesElement, ev: SolutionOrganizationVariablesCustomEvent<HTMLSolutionOrganizationVariablesElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSolutionResourceItemElement extends SolutionResourceItem {

  }
  interface HTMLSolutionSpatialRefElementEventMap {
    "enableDefaultSpatialReferenceChange": SolutionSpatialRef["enableDefaultSpatialReferenceChange"]["detail"];
    "enabledSpatialReferenceChange": SolutionSpatialRef["enabledSpatialReferenceChange"]["detail"];
    "featureServiceSpatialReferenceChange": SolutionSpatialRef["featureServiceSpatialReferenceChange"]["detail"];
  }

  interface HTMLSolutionSpatialRefElement extends SolutionSpatialRef {
    addEventListener<K extends keyof HTMLSolutionSpatialRefElementEventMap>(type: K, listener: (this: HTMLSolutionSpatialRefElement, ev: SolutionSpatialRefCustomEvent<HTMLSolutionSpatialRefElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSolutionSpatialRefElementEventMap>(type: K, listener: (this: HTMLSolutionSpatialRefElement, ev: SolutionSpatialRefCustomEvent<HTMLSolutionSpatialRefElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSolutionTemplateDataElement extends SolutionTemplateData {

  }
  interface HTMLSolutionVariablesElementEventMap {
    "solutionVariableSelected": SolutionVariables["solutionVariableSelected"]["detail"];
  }

  interface HTMLSolutionVariablesElement extends SolutionVariables {
    addEventListener<K extends keyof HTMLSolutionVariablesElementEventMap>(type: K, listener: (this: HTMLSolutionVariablesElement, ev: SolutionVariablesCustomEvent<HTMLSolutionVariablesElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSolutionVariablesElementEventMap>(type: K, listener: (this: HTMLSolutionVariablesElement, ev: SolutionVariablesCustomEvent<HTMLSolutionVariablesElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLSpatialRefElementEventMap {
    "spatialReferenceChange": SpatialRef["spatialReferenceChange"]["detail"];
  }

  interface HTMLSpatialRefElement extends SpatialRef {
    addEventListener<K extends keyof HTMLSpatialRefElementEventMap>(type: K, listener: (this: HTMLSpatialRefElement, ev: SpatialRefCustomEvent<HTMLSpatialRefElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLSpatialRefElementEventMap>(type: K, listener: (this: HTMLSpatialRefElement, ev: SpatialRefCustomEvent<HTMLSpatialRefElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
  interface HTMLStoreManagerElementEventMap {
    "stateLoaded": StoreManager["stateLoaded"]["detail"];
  }

  interface HTMLStoreManagerElement extends StoreManager {
    addEventListener<K extends keyof HTMLStoreManagerElementEventMap>(type: K, listener: (this: HTMLStoreManagerElement, ev: StoreManagerCustomEvent<HTMLStoreManagerElementEventMap[K]>) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener<K extends keyof HTMLStoreManagerElementEventMap>(type: K, listener: (this: HTMLStoreManagerElement, ev: StoreManagerCustomEvent<HTMLStoreManagerElementEventMap[K]>) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): void;
  }
}