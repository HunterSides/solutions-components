import { c as h } from "../../chunks/runtime.js";
import { l as u } from "../../chunks/loadModules.js";
import { u as m } from "../../chunks/useT9n.js";
import { html as d } from "lit";
import { LitElement as p, createEvent as l, safeClassMap as f, noShadowRoot as w } from "@arcgis/lumina";
import { css as y } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const b = y`@layer{/**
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
 */:host{display:block}.hide-editor-toolbar .esri-editor__panel-toolbar,.display-none{display:none!important}.esri-editor__panel-content{padding-block:10px!important}.notice-msg{padding:10px;width:calc(100% - 20px)}}`;
class g extends p {
  constructor() {
    super(...arguments), this.customizeSubmit = !1, this.enableSnapping = !1, this.showGuidingMsg = !0, this._editorLoading = !1, this._translations = m({ name: "create-related-feature" }), this._isSubmitBtnClicked = !1, this.success = l(), this.fail = l(), this.isActionPending = l(), this.formReady = l();
  }
  static {
    this.properties = { customizeSubmit: 5, enableSnapping: 5, locale: 1, mapView: 0, selectedFeature: 0, showGuidingMsg: 5, table: 0, _editorLoading: 16, _translations: 16 };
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
  /** Called each time the mapView prop is changed. */
  async mapViewWatchHandler() {
    await this.mapView.when(async () => {
      await this.init();
    });
  }
  /** When _editorLoading is true the container node will be hidden while starting the create workflow */
  async _editorLoadingWatchHandler(e) {
    e && (this._container?.classList.add("display-none"), await this.startCreate(), this._container?.classList.remove("display-none"), this._editorLoading = !1);
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /** Submit the comment */
  async submit() {
    this._editor?.viewModel?.featureFormViewModel && (this._isSubmitBtnClicked = !0, this._editor.viewModel.featureFormViewModel.submit());
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this.initModules();
  }
  /** Init Editor widget and starts the create workflow */
  async init() {
    this.mapView && await this.createEditorWidget();
  }
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async initModules() {
    const [e, t] = await u(["esri/widgets/Editor", "esri/core/reactiveUtils"]);
    this.Editor = e, this.reactiveUtils = t;
  }
  render() {
    const e = this._editorLoading ? "" : "display-none";
    return d`${this.showGuidingMsg && d`<calcite-notice class="notice-msg" icon=lightbulb kind=success open><div slot=message>${this._translations.provideDetailsMsg}</div></calcite-notice>` || ""}<calcite-loader class=${f(e)} label scale=s></calcite-loader>`;
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  loaded() {
    this.init();
  }
  /** Called every time the component is disconnected from the DOM, */
  disconnectedCallback() {
    super.disconnectedCallback(), this._editor && this._editor.destroy();
  }
  /**
   * Display editor widget to create the new feature
   *
   * @protected
   */
  async createEditorWidget() {
    this._editor && this._editor.destroy(), this._container = document.createElement("div"), this._container?.classList.add("display-none"), this.enableSnapping || this._container.classList.add("hide-editor-toolbar"), this._editor = new this.Editor({
      view: this.mapView,
      visibleElements: {
        flow: !0,
        settingsMenu: this.enableSnapping,
        sketch: !1,
        snappingControls: this.enableSnapping
      },
      container: this._container
    }), this.el.appendChild(this._container);
    const e = this.reactiveUtils.watch(() => this._editor.viewModel.featureTemplatesViewModel.state, (i) => {
      i === "ready" && (this._editorLoading = !0);
    });
    this._editor.viewModel.addHandles(e);
    const t = this.reactiveUtils.watch(() => this._editor.viewModel.state, (i) => {
      i === "adding-attachment" || i === "editing-attachment" ? (this._addingAttachment = !0, this.isActionPending.emit(!0)) : this._addingAttachment && (this.isActionPending.emit(!1), this._addingAttachment = !1);
    });
    this._editor.viewModel.addHandles(t);
    const a = this.reactiveUtils.watch(() => this._editor.viewModel.featureFormViewModel?.state, (i) => {
      i === "ready" && this.formReady.emit();
    });
    this._editor.viewModel.addHandles(a);
  }
  /**
   * Start creating the feature feature form
   *
   * @protected
   */
  async startCreate() {
    const e = this.selectedFeature.layer, t = this.table;
    if (e?.relationships && t?.relationships && this._editor.viewModel.featureFormViewModel && this.selectedFeature && t.templates) {
      const a = e.relationships[0], i = t.relationships.find((o) => e.layerId === o.relatedTableId), s = Number(this.selectedFeature.getObjectId());
      if (!isNaN(s) && i) {
        const r = (await e.queryFeatures({
          objectIds: [s],
          outFields: [e.objectIdField, a.keyField]
        })).features[0], n = t.templates[0], c = {
          attributeOverrides: this.makeAttributesForRelatedFeature(r, a, i),
          layer: t,
          template: n
        };
        await this._editor.startCreateFeaturesWorkflowAtFeatureCreation(c), await this.hideEditorsElements(), this._editor.viewModel.featureFormViewModel.addHandles(this._editor.viewModel.featureFormViewModel.on("submit", this.submitted.bind(this)));
      }
    }
  }
  /**
   * Hides the elements of editor widget
   *
   * @protected
   */
  async hideEditorsElements() {
    this.customizeSubmit && (await this.timeout(700), this.el.querySelector(".esri-editor")?.querySelectorAll("calcite-flow-item")?.forEach((e) => {
      const t = e.shadowRoot?.querySelector("calcite-panel")?.shadowRoot?.querySelector("article");
      t?.querySelector("header")?.setAttribute("style", "display: none"), t?.querySelector("footer")?.setAttribute("style", "display: none");
    }));
  }
  /**
   * Makes attributes for related feature
   *
   * @param parentFeature Parent feature
   * @param parentRelationship Parent relationship
   * @param childRelationship Child relationship
   * @returns Attributes for related feature
   * @protected
   */
  makeAttributesForRelatedFeature(e, t, a) {
    const i = t.keyField;
    let s;
    e.attributes.hasOwnProperty(i) ? s = e.getAttribute(i) : e.attributes.hasOwnProperty(i.toLowerCase()) ? s = e.getAttribute(i.toLowerCase()) : e.attributes.hasOwnProperty(i.toUpperCase()) && (s = e.getAttribute(i.toUpperCase()));
    let o = a.keyField;
    const r = this.table.fields.find((n) => n.name.toLocaleLowerCase() === o.toLocaleLowerCase());
    if (r)
      return o = r.name, {
        [o]: s
      };
  }
  /**
   * On creation of feature emit the event that the feature is created
   *
   * @param evt feature submit event
   * @protected
   */
  async submitted(e) {
    if (e.invalid.length) {
      this._isSubmitBtnClicked = !1;
      return;
    }
    if (e.valid.length && this._isSubmitBtnClicked) {
      this._isSubmitBtnClicked = !1;
      try {
        this._editor.activeWorkflow && (await this._editor.activeWorkflow.commit(), this._editor.viewModel.failures?.length && this._editor.viewModel.failures.some((t) => {
          if (t.error)
            throw t.error;
        }));
      } catch (t) {
        this.fail.emit(t);
        return;
      }
      this.success.emit();
    }
  }
  /**
   * call setTimeout in Promise wrapper
   *
   * @param delay The time, in milliseconds that the timer should wait before the promise is resolved
   * @protected
   */
  timeout(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  static {
    this.styles = b;
  }
  static {
    this.shadowRootOptions = w;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("_editorLoading") && (this.hasUpdated || this._editorLoading !== !1) && this._editorLoadingWatchHandler(this._editorLoading);
  }
}
h("create-related-feature", g);
export {
  g as CreateRelatedFeature
};
