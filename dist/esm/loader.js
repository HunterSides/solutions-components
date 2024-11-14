/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { b as bootstrapLazy } from './index-857ca0ef.js';
export { s as setNonce } from './index-857ca0ef.js';
import { g as globalScripts } from './app-globals-7cccfb46.js';

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await globalScripts();
  return bootstrapLazy([["crowdsource-manager",[[0,"crowdsource-manager",{"view":[16],"Editor":[8,"editor"]}]]]], options);
};

export { defineCustomElements };
