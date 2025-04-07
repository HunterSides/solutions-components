/// <reference types="../index.d.ts" />
import type { ArcgisSolutionAssistant } from "../components/arcgis-solution-assistant";
import type { BasemapGallery } from "../components/basemap-gallery";
import type { BufferTools } from "../components/buffer-tools";
import type { CardManager } from "../components/card-manager";
import type { ConsentManager } from "../components/consent-manager";
import type { CreateFeature } from "../components/create-feature";
import type { CreateRelatedFeature } from "../components/create-related-feature";
import type { CrowdsourceManager } from "../components/crowdsource-manager";
import type { CrowdsourceReporter } from "../components/crowdsource-reporter";
import type { DeductCalculator } from "../components/deduct-calculator";
import type { DeleteButton } from "../components/delete-button";
import type { DeleteDialog } from "../components/delete-dialog";
import type { EditCard } from "../components/edit-card";
import type { FeatureDetails } from "../components/feature-details";
import type { FeatureList } from "../components/feature-list";
import type { FloorFilter } from "../components/floor-filter";
import type { InfoCard } from "../components/info-card";
import type { JsonEditor } from "../components/json-editor";
import type { LayerList } from "../components/layer-list";
import type { LayerTable } from "../components/layer-table";
import type { MapCard } from "../components/map-card";
import type { MapDrawTools } from "../components/map-draw-tools";
import type { MapFullscreen } from "../components/map-fullscreen";
import type { MapLayerPicker } from "../components/map-layer-picker";
import type { MapLegend } from "../components/map-legend";
import type { MapPicker } from "../components/map-picker";
import type { MapSearch } from "../components/map-search";
import type { MapSelectTools } from "../components/map-select-tools";
import type { MapTools } from "../components/map-tools";
import type { PciCalculator } from "../components/pci-calculator";
import type { PdfDownload } from "../components/pdf-download";
import type { PublicNotification } from "../components/public-notification";
import type { RefineSelection } from "../components/refine-selection";
import type { SolutionConfiguration } from "../components/solution-configuration";
import type { SolutionContents } from "../components/solution-contents";
import type { SolutionItem } from "../components/solution-item";
import type { SolutionItemAccordion } from "../components/solution-item-accordion";
import type { SolutionItemDetails } from "../components/solution-item-details";
import type { SolutionItemIcon } from "../components/solution-item-icon";
import type { SolutionItemSharing } from "../components/solution-item-sharing";
import type { SolutionOrganizationVariables } from "../components/solution-organization-variables";
import type { SolutionResourceItem } from "../components/solution-resource-item";
import type { SolutionSpatialRef } from "../components/solution-spatial-ref";
import type { SolutionTemplateData } from "../components/solution-template-data";
import type { SolutionVariables } from "../components/solution-variables";
import type { SpatialRef } from "../components/spatial-ref";
import type { StoreManager } from "../components/store-manager";
import type { HTMLProps } from 'react';
import type { EventHandler } from "@arcgis/lumina"; 

interface ReactArcgisSolutionAssistant extends Partial<Pick<ArcgisSolutionAssistant, 'AIServerUrl' | 'token'>>, HTMLProps<HTMLArcgisSolutionAssistantElement> {
  onarcgisCreateSolutionEvent?: EventHandler<HTMLArcgisSolutionAssistantElement["arcgisCreateSolutionEvent"]>;
}

interface ReactBasemapGallery extends Partial<Pick<BasemapGallery, 'basemapConfig' | 'basemapWidget' | 'mapView'>>, HTMLProps<HTMLBasemapGalleryElement> {
}

interface ReactBufferTools extends Partial<Pick<BufferTools, 'appearance' | 'disabled' | 'distance' | 'geometries' | 'locale' | 'max' | 'min' | 'sliderTicks' | 'unionResults' | 'unit'>>, HTMLProps<HTMLBufferToolsElement> {
  onbufferComplete?: EventHandler<HTMLBufferToolsElement["bufferComplete"]>;
  ondistanceChanged?: EventHandler<HTMLBufferToolsElement["distanceChanged"]>;
  onunitChanged?: EventHandler<HTMLBufferToolsElement["unitChanged"]>;
}

