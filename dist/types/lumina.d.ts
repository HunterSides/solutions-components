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
import type { h, EventHandler } from "@arcgis/lumina";

interface LuminaArcgisSolutionAssistant extends Partial<Pick<ArcgisSolutionAssistant, 'AIServerUrl' | 'token'>>, h.JSX.HTMLAttributes<HTMLArcgisSolutionAssistantElement> {
  onarcgisCreateSolutionEvent?: EventHandler<HTMLArcgisSolutionAssistantElement["arcgisCreateSolutionEvent"]>;
}

interface LuminaBasemapGallery extends Partial<Pick<BasemapGallery, 'basemapConfig' | 'basemapWidget' | 'mapView'>>, h.JSX.HTMLAttributes<HTMLBasemapGalleryElement> {
}

interface LuminaBufferTools extends Partial<Pick<BufferTools, 'appearance' | 'disabled' | 'distance' | 'geometries' | 'locale' | 'max' | 'min' | 'sliderTicks' | 'unionResults' | 'unit'>>, h.JSX.HTMLAttributes<HTMLBufferToolsElement> {
  onbufferComplete?: EventHandler<HTMLBufferToolsElement["bufferComplete"]>;
  ondistanceChanged?: EventHandler<HTMLBufferToolsElement["distanceChanged"]>;
  onunitChanged?: EventHandler<HTMLBufferToolsElement["unitChanged"]>;
}

interface LuminaCardManager extends Partial<Pick<CardManager, 'customInfoText' | 'enableCreateFeatures' | 'enableEditGeometry' | 'enableSnapping' | 'isMobile' | 'layer' | 'locale' | 'mapView' | 'selectedFeaturesIds' | 'selectingFeatureFromMap' | 'zoomAndScrollToSelected'>>, h.JSX.HTMLAttributes<HTMLCardManagerElement> {
  onbackFromCreateWorkFlow?: EventHandler<HTMLCardManagerElement["backFromCreateWorkFlow"]>;
  oncreateWorkFlowStarted?: EventHandler<HTMLCardManagerElement["createWorkFlowStarted"]>;
  onfeatureOrRecordSubmitted?: EventHandler<HTMLCardManagerElement["featureOrRecordSubmitted"]>;
}

interface LuminaConsentManager extends Required<Pick<ConsentManager, 'firstUseVar'>>, Partial<Pick<ConsentManager, 'amazonAppId' | 'amazonAppName' | 'amazonUserPoolID' | 'amazonVersion' | 'locale' | 'measurementIds' | 'portal'>>, h.JSX.HTMLAttributes<HTMLConsentManagerElement> {
  onconsentGranted?: EventHandler<HTMLConsentManagerElement["consentGranted"]>;
}

interface LuminaCreateFeature extends Partial<Pick<CreateFeature, 'customizeSubmit' | 'enableSearch' | 'enableSnapping' | 'floorLevel' | 'formElements' | 'isMobile' | 'locale' | 'mapView' | 'searchConfiguration' | 'selectedLayerId' | 'showGuidingMsg' | 'submitNewReportsMessage'>>, h.JSX.HTMLAttributes<HTMLCreateFeatureElement> {
  ondrawComplete?: EventHandler<HTMLCreateFeatureElement["drawComplete"]>;
  oneditingAttachment?: EventHandler<HTMLCreateFeatureElement["editingAttachment"]>;
  onfail?: EventHandler<HTMLCreateFeatureElement["fail"]>;
  onmodeChanged?: EventHandler<HTMLCreateFeatureElement["modeChanged"]>;
  onprogressStatus?: EventHandler<HTMLCreateFeatureElement["progressStatus"]>;
  onsuccess?: EventHandler<HTMLCreateFeatureElement["success"]>;
}

interface LuminaCreateRelatedFeature extends Partial<Pick<CreateRelatedFeature, 'customizeSubmit' | 'enableSnapping' | 'locale' | 'mapView' | 'selectedFeature' | 'showGuidingMsg' | 'table'>>, h.JSX.HTMLAttributes<HTMLCreateRelatedFeatureElement> {
  onfail?: EventHandler<HTMLCreateRelatedFeatureElement["fail"]>;
  onformReady?: EventHandler<HTMLCreateRelatedFeatureElement["formReady"]>;
  onisActionPending?: EventHandler<HTMLCreateRelatedFeatureElement["isActionPending"]>;
  onsuccess?: EventHandler<HTMLCreateRelatedFeatureElement["success"]>;
}

