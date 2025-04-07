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
import { JSX as PreactJsx } from "preact";
import type { EventHandler } from "@arcgis/lumina";

interface PreactArcgisSolutionAssistant extends Partial<Pick<ArcgisSolutionAssistant, 'AIServerUrl' | 'token'>>, PreactJsx.HTMLAttributes<HTMLArcgisSolutionAssistantElement> {
  onarcgisCreateSolutionEvent?: EventHandler<HTMLArcgisSolutionAssistantElement["arcgisCreateSolutionEvent"]>;
}

interface PreactBasemapGallery extends Partial<Pick<BasemapGallery, 'basemapConfig' | 'basemapWidget' | 'mapView'>>, PreactJsx.HTMLAttributes<HTMLBasemapGalleryElement> {
}

interface PreactBufferTools extends Partial<Pick<BufferTools, 'appearance' | 'disabled' | 'distance' | 'geometries' | 'locale' | 'max' | 'min' | 'sliderTicks' | 'unionResults' | 'unit'>>, PreactJsx.HTMLAttributes<HTMLBufferToolsElement> {
  onbufferComplete?: EventHandler<HTMLBufferToolsElement["bufferComplete"]>;
  ondistanceChanged?: EventHandler<HTMLBufferToolsElement["distanceChanged"]>;
  onunitChanged?: EventHandler<HTMLBufferToolsElement["unitChanged"]>;
}

interface PreactCardManager extends Partial<Pick<CardManager, 'customInfoText' | 'enableCreateFeatures' | 'enableEditGeometry' | 'enableSnapping' | 'isMobile' | 'layer' | 'locale' | 'mapView' | 'selectedFeaturesIds' | 'selectingFeatureFromMap' | 'zoomAndScrollToSelected'>>, PreactJsx.HTMLAttributes<HTMLCardManagerElement> {
  onbackFromCreateWorkFlow?: EventHandler<HTMLCardManagerElement["backFromCreateWorkFlow"]>;
  oncreateWorkFlowStarted?: EventHandler<HTMLCardManagerElement["createWorkFlowStarted"]>;
  onfeatureOrRecordSubmitted?: EventHandler<HTMLCardManagerElement["featureOrRecordSubmitted"]>;
}

interface PreactConsentManager extends Required<Pick<ConsentManager, 'firstUseVar'>>, Partial<Pick<ConsentManager, 'amazonAppId' | 'amazonAppName' | 'amazonUserPoolID' | 'amazonVersion' | 'locale' | 'measurementIds' | 'portal'>>, PreactJsx.HTMLAttributes<HTMLConsentManagerElement> {
  onconsentGranted?: EventHandler<HTMLConsentManagerElement["consentGranted"]>;
}

interface PreactCreateFeature extends Partial<Pick<CreateFeature, 'customizeSubmit' | 'enableSearch' | 'enableSnapping' | 'floorLevel' | 'formElements' | 'isMobile' | 'locale' | 'mapView' | 'searchConfiguration' | 'selectedLayerId' | 'showGuidingMsg' | 'submitNewReportsMessage'>>, PreactJsx.HTMLAttributes<HTMLCreateFeatureElement> {
  ondrawComplete?: EventHandler<HTMLCreateFeatureElement["drawComplete"]>;
  oneditingAttachment?: EventHandler<HTMLCreateFeatureElement["editingAttachment"]>;
  onfail?: EventHandler<HTMLCreateFeatureElement["fail"]>;
  onmodeChanged?: EventHandler<HTMLCreateFeatureElement["modeChanged"]>;
  onprogressStatus?: EventHandler<HTMLCreateFeatureElement["progressStatus"]>;
  onsuccess?: EventHandler<HTMLCreateFeatureElement["success"]>;
}

