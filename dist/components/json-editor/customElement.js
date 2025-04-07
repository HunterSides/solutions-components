import { c as d } from "../../chunks/runtime.js";
import { u as c } from "../../chunks/useT9n.js";
import { nothing as s, html as h } from "lit";
import { LitElement as u, noShadowRoot as p } from "@arcgis/lumina";
import { css as f } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const _ = f`@layer{/** @license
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
 */:host{@apply block;}.editor-container{@apply relative h-full;}.editor-controls{@apply h-11 pr-2;}.editor-buttons{@apply float-right;}html[dir=rtl] .editor-buttons{@apply float-left;}.edit-error-flag{@apply pt-2;color:red;visibility:hidden}.edit-button{@apply p-inline-start-2;}.editor-text{@apply w-full overflow-y-auto;}.edit-width{@apply w-full;}.edit-parent{@apply w-full box-border;height:calc(100% - 46px)}.json-edit-container{@apply w-full h-full border-lightgray;}.padding-right{@apply p-inline-end-0.5;}.btn{@apply flex mb-4 content-center;height:25px;width:120px}.select-ctrl{@apply mb-4;}.all-edits{@apply mt-16;}.floating-title{font-size:2rem;z-index:100;position:absolute;left:.5rem;pointer-events:none}.floating-title-button{pointer-events:auto}.json-editor-position1{@apply absolute left-0 top-0 w-full h-full m-0 p-0 overflow-hidden;max-height:100%!important}.json-editor-position2a{@apply absolute left-0 top-0 w-1/2 h-full m-0 p-0 overflow-hidden;max-height:100%!important}.json-editor-position2b{@apply absolute right-0 top-0 w-1/2 h-full m-0 p-0 overflow-hidden;max-height:100%!important}}`;
