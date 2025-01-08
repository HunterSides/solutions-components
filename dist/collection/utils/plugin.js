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
import { statSync } from "node:fs";
import resolvePkg from "resolve-pkg";
function isFile(id) {
    // Resolve the id
    const p = resolvePkg(id);
    if (!p) {
        // Cannot resolve
        return false;
    }
    // Add the .js and check if this is a file
    const s = statSync(`${p}.js`, { throwIfNoEntry: false });
    if (!s) {
        // File doesn't exist must be a directory
        return false;
    }
    // Make sure it is actually a real file
    return s.isFile();
}
/**
 * If the id is a file then add the .js extension if not already there.
 * @param id The id to normalize
 * @returns The normalized id
 */
export function normalizeId(id) {
    // If the id is not a file then keep it
    if (!isFile(id)) {
        return id;
    }
    // Add the .js for files
    return id.endsWith('.js') ? id : `${id}.js`;
}