interface PreactCreateRelatedFeature extends Partial<Pick<CreateRelatedFeature, 'customizeSubmit' | 'enableSnapping' | 'locale' | 'mapView' | 'selectedFeature' | 'showGuidingMsg' | 'table'>>, PreactJsx.HTMLAttributes<HTMLCreateRelatedFeatureElement> {
  onfail?: EventHandler<HTMLCreateRelatedFeatureElement["fail"]>;
  onformReady?: EventHandler<HTMLCreateRelatedFeatureElement["formReady"]>;
  onisActionPending?: EventHandler<HTMLCreateRelatedFeatureElement["isActionPending"]>;
  onsuccess?: EventHandler<HTMLCreateRelatedFeatureElement["success"]>;
}

interface PreactCrowdsourceManager extends Partial<Pick<CrowdsourceManager, 'appLayout' | 'appProxies' | 'basemapConfig' | 'coverPageEnabled' | 'customInfoText' | 'defaultAppLayout' | 'defaultCenter' | 'defaultGlobalId' | 'defaultLayer' | 'defaultLevel' | 'defaultOid' | 'defaultWebmap' | 'enableAutoRefresh' | 'enableBasemap' | 'enableColumnReorder' | 'enableCSV' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSnapping' | 'enableZoom' | 'honorMapFieldSettings' | 'introductionWindowEnabled' | 'locale' | 'mapInfos' | 'onlyShowUpdatableLayers' | 'popupHeaderColor' | 'popupHeaderHoverColor' | 'popupHeaderHoverTextColor' | 'popupHeaderTextColor' | 'searchConfiguration' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'theme' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, PreactJsx.HTMLAttributes<HTMLCrowdsourceManagerElement> {
  onshowCoverPage?: EventHandler<HTMLCrowdsourceManagerElement["showCoverPage"]>;
  onshowIntroductionWindow?: EventHandler<HTMLCrowdsourceManagerElement["showIntroductionWindow"]>;
}

interface PreactCrowdsourceReporter extends Partial<Pick<CrowdsourceReporter, 'center' | 'commentButtonText' | 'commentSubmittedMessage' | 'defaultWebmap' | 'description' | 'enableAnonymousAccess' | 'enableAnonymousComments' | 'enableComments' | 'enableHome' | 'enableLogin' | 'enableNewReports' | 'enableSearch' | 'enableSnapping' | 'enableZoom' | 'filterByMapExtent' | 'floorLevel' | 'isMobile' | 'layerExpressions' | 'layerId' | 'level' | 'locale' | 'loginTitle' | 'mapInfos' | 'mapView' | 'objectId' | 'reportButtonText' | 'reportingOptions' | 'reportsHeader' | 'reportSubmittedMessage' | 'searchConfiguration' | 'showComments' | 'showFeatureSymbol' | 'showFullCommentTitle' | 'showMyReportsOnly' | 'showUserImageInCommentsList' | 'sortOption' | 'submitNewReportsMessage' | 'theme' | 'zoomToScale'>>, PreactJsx.HTMLAttributes<HTMLCrowdsourceReporterElement> {
  ontogglePanel?: EventHandler<HTMLCrowdsourceReporterElement["togglePanel"]>;
}

interface PreactDeductCalculator extends PreactJsx.HTMLAttributes<HTMLDeductCalculatorElement> {
  ondeductValueComplete?: EventHandler<HTMLDeductCalculatorElement["deductValueComplete"]>;
}

interface PreactDeleteButton extends Partial<Pick<DeleteButton, 'buttonType' | 'deleteDialog' | 'disabled' | 'icon' | 'ids' | 'layer' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLDeleteButtonElement> {
  oneditsComplete?: EventHandler<HTMLDeleteButtonElement["editsComplete"]>;
}

interface PreactDeleteDialog extends Partial<Pick<DeleteDialog, 'ids' | 'layer' | 'locale' | 'open'>>, PreactJsx.HTMLAttributes<HTMLDeleteDialogElement> {
  ondeleteDialogClose?: EventHandler<HTMLDeleteDialogElement["deleteDialogClose"]>;
  oneditsComplete?: EventHandler<HTMLDeleteDialogElement["editsComplete"]>;
}