interface ReactCardManager extends Partial<Pick<CardManager, 'customInfoText' | 'enableCreateFeatures' | 'enableEditGeometry' | 'enableSnapping' | 'isMobile' | 'layer' | 'locale' | 'mapView' | 'selectedFeaturesIds' | 'selectingFeatureFromMap' | 'zoomAndScrollToSelected'>>, HTMLProps<HTMLCardManagerElement> {
  onbackFromCreateWorkFlow?: EventHandler<HTMLCardManagerElement["backFromCreateWorkFlow"]>;
  oncreateWorkFlowStarted?: EventHandler<HTMLCardManagerElement["createWorkFlowStarted"]>;
  onfeatureOrRecordSubmitted?: EventHandler<HTMLCardManagerElement["featureOrRecordSubmitted"]>;
}

interface ReactConsentManager extends Required<Pick<ConsentManager, 'firstUseVar'>>, Partial<Pick<ConsentManager, 'amazonAppId' | 'amazonAppName' | 'amazonUserPoolID' | 'amazonVersion' | 'locale' | 'measurementIds' | 'portal'>>, HTMLProps<HTMLConsentManagerElement> {
  onconsentGranted?: EventHandler<HTMLConsentManagerElement["consentGranted"]>;
}

interface ReactCreateFeature extends Partial<Pick<CreateFeature, 'customizeSubmit' | 'enableSearch' | 'enableSnapping' | 'floorLevel' | 'formElements' | 'isMobile' | 'locale' | 'mapView' | 'searchConfiguration' | 'selectedLayerId' | 'showGuidingMsg' | 'submitNewReportsMessage'>>, HTMLProps<HTMLCreateFeatureElement> {
  ondrawComplete?: EventHandler<HTMLCreateFeatureElement["drawComplete"]>;
  oneditingAttachment?: EventHandler<HTMLCreateFeatureElement["editingAttachment"]>;
  onfail?: EventHandler<HTMLCreateFeatureElement["fail"]>;
  onmodeChanged?: EventHandler<HTMLCreateFeatureElement["modeChanged"]>;
  onprogressStatus?: EventHandler<HTMLCreateFeatureElement["progressStatus"]>;
  onsuccess?: EventHandler<HTMLCreateFeatureElement["success"]>;
}

interface ReactCreateRelatedFeature extends Partial<Pick<CreateRelatedFeature, 'customizeSubmit' | 'enableSnapping' | 'locale' | 'mapView' | 'selectedFeature' | 'showGuidingMsg' | 'table'>>, HTMLProps<HTMLCreateRelatedFeatureElement> {
  onfail?: EventHandler<HTMLCreateRelatedFeatureElement["fail"]>;
  onformReady?: EventHandler<HTMLCreateRelatedFeatureElement["formReady"]>;
  onisActionPending?: EventHandler<HTMLCreateRelatedFeatureElement["isActionPending"]>;
  onsuccess?: EventHandler<HTMLCreateRelatedFeatureElement["success"]>;
}

interface ReactCrowdsourceManager extends Partial<Pick<CrowdsourceManager, 'appLayout' | 'appProxies' | 'basemapConfig' | 'coverPageEnabled' | 'customInfoText' | 'defaultAppLayout' | 'defaultCenter' | 'defaultGlobalId' | 'defaultLayer' | 'defaultLevel' | 'defaultOid' | 'defaultWebmap' | 'enableAutoRefresh' | 'enableBasemap' | 'enableColumnReorder' | 'enableCSV' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSnapping' | 'enableZoom' | 'honorMapFieldSettings' | 'introductionWindowEnabled' | 'locale' | 'mapInfos' | 'onlyShowUpdatableLayers' | 'popupHeaderColor' | 'popupHeaderHoverColor' | 'popupHeaderHoverTextColor' | 'popupHeaderTextColor' | 'searchConfiguration' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'theme' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, HTMLProps<HTMLCrowdsourceManagerElement> {
  onshowCoverPage?: EventHandler<HTMLCrowdsourceManagerElement["showCoverPage"]>;
  onshowIntroductionWindow?: EventHandler<HTMLCrowdsourceManagerElement["showIntroductionWindow"]>;
}