interface LuminaCrowdsourceManager extends Partial<Pick<CrowdsourceManager, 'appLayout' | 'appProxies' | 'basemapConfig' | 'coverPageEnabled' | 'customInfoText' | 'defaultAppLayout' | 'defaultCenter' | 'defaultGlobalId' | 'defaultLayer' | 'defaultLevel' | 'defaultOid' | 'defaultWebmap' | 'enableAutoRefresh' | 'enableBasemap' | 'enableColumnReorder' | 'enableCSV' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSnapping' | 'enableZoom' | 'honorMapFieldSettings' | 'introductionWindowEnabled' | 'locale' | 'mapInfos' | 'onlyShowUpdatableLayers' | 'popupHeaderColor' | 'popupHeaderHoverColor' | 'popupHeaderHoverTextColor' | 'popupHeaderTextColor' | 'searchConfiguration' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'theme' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, h.JSX.HTMLAttributes<HTMLCrowdsourceManagerElement> {
  onshowCoverPage?: EventHandler<HTMLCrowdsourceManagerElement["showCoverPage"]>;
  onshowIntroductionWindow?: EventHandler<HTMLCrowdsourceManagerElement["showIntroductionWindow"]>;
}

interface LuminaCrowdsourceReporter extends Partial<Pick<CrowdsourceReporter, 'center' | 'commentButtonText' | 'commentSubmittedMessage' | 'defaultWebmap' | 'description' | 'enableAnonymousAccess' | 'enableAnonymousComments' | 'enableComments' | 'enableHome' | 'enableLogin' | 'enableNewReports' | 'enableSearch' | 'enableSnapping' | 'enableZoom' | 'filterByMapExtent' | 'floorLevel' | 'isMobile' | 'layerExpressions' | 'layerId' | 'level' | 'locale' | 'loginTitle' | 'mapInfos' | 'mapView' | 'objectId' | 'reportButtonText' | 'reportingOptions' | 'reportsHeader' | 'reportSubmittedMessage' | 'searchConfiguration' | 'showComments' | 'showFeatureSymbol' | 'showFullCommentTitle' | 'showMyReportsOnly' | 'showUserImageInCommentsList' | 'sortOption' | 'submitNewReportsMessage' | 'theme' | 'zoomToScale'>>, h.JSX.HTMLAttributes<HTMLCrowdsourceReporterElement> {
  ontogglePanel?: EventHandler<HTMLCrowdsourceReporterElement["togglePanel"]>;
}

interface LuminaDeductCalculator extends h.JSX.HTMLAttributes<HTMLDeductCalculatorElement> {
  ondeductValueComplete?: EventHandler<HTMLDeductCalculatorElement["deductValueComplete"]>;
}

interface LuminaDeleteButton extends Partial<Pick<DeleteButton, 'buttonType' | 'deleteDialog' | 'disabled' | 'icon' | 'ids' | 'layer' | 'locale'>>, h.JSX.HTMLAttributes<HTMLDeleteButtonElement> {
  oneditsComplete?: EventHandler<HTMLDeleteButtonElement["editsComplete"]>;
}

interface LuminaDeleteDialog extends Partial<Pick<DeleteDialog, 'ids' | 'layer' | 'locale' | 'open'>>, h.JSX.HTMLAttributes<HTMLDeleteDialogElement> {
  ondeleteDialogClose?: EventHandler<HTMLDeleteDialogElement["deleteDialogClose"]>;
  oneditsComplete?: EventHandler<HTMLDeleteDialogElement["editsComplete"]>;
}

interface LuminaEditCard extends Partial<Pick<EditCard, 'enableEditGeometry' | 'enableSnapping' | 'graphicIndex' | 'graphics' | 'locale' | 'mapView' | 'open'>>, h.JSX.HTMLAttributes<HTMLEditCardElement> {
  oncloseEdit?: EventHandler<HTMLEditCardElement["closeEdit"]>;
  oneditorInitialized?: EventHandler<HTMLEditCardElement["editorInitialized"]>;
  oneditsComplete?: EventHandler<HTMLEditCardElement["editsComplete"]>;
  onrefreshGraphics?: EventHandler<HTMLEditCardElement["refreshGraphics"]>;
}