interface PreactEditCard extends Partial<Pick<EditCard, 'enableEditGeometry' | 'enableSnapping' | 'graphicIndex' | 'graphics' | 'locale' | 'mapView' | 'open'>>, PreactJsx.HTMLAttributes<HTMLEditCardElement> {
  oncloseEdit?: EventHandler<HTMLEditCardElement["closeEdit"]>;
  oneditorInitialized?: EventHandler<HTMLEditCardElement["editorInitialized"]>;
  oneditsComplete?: EventHandler<HTMLEditCardElement["editsComplete"]>;
  onrefreshGraphics?: EventHandler<HTMLEditCardElement["refreshGraphics"]>;
}

interface PreactFeatureDetails extends Partial<Pick<FeatureDetails, 'enableSnapping' | 'graphics' | 'layerItemsHash' | 'locale' | 'mapView' | 'reportingOptions' | 'showFullCommentTitle' | 'showUserImageInCommentsList'>>, PreactJsx.HTMLAttributes<HTMLFeatureDetailsElement> {
  onaddComment?: EventHandler<HTMLFeatureDetailsElement["addComment"]>;
  oncommentSelect?: EventHandler<HTMLFeatureDetailsElement["commentSelect"]>;
  onfeatureSelectionChange?: EventHandler<HTMLFeatureDetailsElement["featureSelectionChange"]>;
  onlikeOrDislikeClicked?: EventHandler<HTMLFeatureDetailsElement["likeOrDislikeClicked"]>;
  onloadingStatus?: EventHandler<HTMLFeatureDetailsElement["loadingStatus"]>;
}

interface PreactFeatureList extends Partial<Pick<FeatureList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'highlightOnHover' | 'highlightOnMap' | 'locale' | 'mapView' | 'noFeaturesFoundMsg' | 'pageSize' | 'reportingOptions' | 'selectedLayerId' | 'showErrorWhenNoFeatures' | 'showFeatureSymbol' | 'showFullTitle' | 'showInitialLoading' | 'showUserImageInList' | 'sortingInfo' | 'textSize' | 'whereClause'>>, PreactJsx.HTMLAttributes<HTMLFeatureListElement> {
  onfeatureSelect?: EventHandler<HTMLFeatureListElement["featureSelect"]>;
}

interface PreactFloorFilter extends Partial<Pick<FloorFilter, 'enabled' | 'floorFilterWidget' | 'mapView'>>, PreactJsx.HTMLAttributes<HTMLFloorFilterElement> {
  onfacilityChanged?: EventHandler<HTMLFloorFilterElement["facilityChanged"]>;
  onlevelChanged?: EventHandler<HTMLFloorFilterElement["levelChanged"]>;
  onsiteChanged?: EventHandler<HTMLFloorFilterElement["siteChanged"]>;
}

interface PreactInfoCard extends Partial<Pick<InfoCard, 'allowEditing' | 'enableEditGeometry' | 'enableSnapping' | 'graphics' | 'highlightEnabled' | 'isLoading' | 'isMobile' | 'locale' | 'mapView' | 'paginationEnabled' | 'position' | 'showCloseBtn'>>, PreactJsx.HTMLAttributes<HTMLInfoCardElement> {
  onclearSelection?: EventHandler<HTMLInfoCardElement["clearSelection"]>;
  onpopupClosed?: EventHandler<HTMLInfoCardElement["popupClosed"]>;
  onselectionChanged?: EventHandler<HTMLInfoCardElement["selectionChanged"]>;
}

interface PreactJsonEditor extends Partial<Pick<JsonEditor, 'hasChanges' | 'hasErrors' | 'instanceid' | 'locale' | 'value'>>, PreactJsx.HTMLAttributes<HTMLJsonEditorElement> {
}

interface PreactLayerList extends Partial<Pick<LayerList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'layers' | 'locale' | 'mapView' | 'showFeatureCount' | 'showNextIcon'>>, PreactJsx.HTMLAttributes<HTMLLayerListElement> {
  onlayerSelect?: EventHandler<HTMLLayerListElement["layerSelect"]>;
  onlayersListLoaded?: EventHandler<HTMLLayerListElement["layersListLoaded"]>;
}

