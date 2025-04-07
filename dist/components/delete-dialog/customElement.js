import { c as s } from "../../chunks/runtime.js";
import { u as l } from "../../chunks/useT9n.js";
import { html as a } from "lit";
import { LitElement as n, createEvent as t } from "@arcgis/lumina";
import { css as o } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const c = o`/** @license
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
 */:host{display:block}.delete-modal{position:fixed}`;
class r extends n {
  constructor() {
    super(...arguments), this.ids = [], this.open = !1, this._isDeleting = !1, this._translations = l({ name: "delete-dialog" }), this.editsComplete = t(), this.deleteDialogClose = t();
  }
  static {
    this.properties = { ids: 0, layer: 0, locale: 1, open: 5, _isDeleting: 16, _translations: 16 };
  }
  static {
    this.styles = c;
  }
  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
  }
  /** Renders the component. */
  render() {
    const e = this.ids?.length === 1 ? this._translations?.confirmSingle : this._translations?.confirmMultiple;
    return a`<calcite-dialog .heading=${this._translations?.deleteFeature} kind=danger modal @calciteDialogClose=${() => this._close()} .open=${this.open} width=s><div>${e}</div><calcite-button appearance=outline kind=danger @click=${() => this._close()} slot=footer-end width=full>${this._translations?.cancel}</calcite-button><calcite-button kind=danger .loading=${this._isDeleting} @click=${() => void this._deleteFeatures()} slot=footer-end width=full>${this._translations?.delete}</calcite-button></calcite-dialog>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /** Delete the currently selected features */
  async _deleteFeatures() {
    this._isDeleting = !0;
    const e = this.ids.map((i) => ({ objectId: i }));
    await this.layer.applyEdits({
      deleteFeatures: e
    }), this._isDeleting = !1, this._close(), this.editsComplete.emit("delete");
  }
  /** Set the alertOpen member to false when the alert is closed */
  _close() {
    this.open = !1, this.deleteDialogClose.emit();
  }
  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof DeleteDialog_T9n;
  // }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler();
  }
}
s("delete-dialog", r);
export {
  r as DeleteDialog
};