class g extends u {
  constructor() {
    super(...arguments), this.hasChanges = !1, this.hasErrors = !1, this.instanceid = "", this.value = "", this._loaded = !1, this._translations = c({ name: "json-editor" }), this._useDiffEditor = !1;
  }
  static {
    this.properties = { hasChanges: 7, hasErrors: 7, instanceid: 3, locale: 1, value: 3, _translations: 16 };
  }
  static {
    this.styles = _;
  }
  static {
    this.shadowRootOptions = p;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler();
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
  /** Called once just after the component is fully loaded and the first render() occurs. */
  loaded() {
    const e = document.getElementById(`${this.instanceid}-container`);
    if (e) {
      this._editor = monaco.editor.create(e, {
        value: this.value,
        language: "json",
        theme: "vs",
        minimap: {
          enabled: !1
        },
        automaticLayout: !0,
        scrollBeyondLastLine: !1
      }), this._currentModel = this._editor.getModel(), this._contentChanged = this._currentModel.onDidChangeContent(this._onEditorChange.bind(this));
      const t = monaco.editor.setModelMarkers, i = this;
      monaco.editor.setModelMarkers = function(o, l, a) {
        if (o.id === i._currentModel.id) {
          i._flagEditorHasErrors(a.length > 0), i.hasErrors || (i._flagEditorHasChanges(i._currentModel?.canUndo()), i._currentModel?.canUndo() && i._flagEditorContentChanged());
          const r = document.getElementById(`${i.instanceid}-errorFlag`);
          r && (r.style.visibility = i.hasErrors ? "visible" : "hidden");
        }
        t.call(monaco.editor, o, l, a);
      };
      const n = document.getElementById(`${this.instanceid}-diff-container`);
      n && (this._diffEditor = monaco.editor.createDiffEditor(n, {
        automaticLayout: !0
      }), this._setDiffModel(), this._loaded = !0, this._toggleUndoRedo());
    }
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    this._initValueObserver();
  }
  /** Renders the component. */
  render() {
    return h`<div .id=${`${this.instanceid}-editor-container`} class="editor-container padding-right"><div class="editor-controls"><div class="editor-buttons"><calcite-icon .id=${`${this.instanceid}-errorFlag`} icon=exclamation-mark-triangle title=${this._translations.errorFlag ?? s} scale=s class="edit-error-flag"></calcite-icon><calcite-button .id=${`${this.instanceid}-undo`} kind=brand appearance=solid title=${this._translations.undo ?? s} @click=${() => this._undo()} scale=s class="edit-button"><calcite-icon icon=undo scale=s></calcite-icon></calcite-button><calcite-button .id=${`${this.instanceid}-redo`} kind=brand appearance=solid title=${this._translations.redo ?? s} @click=${() => this._redo()} scale=s class="edit-button"><calcite-icon icon=redo scale=s></calcite-icon></calcite-button><calcite-button .id=${`${this.instanceid}-diff`} kind=brand appearance=solid title=${this._translations.diff ?? s} @click=${() => this._toggleEditor()} scale=s class="edit-button"><calcite-icon icon=compare scale=s></calcite-icon></calcite-button><calcite-button .id=${`${this.instanceid}-search`} appearance=outline kind=brand title=${this._translations.search ?? s} @click=${() => this._search()} scale=s class="edit-button"><calcite-icon icon=search scale=s></calcite-icon></calcite-button><calcite-button .id=${`${this.instanceid}-reset`} kind=brand appearance=solid disabled title=${this._translations.cancelEdits ?? s} @click=${() => this._reset()} scale=s class="edit-button"><calcite-icon icon=reset scale=s></calcite-icon></calcite-button></div></div><div class="edit-parent"><div .id=${`${this.instanceid}-container`} class="json-edit-container"></div><div .id=${`${this.instanceid}-diff-container`} class="json-edit-container display-none"></div></div></div>`;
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
  /**
   * Gets the contents of the editor.
   *
   * @returns Promise resolving with the current contents of the editor
   */
  async getEditorContents() {
    return new Promise((e, t) => {
      try {
        const i = this._currentModel.getValue();
        e(i);
      } catch (i) {
        t(i);
      }
    });
  }
  /**
   * Frees the editor events and memory; to be called when the web component is no longer needed.
   *
   * Because the component lifecycle doesn't include an "onDestroy" event
   * (@see https://stenciljs.com/docs/component-lifecycle#disconnectedcallback)
   * and TypeScript/JavaScript does automatic garbage collection without a callback
   * hook until ES2021
   * (@see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry),
   * this cleanup call needs to be called manually.
   */
  async prepareForDeletion() {
    this._searchBtnHandler?.removeEventListener("click", this._search), this._cancelEditsBtnHandler?.removeEventListener("click", this._reset), this._valueObserver?.disconnect(), this._contentChanged?.dispose(), this._editor?.dispose();
  }
  /**
   * Replaces the current selection with the supplied text, inserting if nothing is selected.
   *
   * @param replacement Text to use for replacement or insertion
   * @returns Promise resolving when function is done
   */
  async replaceCurrentSelection(e) {
    const t = this._editor.getSelection();
    this._editor.executeEdits("", [{ range: t, text: e }]);
  }
  /**
   * Resets the contents of the editor with the current `value`.
   *
   * @returns Promise resolving when function is done
   */
  async reset() {
    return new Promise((e, t) => {
      try {
        this._reset(), e({ success: !0 });
      } catch (i) {
        t(i);
      }
    });
  }
  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------
  /**
   * Disables a button.
   *
   * @param buttonId Id of button to disable
   * @protected
   */
  _disableButton(e) {
    document.getElementById(e)?.setAttribute("disabled", "");
  }
  /**
   * Enables a button.
   *
   * @param buttonId Id of button to enable
   * @protected
   */
  _enableButton(e) {
    document.getElementById(e)?.removeAttribute("disabled");
  }
  /**
   * Dispatches an event that the editor's content has changed.
   *
   * @protected
   */
  _flagEditorContentChanged() {
    window.dispatchEvent(new CustomEvent("solutionEditorContentChanged", {
      detail: {
        id: this.instanceid,
        contents: this._currentModel.getValue()
      },
      bubbles: !0,
      cancelable: !1,
      composed: !0
    }));
  }
  /**
   * Sets the editor's flag indicating if it has changes and dispatches an event when
   * the flag value changes.
   *
   * @param flagHasChanges Current state of change in the editor; if it doesn't match the value saved in this
   * object, an event is dispatched with the new value and the saved value is updated
   * @protected
   */
  _flagEditorHasChanges(e) {
    this.hasChanges !== e && (window.dispatchEvent(new CustomEvent("solutionEditorHasChanges", {
      detail: e,
      bubbles: !0,
      cancelable: !1,
      composed: !0
    })), this.hasChanges = e);
  }
  /**
   * Sets the editor's flag indicating if it has errors and dispatches an event when
   * the flag value changes.
   *
   * @param flagHasErrors Current state of errors in the editor; if it doesn't match the value saved in this
   * object, an event is dispatched with the new value and the saved value is updated
   * @protected
   */
  _flagEditorHasErrors(e) {
    this.hasErrors !== e && (window.dispatchEvent(new CustomEvent("solutionEditorHasErrors", {
      detail: e,
      bubbles: !0,
      cancelable: !1,
      composed: !0
    })), this.hasErrors = e);
  }
  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof JsonEditor_T9n;
  // }
  /**
   * Initializes the observer that will monitor and respond to changes of the value.
   *
   * @protected
   */
  _initValueObserver() {
    this._valueObserver = new MutationObserver((e) => {
      e.forEach((t) => {
        t.type === "attributes" && t.attributeName === "value" && t.target[t.attributeName] !== t.oldValue && this._loaded && this._currentModel.setValue(this.value);
      });
    }), this._valueObserver.observe(this.el, { attributes: !0, attributeOldValue: !0 });
  }
  /**
   * Handles activites appropriate to changes in the editor.
   *
   * @protected
   */
  _onEditorChange() {
    this._toggleUndoRedo();
  }
  /**
   * Redoes the previous edit operation.
   *
   * @protected
   */
  _redo() {
    this._currentModel?.canRedo() && (this._currentModel.redo(), this._toggleUndoRedo());
  }
  /**
   * Resets the stored model to the original value.
   *
   * @protected
   */
  _reset() {
    this._currentModel.setValue(this.value), this._toggleUndoRedo();
  }
  /**
   * Handles click on "Search" button.
   *
   * @protected
   */
  _search() {
    this._editor.trigger("toggleFind", "actions.find");
  }
  /**
   * Sets the models for the diff editor.
   *
   * @protected
   */
  _setDiffModel() {
    this._diffEditor && this._diffEditor.setModel({
      original: monaco.editor.createModel(this.value, "json"),
      modified: this._editor.getModel()
    });
  }
  /**
   * Shows/Hides the appropriate editor: regular or diff.
   *
   * @protected
   */
  _toggleEditor() {
    this._useDiffEditor = !this._useDiffEditor;
    let e = document.getElementById(`${this.instanceid}-diff-container`), t = document.getElementById(`${this.instanceid}-container`);
    e && t && (this._useDiffEditor ? (this._setDiffModel(), e.classList.remove("display-none"), t.classList.add("display-none")) : (e.classList.add("display-none"), t.classList.remove("display-none")));
  }
  /**
   * Toggles the undo and redo buttons.
   *
   * @protected
   */
  _toggleUndoRedo() {
    this._currentModel?.canUndo() ? this._enableButton(`${this.instanceid}-undo`) : this._disableButton(`${this.instanceid}-undo`), this._currentModel?.canRedo() ? this._enableButton(`${this.instanceid}-redo`) : this._disableButton(`${this.instanceid}-redo`), this._currentModel?.canUndo() || this._currentModel?.canRedo() ? this._enableButton(`${this.instanceid}-reset`) : this._disableButton(`${this.instanceid}-reset`);
  }
  /**
   * Undoes the current edit operation.
   *
   * @protected
   */
  _undo() {
    this._currentModel?.canUndo() && (this._currentModel.undo(), this._toggleUndoRedo());
  }
}
d("json-editor", g);
export {
  g as JsonEditor
};
