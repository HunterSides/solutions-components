/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-c1991adb.js');
const appGlobals = require('./app-globals-f12cf78c.js');

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["crowdsource-manager.cjs",[[0,"crowdsource-manager",{"mapInfos":[16],"open":[1028],"graphicIndex":[2,"graphic-index"],"enabledLayerIds":[16],"enabledTableIds":[16],"mapView":[16],"selectedLayerIds":[1040],"_hasValidLayers":[32],"_isDropdownOpen":[32],"ids":[32],"selectedName":[32],"_webMapInfo":[32],"_graphics":[32],"_layer":[32],"_mapInfo":[32],"_numSelected":[32],"_layerIds":[32],"_alertOpen":[32],"_editRecordOpen":[32],"_mobileTitle":[32],"selectedIds":[32]},[[8,"closeEdit","closeEdit"]],{"_webMapInfo":["_webMapInfoWatchHandler"],"mapView":["mapViewWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
};

exports.setNonce = index.setNonce;
exports.defineCustomElements = defineCustomElements;