interface LuminaFeatureDetails extends Partial<Pick<FeatureDetails, 'enableSnapping' | 'graphics' | 'layerItemsHash' | 'locale' | 'mapView' | 'reportingOptions' | 'showFullCommentTitle' | 'showUserImageInCommentsList'>>, h.JSX.HTMLAttributes<HTMLFeatureDetailsElement> {
  onaddComment?: EventHandler<HTMLFeatureDetailsElement["addComment"]>;
  oncommentSelect?: EventHandler<HTMLFeatureDetailsElement["commentSelect"]>;
  onfeatureSelectionChange?: EventHandler<HTMLFeatureDetailsElement["featureSelectionChange"]>;
  onlikeOrDislikeClicked?: EventHandler<HTMLFeatureDetailsElement["likeOrDislikeClicked"]>;
  onloadingStatus?: EventHandler<HTMLFeatureDetailsElement["loadingStatus"]>;
}

interface LuminaFeatureList extends Partial<Pick<FeatureList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'highlightOnHover' | 'highlightOnMap' | 'locale' | 'mapView' | 'noFeaturesFoundMsg' | 'pageSize' | 'reportingOptions' | 'selectedLayerId' | 'showErrorWhenNoFeatures' | 'showFeatureSymbol' | 'showFullTitle' | 'showInitialLoading' | 'showUserImageInList' | 'sortingInfo' | 'textSize' | 'whereClause'>>, h.JSX.HTMLAttributes<HTMLFeatureListElement> {
  onfeatureSelect?: EventHandler<HTMLFeatureListElement["featureSelect"]>;
}

interface LuminaFloorFilter extends Partial<Pick<FloorFilter, 'enabled' | 'floorFilterWidget' | 'mapView'>>, h.JSX.HTMLAttributes<HTMLFloorFilterElement> {
  onfacilityChanged?: EventHandler<HTMLFloorFilterElement["facilityChanged"]>;
  onlevelChanged?: EventHandler<HTMLFloorFilterElement["levelChanged"]>;
  onsiteChanged?: EventHandler<HTMLFloorFilterElement["siteChanged"]>;
}

interface LuminaInfoCard extends Partial<Pick<InfoCard, 'allowEditing' | 'enableEditGeometry' | 'enableSnapping' | 'graphics' | 'highlightEnabled' | 'isLoading' | 'isMobile' | 'locale' | 'mapView' | 'paginationEnabled' | 'position' | 'showCloseBtn'>>, h.JSX.HTMLAttributes<HTMLInfoCardElement> {
  onclearSelection?: EventHandler<HTMLInfoCardElement["clearSelection"]>;
  onpopupClosed?: EventHandler<HTMLInfoCardElement["popupClosed"]>;
  onselectionChanged?: EventHandler<HTMLInfoCardElement["selectionChanged"]>;
}

interface LuminaJsonEditor extends Partial<Pick<JsonEditor, 'hasChanges' | 'hasErrors' | 'instanceid' | 'locale' | 'value'>>, h.JSX.HTMLAttributes<HTMLJsonEditorElement> {
}

interface LuminaLayerList extends Partial<Pick<LayerList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'layers' | 'locale' | 'mapView' | 'showFeatureCount' | 'showNextIcon'>>, h.JSX.HTMLAttributes<HTMLLayerListElement> {
  onlayerSelect?: EventHandler<HTMLLayerListElement["layerSelect"]>;
  onlayersListLoaded?: EventHandler<HTMLLayerListElement["layersListLoaded"]>;
}

interface LuminaLayerTable extends Partial<Pick<LayerTable, 'appLayout' | 'createFilterModal' | 'defaultGlobalId' | 'defaultLayerId' | 'defaultOid' | 'enableAutoRefresh' | 'enableColumnReorder' | 'enableCSV' | 'enableInlineEdit' | 'enableShare' | 'honorMapFieldSettings' | 'isMobile' | 'locale' | 'mapHidden' | 'mapInfo' | 'mapView' | 'onlyShowUpdatableLayers' | 'selectedIds' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, h.JSX.HTMLAttributes<HTMLLayerTableElement> {
  onfeatureSelectionChange?: EventHandler<HTMLLayerTableElement["featureSelectionChange"]>;
  onshowDelete?: EventHandler<HTMLLayerTableElement["showDelete"]>;
  ontoggleFilter?: EventHandler<HTMLLayerTableElement["toggleFilter"]>;
}

