/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { c as createStore } from './index3.js';

const InteractiveLegendStore = createStore({ data: {}, relationshipRampExpandStates: {}, compact: false });
const interactiveLegendState = InteractiveLegendStore.state;
const store = InteractiveLegendStore;

export { interactiveLegendState as i, store as s };
