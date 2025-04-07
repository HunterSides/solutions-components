import { c } from "../../chunks/runtime.js";
import { keyed as l } from "lit-html/directives/keyed.js";
import { b as h, c as u, d } from "../../chunks/templates.js";
import { _ as i } from "../../chunks/solution-store.js";
import { UserSession as a } from "@esri/solution-common";
import { u as p } from "../../chunks/useT9n.js";
import { nothing as r, html as o } from "lit";
import { createRef as f, ref as m } from "lit-html/directives/ref.js";
import { LitElement as _, noShadowRoot as g, safeClassMap as I } from "@arcgis/lumina";
import { css as b } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const v = b`@layer{/** @license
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
 */.configuration-container{@apply w-full h-full relative;}.configuration{@apply absolute top-0 right-0 bottom-0 left-0 flex p-2 border-lightgray;}.config-tabs,.config-tab{@apply w-full;}.config-solution{@apply absolute top-14 -right-px -bottom-px -left-px flex p-2;}.config-inventory{@apply inline flex-grow-0 overflow-y-auto max-w-min;}.config-inventory-hide{@apply flex-grow-0 overflow-y-auto max-w-min hidden;}.config-item{@apply inline flex-grow overflow-y-auto relative m-inline-start-2;}solution-contents{@apply relative h-full;}solution-item{@apply relative h-full;}solution-spatial-ref{@apply w-full h-full relative overflow-y-auto;}}`;
