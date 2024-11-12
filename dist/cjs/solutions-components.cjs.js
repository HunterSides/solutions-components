/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-6ef63790.js');
const appGlobals = require('./app-globals-f12cf78c.js');

/*
 Stencil Client Patch Browser v4.20.0 | MIT Licensed | https://stenciljs.com
 */
var patchBrowser = () => {
  const importMeta = (typeof document === 'undefined' ? new (require('u' + 'rl').URL)('file:' + __filename).href : (document.currentScript && document.currentScript.src || new URL('solutions-components.cjs.js', document.baseURI).href));
  const opts = {};
  if (importMeta !== "") {
    opts.resourcesUrl = new URL(".", importMeta).href;
  }
  return index.promiseResolve(opts);
};

patchBrowser().then(async (options) => {
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["crowdsource-manager.cjs",[[0,"crowdsource-manager",{"mapInfos":[16],"open":[1028],"graphicIndex":[2,"graphic-index"],"mapView":[16],"selectedLayerIds":[1040],"ids":[32],"selectedName":[32],"_webMapInfo":[32],"_graphics":[32],"_layer":[32],"_numSelected":[32],"_layerIds":[32],"_editRecordOpen":[32],"selectedIds":[32]},null,{"mapView":["mapViewWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
});

exports.setNonce = index.setNonce;
