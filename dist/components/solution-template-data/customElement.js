import { c as r } from "../../chunks/runtime.js";
import { _ as a } from "../../chunks/solution-store.js";
import { u as c } from "../../chunks/useT9n.js";
import { nothing as h, html as d } from "lit";
import { LitElement as p, noShadowRoot as u, safeClassMap as s } from "@arcgis/lumina";
import { css as m } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const v = m`@layer{/** @license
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
 */:host{@apply flexbox;}.solution-data-container{position:absolute;height:-moz-available;height:calc(100% - 48px);height:-webkit-fill-available;height:stretch;width:-moz-available;width:100%;width:-webkit-fill-available;width:stretch}.solution-data-child-container{@apply h-full w-full flex flex-col overflow-y-auto;}.solution-data-editor-container{@apply h-full;}.solution-data-child-container-collapsed{@apply h-full flex flex-col overflow-auto;width:50px}.inputBottomSeparation{@apply mt-0 mx-0 mb-6;}.json-editor{@apply m-4 w-auto fill-available;}.collapse-btn,.org-vars{@apply pt-4 pb-0 px-4;}.sol-vars{@apply py-0 px-4;min-height:45%}.padding-1{@apply p-4;}}`;
class f extends p {
  constructor() {
    super(), this.instanceid = "", this.itemId = "", this.organizationVariables = "", this.solutionVariables = "", this.varsOpen = !0, this._translations = c({ name: "solution-template-data" }), this.value = "", this._initializing = !1, this.listenOn(window, "solutionEditorContentChanged", (t) => {
      if (this.itemId) {
        const { id: n, contents: e } = t.detail, [l, o] = n.split("|");
        if (l == this.itemId && o === this.instanceid) {
          if (!this._initializing && e.length > 0) {
            const i = a.getItemInfo(l);
            i && (o === "data" ? i.data = JSON.parse(e) : i.properties = JSON.parse(e), a.setItemInfo(i));
          }
          this._initializing = !1;
        }
      }
    });
  }
  static {
    this.properties = { instanceid: 3, itemId: 3, locale: 1, organizationVariables: 3, solutionVariables: 3, varsOpen: 7, _translations: 16, value: 16 };
  }
  static {
    this.styles = v;
  }
  static {
    this.shadowRootOptions = u;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("itemId") && (this.hasUpdated || this.itemId !== "") && this.itemIdWatchHandler(), t.has("locale") && this.localeWatchHandler();
  }
  itemIdWatchHandler() {
    this._initializing = !0, this.itemId && (this.value = JSON.stringify(this.instanceid === "data" ? a.getItemInfo(this.itemId)?.data : a.getItemInfo(this.itemId)?.properties, null, 2));
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called once just after the component is first connected to the DOM. */
  load() {
  }
  /** Renders the component. */
  render() {
    return d`<div class="solution-data-container"><calcite-shell class="light var-container" dir=ltr><calcite-panel class="json-editor"><div class="solution-data-child-container calcite-match-height"><json-editor class="solution-data-editor-container" .instanceid=${this.itemId + "|" + this.instanceid} .locale=${this.locale} .value=${this.value}></json-editor></div></calcite-panel><calcite-shell-panel height=l position=end slot=contextual-panel width=s><div class=${s(this.varsOpen ? "solution-data-child-container" : "solution-data-child-container-collapsed")}><calcite-button appearance=transparent class="collapse-btn" .iconStart=${this.varsOpen ? "chevrons-right" : "chevrons-left"} id=collapse-vars @click=${() => this._toggleVars()} scale=s title=${(this.varsOpen ? this._translations.collapse : this._translations.expand) ?? h}></calcite-button><div class=${s(this.varsOpen ? "org-vars" : "org-vars display-none")} id=orgVars><solution-organization-variables .locale=${this.locale} .value=${this.organizationVariables}></solution-organization-variables></div><div class=${s(this.varsOpen ? "sol-vars" : "sol-vars display-none")} id=solVars><solution-variables .locale=${this.locale} .value=${this.solutionVariables}></solution-variables></div></div></calcite-shell-panel></calcite-shell></div>`;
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
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /** Toggle varsOpen prop to show/hide variable containers */
  _toggleVars() {
    this.varsOpen = !this.varsOpen;
  }
}
r("solution-template-data", f);
export {
  f as SolutionTemplateData
};