interface LuminaMapCard extends Partial<Pick<MapCard, 'appLayout' | 'appProxies' | 'basemapConfig' | 'defaultLayerId' | 'defaultWebmapId' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSingleExpand' | 'hide' | 'homeZoomIndex' | 'homeZoomPosition' | 'homeZoomToolsSize' | 'isMapLayout' | 'isMobile' | 'locale' | 'mapInfo' | 'mapInfos' | 'mapView' | 'mapWidgetsIndex' | 'mapWidgetsPosition' | 'mapWidgetsSize' | 'onlyShowUpdatableLayers' | 'selectedFeaturesIds' | 'selectedLayer' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'stackTools' | 'theme' | 'toolOrder' | 'zoomToScale'>>, h.JSX.HTMLAttributes<HTMLMapCardElement> {
  onbeforeMapChanged?: EventHandler<HTMLMapCardElement["beforeMapChanged"]>;
  onclearSelection?: EventHandler<HTMLMapCardElement["clearSelection"]>;
  onmapChanged?: EventHandler<HTMLMapCardElement["mapChanged"]>;
  ontoggleFilter?: EventHandler<HTMLMapCardElement["toggleFilter"]>;
}

interface LuminaMapDrawTools extends Partial<Pick<MapDrawTools, 'active' | 'drawMode' | 'editGraphicsEnabled' | 'graphics' | 'locale' | 'mapView' | 'pointSymbol' | 'polygonSymbol' | 'polylineSymbol' | 'redoEnabled' | 'undoEnabled'>>, h.JSX.HTMLAttributes<HTMLMapDrawToolsElement> {
  ondrawRedo?: EventHandler<HTMLMapDrawToolsElement["drawRedo"]>;
  ondrawUndo?: EventHandler<HTMLMapDrawToolsElement["drawUndo"]>;
  onselectionLoadingChange?: EventHandler<HTMLMapDrawToolsElement["selectionLoadingChange"]>;
  onsketchGraphicsChange?: EventHandler<HTMLMapDrawToolsElement["sketchGraphicsChange"]>;
}

interface LuminaMapFullscreen extends Partial<Pick<MapFullscreen, 'fullscreenWidget' | 'mapView'>>, h.JSX.HTMLAttributes<HTMLMapFullscreenElement> {
  onfullscreenStateChange?: EventHandler<HTMLMapFullscreenElement["fullscreenStateChange"]>;
}

interface LuminaMapLayerPicker extends Partial<Pick<MapLayerPicker, 'appearance' | 'defaultLayerId' | 'display' | 'enabledLayerIds' | 'enabledTableIds' | 'height' | 'isMobile' | 'locale' | 'mapView' | 'onlyShowUpdatableLayers' | 'placeholderIcon' | 'scale' | 'selectedIds' | 'showSingleLayerAsLabel' | 'showTables' | 'showTablesDisabled' | 'type'>>, h.JSX.HTMLAttributes<HTMLMapLayerPickerElement> {
  onbeforeLayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["beforeLayerSelectionChange"]>;
  onidsFound?: EventHandler<HTMLMapLayerPickerElement["idsFound"]>;
  onlayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["layerSelectionChange"]>;
  onnoLayersFound?: EventHandler<HTMLMapLayerPickerElement["noLayersFound"]>;
}

interface LuminaMapLegend extends Partial<Pick<MapLegend, 'legendWidget' | 'mapView'>>, h.JSX.HTMLAttributes<HTMLMapLegendElement> {
}

interface LuminaMapPicker extends Partial<Pick<MapPicker, 'isMapLayout' | 'locale' | 'mapInfos'>>, h.JSX.HTMLAttributes<HTMLMapPickerElement> {
  onbeforeMapInfoChange?: EventHandler<HTMLMapPickerElement["beforeMapInfoChange"]>;
  onmapInfoChange?: EventHandler<HTMLMapPickerElement["mapInfoChange"]>;
}

interface LuminaMapSearch extends Partial<Pick<MapSearch, 'mapView' | 'popupEnabled' | 'resultGraphicEnabled' | 'searchConfiguration' | 'searchTerm' | 'searchWidget'>>, h.JSX.HTMLAttributes<HTMLMapSearchElement> {
}

interface LuminaMapSelectTools extends Partial<Pick<MapSelectTools, 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'enabledLayerIds' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'geometries' | 'isUpdate' | 'layerViews' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'searchDistanceEnabled' | 'selectionLayerIds' | 'selectionSet' | 'selectLayerView' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol' | 'useLayerFeaturesEnabled'>>, h.JSX.HTMLAttributes<HTMLMapSelectToolsElement> {
  onselectionSetChange?: EventHandler<HTMLMapSelectToolsElement["selectionSetChange"]>;
}