interface PreactLayerTable extends Partial<Pick<LayerTable, 'appLayout' | 'createFilterModal' | 'defaultGlobalId' | 'defaultLayerId' | 'defaultOid' | 'enableAutoRefresh' | 'enableColumnReorder' | 'enableCSV' | 'enableInlineEdit' | 'enableShare' | 'honorMapFieldSettings' | 'isMobile' | 'locale' | 'mapHidden' | 'mapInfo' | 'mapView' | 'onlyShowUpdatableLayers' | 'selectedIds' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, PreactJsx.HTMLAttributes<HTMLLayerTableElement> {
  onfeatureSelectionChange?: EventHandler<HTMLLayerTableElement["featureSelectionChange"]>;
  onshowDelete?: EventHandler<HTMLLayerTableElement["showDelete"]>;
  ontoggleFilter?: EventHandler<HTMLLayerTableElement["toggleFilter"]>;
}

interface PreactMapCard extends Partial<Pick<MapCard, 'appLayout' | 'appProxies' | 'basemapConfig' | 'defaultLayerId' | 'defaultWebmapId' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSingleExpand' | 'hide' | 'homeZoomIndex' | 'homeZoomPosition' | 'homeZoomToolsSize' | 'isMapLayout' | 'isMobile' | 'locale' | 'mapInfo' | 'mapInfos' | 'mapView' | 'mapWidgetsIndex' | 'mapWidgetsPosition' | 'mapWidgetsSize' | 'onlyShowUpdatableLayers' | 'selectedFeaturesIds' | 'selectedLayer' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'stackTools' | 'theme' | 'toolOrder' | 'zoomToScale'>>, PreactJsx.HTMLAttributes<HTMLMapCardElement> {
  onbeforeMapChanged?: EventHandler<HTMLMapCardElement["beforeMapChanged"]>;
  onclearSelection?: EventHandler<HTMLMapCardElement["clearSelection"]>;
  onmapChanged?: EventHandler<HTMLMapCardElement["mapChanged"]>;
  ontoggleFilter?: EventHandler<HTMLMapCardElement["toggleFilter"]>;
}

interface PreactMapDrawTools extends Partial<Pick<MapDrawTools, 'active' | 'drawMode' | 'editGraphicsEnabled' | 'graphics' | 'locale' | 'mapView' | 'pointSymbol' | 'polygonSymbol' | 'polylineSymbol' | 'redoEnabled' | 'undoEnabled'>>, PreactJsx.HTMLAttributes<HTMLMapDrawToolsElement> {
  ondrawRedo?: EventHandler<HTMLMapDrawToolsElement["drawRedo"]>;
  ondrawUndo?: EventHandler<HTMLMapDrawToolsElement["drawUndo"]>;
  onselectionLoadingChange?: EventHandler<HTMLMapDrawToolsElement["selectionLoadingChange"]>;
  onsketchGraphicsChange?: EventHandler<HTMLMapDrawToolsElement["sketchGraphicsChange"]>;
}

interface PreactMapFullscreen extends Partial<Pick<MapFullscreen, 'fullscreenWidget' | 'mapView'>>, PreactJsx.HTMLAttributes<HTMLMapFullscreenElement> {
  onfullscreenStateChange?: EventHandler<HTMLMapFullscreenElement["fullscreenStateChange"]>;
}

interface PreactMapLayerPicker extends Partial<Pick<MapLayerPicker, 'appearance' | 'defaultLayerId' | 'display' | 'enabledLayerIds' | 'enabledTableIds' | 'height' | 'isMobile' | 'locale' | 'mapView' | 'onlyShowUpdatableLayers' | 'placeholderIcon' | 'scale' | 'selectedIds' | 'showSingleLayerAsLabel' | 'showTables' | 'showTablesDisabled' | 'type'>>, PreactJsx.HTMLAttributes<HTMLMapLayerPickerElement> {
  onbeforeLayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["beforeLayerSelectionChange"]>;
  onidsFound?: EventHandler<HTMLMapLayerPickerElement["idsFound"]>;
  onlayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["layerSelectionChange"]>;
  onnoLayersFound?: EventHandler<HTMLMapLayerPickerElement["noLayersFound"]>;
}

