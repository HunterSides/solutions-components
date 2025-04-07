import { c as n } from "../../chunks/runtime.js";
import { _ as e } from "../../chunks/solution-store.js";
import { u as m } from "../../chunks/useT9n.js";
import { svg as o, html as l } from "lit";
import { createRef as a, ref as s } from "lit-html/directives/ref.js";
import { LitElement as c, noShadowRoot as r } from "@arcgis/lumina";
import { css as h } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const p = h`@layer{/** @license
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
 */.inputBottomSeparation{@apply mt-0 mx-0 mb-6;}.icon-inline--on-left,.icon-inline--on-right{@apply inline align-middle m-inline-end-1.5;}.scale-down{@apply object-scale-down;}.img-container{@apply inline m-inline-end-4;}.summary-count-container{@apply inline flex-grow m-inline-start-3;}.parent-container{@apply max-w-full p-4;}label{@apply relative block mt-0 mx-0 mb-6 min-w-min;}}`;
class u extends c {
  constructor() {
    super(), this.itemId = "", this.browseForThumbnail = a(), this.itemDetails = {
      accessInformation: "",
      description: "",
      licenseInfo: "",
      snippet: "",
      tags: [],
      title: ""
    }, this._translations = m({ name: "solution-item-details" }), this.itemSnippetCount = a(), this.thumbnail = a(), this.thumbnailContainer = a(), this.listen("calciteInputInput", this.inputReceivedHandler);
  }
  static {
    this.properties = { itemId: 3, locale: 1, itemDetails: 16, itemEdit: 16, _translations: 16, thumbnail: 16, thumbnailContainer: 16 };
  }
  static {
    this.styles = p;
  }
  static {
    this.shadowRootOptions = r;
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
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("locale") && this.localeWatchHandler(), this.itemEdit = e.getItemInfo(this.itemId), this.itemEdit && (this.itemDetails = this.itemEdit.item, this.itemType = this.itemDetails.type);
  }
  /** Renders the component. */
  render() {
    return l`<div class="parent-container"><div class="inputBottomSeparation"><calcite-input id=item-title .value=${this.itemDetails.title}></calcite-input></div><div class="inputBottomSeparation"><input accept=.jpg,.gif,.png,image/jpg,image/gif,image/png class="display-none" @change=${(t) => this._updateThumbnail(t)} type=file ${s(this.browseForThumbnail)}><button class="font-size--3 btn-link inline-block trailer-quarter" @click=${() => this._getThumbnail()}><svg class="icon-inline icon-inline--on-left" height=16 viewBox="0 0 16 16" width=16>${o`<path d="M14.792 2.666l-1.414-1.413a.965.965 0 0 0-1.385-.03l-1.444 1.444-8.763 8.72L.03 15.481a.371.371 0 0 0 .488.488l4.096-1.756 8.763-8.72-.001-.001.002.002 1.443-1.444a.965.965 0 0 0-.03-1.385zM1.569 14.431l.554-1.293.74.739zm2.338-.924l-1.414-1.414 7.963-7.92 1.414 1.415zm8.67-8.626l-1.413-1.414 1.29-1.29a.306.306 0 0 1 .433 0l.981.98a.306.306 0 0 1 0 .433z" />`}</svg>${this._translations.editThumbnail}</button><div class="flex"><div class="img-container" ${s(this.thumbnailContainer)}><img class="scale-down" height=133 id=item-thumbnail width=200 ${s(this.thumbnail)}></div><div class="snippet-count-container"><calcite-input id=item-snippet max-length=250 type=textarea .value=${this.itemDetails.snippet}></calcite-input><label class="font-size--3" id=item-snippet-count ${s(this.itemSnippetCount)}></label></div></div></div><calcite-label>${this._translations.description}<label id=item-description-label><calcite-input id=item-description type=textarea .value=${this.itemDetails.description}></calcite-input></label></calcite-label><calcite-label>${this._translations.tags}<label id=item-tags-label><calcite-input id=item-tags .value=${(this.itemDetails.tags && Array.isArray(this.itemDetails.tags) ? this.itemDetails.tags : [this.itemDetails.tags]).join(",")}></calcite-input></label></calcite-label>${this.itemType !== "Group" ? l`<calcite-label>${this._translations.credits}<label id=item-credits-label><calcite-input id=item-credits .value=${this.itemDetails.accessInformation}></calcite-input></label></calcite-label>` : null}${this.itemType !== "Group" ? l`<calcite-label><label id=item-terms-label>${this._translations.termsOfUse}<calcite-input id=item-terms type=textarea .value=${this.itemDetails.licenseInfo}></calcite-input></label></calcite-label>` : null}</div>`;
  }
  updated() {
    this._loadThumb();
  }
  /** Updates the component's value with changes to the input fields. */
  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------
  inputReceivedHandler(t) {
    switch (t.target.id) {
      case "item-title":
        this.itemDetails.title = t.target.value, this._updateStore();
        break;
      case "item-snippet":
        t.target.value.length > 250 && (t.target.value = t.target.value.substring(0, 250)), this.itemDetails.snippet = t.target.value, this._updateLengthLabel(this.itemDetails.snippet || ""), this._updateStore();
        break;
      case "item-description":
        this.itemDetails.description = t.target.value, this._updateStore();
        break;
      case "item-tags":
        this.itemDetails.tags = t.target.value, this._updateStore();
        break;
      case "item-credits":
        this.itemDetails.accessInformation = t.target.value, this._updateStore();
        break;
      case "item-terms":
        this.itemDetails.licenseInfo = t.target.value, this._updateStore();
        break;
    }
  }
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
  /** Opens image file browse dialog. */
  _getThumbnail() {
    this.browseForThumbnail.value && this.browseForThumbnail.value.click();
  }
  /** Load the templates thumbnail */
  _loadThumb() {
    this.thumbnail.value && this.itemEdit?.thumbnail ? (this.thumbnail.value.src = URL.createObjectURL(this.itemEdit.thumbnail), this.thumbnailContainer.value && this.thumbnailContainer.value.classList.remove("empty-box"), this.thumbnail.value.classList.remove("display-none")) : (this.thumbnailContainer.value && this.thumbnailContainer.value.classList.add("empty-box"), this.thumbnail.value && this.thumbnail.value.classList.add("display-none"));
  }
  /**
   * Updates the length label to reflect the current number of characters
   * relative to the max number of characters supported.
   *
   * @param phrase the current phrase from the control
   */
  _updateLengthLabel(t) {
    if (this.itemSnippetCount.value) {
      const i = this._translations.snippetCountPattern || "";
      this.itemSnippetCount.value.innerText = i.replace("{{n}}", t.length.toString());
    }
  }
  /** Add or remove the value from the store */
  _updateStore() {
    this.itemEdit = e.getItemInfo(this.itemId), this.itemEdit && (this.itemEdit.item = this.itemDetails, e.setItemInfo(this.itemEdit));
  }
  /**
   * Gets and displays image result from browse and updates the item in the store.
   *
   * @param event The input controls event that contains the new file
   * @param updateStore boolean that controls if the new value is written to the store
   *  should be false on the initial load but true the rest of the time
   */
  _updateThumbnail(t) {
    const i = t.target.files;
    i && i[0] && this.thumbnail.value && (this.thumbnail.value.src = URL.createObjectURL(i[0]), this.itemEdit = e.getItemInfo(this.itemId), this.itemEdit && (this.itemEdit.thumbnail = i[0], e.replaceItemThumbnail(this.itemEdit)));
  }
}
n("solution-item-details", u);
export {
  u as SolutionItemDetails
};
