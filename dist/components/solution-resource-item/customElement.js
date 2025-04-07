import { c as d } from "../../chunks/runtime.js";
import { E as s } from "../../chunks/interfaces.js";
import { EFileType as r } from "@esri/solution-common";
import { _ as c } from "../../chunks/solution-store.js";
import { u as h } from "../../chunks/useT9n.js";
import { html as a, nothing as n } from "lit";
import { LitElement as u, safeStyleMap as p, safeClassMap as m } from "@arcgis/lumina";
import { css as f } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const _ = f`/** @license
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
 */:host{@apply block;}.resource-item{@apply p-4;}.resource-button{@apply m-inline-end-4;}.resource-progress{@apply pt-4;}.resources-container{@apply border-lightgray;}.margin-bottom-1{@apply mb-4;}`;
class b extends u {
  constructor() {
    super(...arguments), this.itemId = "", this.resourceFilePaths = [], this.resources = [], this._translations = h({ name: "solution-resource-item" }), this._removedResources = {};
  }
  static {
    this.properties = { authentication: 0, itemId: 3, locale: 1, resourceFilePaths: 16, resources: 16, _translations: 16 };
  }
  static {
    this.styles = _;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("itemId") && (this.hasUpdated || this.itemId !== "") && this.itemIdWatchHandler(), e.has("locale") && this.localeWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  itemIdWatchHandler() {
    const e = c.getItemInfo(this.itemId);
    this.resourceFilePaths = e?.resourceFilePaths || [], this.resources = e?.resources.map(
      // False linting error
      // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
      (t) => t.substring(t.lastIndexOf("/") + 1)
    ) || [];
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
    const e = this._hasValidResources();
    return a`<div class="resource-item"><div class="margin-bottom-1"><calcite-button appearance=solid class="resource-button" @click=${() => this._addNewResource()}>${this._translations.addResource}</calcite-button><calcite-button appearance=solid .disabled=${!e} @click=${() => this._downloadAll()}>${this._translations.downloadAll}</calcite-button></div><div class="resources-container" style=${p({ display: e ? "inherit" : "none" })}>${this._renderResourceList()}</div></div>`;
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
  /** Render resources while avoiding thumbnail resoures that are managed by solution-item */
  _renderResourceList() {
    return a`<calcite-list label selection-mode=multiple>${this.resourceFilePaths.reduce((e, t) => (t.type !== r.Thumbnail && e.push(this._renderResource(t)), e), [])}</calcite-list>`;
  }
  /**
   * Render the resource and supporting actions for download/update/delete/(reset..if deleted)
   *
   * @param resource the filename and url used to interact with the resource
   */
  _renderResource(e) {
    const t = e.updateType === s.Remove, i = e.folder ? e.folder + "/" + e.filename : e.filename;
    return a`<calcite-list-item class=${m(t ? "disabled" : "")} .label=${i} .value=${e.url}><calcite-action-group layout=horizontal slot=actions-end><calcite-action .disabled=${t} icon=download .label=${this._translations.download} @click=${() => this._download(e.url, e.filename)} scale=m .text=${this._translations.download || ""} title=${this._translations.download ?? n}></calcite-action><calcite-action .disabled=${t} icon=upload-to .label=${this._translations.update} @click=${() => this._upload(e)} scale=m .text=${this._translations.update || ""} title=${this._translations.update ?? n}></calcite-action><calcite-action .disabled=${t} icon=trash .label=${this._translations.delete} @click=${() => this._delete(e)} scale=m .text=${this._translations.delete || ""} title=${this._translations.delete ?? n}></calcite-action>${t ? a`<calcite-action icon=reset .label=${this._translations.reset} @click=${() => this._reset(e.filename)} scale=m .text=${this._translations.reset || ""} title=${this._translations.reset ?? n}></calcite-action>` : a`<div class="display-none"></div>`}</calcite-action-group></calcite-list-item>`;
  }
  /**
   * Adds the name to the deleted array so it will be skipped while rendering
   *  but still exist if the user chooses to reset
   *
   * @param resource the resource to be updated
   */
  _delete(e) {
    e.updateType = s.Remove, this.resourceFilePaths = [...this.resourceFilePaths], this._updateStore();
  }
  /**
   * Remove the name from the deleted array so it will again be rendered
   *
   * @param name the name to be added to the deleted array
   */
  _reset(e) {
    this.resources.some((t) => t === e) ? (
      // Undo removing an existing resource
      this.resourceFilePaths = this.resourceFilePaths.map((t) => (t.filename === e && (t.updateType = s.None), t))
    ) : (
      // Undo cancelling the adding of a resource
      this.resourceFilePaths = this.resourceFilePaths.map((t) => (t.filename === e && (t.updateType = s.Add), t))
    ), this._updateStore();
  }
  /** Download all of the templates resources */
  _downloadAll() {
    this.resourceFilePaths.forEach((e) => {
      this._download(e.url, e.filename);
    });
  }
  /**
   * Download the current resource
   *
   * @param url the resource url
   * @param name the resource name
   */
  _download(e, t) {
    if (e.startsWith("blob"))
      this.downloadFile(e, t);
    else {
      const i = `${e}?token=${this.authentication.token}`;
      this.fetchAndDownload(i, t);
    }
  }
  /**
   * Dynamically creates an anchor and downloads the file
   *
   * @param url the url of the resource
   * @param name the name of the resource
   */
  downloadFile(e, t) {
    const i = document.createElement("a");
    i.href = e, i.download = t, i.target = "_blank", i.click();
  }
  /**
   * Check if the template resources have any non-thumbnail resources
   *
   * @returns true if we have data resources and false if only thumbnail
   */
  _hasValidResources() {
    return this.resourceFilePaths.some((e) => e.url.indexOf("_info_thumbnail") < 0);
  }
  /**
   * Fetches and downloads the resource from the solution
   *
   * @param url the url of the resource
   * @param name the name of the resource
   */
  async fetchAndDownload(e, t) {
    const l = await (await fetch(e)).blob(), o = URL.createObjectURL(l);
    this.downloadFile(o, t);
  }
  /**
   * Create an input element to support the uploading of the resource and upload the resource
   *
   * @param resource the resource to be updated
   */
  _upload(e) {
    const t = document.createElement("input");
    t.classList.add("display-none"), t.onchange = this._updateResource.bind(this, e), t.type = "file", t.click();
  }
  /** Create an input element to support the uploading of a resource and add the new resource */
  _addNewResource() {
    const e = document.createElement("input");
    e.classList.add("display-none"), e.onchange = this._add.bind(this), e.type = "file", e.click();
  }
  /**
   * Replace the resource file path when update action is used
   *
   * @param resourcePath the resource to be updated
   * @param event the input event that contains the file
   */
  _updateResource(e, t) {
    const i = t.target.files;
    i && i[0] && (e.blob = i[0], e.updateType = s.Update, this._updateStore());
  }
  /**
   * Add the new resource to the resource file paths
   *
   * @param event the inputs event that contains the new file
   */
  _add(e) {
    const t = e.target.files;
    if (t && t[0]) {
      const i = URL.createObjectURL(t[0]), l = t[0].name;
      this.resourceFilePaths.some((o) => o.filename === l && o.url === i) || (this.resourceFilePaths = [
        ...this.resourceFilePaths,
        {
          url: i,
          type: r.Data,
          folder: "",
          filename: l,
          blob: t[0],
          updateType: s.Add
        }
      ], this._updateStore());
    }
  }
  /** Add or remove the value from the store */
  _updateStore() {
    const e = c.getItemInfo(this.itemId);
    e && (e.resourceFilePaths = this.resourceFilePaths, c.setItemInfo(e));
  }
}
d("solution-resource-item", b);
export {
  b as SolutionResourceItem
};
