/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { p as promiseResolve, b as bootstrapLazy } from './index-5c968c39.js';
export { s as setNonce } from './index-5c968c39.js';
import { g as globalScripts } from './app-globals-7cccfb46.js';

/*
 Stencil Client Patch Browser v4.20.0 | MIT Licensed | https://stenciljs.com
 */
var patchBrowser = () => {
  const importMeta = import.meta.url;
  const opts = {};
  if (importMeta !== "") {
    opts.resourcesUrl = new URL(".", importMeta).href;
  }
  return promiseResolve(opts);
};

patchBrowser().then(async (options) => {
  await globalScripts();
  return bootstrapLazy([["crowdsource-manager",[[0,"crowdsource-manager",{"appLayout":[1025,"app-layout"],"appProxies":[8,"app-proxies"],"mapInfos":[16],"open":[1028],"graphicIndex":[2,"graphic-index"],"defaultWebmapId":[1,"default-webmap-id"],"defaultLayerId":[1,"default-layer-id"],"hidden":[4],"mapWidgetsIndex":[2,"map-widgets-index"],"enabledLayerIds":[16],"enabledTableIds":[16],"mapView":[16],"selectedLayerIds":[1040],"showTables":[4,"show-tables"],"showTablesDisabled":[4,"show-tables-disabled"],"showSingleLayerAsLabel":[4,"show-single-layer-as-label"],"type":[1],"_hasMultipleLayers":[32],"_hasValidLayers":[32],"_isDropdownOpen":[32],"ids":[32],"selectedName":[32],"_webMapInfo":[32],"_graphics":[32],"_hideFooter":[32],"_hideTable":[32],"_layer":[32],"_mapInfo":[32],"_panelOpen":[32],"_numSelected":[32],"_showInformationHeader":[32],"_layerIds":[32],"_alertOpen":[32],"_editRecordOpen":[32],"_mobileTitle":[32],"selectedIds":[32]},[[8,"closeEdit","closeEdit"]],{"_webMapInfo":["_webMapInfoWatchHandler"],"mapInfos":["mapInfosWatchHandler"],"mapView":["mapViewWatchHandler"],"appLayout":["appLayoutWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
});
