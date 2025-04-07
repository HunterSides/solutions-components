import { c as l } from "../../chunks/runtime.js";
import { _ as n } from "../../chunks/solution-store.js";
import { u as c } from "../../chunks/useT9n.js";
import { html as a, nothing as o } from "lit";
import { LitElement as h } from "@arcgis/lumina";
import { css as p } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const d = p`/** @license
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
 */:host{@apply block;}.container-border{@apply p-4;}.icon-text{@apply truncate;}`;
class u extends h {
  constructor() {
    super(...arguments), this.groupId = "", this._translations = c({ name: "solution-item-sharing" }), this.sharing = [];
  }
  static {
    this.properties = { groupId: 3, locale: 1, _translations: 16, sharing: 16 };
  }
  static {
    this.styles = d;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("groupId") && (this.hasUpdated || this.groupId !== "") && this.itemIdWatchHandler(), e.has("locale") && this.localeWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  itemIdWatchHandler() {
    const e = n.getItemInfo(this.groupId);
    this.sharing = e?.groupDetails || [];
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
  }
  /** Renders the component. */
  render() {
    return a`<div class="container-border"><calcite-label>${this._translations.groupInfo}</calcite-label>${this._renderItems(this.sharing)}</div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Events
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------
  async getShareInfo() {
    return this.sharing;
  }
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /**
   * Render share options based on the list of share details
   *
   * @param objs list of IItemShare objects that are used to expose and store share info for the solutions items
   */
  _renderItems(e) {
    return e && e.length > 0 ? e.map((t) => a`<calcite-label layout=inline><calcite-switch .checked=${t.shareItem} id=${t.id ?? o} name=setting @calciteSwitchChange=${this._updateItem} scale=m value=enabled></calcite-switch><solution-item-icon .type=${t.type} .typeKeywords=${t.typeKeywords}></solution-item-icon><span class="icon-text" title=${t.title ?? o}>${t.title}</span></calcite-label>`) : null;
  }
  /**
   * Update the items share prop based on the switch state
   *
   * @param event onCalciteSwitchChange event
   */
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  _updateItem(e) {
    const t = e.target.id;
    this.sharing = this.sharing.map((s) => {
      if (s.id === t) {
        s.shareItem = e.target.checked;
        const i = n.getItemInfo(t);
        if (i) {
          if (s.shareItem)
            i.groups ? i.groups.indexOf(this.groupId) < 0 && i.groups.push(this.groupId) : i.groups = [this.groupId];
          else if (i.groups) {
            const r = i.groups.indexOf(this.groupId);
            r > -1 && i.groups.splice(r, 1);
          }
          n.setItemInfo(i);
        }
      }
      return s;
    });
  }
}
l("solution-item-sharing", u);
export {
  u as SolutionItemSharing
};
