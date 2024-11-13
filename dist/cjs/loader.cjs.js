/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-9c7c648a.js');
const appGlobals = require('./app-globals-f12cf78c.js');

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["crowdsource-manager.cjs",[[0,"crowdsource-manager",{"open":[1028],"mapView":[16],"_graphics":[32],"_layer":[32],"_editRecordOpen":[32],"selectedIds":[32]},null,{"open":["openWatchHandler"],"_graphics":["_graphicsWatchHandler"]}]]]], options);
};

exports.setNonce = index.setNonce;
exports.defineCustomElements = defineCustomElements;
