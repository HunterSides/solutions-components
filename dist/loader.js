import { r as e } from "./chunks/runtime.js";
import { makeDefineCustomElements as a } from "@arcgis/lumina";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const l = a(e, {
  "arcgis-solution-assistant": [() => import("./components/arcgis-solution-assistant/customElement.js"), "AIServerUrl,token"],
  "basemap-gallery": [() => import("./components/basemap-gallery/customElement.js"), "basemapConfig:,basemapWidget:,mapView:"],
  "buffer-tools": [() => import("./components/buffer-tools/customElement.js"), "appearance,disabled,distance,geometries:,locale,max,min,sliderTicks,unionResults,unit;getTranslatedUnit"],
  "card-manager": [() => import("./components/card-manager/customElement.js"), "customInfoText,enableCreateFeatures,enableEditGeometry,enableSnapping,isMobile,layer:,locale,mapView:,selectedFeaturesIds:,selectingFeatureFromMap,zoomAndScrollToSelected"],
  "consent-manager": [() => import("./components/consent-manager/customElement.js"), "amazonAppId,amazonAppName,amazonUserPoolID,amazonVersion,firstUseVar,locale,measurementIds:,portal:;getInstance"],
  "create-feature": [() => import("./components/create-feature/customElement.js"), "customizeSubmit,enableSearch,enableSnapping,floorLevel,formElements,isMobile,locale,mapView:,searchConfiguration:,selectedLayerId,showGuidingMsg,submitNewReportsMessage;refresh,submit"],
  "create-related-feature": [() => import("./components/create-related-feature/customElement.js"), "customizeSubmit,enableSnapping,locale,mapView:,selectedFeature:,showGuidingMsg,table:;submit"],
  "crowdsource-manager": [() => import("./components/crowdsource-manager/customElement.js"), "appLayout,appProxies,basemapConfig:,coverPageEnabled,customInfoText,defaultAppLayout,defaultCenter,defaultGlobalId,defaultLayer,defaultLevel,defaultOid,defaultWebmap,enableAutoRefresh,enableBasemap,enableColumnReorder,enableCSV,enableFloorFilter,enableFullscreen,enableHome,enableLegend,enableSearch,enableShare,enableSnapping,enableZoom,honorMapFieldSettings,introductionWindowEnabled,locale,mapInfos:,onlyShowUpdatableLayers,popupHeaderColor,popupHeaderHoverColor,popupHeaderHoverTextColor,popupHeaderTextColor,searchConfiguration:,shareIncludeEmbed,shareIncludeSocial,showNewestFirst,theme,zoomAndScrollToSelected,zoomToScale"],
  "crowdsource-reporter": [() => import("./components/crowdsource-reporter/customElement.js"), "center,commentButtonText,commentSubmittedMessage,defaultWebmap,description,enableAnonymousAccess,enableAnonymousComments,enableComments,enableHome,enableLogin,enableNewReports,enableSearch,enableSnapping,enableZoom,filterByMapExtent,floorLevel,isMobile,layerExpressions:,layerId,level,locale,loginTitle,mapInfos:,mapView:,objectId,reportButtonText,reportingOptions:,reportsHeader,reportSubmittedMessage,searchConfiguration:,showComments,showFeatureSymbol,showFullCommentTitle,showMyReportsOnly,showUserImageInCommentsList,sortOption,submitNewReportsMessage,theme,zoomToScale;updateLayerExpressionsT9n"],
  "deduct-calculator": [() => import("./components/deduct-calculator/customElement.js")],
  "delete-button": [() => import("./components/delete-button/customElement.js"), "buttonType,deleteDialog,disabled,icon,ids:,layer:,locale"],
  "delete-dialog": [() => import("./components/delete-dialog/customElement.js"), "ids:,layer:,locale,open"],
  "edit-card": [() => import("./components/edit-card/customElement.js"), "enableEditGeometry,enableSnapping,graphicIndex,graphics:,locale,mapView:,open"],
  "feature-details": [() => import("./components/feature-details/customElement.js"), "enableSnapping,graphics:,layerItemsHash:,locale,mapView:,reportingOptions:,showFullCommentTitle,showUserImageInCommentsList;back,next,refresh,toggleListView"],
  "feature-list": [() => import("./components/feature-list/customElement.js"), "applyLayerViewFilter,filterByMapExtent,highlightOnHover,highlightOnMap,locale,mapView:,noFeaturesFoundMsg,pageSize,reportingOptions:,selectedLayerId,showErrorWhenNoFeatures,showFeatureSymbol,showFullTitle,showInitialLoading,showUserImageInList,sortingInfo:,textSize,whereClause;refresh"],
  "floor-filter": [() => import("./components/floor-filter/customElement.js"), "enabled,floorFilterWidget:,mapView:"],
  "info-card": [() => import("./components/info-card/customElement.js"), "allowEditing,enableEditGeometry,enableSnapping,graphics:,highlightEnabled,isLoading,isMobile,locale,mapView:,paginationEnabled,position,showCloseBtn;back,getSelectedFeature,next,refresh,toggleListView,updateCurrentGraphic"],
  "json-editor": [() => import("./components/json-editor/customElement.js"), "hasChanges,hasErrors,instanceid,locale,value;getEditorContents,prepareForDeletion,replaceCurrentSelection,reset"],
  "layer-list": [() => import("./components/layer-list/customElement.js"), "applyLayerViewFilter,filterByMapExtent,layers:,locale,mapView:,showFeatureCount,showNextIcon;refresh"],
  "layer-table": [() => import("./components/layer-table/customElement.js"), "appLayout,createFilterModal,defaultGlobalId:,defaultLayerId,defaultOid:,enableAutoRefresh,enableColumnReorder,enableCSV,enableInlineEdit,enableShare,honorMapFieldSettings,isMobile,locale,mapHidden,mapInfo:,mapView:,onlyShowUpdatableLayers,selectedIds:,shareIncludeEmbed,shareIncludeSocial,showNewestFirst,zoomAndScrollToSelected,zoomToScale;closeFilter,filterReset,filterUpdate,refresh,validateActiveEdits,validateTableUpdate"],
  "map-card": [() => import("./components/map-card/customElement.js"), "appLayout,appProxies,basemapConfig:,defaultLayerId,defaultWebmapId,enableBasemap,enableFloorFilter,enableFullscreen,enableHome,enableLegend,enableSearch,enableShare,enableSingleExpand,hide,homeZoomIndex,homeZoomPosition,homeZoomToolsSize,isMapLayout,isMobile,locale,mapInfo:,mapInfos:,mapView:,mapWidgetsIndex,mapWidgetsPosition,mapWidgetsSize,onlyShowUpdatableLayers,selectedFeaturesIds:,selectedLayer:,shareIncludeEmbed,shareIncludeSocial,stackTools,theme,toolOrder:,zoomToScale;resetFilter,updateFilterState,updateLayer"],
  "map-draw-tools": [() => import("./components/map-draw-tools/customElement.js"), "active,drawMode:,editGraphicsEnabled,graphics:,locale,mapView:,pointSymbol:,polygonSymbol:,polylineSymbol:,redoEnabled,undoEnabled;clear,updateGraphics"],
  "map-fullscreen": [() => import("./components/map-fullscreen/customElement.js"), "fullscreenWidget:,mapView:"],
  "map-layer-picker": [() => import("./components/map-layer-picker/customElement.js"), "appearance,defaultLayerId,display,enabledLayerIds:,enabledTableIds:,height,isMobile,locale,mapView:,onlyShowUpdatableLayers,placeholderIcon,scale,selectedIds:,showSingleLayerAsLabel,showTables,showTablesDisabled,type;setLayerById,setLayerByIds,updateLayer"],
  "map-legend": [() => import("./components/map-legend/customElement.js"), "legendWidget:,mapView:"],
  "map-picker": [() => import("./components/map-picker/customElement.js"), "isMapLayout,locale,mapInfos:;close,setMapByID,toggle"],
  "map-search": [() => import("./components/map-search/customElement.js"), "mapView:,popupEnabled,resultGraphicEnabled,searchConfiguration:,searchTerm,searchWidget:"],
  "map-select-tools": [() => import("./components/map-select-tools/customElement.js"), "bufferColor,bufferOutlineColor,customLabelEnabled,defaultBufferDistance,defaultBufferUnit,enabledLayerIds:,enableLayerFeatures,enableLayerFeaturesOnLoad,enableSearchDistance,enableSearchDistanceOnLoad,enableSketchTools,geometries:,isUpdate,layerViews:,locale,mapView:,noResultText,searchConfiguration:,searchDistanceEnabled,selectionLayerIds:,selectionSet:,selectLayerView:,sketchLineSymbol:,sketchPointSymbol:,sketchPolygonSymbol:,useLayerFeaturesEnabled;clearSelection,getSelection"],
  "map-tools": [() => import("./components/map-tools/customElement.js"), "basemapConfig:,enableBasemap,enableFloorFilter,enableFullscreen,enableHome,enableLegend,enableSearch,enableSingleExpand,homeZoomToolsSize,layout,locale,mapView:,mapWidgetsSize,position,searchConfiguration:,stackTools,toolOrder:"],
  "pci-calculator": [() => import("./components/pci-calculator/customElement.js")],
  "pdf-download": [() => import("./components/pdf-download/customElement.js"), "defaultNumLabelsPerPage,disabled,locale;downloadCSV,downloadPDF"],
  "public-notification": [() => import("./components/public-notification/customElement.js"), "addresseeLayerIds:,bufferColor,bufferOutlineColor,customLabelEnabled,defaultBufferDistance,defaultBufferUnit,defaultExportTitle,defaultNumLabelsPerPage,enableLayerFeatures,enableLayerFeaturesOnLoad,enableSearchDistance,enableSearchDistanceOnLoad,enableSketchTools,featureEffect:,featureHighlightEnabled,initialNotice,locale,mapView:,noResultText,searchConfiguration:,selectionLayerIds:,showRefineSelection,showSearchSettings,sketchLineSymbol,sketchPointSymbol,sketchPolygonSymbol"],
  "refine-selection": [() => import("./components/refine-selection/customElement.js"), "addresseeLayer:,enabledLayerIds:,locale,mapView:,selectionSets:,sketchLineSymbol:,sketchPointSymbol:,sketchPolygonSymbol:"],
  "solution-configuration": [() => import("./components/solution-configuration/customElement.js"), "authentication:,locale,serializedAuthentication,showLoading,solutionItemId;getSpatialReferenceInfo,saveSolution,unloadSolution"],
  "solution-contents": [() => import("./components/solution-contents/customElement.js"), "selectedItemId,templateHierarchy:"],
  "solution-item": [() => import("./components/solution-item/customElement.js"), "authentication:,itemId,locale,organizationVariables,solutionVariables"],
  "solution-item-accordion": [() => import("./components/solution-item-accordion/customElement.js"), "listSelectionMode,locale,templateInfos:;collapseAll,deselectAll,selectItem"],
  "solution-item-details": [() => import("./components/solution-item-details/customElement.js"), "itemId,locale"],
  "solution-item-icon": [() => import("./components/solution-item-icon/customElement.js"), "isPortal,type,typeKeywords:"],
  "solution-item-sharing": [() => import("./components/solution-item-sharing/customElement.js"), "groupId,locale;getShareInfo"],
  "solution-organization-variables": [() => import("./components/solution-organization-variables/customElement.js"), "locale,value"],
  "solution-resource-item": [() => import("./components/solution-resource-item/customElement.js"), "authentication:,itemId,locale"],
  "solution-spatial-ref": [() => import("./components/solution-spatial-ref/customElement.js"), "enabled,enableDefault,featureServices:,locale;_testAccess"],
  "solution-template-data": [() => import("./components/solution-template-data/customElement.js"), "instanceid,itemId,locale,organizationVariables,solutionVariables,varsOpen"],
  "solution-variables": [() => import("./components/solution-variables/customElement.js"), "locale,value"],
  "spatial-ref": [() => import("./components/spatial-ref/customElement.js"), "defaultWkid,disabled,locale,value;createSpatialRefDisplay,getSpatialRef,wkidToDisplay"],
  "store-manager": [() => import("./components/store-manager/customElement.js"), "authentication:,templates:,value;getStoreInfo"]
});
export {
  l as defineCustomElements
};