interface PreactMapLegend extends Partial<Pick<MapLegend, 'legendWidget' | 'mapView'>>, PreactJsx.HTMLAttributes<HTMLMapLegendElement> {
}

interface PreactMapPicker extends Partial<Pick<MapPicker, 'isMapLayout' | 'locale' | 'mapInfos'>>, PreactJsx.HTMLAttributes<HTMLMapPickerElement> {
  onbeforeMapInfoChange?: EventHandler<HTMLMapPickerElement["beforeMapInfoChange"]>;
  onmapInfoChange?: EventHandler<HTMLMapPickerElement["mapInfoChange"]>;
}

interface PreactMapSearch extends Partial<Pick<MapSearch, 'mapView' | 'popupEnabled' | 'resultGraphicEnabled' | 'searchConfiguration' | 'searchTerm' | 'searchWidget'>>, PreactJsx.HTMLAttributes<HTMLMapSearchElement> {
}

interface PreactMapSelectTools extends Partial<Pick<MapSelectTools, 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'enabledLayerIds' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'geometries' | 'isUpdate' | 'layerViews' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'searchDistanceEnabled' | 'selectionLayerIds' | 'selectionSet' | 'selectLayerView' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol' | 'useLayerFeaturesEnabled'>>, PreactJsx.HTMLAttributes<HTMLMapSelectToolsElement> {
  onselectionSetChange?: EventHandler<HTMLMapSelectToolsElement["selectionSetChange"]>;
}

interface PreactMapTools extends Partial<Pick<MapTools, 'basemapConfig' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableSingleExpand' | 'homeZoomToolsSize' | 'layout' | 'locale' | 'mapView' | 'mapWidgetsSize' | 'position' | 'searchConfiguration' | 'stackTools' | 'toolOrder'>>, PreactJsx.HTMLAttributes<HTMLMapToolsElement> {
}

interface PreactPciCalculator extends PreactJsx.HTMLAttributes<HTMLPciCalculatorElement> {
}

interface PreactPdfDownload extends Partial<Pick<PdfDownload, 'defaultNumLabelsPerPage' | 'disabled' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLPdfDownloadElement> {
}

interface PreactPublicNotification extends Partial<Pick<PublicNotification, 'addresseeLayerIds' | 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'defaultExportTitle' | 'defaultNumLabelsPerPage' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'featureEffect' | 'featureHighlightEnabled' | 'initialNotice' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'selectionLayerIds' | 'showRefineSelection' | 'showSearchSettings' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, PreactJsx.HTMLAttributes<HTMLPublicNotificationElement> {
  onsearchConfigurationChange?: EventHandler<HTMLPublicNotificationElement["searchConfigurationChange"]>;
}

interface PreactRefineSelection extends Partial<Pick<RefineSelection, 'addresseeLayer' | 'enabledLayerIds' | 'locale' | 'mapView' | 'selectionSets' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, PreactJsx.HTMLAttributes<HTMLRefineSelectionElement> {
  onselectionLoadingChange?: EventHandler<HTMLRefineSelectionElement["selectionLoadingChange"]>;
  onselectionSetsChanged?: EventHandler<HTMLRefineSelectionElement["selectionSetsChanged"]>;
}

interface PreactSolutionConfiguration extends Partial<Pick<SolutionConfiguration, 'authentication' | 'locale' | 'serializedAuthentication' | 'showLoading' | 'solutionItemId'>>, PreactJsx.HTMLAttributes<HTMLSolutionConfigurationElement> {
}

interface PreactSolutionContents extends Partial<Pick<SolutionContents, 'selectedItemId' | 'templateHierarchy'>>, PreactJsx.HTMLAttributes<HTMLSolutionContentsElement> {
  onsolutionItemSelected?: EventHandler<HTMLSolutionContentsElement["solutionItemSelected"]>;
}

interface PreactSolutionItem extends Partial<Pick<SolutionItem, 'authentication' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables'>>, PreactJsx.HTMLAttributes<HTMLSolutionItemElement> {
}

