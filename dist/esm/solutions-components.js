/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { p as promiseResolve, b as bootstrapLazy } from './index-56b22346.js';
export { s as setNonce } from './index-56b22346.js';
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
  return bootstrapLazy([["crowdsource-manager",[[0,"crowdsource-manager",{"mapInfos":[16],"open":[1028],"graphicIndex":[2,"graphic-index"],"mapView":[16],"selectedLayerIds":[1040],"ids":[32],"selectedName":[32],"_webMapInfo":[32],"_graphics":[32],"_layer":[32],"_numSelected":[32],"_layerIds":[32],"_editRecordOpen":[32],"selectedIds":[32]},null,{"mapView":["mapViewWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
});
