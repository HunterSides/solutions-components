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
import { JSXBase as StencilJsx } from "@stencil/core/internal";
import type { EventHandler } from "@arcgis/lumina";

interface StencilArcgisSolutionAssistant extends Partial<Pick<ArcgisSolutionAssistant, 'AIServerUrl' | 'token'>>, StencilJsx.HTMLAttributes<HTMLArcgisSolutionAssistantElement> {
  onArcgisCreateSolutionEvent?: EventHandler<HTMLArcgisSolutionAssistantElement["arcgisCreateSolutionEvent"]>;
}

interface StencilBasemapGallery extends Partial<Pick<BasemapGallery, 'basemapConfig' | 'basemapWidget' | 'mapView'>>, StencilJsx.HTMLAttributes<HTMLBasemapGalleryElement> {
}

interface StencilBufferTools extends Partial<Pick<BufferTools, 'appearance' | 'disabled' | 'distance' | 'geometries' | 'locale' | 'max' | 'min' | 'sliderTicks' | 'unionResults' | 'unit'>>, StencilJsx.HTMLAttributes<HTMLBufferToolsElement> {
  onBufferComplete?: EventHandler<HTMLBufferToolsElement["bufferComplete"]>;
  onDistanceChanged?: EventHandler<HTMLBufferToolsElement["distanceChanged"]>;
  onUnitChanged?: EventHandler<HTMLBufferToolsElement["unitChanged"]>;
}

interface StencilCardManager extends Partial<Pick<CardManager, 'customInfoText' | 'enableCreateFeatures' | 'enableEditGeometry' | 'enableSnapping' | 'isMobile' | 'layer' | 'locale' | 'mapView' | 'selectedFeaturesIds' | 'selectingFeatureFromMap' | 'zoomAndScrollToSelected'>>, StencilJsx.HTMLAttributes<HTMLCardManagerElement> {
  onBackFromCreateWorkFlow?: EventHandler<HTMLCardManagerElement["backFromCreateWorkFlow"]>;
  onCreateWorkFlowStarted?: EventHandler<HTMLCardManagerElement["createWorkFlowStarted"]>;
  onFeatureOrRecordSubmitted?: EventHandler<HTMLCardManagerElement["featureOrRecordSubmitted"]>;
}

interface StencilConsentManager extends Required<Pick<ConsentManager, 'firstUseVar'>>, Partial<Pick<ConsentManager, 'amazonAppId' | 'amazonAppName' | 'amazonUserPoolID' | 'amazonVersion' | 'locale' | 'measurementIds' | 'portal'>>, StencilJsx.HTMLAttributes<HTMLConsentManagerElement> {
  onConsentGranted?: EventHandler<HTMLConsentManagerElement["consentGranted"]>;
}

interface StencilCreateFeature extends Partial<Pick<CreateFeature, 'customizeSubmit' | 'enableSearch' | 'enableSnapping' | 'floorLevel' | 'formElements' | 'isMobile' | 'locale' | 'mapView' | 'searchConfiguration' | 'selectedLayerId' | 'showGuidingMsg' | 'submitNewReportsMessage'>>, StencilJsx.HTMLAttributes<HTMLCreateFeatureElement> {
  onDrawComplete?: EventHandler<HTMLCreateFeatureElement["drawComplete"]>;
  onEditingAttachment?: EventHandler<HTMLCreateFeatureElement["editingAttachment"]>;
  onFail?: EventHandler<HTMLCreateFeatureElement["fail"]>;
  onModeChanged?: EventHandler<HTMLCreateFeatureElement["modeChanged"]>;
  onProgressStatus?: EventHandler<HTMLCreateFeatureElement["progressStatus"]>;
  onSuccess?: EventHandler<HTMLCreateFeatureElement["success"]>;
}

