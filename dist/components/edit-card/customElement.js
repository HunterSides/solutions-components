import { c as l } from "../../chunks/runtime.js";
import { l as h } from "../../chunks/loadModules.js";
import { i as d } from "../../chunks/mapViewUtils.js";
import { u as c } from "../../chunks/useT9n.js";
import { html as o } from "lit";
import { createRef as p, ref as g } from "lit-html/directives/ref.js";
import { LitElement as f, createEvent as a, noShadowRoot as m, safeClassMap as r } from "@arcgis/lumina";
import { css as _ } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const u = _`@layer{/** @license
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
 */:host{display:block}.padding-bottom-1{padding-bottom:1rem}.font-bold{font-weight:var(--calcite-font-weight-bold)}.font-500{font-weight:var(--calcite-font-weight-medium)}.font-italic{font-style:italic}#feature-form{padding-top:0}.padding-sides-bottom-1{padding:0 1rem 1rem}.position-relative{position:relative}.esri-editor__prompt--danger{position:relative!important;width:100%!important;background-color:var(--calcite-color-foreground-1)!important}.esri-feature__content-node{background-color:var(--calcite-color-foreground-1)!important}.hide-editor-toolbar .esri-editor__panel-toolbar{display:none!important}.position-absolute{position:absolute;inset:0;overflow:auto}.esri-editor__panel-content{padding-block:10px!important}}`;
class w extends f {
  constructor() {
    super(), this.enableEditGeometry = !1, this.enableSnapping = !1, this.graphicIndex = 0, this.open = !1, this._editorLoading = !1, this._translations = c({ name: "edit-card" }), this._editContainer = p(), this._shouldClose = !1, this.closeEdit = a(), this.editorInitialized = a(), this.editsComplete = a(), this.refreshGraphics = a(), this.listenOn(window, "featureSelectionChange", this.featureSelectionChange);
  }
  static {
    this.properties = { enableEditGeometry: 5, enableSnapping: 5, graphicIndex: 9, graphics: 0, locale: 1, mapView: 0, open: 5, _editorLoading: 16, _translations: 16 };
  }
  static {
    this.styles = u;
  }
  static {
    this.shadowRootOptions = m;
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Watch for changes to the graphics and update the feature widget */
  async graphicsWatchHandler() {
    this.graphics.length === 0 && this.open && await this._closeEdit(!0);
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  // TODO doc
  async openWatchHandler(t) {
    t && this.graphics?.length > 0 && this.graphicIndex > -1 && (this._editorLoading = !0, await this._initEditorWidget(), this.graphicIndex > -1 && this.graphics.length > 0 && this.open && !this._shouldClose && await this._startUpdate(), this._editorLoading = !1), t || await this._closeEdit(!0);
  }
  // TODO doc
  async featureSelectionChange() {
    this.open && await this._closeEdit(!1);
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this._initModules();
  }
  /**
   * Special handeling when used with layer-table.
   * This allows us to only fetch graphics when the modal is opened rather than with every render of the layer-table.
   *
   * @returns Promise when complete
   */
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    if (t.has("graphics") && this.graphicsWatchHandler(), t.has("locale") && this.localeWatchHandler(), t.has("open") && (this.hasUpdated || this.open !== !1) && this.openWatchHandler(this.open), this.graphics?.length > 0 && this.graphics[0]?.layer) {
      this._layer = this.graphics[0].layer, this._layerEditHandle && this._layerEditHandle.remove();
      const i = this._layer.type === "subtype-sublayer" ? this._layer.parent : this._layer;
      this._layerEditHandle = i.on("edits", () => {
        setTimeout(() => {
          this.editsComplete.emit();
        }, 50);
      });
    }
  }
  /** Renders the component. */
  render() {
    const t = this.graphics?.length > 0 && this.graphics[0] ? !this.graphics[0].layer.editingEnabled : !0, i = this._editorLoading ? "display-none" : "position-absolute", s = this._editorLoading ? "" : "display-none";
    return o`<div class="position-absolute">${t ? o`<calcite-notice kind=warning open slot=content-top width=full><div slot=message>${this._translations.enableEditing}</div></calcite-notice>` : void 0}<div class="position-absolute"><div class=${r(i)} id=feature-form ${g(this._editContainer)}></div><calcite-loader class=${r(s)} label scale=s></calcite-loader></div></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   */
  async _initModules() {
    const [t, i] = await h(["esri/widgets/Editor", "esri/core/reactiveUtils"]);
    this.Editor = t, this.reactiveUtils = i;
  }
  /** Init the Editor widget so we can display the popup content */
  async _initEditorWidget() {
    if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
      this._editor && this._editor.destroy();
      const t = document.createElement("div"), i = await d(this.mapView), s = this.enableSnapping && this.enableEditGeometry, n = i.map((e) => ({
        layer: e,
        geometryUpdatesEnabled: this.enableEditGeometry
      }));
      this._editor = new this.Editor({
        view: this.mapView,
        layerInfos: n,
        visibleElements: {
          flow: !0,
          settingsMenu: s,
          sketch: !1,
          snappingControls: s
        },
        container: t
      }), this._attachmentHandle && this._activeWorkflowHandle && (this._attachmentHandle.remove(), this._activeWorkflowHandle.remove()), this._attachmentHandle = this.reactiveUtils.when(() => this._editor.viewModel.state === "adding-attachment" || this._editor.viewModel.state === "editing-attachment" || this._editor.viewModel.state === "creating-features", () => {
        this._shouldClose = !1;
      }), this._activeWorkflowHandle = this.reactiveUtils.watch(() => this._editor.viewModel.activeWorkflow?.activeWorkflow, (e) => {
        (e?.type === "update-table-record" || e?.type === "create-features") && (this._shouldClose = !1), (!e?.type && !e?.hasPendingEdits && !this._editor.activeWorkflow || !this._editor?.activeWorkflow?.started) && (this.open = !1);
      }), this.enableSnapping || t.classList.add("hide-editor-toolbar"), this._editContainer.value && this._editContainer.value.appendChild(t), this.editorInitialized.emit(this._editor);
    }
  }
  /** Close the edit widget */
  async _closeEdit(t) {
    this._shouldClose = !0, t && this._editor?.activeWorkflow ? (this._editor.activeWorkflow?.activeWorkflow?.hasPendingEdits && (await this._editor.activeWorkflow.reset(), await this._editor.cancelWorkflow()), this._editor.destroy()) : this.graphicIndex > -1 && this.graphics?.length > 0 && this.refreshGraphics.emit(this.graphics), this.enableSnapping && (this.mapView.ui.view.grid = null), this._shouldClose = !1, this.closeEdit.emit();
  }
  /** Start the update workflow for the editor widget */
  async _startUpdate() {
    await this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]), this._shouldClose = !0;
  }
}
l("edit-card", w);
export {
  w as EditCard
};