interface ReactCrowdsourceReporter extends Partial<Pick<CrowdsourceReporter, 'center' | 'commentButtonText' | 'commentSubmittedMessage' | 'defaultWebmap' | 'description' | 'enableAnonymousAccess' | 'enableAnonymousComments' | 'enableComments' | 'enableHome' | 'enableLogin' | 'enableNewReports' | 'enableSearch' | 'enableSnapping' | 'enableZoom' | 'filterByMapExtent' | 'floorLevel' | 'isMobile' | 'layerExpressions' | 'layerId' | 'level' | 'locale' | 'loginTitle' | 'mapInfos' | 'mapView' | 'objectId' | 'reportButtonText' | 'reportingOptions' | 'reportsHeader' | 'reportSubmittedMessage' | 'searchConfiguration' | 'showComments' | 'showFeatureSymbol' | 'showFullCommentTitle' | 'showMyReportsOnly' | 'showUserImageInCommentsList' | 'sortOption' | 'submitNewReportsMessage' | 'theme' | 'zoomToScale'>>, HTMLProps<HTMLCrowdsourceReporterElement> {
  ontogglePanel?: EventHandler<HTMLCrowdsourceReporterElement["togglePanel"]>;
}

interface ReactDeductCalculator extends HTMLProps<HTMLDeductCalculatorElement> {
  ondeductValueComplete?: EventHandler<HTMLDeductCalculatorElement["deductValueComplete"]>;
}

interface ReactDeleteButton extends Partial<Pick<DeleteButton, 'buttonType' | 'deleteDialog' | 'disabled' | 'icon' | 'ids' | 'layer' | 'locale'>>, HTMLProps<HTMLDeleteButtonElement> {
  oneditsComplete?: EventHandler<HTMLDeleteButtonElement["editsComplete"]>;
}

interface ReactDeleteDialog extends Partial<Pick<DeleteDialog, 'ids' | 'layer' | 'locale' | 'open'>>, HTMLProps<HTMLDeleteDialogElement> {
  ondeleteDialogClose?: EventHandler<HTMLDeleteDialogElement["deleteDialogClose"]>;
  oneditsComplete?: EventHandler<HTMLDeleteDialogElement["editsComplete"]>;
}

interface ReactEditCard extends Partial<Pick<EditCard, 'enableEditGeometry' | 'enableSnapping' | 'graphicIndex' | 'graphics' | 'locale' | 'mapView' | 'open'>>, HTMLProps<HTMLEditCardElement> {
  oncloseEdit?: EventHandler<HTMLEditCardElement["closeEdit"]>;
  oneditorInitialized?: EventHandler<HTMLEditCardElement["editorInitialized"]>;
  oneditsComplete?: EventHandler<HTMLEditCardElement["editsComplete"]>;
  onrefreshGraphics?: EventHandler<HTMLEditCardElement["refreshGraphics"]>;
}

interface ReactFeatureDetails extends Partial<Pick<FeatureDetails, 'enableSnapping' | 'graphics' | 'layerItemsHash' | 'locale' | 'mapView' | 'reportingOptions' | 'showFullCommentTitle' | 'showUserImageInCommentsList'>>, HTMLProps<HTMLFeatureDetailsElement> {
  onaddComment?: EventHandler<HTMLFeatureDetailsElement["addComment"]>;
  oncommentSelect?: EventHandler<HTMLFeatureDetailsElement["commentSelect"]>;
  onfeatureSelectionChange?: EventHandler<HTMLFeatureDetailsElement["featureSelectionChange"]>;
  onlikeOrDislikeClicked?: EventHandler<HTMLFeatureDetailsElement["likeOrDislikeClicked"]>;
  onloadingStatus?: EventHandler<HTMLFeatureDetailsElement["loadingStatus"]>;
}