interface StencilCreateRelatedFeature extends Partial<Pick<CreateRelatedFeature, 'customizeSubmit' | 'enableSnapping' | 'locale' | 'mapView' | 'selectedFeature' | 'showGuidingMsg' | 'table'>>, StencilJsx.HTMLAttributes<HTMLCreateRelatedFeatureElement> {
  onFail?: EventHandler<HTMLCreateRelatedFeatureElement["fail"]>;
  onFormReady?: EventHandler<HTMLCreateRelatedFeatureElement["formReady"]>;
  onIsActionPending?: EventHandler<HTMLCreateRelatedFeatureElement["isActionPending"]>;
  onSuccess?: EventHandler<HTMLCreateRelatedFeatureElement["success"]>;
}

interface StencilCrowdsourceManager extends Partial<Pick<CrowdsourceManager, 'appLayout' | 'appProxies' | 'basemapConfig' | 'coverPageEnabled' | 'customInfoText' | 'defaultAppLayout' | 'defaultCenter' | 'defaultGlobalId' | 'defaultLayer' | 'defaultLevel' | 'defaultOid' | 'defaultWebmap' | 'enableAutoRefresh' | 'enableBasemap' | 'enableColumnReorder' | 'enableCSV' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSnapping' | 'enableZoom' | 'honorMapFieldSettings' | 'introductionWindowEnabled' | 'locale' | 'mapInfos' | 'onlyShowUpdatableLayers' | 'popupHeaderColor' | 'popupHeaderHoverColor' | 'popupHeaderHoverTextColor' | 'popupHeaderTextColor' | 'searchConfiguration' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'theme' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, StencilJsx.HTMLAttributes<HTMLCrowdsourceManagerElement> {
  onShowCoverPage?: EventHandler<HTMLCrowdsourceManagerElement["showCoverPage"]>;
  onShowIntroductionWindow?: EventHandler<HTMLCrowdsourceManagerElement["showIntroductionWindow"]>;
}

interface StencilCrowdsourceReporter extends Partial<Pick<CrowdsourceReporter, 'center' | 'commentButtonText' | 'commentSubmittedMessage' | 'defaultWebmap' | 'description' | 'enableAnonymousAccess' | 'enableAnonymousComments' | 'enableComments' | 'enableHome' | 'enableLogin' | 'enableNewReports' | 'enableSearch' | 'enableSnapping' | 'enableZoom' | 'filterByMapExtent' | 'floorLevel' | 'isMobile' | 'layerExpressions' | 'layerId' | 'level' | 'locale' | 'loginTitle' | 'mapInfos' | 'mapView' | 'objectId' | 'reportButtonText' | 'reportingOptions' | 'reportsHeader' | 'reportSubmittedMessage' | 'searchConfiguration' | 'showComments' | 'showFeatureSymbol' | 'showFullCommentTitle' | 'showMyReportsOnly' | 'showUserImageInCommentsList' | 'sortOption' | 'submitNewReportsMessage' | 'theme' | 'zoomToScale'>>, StencilJsx.HTMLAttributes<HTMLCrowdsourceReporterElement> {
  onTogglePanel?: EventHandler<HTMLCrowdsourceReporterElement["togglePanel"]>;
}

interface StencilDeductCalculator extends StencilJsx.HTMLAttributes<HTMLDeductCalculatorElement> {
  onDeductValueComplete?: EventHandler<HTMLDeductCalculatorElement["deductValueComplete"]>;
}

interface StencilDeleteButton extends Partial<Pick<DeleteButton, 'buttonType' | 'deleteDialog' | 'disabled' | 'icon' | 'ids' | 'layer' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLDeleteButtonElement> {
  onEditsComplete?: EventHandler<HTMLDeleteButtonElement["editsComplete"]>;
}

interface StencilDeleteDialog extends Partial<Pick<DeleteDialog, 'ids' | 'layer' | 'locale' | 'open'>>, StencilJsx.HTMLAttributes<HTMLDeleteDialogElement> {
  onDeleteDialogClose?: EventHandler<HTMLDeleteDialogElement["deleteDialogClose"]>;
  onEditsComplete?: EventHandler<HTMLDeleteDialogElement["editsComplete"]>;
}