interface LuminaMapTools extends Partial<Pick<MapTools, 'basemapConfig' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableSingleExpand' | 'homeZoomToolsSize' | 'layout' | 'locale' | 'mapView' | 'mapWidgetsSize' | 'position' | 'searchConfiguration' | 'stackTools' | 'toolOrder'>>, h.JSX.HTMLAttributes<HTMLMapToolsElement> {
}

interface LuminaPciCalculator extends h.JSX.HTMLAttributes<HTMLPciCalculatorElement> {
}

interface LuminaPdfDownload extends Partial<Pick<PdfDownload, 'defaultNumLabelsPerPage' | 'disabled' | 'locale'>>, h.JSX.HTMLAttributes<HTMLPdfDownloadElement> {
}

interface LuminaPublicNotification extends Partial<Pick<PublicNotification, 'addresseeLayerIds' | 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'defaultExportTitle' | 'defaultNumLabelsPerPage' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'featureEffect' | 'featureHighlightEnabled' | 'initialNotice' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'selectionLayerIds' | 'showRefineSelection' | 'showSearchSettings' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, h.JSX.HTMLAttributes<HTMLPublicNotificationElement> {
  onsearchConfigurationChange?: EventHandler<HTMLPublicNotificationElement["searchConfigurationChange"]>;
}

interface LuminaRefineSelection extends Partial<Pick<RefineSelection, 'addresseeLayer' | 'enabledLayerIds' | 'locale' | 'mapView' | 'selectionSets' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, h.JSX.HTMLAttributes<HTMLRefineSelectionElement> {
  onselectionLoadingChange?: EventHandler<HTMLRefineSelectionElement["selectionLoadingChange"]>;
  onselectionSetsChanged?: EventHandler<HTMLRefineSelectionElement["selectionSetsChanged"]>;
}

interface LuminaSolutionConfiguration extends Partial<Pick<SolutionConfiguration, 'authentication' | 'locale' | 'serializedAuthentication' | 'showLoading' | 'solutionItemId'>>, h.JSX.HTMLAttributes<HTMLSolutionConfigurationElement> {
}

interface LuminaSolutionContents extends Partial<Pick<SolutionContents, 'selectedItemId' | 'templateHierarchy'>>, h.JSX.HTMLAttributes<HTMLSolutionContentsElement> {
  onsolutionItemSelected?: EventHandler<HTMLSolutionContentsElement["solutionItemSelected"]>;
}

interface LuminaSolutionItem extends Partial<Pick<SolutionItem, 'authentication' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables'>>, h.JSX.HTMLAttributes<HTMLSolutionItemElement> {
}

interface LuminaSolutionItemAccordion extends Partial<Pick<SolutionItemAccordion, 'listSelectionMode' | 'locale' | 'templateInfos'>>, h.JSX.HTMLAttributes<HTMLSolutionItemAccordionElement> {
  onsolutionItemHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemHover"]>;
  onsolutionItemSelect?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemSelect"]>;
  onsolutionTypeHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionTypeHover"]>;
}

interface LuminaSolutionItemDetails extends Partial<Pick<SolutionItemDetails, 'itemId' | 'locale'>>, h.JSX.HTMLAttributes<HTMLSolutionItemDetailsElement> {
}

interface LuminaSolutionItemIcon extends Partial<Pick<SolutionItemIcon, 'isPortal' | 'type' | 'typeKeywords'>>, h.JSX.HTMLAttributes<HTMLSolutionItemIconElement> {
}

interface LuminaSolutionItemSharing extends Partial<Pick<SolutionItemSharing, 'groupId' | 'locale'>>, h.JSX.HTMLAttributes<HTMLSolutionItemSharingElement> {
}

interface LuminaSolutionOrganizationVariables extends Partial<Pick<SolutionOrganizationVariables, 'locale' | 'value'>>, h.JSX.HTMLAttributes<HTMLSolutionOrganizationVariablesElement> {
  onorganizationVariableSelected?: EventHandler<HTMLSolutionOrganizationVariablesElement["organizationVariableSelected"]>;
}

interface LuminaSolutionResourceItem extends Partial<Pick<SolutionResourceItem, 'authentication' | 'itemId' | 'locale'>>, h.JSX.HTMLAttributes<HTMLSolutionResourceItemElement> {
}