interface ReactFeatureList extends Partial<Pick<FeatureList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'highlightOnHover' | 'highlightOnMap' | 'locale' | 'mapView' | 'noFeaturesFoundMsg' | 'pageSize' | 'reportingOptions' | 'selectedLayerId' | 'showErrorWhenNoFeatures' | 'showFeatureSymbol' | 'showFullTitle' | 'showInitialLoading' | 'showUserImageInList' | 'sortingInfo' | 'textSize' | 'whereClause'>>, HTMLProps<HTMLFeatureListElement> {
  onfeatureSelect?: EventHandler<HTMLFeatureListElement["featureSelect"]>;
}

interface ReactFloorFilter extends Partial<Pick<FloorFilter, 'enabled' | 'floorFilterWidget' | 'mapView'>>, HTMLProps<HTMLFloorFilterElement> {
  onfacilityChanged?: EventHandler<HTMLFloorFilterElement["facilityChanged"]>;
  onlevelChanged?: EventHandler<HTMLFloorFilterElement["levelChanged"]>;
  onsiteChanged?: EventHandler<HTMLFloorFilterElement["siteChanged"]>;
}

interface ReactInfoCard extends Partial<Pick<InfoCard, 'allowEditing' | 'enableEditGeometry' | 'enableSnapping' | 'graphics' | 'highlightEnabled' | 'isLoading' | 'isMobile' | 'locale' | 'mapView' | 'paginationEnabled' | 'position' | 'showCloseBtn'>>, HTMLProps<HTMLInfoCardElement> {
  onclearSelection?: EventHandler<HTMLInfoCardElement["clearSelection"]>;
  onpopupClosed?: EventHandler<HTMLInfoCardElement["popupClosed"]>;
  onselectionChanged?: EventHandler<HTMLInfoCardElement["selectionChanged"]>;
}

interface ReactJsonEditor extends Partial<Pick<JsonEditor, 'hasChanges' | 'hasErrors' | 'instanceid' | 'locale' | 'value'>>, HTMLProps<HTMLJsonEditorElement> {
}

interface ReactLayerList extends Partial<Pick<LayerList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'layers' | 'locale' | 'mapView' | 'showFeatureCount' | 'showNextIcon'>>, HTMLProps<HTMLLayerListElement> {
  onlayerSelect?: EventHandler<HTMLLayerListElement["layerSelect"]>;
  onlayersListLoaded?: EventHandler<HTMLLayerListElement["layersListLoaded"]>;
}

interface ReactLayerTable extends Partial<Pick<LayerTable, 'appLayout' | 'createFilterModal' | 'defaultGlobalId' | 'defaultLayerId' | 'defaultOid' | 'enableAutoRefresh' | 'enableColumnReorder' | 'enableCSV' | 'enableInlineEdit' | 'enableShare' | 'honorMapFieldSettings' | 'isMobile' | 'locale' | 'mapHidden' | 'mapInfo' | 'mapView' | 'onlyShowUpdatableLayers' | 'selectedIds' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, HTMLProps<HTMLLayerTableElement> {
  onfeatureSelectionChange?: EventHandler<HTMLLayerTableElement["featureSelectionChange"]>;
  onshowDelete?: EventHandler<HTMLLayerTableElement["showDelete"]>;
  ontoggleFilter?: EventHandler<HTMLLayerTableElement["toggleFilter"]>;
}

interface ReactMapCard extends Partial<Pick<MapCard, 'appLayout' | 'appProxies' | 'basemapConfig' | 'defaultLayerId' | 'defaultWebmapId' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSingleExpand' | 'hide' | 'homeZoomIndex' | 'homeZoomPosition' | 'homeZoomToolsSize' | 'isMapLayout' | 'isMobile' | 'locale' | 'mapInfo' | 'mapInfos' | 'mapView' | 'mapWidgetsIndex' | 'mapWidgetsPosition' | 'mapWidgetsSize' | 'onlyShowUpdatableLayers' | 'selectedFeaturesIds' | 'selectedLayer' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'stackTools' | 'theme' | 'toolOrder' | 'zoomToScale'>>, HTMLProps<HTMLMapCardElement> {
  onbeforeMapChanged?: EventHandler<HTMLMapCardElement["beforeMapChanged"]>;
  onclearSelection?: EventHandler<HTMLMapCardElement["clearSelection"]>;
  onmapChanged?: EventHandler<HTMLMapCardElement["mapChanged"]>;
  ontoggleFilter?: EventHandler<HTMLMapCardElement["toggleFilter"]>;
}

