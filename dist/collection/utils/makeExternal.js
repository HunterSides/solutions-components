/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
/** @license
 * Copyright 2024 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { normalizeId } from "./plugin";
/**
 * Plugin for setting @arcgis/core as external in stencil builds.
 */
export function makeArcgisExternal() {
    return {
        name: 'make-arcgis-core-external',
        /**
         * Set @arcgis/core as external.
         */
        resolveId(id, importer) {
            if (!importer) {
                return null;
            }
            if (id.startsWith('@arcgis/core') && !id.includes('@arcgis/core-adapter')) {
                return { id: normalizeId(id), external: true };
            }
            return null;
        },
    };
}
/**
 * Plugin to prevent calcite components from being imported.
 */
export function makeCalciteExternal() {
    return {
        name: 'no-calcite-imports',
        /**
         * Fail if calcite components are imported.
         */
        resolveId(id, importer) {
            if (!importer || !id.startsWith('@esri/calcite-components')) {
                return null;
            }
            this.error(`Calcite components must not be imported, the build system will inject them automatically as required: ${id} in ${importer}`);
        },
    };
}
