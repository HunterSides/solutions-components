/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { b as bootstrapLazy } from './index-ec74e037.js';
export { s as setNonce } from './index-ec74e037.js';
import { g as globalScripts } from './app-globals-7cccfb46.js';

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await globalScripts();
  return bootstrapLazy([["crowdsource-manager",[[0,"crowdsource-manager",{"mapView":[16]}]]]], options);
};

export { defineCustomElements };