class y extends _ {
  constructor() {
    super(), this.authentication = new a({}), this.serializedAuthentication = "", this.solutionItemId = "", this.showLoading = !1, this._currentEditItemId = "", this._organizationVariables = "", this._solutionContentsComponent = f(), this._solutionIsLoaded = !1, this._solutionVariables = "", this._templateHierarchy = [], this._translations = p({ name: "solution-configuration" }), this._treeOpen = !0, this._solutionStoreHasChanges = !1, this._solutionEditorHasChanges = !1, this._solutionEditorHasErrors = !1, this._canSave = !1, this.serializedAuthentication && (this.authentication = a.deserialize(this.serializedAuthentication)), this.solutionItemId && this._loadSolution(this.solutionItemId), this.listenOn(window, "solutionStoreHasChanges", (t) => {
      this._updateSaveability(this._solutionStoreHasChanges = t.detail, this._solutionEditorHasChanges, this._solutionEditorHasErrors);
    }), this.listenOn(window, "solutionEditorHasChanges", (t) => {
      this._updateSaveability(this._solutionStoreHasChanges, this._solutionEditorHasChanges = t.detail, this._solutionEditorHasErrors);
    }), this.listenOn(window, "solutionEditorHasErrors", (t) => {
      this._updateSaveability(this._solutionStoreHasChanges, this._solutionEditorHasChanges, this._solutionEditorHasErrors = t.detail);
    }), this.listenOn(window, "solutionItemSelected", this._solutionItemSelected);
  }
  static {
    this.properties = { authentication: 0, locale: 1, serializedAuthentication: 1, solutionItemId: 3, showLoading: 7, _currentEditItemId: 16, _organizationVariables: 16, _solutionContentsComponent: 16, _solutionIsLoaded: 16, _solutionVariables: 16, _templateHierarchy: 16, _translations: 16, _treeOpen: 16 };
  }
  static {
    this.styles = v;
  }
  static {
    this.shadowRootOptions = g;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(t) {
    t.has("serializedAuthentication") && (this.hasUpdated || this.serializedAuthentication !== "") && this.serializedAuthenticationWatchHandler(), t.has("solutionItemId") && (this.hasUpdated || this.solutionItemId !== "") && this.valueWatchHandler(), t.has("locale") && this.localeWatchHandler();
  }
  async serializedAuthenticationWatchHandler() {
    this.authentication = this.serializedAuthentication ? a.deserialize(this.serializedAuthentication) : new a({});
  }
  async valueWatchHandler() {
    this.solutionItemId && await this._loadSolution(this.solutionItemId);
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
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  load() {
  }
  /** Renders the component. */
  render() {
    const t = i.getStoreInfo("spatialReferenceInfo"), e = i.getStoreInfo("featureServices").length > 0, n = i.getStoreInfo("solutionData");
    return this._solutionVariables = JSON.stringify(h(n.templates, this._translations)), this._organizationVariables = JSON.stringify(u(this._translations)), o`${this._solutionIsLoaded ? null : o`<calcite-loader label></calcite-loader>`}<div class="configuration-container"><div class="configuration"><calcite-tabs class="config-tabs"><calcite-tab-nav slot=tab-nav><calcite-tab-title>${this._translations.definitionTab}</calcite-tab-title>${e ? o`<calcite-tab-title>${this._translations.spatialReferenceTab}</calcite-tab-title>` : null}</calcite-tab-nav><calcite-tab class="config-tab" selected><div class="config-solution"><div class=${I(this._treeOpen ? "config-inventory" : "config-inventory-hide")}>${l(`${this.solutionItemId}-contents`, o`<solution-contents id=configInventory ${m(this._solutionContentsComponent)}></solution-contents>`)}</div><calcite-button appearance=transparent class="collapse-btn" .iconStart=${this._treeOpen ? "chevrons-left" : "chevrons-right"} id=collapse-vars @click=${() => this._toggleTree()} scale=s title=${(this._treeOpen ? this._translations.collapse : this._translations.expand) ?? r}></calcite-button><div class="config-item">${l(`${this.solutionItemId}-item`, o`<solution-item .authentication=${this.authentication} itemId=${this._currentEditItemId ?? r} .locale=${this.locale} .organizationVariables=${this._organizationVariables} .solutionVariables=${this._solutionVariables}></solution-item>`)}</div></div></calcite-tab>${e ? o`<calcite-tab class="config-tab"><div class="config-solution">${l(`${this.solutionItemId}-spatial-ref`, o`<solution-spatial-ref .enableDefault=${!!t.default} .enabled=${t?.enabled} .featureServices=${i.getStoreInfo("featureServices").map((s) => s.name)} id=configure-solution-spatial-ref .locale=${this.locale}></solution-spatial-ref>`)}</div></calcite-tab>` : null}</calcite-tabs></div></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------
  _solutionItemSelected(t) {
    this._currentEditItemId = t.detail;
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
  /*
  @Method()
  async getEditModels(): Promise<ISolutionItems> {
    return Promise.resolve(state.items);
  }
  */
  async getSpatialReferenceInfo() {
    return Promise.resolve(i.getStoreInfo("spatialReferenceInfo"));
  }
  /*
  @Method()
  async getSourceTemplates(): Promise<any> {
    return Promise.resolve(this._templates);
  }
  */
  async saveSolution() {
    this._solutionIsLoaded = !1, await i.saveSolution(), this._solutionIsLoaded = !0, this.solutionItemId = void 0;
  }
  async unloadSolution() {
    this.solutionItemId = void 0;
  }
  /**
   * Update the store with the initial values
   *
   * @param templates the solution items templates
   * @param isReset (defaults to false) indicates if we are resetting the controls after save
   */
  /**
   * Set Props with the initial values
   *
   * @protected
   */
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /*
      protected _initState(
        templates: any[],
        isReset = false
      ): Promise<any> {
        return new Promise((resolve, reject) => {
          if (isReset) {
            // clear models and state so we can refresh after save
            this.modelsSet = false;
            state.reset();
          }
          getModels(templates, this.authentication, this.solutionItemId).then(models => {
            state.models = models;
  
            state.featureServices = getFeatureServices(templates);
            state.getStoreInfo("spatialReferenceInfo") = getSpatialReferenceInfo(state.featureServices, this._sourceItemData);
  
            if (isReset) {
              // reset for undo/redo stack and diff editor tracking
              const jsonEditors = Array.from(this.el.getElementsByTagName("json-editor"));
              // eslint-disable-next-line @typescript-eslint/no-floating-promises
              jsonEditors.forEach(e => void e.reset());
            }
  
            this.modelsSet = true;
            resolve(true);
          }, () => reject);
        });
      }
      */
  _initProps() {
    const t = i.getStoreInfo("solutionData");
    this._templateHierarchy = [...d(t.templates)], this._solutionContentsComponent.value && (this._solutionContentsComponent.value.templateHierarchy = this._templateHierarchy);
    let e;
    this._templateHierarchy.length > 0 && (e = i.getItemInfo(this._templateHierarchy[0].id)), this._currentEditItemId = e ? e.itemId : "";
  }
  /**
   * Loads a solution.
   *
   * @param solutionItemId AGO id of solution to load
   * @returns Resolved promise when task is done
   * @protected
   */
  async _loadSolution(t) {
    return t ? (this._solutionIsLoaded = !1, await i.loadSolution(t, this.authentication), this._initProps(), this._solutionIsLoaded = !0) : this._reset(), Promise.resolve();
  }
  /**
   * Resets internal variables.
   *
   * @protected
   */
  _reset() {
    this._currentEditItemId = "", this._organizationVariables = "", this._solutionVariables = "", this._templateHierarchy = [];
  }
  /**
   * Toggle _treeOpen prop to show/hide content tree.
   *
   * @protected
   */
  _toggleTree() {
    this._treeOpen = !this._treeOpen;
  }
  /**
   * Dispatches an event indicating if the configuration is saveable or not. It's not saveable if there are no
   * changes or if there's an error in the JSON editor.
   *
   * @param solutionStoreHasChanges Are there changes in the configuration editor's internal store?
   * @param solutionEditorHasChanges Are there changes in the configuration editor's JSON editor?
   * @param solutionEditorHasErrors Are there errors in the configuration editor's JSON editor?
   * @protected
   */
  _updateSaveability(t, e, n) {
    const s = (t || e) && !n;
    this._canSave !== s && window.dispatchEvent(new CustomEvent("solutionCanSave", {
      detail: s,
      bubbles: !0,
      cancelable: !1,
      composed: !0
    })), this._canSave = s;
  }
}
c("solution-configuration", y);
export {
  y as SolutionConfiguration
};
