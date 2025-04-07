import { c as n } from "./index.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
/**
 * @license
 * Copyright 2025 Esri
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
const { state: e, onChange: s } = n({
  // Key Value pair whose Key is the layer name and the Value is the type of layer ("buffer" | "sketch")
  managedLayers: {},
  // List of tables added and managed by the component
  managedTables: [],
  // Handle[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Handles.html#Handle
  highlightHandles: [],
  // remove all handles
  removeHandles: () => {
    e.highlightHandles.forEach((a) => a?.remove()), e.highlightHandles = [];
  }
}), t = new CustomEvent("managedLayersChanged", {
  bubbles: !0,
  cancelable: !1,
  composed: !0
});
s("managedLayers", () => {
  dispatchEvent(t);
});
export {
  e as s
};
