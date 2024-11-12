/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-e34b414b.js');
const appGlobals = require('./app-globals-f12cf78c.js');

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["crowdsource-manager.cjs",[[0,"crowdsource-manager",{"open":[1028],"graphicIndex":[2,"graphic-index"],"mapView":[16],"selectedLayerIds":[1040],"_graphics":[32],"_layer":[32],"_numSelected":[32],"_editRecordOpen":[32],"selectedIds":[32]},null,{"mapView":["mapViewWatchHandler"],"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
};

exports.setNonce = index.setNonce;
exports.defineCustomElements = defineCustomElements;