interface PreactSolutionItemAccordion extends Partial<Pick<SolutionItemAccordion, 'listSelectionMode' | 'locale' | 'templateInfos'>>, PreactJsx.HTMLAttributes<HTMLSolutionItemAccordionElement> {
  onsolutionItemHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemHover"]>;
  onsolutionItemSelect?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemSelect"]>;
  onsolutionTypeHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionTypeHover"]>;
}

interface PreactSolutionItemDetails extends Partial<Pick<SolutionItemDetails, 'itemId' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLSolutionItemDetailsElement> {
}

interface PreactSolutionItemIcon extends Partial<Pick<SolutionItemIcon, 'isPortal' | 'type' | 'typeKeywords'>>, PreactJsx.HTMLAttributes<HTMLSolutionItemIconElement> {
}

interface PreactSolutionItemSharing extends Partial<Pick<SolutionItemSharing, 'groupId' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLSolutionItemSharingElement> {
}

interface PreactSolutionOrganizationVariables extends Partial<Pick<SolutionOrganizationVariables, 'locale' | 'value'>>, PreactJsx.HTMLAttributes<HTMLSolutionOrganizationVariablesElement> {
  onorganizationVariableSelected?: EventHandler<HTMLSolutionOrganizationVariablesElement["organizationVariableSelected"]>;
}

interface PreactSolutionResourceItem extends Partial<Pick<SolutionResourceItem, 'authentication' | 'itemId' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLSolutionResourceItemElement> {
}

interface PreactSolutionSpatialRef extends Partial<Pick<SolutionSpatialRef, 'enabled' | 'enableDefault' | 'featureServices' | 'locale'>>, PreactJsx.HTMLAttributes<HTMLSolutionSpatialRefElement> {
  onenableDefaultSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enableDefaultSpatialReferenceChange"]>;
  onenabledSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enabledSpatialReferenceChange"]>;
  onfeatureServiceSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["featureServiceSpatialReferenceChange"]>;
}

interface PreactSolutionTemplateData extends Partial<Pick<SolutionTemplateData, 'instanceid' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables' | 'varsOpen'>>, PreactJsx.HTMLAttributes<HTMLSolutionTemplateDataElement> {
}

interface PreactSolutionVariables extends Partial<Pick<SolutionVariables, 'locale' | 'value'>>, PreactJsx.HTMLAttributes<HTMLSolutionVariablesElement> {
  onsolutionVariableSelected?: EventHandler<HTMLSolutionVariablesElement["solutionVariableSelected"]>;
}

interface PreactSpatialRef extends Partial<Pick<SpatialRef, 'defaultWkid' | 'disabled' | 'locale' | 'value'>>, PreactJsx.HTMLAttributes<HTMLSpatialRefElement> {
  onspatialReferenceChange?: EventHandler<HTMLSpatialRefElement["spatialReferenceChange"]>;
}