interface StencilEditCard extends Partial<Pick<EditCard, 'enableEditGeometry' | 'enableSnapping' | 'graphicIndex' | 'graphics' | 'locale' | 'mapView' | 'open'>>, StencilJsx.HTMLAttributes<HTMLEditCardElement> {
  onCloseEdit?: EventHandler<HTMLEditCardElement["closeEdit"]>;
  onEditorInitialized?: EventHandler<HTMLEditCardElement["editorInitialized"]>;
  onEditsComplete?: EventHandler<HTMLEditCardElement["editsComplete"]>;
  onRefreshGraphics?: EventHandler<HTMLEditCardElement["refreshGraphics"]>;
}

interface StencilFeatureDetails extends Partial<Pick<FeatureDetails, 'enableSnapping' | 'graphics' | 'layerItemsHash' | 'locale' | 'mapView' | 'reportingOptions' | 'showFullCommentTitle' | 'showUserImageInCommentsList'>>, StencilJsx.HTMLAttributes<HTMLFeatureDetailsElement> {
  onAddComment?: EventHandler<HTMLFeatureDetailsElement["addComment"]>;
  onCommentSelect?: EventHandler<HTMLFeatureDetailsElement["commentSelect"]>;
  onFeatureSelectionChange?: EventHandler<HTMLFeatureDetailsElement["featureSelectionChange"]>;
  onLikeOrDislikeClicked?: EventHandler<HTMLFeatureDetailsElement["likeOrDislikeClicked"]>;
  onLoadingStatus?: EventHandler<HTMLFeatureDetailsElement["loadingStatus"]>;
}

interface StencilFeatureList extends Partial<Pick<FeatureList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'highlightOnHover' | 'highlightOnMap' | 'locale' | 'mapView' | 'noFeaturesFoundMsg' | 'pageSize' | 'reportingOptions' | 'selectedLayerId' | 'showErrorWhenNoFeatures' | 'showFeatureSymbol' | 'showFullTitle' | 'showInitialLoading' | 'showUserImageInList' | 'sortingInfo' | 'textSize' | 'whereClause'>>, StencilJsx.HTMLAttributes<HTMLFeatureListElement> {
  onFeatureSelect?: EventHandler<HTMLFeatureListElement["featureSelect"]>;
}

interface StencilFloorFilter extends Partial<Pick<FloorFilter, 'enabled' | 'floorFilterWidget' | 'mapView'>>, StencilJsx.HTMLAttributes<HTMLFloorFilterElement> {
  onFacilityChanged?: EventHandler<HTMLFloorFilterElement["facilityChanged"]>;
  onLevelChanged?: EventHandler<HTMLFloorFilterElement["levelChanged"]>;
  onSiteChanged?: EventHandler<HTMLFloorFilterElement["siteChanged"]>;
}

interface StencilInfoCard extends Partial<Pick<InfoCard, 'allowEditing' | 'enableEditGeometry' | 'enableSnapping' | 'graphics' | 'highlightEnabled' | 'isLoading' | 'isMobile' | 'locale' | 'mapView' | 'paginationEnabled' | 'position' | 'showCloseBtn'>>, StencilJsx.HTMLAttributes<HTMLInfoCardElement> {
  onClearSelection?: EventHandler<HTMLInfoCardElement["clearSelection"]>;
  onPopupClosed?: EventHandler<HTMLInfoCardElement["popupClosed"]>;
  onSelectionChanged?: EventHandler<HTMLInfoCardElement["selectionChanged"]>;
}

interface StencilJsonEditor extends Partial<Pick<JsonEditor, 'hasChanges' | 'hasErrors' | 'instanceid' | 'locale' | 'value'>>, StencilJsx.HTMLAttributes<HTMLJsonEditorElement> {
}

