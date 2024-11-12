/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { p as promiseResolve, b as bootstrapLazy } from './index-914bb2b5.js';
export { s as setNonce } from './index-914bb2b5.js';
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
  return bootstrapLazy([["crowdsource-manager",[[0,"crowdsource-manager",{"mapInfos":[16],"open":[1028],"graphicIndex":[2,"graphic-index"],"enabledLayerIds":[16],"enabledTableIds":[16],"mapView":[16],"selectedLayerIds":[1040],"_hasValidLayers":[32],"_isDropdownOpen":[32],"ids":[32],"selectedName":[32],"_webMapInfo":[32],"_graphics":[32],"_layer":[32],"_mapInfo":[32],"_numSelected":[32],"_layerIds":[32],"_alertOpen":[32],"_editRecordOpen":[32],"_mobileTitle":[32],"selectedIds":[32]},[[8,"closeEdit","closeEdit"]],{"_webMapInfo":["_webMapInfoWatchHandler"],"mapView":["mapViewWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
});