interface PreactStoreManager extends Partial<Pick<StoreManager, 'authentication' | 'templates' | 'value'>>, PreactJsx.HTMLAttributes<HTMLStoreManagerElement> {
  onstateLoaded?: EventHandler<HTMLStoreManagerElement["stateLoaded"]>;
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements extends PreactJsx.IntrinsicElements {
      "arcgis-solution-assistant": PreactArcgisSolutionAssistant;
      "basemap-gallery": PreactBasemapGallery;
      "buffer-tools": PreactBufferTools;
      "card-manager": PreactCardManager;
      "consent-manager": PreactConsentManager;
      "create-feature": PreactCreateFeature;
      "create-related-feature": PreactCreateRelatedFeature;
      "crowdsource-manager": PreactCrowdsourceManager;
      "crowdsource-reporter": PreactCrowdsourceReporter;
      "deduct-calculator": PreactDeductCalculator;
      "delete-button": PreactDeleteButton;
      "delete-dialog": PreactDeleteDialog;
      "edit-card": PreactEditCard;
      "feature-details": PreactFeatureDetails;
      "feature-list": PreactFeatureList;
      "floor-filter": PreactFloorFilter;
      "info-card": PreactInfoCard;
      "json-editor": PreactJsonEditor;
      "layer-list": PreactLayerList;
      "layer-table": PreactLayerTable;
      "map-card": PreactMapCard;
      "map-draw-tools": PreactMapDrawTools;
      "map-fullscreen": PreactMapFullscreen;
      "map-layer-picker": PreactMapLayerPicker;
      "map-legend": PreactMapLegend;
      "map-picker": PreactMapPicker;
      "map-search": PreactMapSearch;
      "map-select-tools": PreactMapSelectTools;
      "map-tools": PreactMapTools;
      "pci-calculator": PreactPciCalculator;
      "pdf-download": PreactPdfDownload;
      "public-notification": PreactPublicNotification;
      "refine-selection": PreactRefineSelection;
      "solution-configuration": PreactSolutionConfiguration;
      "solution-contents": PreactSolutionContents;
      "solution-item": PreactSolutionItem;
      "solution-item-accordion": PreactSolutionItemAccordion;
      "solution-item-details": PreactSolutionItemDetails;
      "solution-item-icon": PreactSolutionItemIcon;
      "solution-item-sharing": PreactSolutionItemSharing;
      "solution-organization-variables": PreactSolutionOrganizationVariables;
      "solution-resource-item": PreactSolutionResourceItem;
      "solution-spatial-ref": PreactSolutionSpatialRef;
      "solution-template-data": PreactSolutionTemplateData;
      "solution-variables": PreactSolutionVariables;
      "spatial-ref": PreactSpatialRef;
      "store-manager": PreactStoreManager;
    }
  }
  namespace h.JSX {
    interface IntrinsicElements extends PreactJsx.IntrinsicElements {
      "arcgis-solution-assistant": PreactArcgisSolutionAssistant;
      "basemap-gallery": PreactBasemapGallery;
      "buffer-tools": PreactBufferTools;
      "card-manager": PreactCardManager;
      "consent-manager": PreactConsentManager;
      "create-feature": PreactCreateFeature;
      "create-related-feature": PreactCreateRelatedFeature;
      "crowdsource-manager": PreactCrowdsourceManager;
      "crowdsource-reporter": PreactCrowdsourceReporter;
      "deduct-calculator": PreactDeductCalculator;
      "delete-button": PreactDeleteButton;
      "delete-dialog": PreactDeleteDialog;
      "edit-card": PreactEditCard;
      "feature-details": PreactFeatureDetails;
      "feature-list": PreactFeatureList;
      "floor-filter": PreactFloorFilter;
      "info-card": PreactInfoCard;
      "json-editor": PreactJsonEditor;
      "layer-list": PreactLayerList;
      "layer-table": PreactLayerTable;
      "map-card": PreactMapCard;
      "map-draw-tools": PreactMapDrawTools;
      "map-fullscreen": PreactMapFullscreen;
      "map-layer-picker": PreactMapLayerPicker;
      "map-legend": PreactMapLegend;
      "map-picker": PreactMapPicker;
      "map-search": PreactMapSearch;
      "map-select-tools": PreactMapSelectTools;
      "map-tools": PreactMapTools;
      "pci-calculator": PreactPciCalculator;
      "pdf-download": PreactPdfDownload;
      "public-notification": PreactPublicNotification;
      "refine-selection": PreactRefineSelection;
      "solution-configuration": PreactSolutionConfiguration;
      "solution-contents": PreactSolutionContents;
      "solution-item": PreactSolutionItem;
      "solution-item-accordion": PreactSolutionItemAccordion;
      "solution-item-details": PreactSolutionItemDetails;
      "solution-item-icon": PreactSolutionItemIcon;
      "solution-item-sharing": PreactSolutionItemSharing;
      "solution-organization-variables": PreactSolutionOrganizationVariables;
      "solution-resource-item": PreactSolutionResourceItem;
      "solution-spatial-ref": PreactSolutionSpatialRef;
      "solution-template-data": PreactSolutionTemplateData;
      "solution-variables": PreactSolutionVariables;
      "spatial-ref": PreactSpatialRef;
      "store-manager": PreactStoreManager;
    }
  }
}