interface StencilLayerList extends Partial<Pick<LayerList, 'applyLayerViewFilter' | 'filterByMapExtent' | 'layers' | 'locale' | 'mapView' | 'showFeatureCount' | 'showNextIcon'>>, StencilJsx.HTMLAttributes<HTMLLayerListElement> {
  onLayerSelect?: EventHandler<HTMLLayerListElement["layerSelect"]>;
  onLayersListLoaded?: EventHandler<HTMLLayerListElement["layersListLoaded"]>;
}

interface StencilLayerTable extends Partial<Pick<LayerTable, 'appLayout' | 'createFilterModal' | 'defaultGlobalId' | 'defaultLayerId' | 'defaultOid' | 'enableAutoRefresh' | 'enableColumnReorder' | 'enableCSV' | 'enableInlineEdit' | 'enableShare' | 'honorMapFieldSettings' | 'isMobile' | 'locale' | 'mapHidden' | 'mapInfo' | 'mapView' | 'onlyShowUpdatableLayers' | 'selectedIds' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'showNewestFirst' | 'zoomAndScrollToSelected' | 'zoomToScale'>>, StencilJsx.HTMLAttributes<HTMLLayerTableElement> {
  onFeatureSelectionChange?: EventHandler<HTMLLayerTableElement["featureSelectionChange"]>;
  onShowDelete?: EventHandler<HTMLLayerTableElement["showDelete"]>;
  onToggleFilter?: EventHandler<HTMLLayerTableElement["toggleFilter"]>;
}

interface StencilMapCard extends Partial<Pick<MapCard, 'appLayout' | 'appProxies' | 'basemapConfig' | 'defaultLayerId' | 'defaultWebmapId' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableShare' | 'enableSingleExpand' | 'hide' | 'homeZoomIndex' | 'homeZoomPosition' | 'homeZoomToolsSize' | 'isMapLayout' | 'isMobile' | 'locale' | 'mapInfo' | 'mapInfos' | 'mapView' | 'mapWidgetsIndex' | 'mapWidgetsPosition' | 'mapWidgetsSize' | 'onlyShowUpdatableLayers' | 'selectedFeaturesIds' | 'selectedLayer' | 'shareIncludeEmbed' | 'shareIncludeSocial' | 'stackTools' | 'theme' | 'toolOrder' | 'zoomToScale'>>, StencilJsx.HTMLAttributes<HTMLMapCardElement> {
  onBeforeMapChanged?: EventHandler<HTMLMapCardElement["beforeMapChanged"]>;
  onClearSelection?: EventHandler<HTMLMapCardElement["clearSelection"]>;
  onMapChanged?: EventHandler<HTMLMapCardElement["mapChanged"]>;
  onToggleFilter?: EventHandler<HTMLMapCardElement["toggleFilter"]>;
}

interface StencilMapDrawTools extends Partial<Pick<MapDrawTools, 'active' | 'drawMode' | 'editGraphicsEnabled' | 'graphics' | 'locale' | 'mapView' | 'pointSymbol' | 'polygonSymbol' | 'polylineSymbol' | 'redoEnabled' | 'undoEnabled'>>, StencilJsx.HTMLAttributes<HTMLMapDrawToolsElement> {
  onDrawRedo?: EventHandler<HTMLMapDrawToolsElement["drawRedo"]>;
  onDrawUndo?: EventHandler<HTMLMapDrawToolsElement["drawUndo"]>;
  onSelectionLoadingChange?: EventHandler<HTMLMapDrawToolsElement["selectionLoadingChange"]>;
  onSketchGraphicsChange?: EventHandler<HTMLMapDrawToolsElement["sketchGraphicsChange"]>;
}

interface StencilMapFullscreen extends Partial<Pick<MapFullscreen, 'fullscreenWidget' | 'mapView'>>, StencilJsx.HTMLAttributes<HTMLMapFullscreenElement> {
  onFullscreenStateChange?: EventHandler<HTMLMapFullscreenElement["fullscreenStateChange"]>;
}