interface ReactMapDrawTools extends Partial<Pick<MapDrawTools, 'active' | 'drawMode' | 'editGraphicsEnabled' | 'graphics' | 'locale' | 'mapView' | 'pointSymbol' | 'polygonSymbol' | 'polylineSymbol' | 'redoEnabled' | 'undoEnabled'>>, HTMLProps<HTMLMapDrawToolsElement> {
  ondrawRedo?: EventHandler<HTMLMapDrawToolsElement["drawRedo"]>;
  ondrawUndo?: EventHandler<HTMLMapDrawToolsElement["drawUndo"]>;
  onselectionLoadingChange?: EventHandler<HTMLMapDrawToolsElement["selectionLoadingChange"]>;
  onsketchGraphicsChange?: EventHandler<HTMLMapDrawToolsElement["sketchGraphicsChange"]>;
}

interface ReactMapFullscreen extends Partial<Pick<MapFullscreen, 'fullscreenWidget' | 'mapView'>>, HTMLProps<HTMLMapFullscreenElement> {
  onfullscreenStateChange?: EventHandler<HTMLMapFullscreenElement["fullscreenStateChange"]>;
}

interface ReactMapLayerPicker extends Partial<Pick<MapLayerPicker, 'appearance' | 'defaultLayerId' | 'display' | 'enabledLayerIds' | 'enabledTableIds' | 'height' | 'isMobile' | 'locale' | 'mapView' | 'onlyShowUpdatableLayers' | 'placeholderIcon' | 'scale' | 'selectedIds' | 'showSingleLayerAsLabel' | 'showTables' | 'showTablesDisabled' | 'type'>>, HTMLProps<HTMLMapLayerPickerElement> {
  onbeforeLayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["beforeLayerSelectionChange"]>;
  onidsFound?: EventHandler<HTMLMapLayerPickerElement["idsFound"]>;
  onlayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["layerSelectionChange"]>;
  onnoLayersFound?: EventHandler<HTMLMapLayerPickerElement["noLayersFound"]>;
}

interface ReactMapLegend extends Partial<Pick<MapLegend, 'legendWidget' | 'mapView'>>, HTMLProps<HTMLMapLegendElement> {
}

interface ReactMapPicker extends Partial<Pick<MapPicker, 'isMapLayout' | 'locale' | 'mapInfos'>>, HTMLProps<HTMLMapPickerElement> {
  onbeforeMapInfoChange?: EventHandler<HTMLMapPickerElement["beforeMapInfoChange"]>;
  onmapInfoChange?: EventHandler<HTMLMapPickerElement["mapInfoChange"]>;
}

interface ReactMapSearch extends Partial<Pick<MapSearch, 'mapView' | 'popupEnabled' | 'resultGraphicEnabled' | 'searchConfiguration' | 'searchTerm' | 'searchWidget'>>, HTMLProps<HTMLMapSearchElement> {
}

interface ReactMapSelectTools extends Partial<Pick<MapSelectTools, 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'enabledLayerIds' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'geometries' | 'isUpdate' | 'layerViews' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'searchDistanceEnabled' | 'selectionLayerIds' | 'selectionSet' | 'selectLayerView' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol' | 'useLayerFeaturesEnabled'>>, HTMLProps<HTMLMapSelectToolsElement> {
  onselectionSetChange?: EventHandler<HTMLMapSelectToolsElement["selectionSetChange"]>;
}

interface ReactMapTools extends Partial<Pick<MapTools, 'basemapConfig' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableSingleExpand' | 'homeZoomToolsSize' | 'layout' | 'locale' | 'mapView' | 'mapWidgetsSize' | 'position' | 'searchConfiguration' | 'stackTools' | 'toolOrder'>>, HTMLProps<HTMLMapToolsElement> {
}

interface ReactPciCalculator extends HTMLProps<HTMLPciCalculatorElement> {
}

