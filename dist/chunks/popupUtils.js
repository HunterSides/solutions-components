import { _ as u } from "./downloadUtils.js";
import { l as c } from "./loadModules.js";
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
class x {
  //TODO
  //intl: typeof import('esri/intl');
  /**
   * Get the popup title that honors arcade expressions
   *
   * @param graphic selected graphic
   * @param map __esri.Map
   * @returns Promise resolving with the popup title
   * @protected
   */
  async getPopupTitle(t, i) {
    this.arcade || await this._initModules();
    let r = {};
    for (const [e, o] of Object.entries(t.attributes))
      r = {
        ...r,
        [`{${e.toUpperCase()}}`]: o
      };
    const a = t.layer, l = this._removeTags(a?.popupTemplate?.title);
    if (l.includes("{expression/expr") && a?.popupTemplate?.expressionInfos != null)
      for (let e = 0; e < a.popupTemplate?.expressionInfos.length; e++) {
        const o = a.popupTemplate.expressionInfos[e], n = this.arcade.createArcadeProfile("popup");
        try {
          const s = await (await this.arcade.createArcadeExecutor(o.expression, n)).executeAsync({ $feature: t, $layer: a, $map: i });
          (s != null || s !== "") && (r[`{expression/${o.name}}`.toUpperCase()] = s);
        } catch (p) {
          console.error(p);
          continue;
        }
      }
    return a.popupTemplate?.fieldInfos && a.fields.forEach((e) => {
      const o = t.attributes[e.name], n = (a?.popupTemplate?.fieldInfos || []).find((s) => s.fieldName.toLowerCase() === e.name.toLowerCase()), p = u(o, e.type, e?.domain, n?.format, this.intl);
      r[`{${e.name.toUpperCase()}}`] = p ?? o;
    }), l?.replace(/{.*?}/g, (e) => r[e.toUpperCase()] != null ? r[e.toUpperCase()] : "");
  }
  /**
   * Remove any tags from the title
   *
   * @returns title string without tags
   * @protected
   */
  _removeTags(t) {
    return t == null || t === "" ? "" : t.toString().replace(/(<([^>]+)>)/gi, "");
  }
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _initModules() {
    const [t, i] = await c(["esri/arcade", "esri/intl"]);
    this.arcade = t, this.intl = i;
  }
}
export {
  x as P
};