interface StencilMapLayerPicker extends Partial<Pick<MapLayerPicker, 'appearance' | 'defaultLayerId' | 'display' | 'enabledLayerIds' | 'enabledTableIds' | 'height' | 'isMobile' | 'locale' | 'mapView' | 'onlyShowUpdatableLayers' | 'placeholderIcon' | 'scale' | 'selectedIds' | 'showSingleLayerAsLabel' | 'showTables' | 'showTablesDisabled' | 'type'>>, StencilJsx.HTMLAttributes<HTMLMapLayerPickerElement> {
  onBeforeLayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["beforeLayerSelectionChange"]>;
  onIdsFound?: EventHandler<HTMLMapLayerPickerElement["idsFound"]>;
  onLayerSelectionChange?: EventHandler<HTMLMapLayerPickerElement["layerSelectionChange"]>;
  onNoLayersFound?: EventHandler<HTMLMapLayerPickerElement["noLayersFound"]>;
}

interface StencilMapLegend extends Partial<Pick<MapLegend, 'legendWidget' | 'mapView'>>, StencilJsx.HTMLAttributes<HTMLMapLegendElement> {
}

interface StencilMapPicker extends Partial<Pick<MapPicker, 'isMapLayout' | 'locale' | 'mapInfos'>>, StencilJsx.HTMLAttributes<HTMLMapPickerElement> {
  onBeforeMapInfoChange?: EventHandler<HTMLMapPickerElement["beforeMapInfoChange"]>;
  onMapInfoChange?: EventHandler<HTMLMapPickerElement["mapInfoChange"]>;
}

interface StencilMapSearch extends Partial<Pick<MapSearch, 'mapView' | 'popupEnabled' | 'resultGraphicEnabled' | 'searchConfiguration' | 'searchTerm' | 'searchWidget'>>, StencilJsx.HTMLAttributes<HTMLMapSearchElement> {
}

interface StencilMapSelectTools extends Partial<Pick<MapSelectTools, 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'enabledLayerIds' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'geometries' | 'isUpdate' | 'layerViews' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'searchDistanceEnabled' | 'selectionLayerIds' | 'selectionSet' | 'selectLayerView' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol' | 'useLayerFeaturesEnabled'>>, StencilJsx.HTMLAttributes<HTMLMapSelectToolsElement> {
  onSelectionSetChange?: EventHandler<HTMLMapSelectToolsElement["selectionSetChange"]>;
}

interface StencilMapTools extends Partial<Pick<MapTools, 'basemapConfig' | 'enableBasemap' | 'enableFloorFilter' | 'enableFullscreen' | 'enableHome' | 'enableLegend' | 'enableSearch' | 'enableSingleExpand' | 'homeZoomToolsSize' | 'layout' | 'locale' | 'mapView' | 'mapWidgetsSize' | 'position' | 'searchConfiguration' | 'stackTools' | 'toolOrder'>>, StencilJsx.HTMLAttributes<HTMLMapToolsElement> {
}

interface StencilPciCalculator extends StencilJsx.HTMLAttributes<HTMLPciCalculatorElement> {
}

interface StencilPdfDownload extends Partial<Pick<PdfDownload, 'defaultNumLabelsPerPage' | 'disabled' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLPdfDownloadElement> {
}

interface StencilPublicNotification extends Partial<Pick<PublicNotification, 'addresseeLayerIds' | 'bufferColor' | 'bufferOutlineColor' | 'customLabelEnabled' | 'defaultBufferDistance' | 'defaultBufferUnit' | 'defaultExportTitle' | 'defaultNumLabelsPerPage' | 'enableLayerFeatures' | 'enableLayerFeaturesOnLoad' | 'enableSearchDistance' | 'enableSearchDistanceOnLoad' | 'enableSketchTools' | 'featureEffect' | 'featureHighlightEnabled' | 'initialNotice' | 'locale' | 'mapView' | 'noResultText' | 'searchConfiguration' | 'selectionLayerIds' | 'showRefineSelection' | 'showSearchSettings' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, StencilJsx.HTMLAttributes<HTMLPublicNotificationElement> {
  onSearchConfigurationChange?: EventHandler<HTMLPublicNotificationElement["searchConfigurationChange"]>;
}