interface ReactPdfDownload extends Partial<Pick<PdfDownload, 'defaultNumLabelsPerPage' | 'disabled' | 'locale'>>, HTMLProps<HTMLPdfDownloadElement> {
}

interface ReactPublicNotification extends Partial<Pick<PublicNotification, 'addresseeLayerIds' | 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'defaultExportTitle' | 'defaultNumLabelsPerPage' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'featureEffect' | 'featureHighlightEnabled' | 'initialNotice' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'selectionLayerIds' | 'showRefineSelection' | 'showSearchSettings' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, HTMLProps<HTMLPublicNotificationElement> {
  onsearchConfigurationChange?: EventHandler<HTMLPublicNotificationElement["searchConfigurationChange"]>;
}

interface ReactRefineSelection extends Partial<Pick<RefineSelection, 'addresseeLayer' | 'enabledLayerIds' | 'locale' | 'mapView' | 'selectionSets' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, HTMLProps<HTMLRefineSelectionElement> {
  onselectionLoadingChange?: EventHandler<HTMLRefineSelectionElement["selectionLoadingChange"]>;
  onselectionSetsChanged?: EventHandler<HTMLRefineSelectionElement["selectionSetsChanged"]>;
}

interface ReactSolutionConfiguration extends Partial<Pick<SolutionConfiguration, 'authentication' | 'locale' | 'serializedAuthentication' | 'showLoading' | 'solutionItemId'>>, HTMLProps<HTMLSolutionConfigurationElement> {
}

interface ReactSolutionContents extends Partial<Pick<SolutionContents, 'selectedItemId' | 'templateHierarchy'>>, HTMLProps<HTMLSolutionContentsElement> {
  onsolutionItemSelected?: EventHandler<HTMLSolutionContentsElement["solutionItemSelected"]>;
}

interface ReactSolutionItem extends Partial<Pick<SolutionItem, 'authentication' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables'>>, HTMLProps<HTMLSolutionItemElement> {
}

interface ReactSolutionItemAccordion extends Partial<Pick<SolutionItemAccordion, 'listSelectionMode' | 'locale' | 'templateInfos'>>, HTMLProps<HTMLSolutionItemAccordionElement> {
  onsolutionItemHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemHover"]>;
  onsolutionItemSelect?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemSelect"]>;
  onsolutionTypeHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionTypeHover"]>;
}

interface ReactSolutionItemDetails extends Partial<Pick<SolutionItemDetails, 'itemId' | 'locale'>>, HTMLProps<HTMLSolutionItemDetailsElement> {
}

interface ReactSolutionItemIcon extends Partial<Pick<SolutionItemIcon, 'isPortal' | 'type' | 'typeKeywords'>>, HTMLProps<HTMLSolutionItemIconElement> {
}

interface ReactSolutionItemSharing extends Partial<Pick<SolutionItemSharing, 'groupId' | 'locale'>>, HTMLProps<HTMLSolutionItemSharingElement> {
}

interface ReactSolutionOrganizationVariables extends Partial<Pick<SolutionOrganizationVariables, 'locale' | 'value'>>, HTMLProps<HTMLSolutionOrganizationVariablesElement> {
  onorganizationVariableSelected?: EventHandler<HTMLSolutionOrganizationVariablesElement["organizationVariableSelected"]>;
}

interface ReactSolutionResourceItem extends Partial<Pick<SolutionResourceItem, 'authentication' | 'itemId' | 'locale'>>, HTMLProps<HTMLSolutionResourceItemElement> {
}

interface ReactSolutionSpatialRef extends Partial<Pick<SolutionSpatialRef, 'enabled' | 'enableDefault' | 'featureServices' | 'locale'>>, HTMLProps<HTMLSolutionSpatialRefElement> {
  onenableDefaultSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enableDefaultSpatialReferenceChange"]>;
  onenabledSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enabledSpatialReferenceChange"]>;
  onfeatureServiceSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["featureServiceSpatialReferenceChange"]>;
}

interface ReactSolutionTemplateData extends Partial<Pick<SolutionTemplateData, 'instanceid' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables' | 'varsOpen'>>, HTMLProps<HTMLSolutionTemplateDataElement> {
}