interface LuminaSolutionSpatialRef extends Partial<Pick<SolutionSpatialRef, 'enabled' | 'enableDefault' | 'featureServices' | 'locale'>>, h.JSX.HTMLAttributes<HTMLSolutionSpatialRefElement> {
  onenableDefaultSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enableDefaultSpatialReferenceChange"]>;
  onenabledSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enabledSpatialReferenceChange"]>;
  onfeatureServiceSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["featureServiceSpatialReferenceChange"]>;
}

interface LuminaSolutionTemplateData extends Partial<Pick<SolutionTemplateData, 'instanceid' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables' | 'varsOpen'>>, h.JSX.HTMLAttributes<HTMLSolutionTemplateDataElement> {
}

interface LuminaSolutionVariables extends Partial<Pick<SolutionVariables, 'locale' | 'value'>>, h.JSX.HTMLAttributes<HTMLSolutionVariablesElement> {
  onsolutionVariableSelected?: EventHandler<HTMLSolutionVariablesElement["solutionVariableSelected"]>;
}

interface LuminaSpatialRef extends Partial<Pick<SpatialRef, 'defaultWkid' | 'disabled' | 'locale' | 'value'>>, h.JSX.HTMLAttributes<HTMLSpatialRefElement> {
  onspatialReferenceChange?: EventHandler<HTMLSpatialRefElement["spatialReferenceChange"]>;
}

interface LuminaStoreManager extends Partial<Pick<StoreManager, 'authentication' | 'templates' | 'value'>>, h.JSX.HTMLAttributes<HTMLStoreManagerElement> {
  onstateLoaded?: EventHandler<HTMLStoreManagerElement["stateLoaded"]>;
}

declare module "@arcgis/lumina" {
  export namespace h.JSX {
    interface IntrinsicElements {
      "arcgis-solution-assistant": LuminaArcgisSolutionAssistant;
      "basemap-gallery": LuminaBasemapGallery;
      "buffer-tools": LuminaBufferTools;
      "card-manager": LuminaCardManager;
      "consent-manager": LuminaConsentManager;
      "create-feature": LuminaCreateFeature;
      "create-related-feature": LuminaCreateRelatedFeature;
      "crowdsource-manager": LuminaCrowdsourceManager;
      "crowdsource-reporter": LuminaCrowdsourceReporter;
      "deduct-calculator": LuminaDeductCalculator;
      "delete-button": LuminaDeleteButton;
      "delete-dialog": LuminaDeleteDialog;
      "edit-card": LuminaEditCard;
      "feature-details": LuminaFeatureDetails;
      "feature-list": LuminaFeatureList;
      "floor-filter": LuminaFloorFilter;
      "info-card": LuminaInfoCard;
      "json-editor": LuminaJsonEditor;
      "layer-list": LuminaLayerList;
      "layer-table": LuminaLayerTable;
      "map-card": LuminaMapCard;
      "map-draw-tools": LuminaMapDrawTools;
      "map-fullscreen": LuminaMapFullscreen;
      "map-layer-picker": LuminaMapLayerPicker;
      "map-legend": LuminaMapLegend;
      "map-picker": LuminaMapPicker;
      "map-search": LuminaMapSearch;
      "map-select-tools": LuminaMapSelectTools;
      "map-tools": LuminaMapTools;
      "pci-calculator": LuminaPciCalculator;
      "pdf-download": LuminaPdfDownload;
      "public-notification": LuminaPublicNotification;
      "refine-selection": LuminaRefineSelection;
      "solution-configuration": LuminaSolutionConfiguration;
      "solution-contents": LuminaSolutionContents;
      "solution-item": LuminaSolutionItem;
      "solution-item-accordion": LuminaSolutionItemAccordion;
      "solution-item-details": LuminaSolutionItemDetails;
      "solution-item-icon": LuminaSolutionItemIcon;
      "solution-item-sharing": LuminaSolutionItemSharing;
      "solution-organization-variables": LuminaSolutionOrganizationVariables;
      "solution-resource-item": LuminaSolutionResourceItem;
      "solution-spatial-ref": LuminaSolutionSpatialRef;
      "solution-template-data": LuminaSolutionTemplateData;
      "solution-variables": LuminaSolutionVariables;
      "spatial-ref": LuminaSpatialRef;
      "store-manager": LuminaStoreManager;
    }
  }
}