interface StencilRefineSelection extends Partial<Pick<RefineSelection, 'addresseeLayer' | 'enabledLayerIds' | 'locale' | 'mapView' | 'selectionSets' | 'sketchLineSymbol' | 'sketchPointSymbol' | 'sketchPolygonSymbol'>>, StencilJsx.HTMLAttributes<HTMLRefineSelectionElement> {
  onSelectionLoadingChange?: EventHandler<HTMLRefineSelectionElement["selectionLoadingChange"]>;
  onSelectionSetsChanged?: EventHandler<HTMLRefineSelectionElement["selectionSetsChanged"]>;
}

interface StencilSolutionConfiguration extends Partial<Pick<SolutionConfiguration, 'authentication' | 'locale' | 'serializedAuthentication' | 'showLoading' | 'solutionItemId'>>, StencilJsx.HTMLAttributes<HTMLSolutionConfigurationElement> {
}

interface StencilSolutionContents extends Partial<Pick<SolutionContents, 'selectedItemId' | 'templateHierarchy'>>, StencilJsx.HTMLAttributes<HTMLSolutionContentsElement> {
  onSolutionItemSelected?: EventHandler<HTMLSolutionContentsElement["solutionItemSelected"]>;
}

interface StencilSolutionItem extends Partial<Pick<SolutionItem, 'authentication' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables'>>, StencilJsx.HTMLAttributes<HTMLSolutionItemElement> {
}

interface StencilSolutionItemAccordion extends Partial<Pick<SolutionItemAccordion, 'listSelectionMode' | 'locale' | 'templateInfos'>>, StencilJsx.HTMLAttributes<HTMLSolutionItemAccordionElement> {
  onSolutionItemHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemHover"]>;
  onSolutionItemSelect?: EventHandler<HTMLSolutionItemAccordionElement["solutionItemSelect"]>;
  onSolutionTypeHover?: EventHandler<HTMLSolutionItemAccordionElement["solutionTypeHover"]>;
}

interface StencilSolutionItemDetails extends Partial<Pick<SolutionItemDetails, 'itemId' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLSolutionItemDetailsElement> {
}

interface StencilSolutionItemIcon extends Partial<Pick<SolutionItemIcon, 'isPortal' | 'type' | 'typeKeywords'>>, StencilJsx.HTMLAttributes<HTMLSolutionItemIconElement> {
}

interface StencilSolutionItemSharing extends Partial<Pick<SolutionItemSharing, 'groupId' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLSolutionItemSharingElement> {
}

interface StencilSolutionOrganizationVariables extends Partial<Pick<SolutionOrganizationVariables, 'locale' | 'value'>>, StencilJsx.HTMLAttributes<HTMLSolutionOrganizationVariablesElement> {
  onOrganizationVariableSelected?: EventHandler<HTMLSolutionOrganizationVariablesElement["organizationVariableSelected"]>;
}

interface StencilSolutionResourceItem extends Partial<Pick<SolutionResourceItem, 'authentication' | 'itemId' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLSolutionResourceItemElement> {
}

interface StencilSolutionSpatialRef extends Partial<Pick<SolutionSpatialRef, 'enabled' | 'enableDefault' | 'featureServices' | 'locale'>>, StencilJsx.HTMLAttributes<HTMLSolutionSpatialRefElement> {
  onEnableDefaultSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enableDefaultSpatialReferenceChange"]>;
  onEnabledSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["enabledSpatialReferenceChange"]>;
  onFeatureServiceSpatialReferenceChange?: EventHandler<HTMLSolutionSpatialRefElement["featureServiceSpatialReferenceChange"]>;
}