interface ReactSolutionVariables extends Partial<Pick<SolutionVariables, 'locale' | 'value'>>, HTMLProps<HTMLSolutionVariablesElement> {
  onsolutionVariableSelected?: EventHandler<HTMLSolutionVariablesElement["solutionVariableSelected"]>;
}

interface ReactSpatialRef extends Partial<Pick<SpatialRef, 'defaultWkid' | 'disabled' | 'locale' | 'value'>>, HTMLProps<HTMLSpatialRefElement> {
  onspatialReferenceChange?: EventHandler<HTMLSpatialRefElement["spatialReferenceChange"]>;
}

interface ReactStoreManager extends Partial<Pick<StoreManager, 'authentication' | 'templates' | 'value'>>, HTMLProps<HTMLStoreManagerElement> {
  onstateLoaded?: EventHandler<HTMLStoreManagerElement["stateLoaded"]>;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "arcgis-solution-assistant": ReactArcgisSolutionAssistant;
      "basemap-gallery": ReactBasemapGallery;
      "buffer-tools": ReactBufferTools;
      "card-manager": ReactCardManager;
      "consent-manager": ReactConsentManager;
      "create-feature": ReactCreateFeature;
      "create-related-feature": ReactCreateRelatedFeature;
      "crowdsource-manager": ReactCrowdsourceManager;
      "crowdsource-reporter": ReactCrowdsourceReporter;
      "deduct-calculator": ReactDeductCalculator;
      "delete-button": ReactDeleteButton;
      "delete-dialog": ReactDeleteDialog;
      "edit-card": ReactEditCard;
      "feature-details": ReactFeatureDetails;
      "feature-list": ReactFeatureList;
      "floor-filter": ReactFloorFilter;
      "info-card": ReactInfoCard;
      "json-editor": ReactJsonEditor;
      "layer-list": ReactLayerList;
      "layer-table": ReactLayerTable;
      "map-card": ReactMapCard;
      "map-draw-tools": ReactMapDrawTools;
      "map-fullscreen": ReactMapFullscreen;
      "map-layer-picker": ReactMapLayerPicker;
      "map-legend": ReactMapLegend;
      "map-picker": ReactMapPicker;
      "map-search": ReactMapSearch;
      "map-select-tools": ReactMapSelectTools;
      "map-tools": ReactMapTools;
      "pci-calculator": ReactPciCalculator;
      "pdf-download": ReactPdfDownload;
      "public-notification": ReactPublicNotification;
      "refine-selection": ReactRefineSelection;
      "solution-configuration": ReactSolutionConfiguration;
      "solution-contents": ReactSolutionContents;
      "solution-item": ReactSolutionItem;
      "solution-item-accordion": ReactSolutionItemAccordion;
      "solution-item-details": ReactSolutionItemDetails;
      "solution-item-icon": ReactSolutionItemIcon;
      "solution-item-sharing": ReactSolutionItemSharing;
      "solution-organization-variables": ReactSolutionOrganizationVariables;
      "solution-resource-item": ReactSolutionResourceItem;
      "solution-spatial-ref": ReactSolutionSpatialRef;
      "solution-template-data": ReactSolutionTemplateData;
      "solution-variables": ReactSolutionVariables;
      "spatial-ref": ReactSpatialRef;
      "store-manager": ReactStoreManager;
    }
  }
}
declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "arcgis-solution-assistant": ReactArcgisSolutionAssistant;
      "basemap-gallery": ReactBasemapGallery;
      "buffer-tools": ReactBufferTools;
      "card-manager": ReactCardManager;
      "consent-manager": ReactConsentManager;
      "create-feature": ReactCreateFeature;
      "create-related-feature": ReactCreateRelatedFeature;
      "crowdsource-manager": ReactCrowdsourceManager;
      "crowdsource-reporter": ReactCrowdsourceReporter;
      "deduct-calculator": ReactDeductCalculator;
      "delete-button": ReactDeleteButton;
      "delete-dialog": ReactDeleteDialog;
      "edit-card": ReactEditCard;
      "feature-details": ReactFeatureDetails;
      "feature-list": ReactFeatureList;
      "floor-filter": ReactFloorFilter;
      "info-card": ReactInfoCard;
      "json-editor": ReactJsonEditor;
      "layer-list": ReactLayerList;
      "layer-table": ReactLayerTable;
      "map-card": ReactMapCard;
      "map-draw-tools": ReactMapDrawTools;
      "map-fullscreen": ReactMapFullscreen;
      "map-layer-picker": ReactMapLayerPicker;
      "map-legend": ReactMapLegend;
      "map-picker": ReactMapPicker;
      "map-search": ReactMapSearch;
      "map-select-tools": ReactMapSelectTools;
      "map-tools": ReactMapTools;
      "pci-calculator": ReactPciCalculator;
      "pdf-download": ReactPdfDownload;
      "public-notification": ReactPublicNotification;
      "refine-selection": ReactRefineSelection;
      "solution-configuration": ReactSolutionConfiguration;
      "solution-contents": ReactSolutionContents;
      "solution-item": ReactSolutionItem;
      "solution-item-accordion": ReactSolutionItemAccordion;
      "solution-item-details": ReactSolutionItemDetails;
      "solution-item-icon": ReactSolutionItemIcon;
      "solution-item-sharing": ReactSolutionItemSharing;
      "solution-organization-variables": ReactSolutionOrganizationVariables;
      "solution-resource-item": ReactSolutionResourceItem;
      "solution-spatial-ref": ReactSolutionSpatialRef;
      "solution-template-data": ReactSolutionTemplateData;
      "solution-variables": ReactSolutionVariables;
      "spatial-ref": ReactSpatialRef;
      "store-manager": ReactStoreManager;
    }
  }
}
declare module "react/jsx-dev-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "arcgis-solution-assistant": ReactArcgisSolutionAssistant;
      "basemap-gallery": ReactBasemapGallery;
      "buffer-tools": ReactBufferTools;
      "card-manager": ReactCardManager;
      "consent-manager": ReactConsentManager;
      "create-feature": ReactCreateFeature;
      "create-related-feature": ReactCreateRelatedFeature;
      "crowdsource-manager": ReactCrowdsourceManager;
      "crowdsource-reporter": ReactCrowdsourceReporter;
      "deduct-calculator": ReactDeductCalculator;
      "delete-button": ReactDeleteButton;
      "delete-dialog": ReactDeleteDialog;
      "edit-card": ReactEditCard;
      "feature-details": ReactFeatureDetails;
      "feature-list": ReactFeatureList;
      "floor-filter": ReactFloorFilter;
      "info-card": ReactInfoCard;
      "json-editor": ReactJsonEditor;
      "layer-list": ReactLayerList;
      "layer-table": ReactLayerTable;
      "map-card": ReactMapCard;
      "map-draw-tools": ReactMapDrawTools;
      "map-fullscreen": ReactMapFullscreen;
      "map-layer-picker": ReactMapLayerPicker;
      "map-legend": ReactMapLegend;
      "map-picker": ReactMapPicker;
      "map-search": ReactMapSearch;
      "map-select-tools": ReactMapSelectTools;
      "map-tools": ReactMapTools;
      "pci-calculator": ReactPciCalculator;
      "pdf-download": ReactPdfDownload;
      "public-notification": ReactPublicNotification;
      "refine-selection": ReactRefineSelection;
      "solution-configuration": ReactSolutionConfiguration;
      "solution-contents": ReactSolutionContents;
      "solution-item": ReactSolutionItem;
      "solution-item-accordion": ReactSolutionItemAccordion;
      "solution-item-details": ReactSolutionItemDetails;
      "solution-item-icon": ReactSolutionItemIcon;
      "solution-item-sharing": ReactSolutionItemSharing;
      "solution-organization-variables": ReactSolutionOrganizationVariables;
      "solution-resource-item": ReactSolutionResourceItem;
      "solution-spatial-ref": ReactSolutionSpatialRef;
      "solution-template-data": ReactSolutionTemplateData;
      "solution-variables": ReactSolutionVariables;
      "spatial-ref": ReactSpatialRef;
      "store-manager": ReactStoreManager;
    }
  }
}