interface StencilSolutionTemplateData extends Partial<Pick<SolutionTemplateData, 'instanceid' | 'itemId' | 'locale' | 'organizationVariables' | 'solutionVariables' | 'varsOpen'>>, StencilJsx.HTMLAttributes<HTMLSolutionTemplateDataElement> {
}

interface StencilSolutionVariables extends Partial<Pick<SolutionVariables, 'locale' | 'value'>>, StencilJsx.HTMLAttributes<HTMLSolutionVariablesElement> {
  onSolutionVariableSelected?: EventHandler<HTMLSolutionVariablesElement["solutionVariableSelected"]>;
}

interface StencilSpatialRef extends Partial<Pick<SpatialRef, 'defaultWkid' | 'disabled' | 'locale' | 'value'>>, StencilJsx.HTMLAttributes<HTMLSpatialRefElement> {
  onSpatialReferenceChange?: EventHandler<HTMLSpatialRefElement["spatialReferenceChange"]>;
}

interface StencilStoreManager extends Partial<Pick<StoreManager, 'authentication' | 'templates' | 'value'>>, StencilJsx.HTMLAttributes<HTMLStoreManagerElement> {
  onStateLoaded?: EventHandler<HTMLStoreManagerElement["stateLoaded"]>;
}

interface ExposedElements {
  "arcgis-solution-assistant": StencilArcgisSolutionAssistant;
  "basemap-gallery": StencilBasemapGallery;
  "buffer-tools": StencilBufferTools;
  "card-manager": StencilCardManager;
  "consent-manager": StencilConsentManager;
  "create-feature": StencilCreateFeature;
  "create-related-feature": StencilCreateRelatedFeature;
  "crowdsource-manager": StencilCrowdsourceManager;
  "crowdsource-reporter": StencilCrowdsourceReporter;
  "deduct-calculator": StencilDeductCalculator;
  "delete-button": StencilDeleteButton;
  "delete-dialog": StencilDeleteDialog;
  "edit-card": StencilEditCard;
  "feature-details": StencilFeatureDetails;
  "feature-list": StencilFeatureList;
  "floor-filter": StencilFloorFilter;
  "info-card": StencilInfoCard;
  "json-editor": StencilJsonEditor;
  "layer-list": StencilLayerList;
  "layer-table": StencilLayerTable;
  "map-card": StencilMapCard;
  "map-draw-tools": StencilMapDrawTools;
  "map-fullscreen": StencilMapFullscreen;
  "map-layer-picker": StencilMapLayerPicker;
  "map-legend": StencilMapLegend;
  "map-picker": StencilMapPicker;
  "map-search": StencilMapSearch;
  "map-select-tools": StencilMapSelectTools;
  "map-tools": StencilMapTools;
  "pci-calculator": StencilPciCalculator;
  "pdf-download": StencilPdfDownload;
  "public-notification": StencilPublicNotification;
  "refine-selection": StencilRefineSelection;
  "solution-configuration": StencilSolutionConfiguration;
  "solution-contents": StencilSolutionContents;
  "solution-item": StencilSolutionItem;
  "solution-item-accordion": StencilSolutionItemAccordion;
  "solution-item-details": StencilSolutionItemDetails;
  "solution-item-icon": StencilSolutionItemIcon;
  "solution-item-sharing": StencilSolutionItemSharing;
  "solution-organization-variables": StencilSolutionOrganizationVariables;
  "solution-resource-item": StencilSolutionResourceItem;
  "solution-spatial-ref": StencilSolutionSpatialRef;
  "solution-template-data": StencilSolutionTemplateData;
  "solution-variables": StencilSolutionVariables;
  "spatial-ref": StencilSpatialRef;
  "store-manager": StencilStoreManager;
}

export namespace JSX {
  export interface IntrinsicElements extends ExposedElements {}
}

declare module "@stencil/core/internal/stencil-public-runtime" {
  export namespace h.JSX {
    interface IntrinsicElements extends ExposedElements {}
  }
}