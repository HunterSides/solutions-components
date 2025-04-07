import { c as I } from "../../chunks/runtime.js";
import { c as o, d as k, a as f } from "../../chunks/interfaces.js";
import { g as v, a as E, h as L } from "../../chunks/mapViewUtils.js";
import { a as x } from "../../chunks/queryUtils.js";
import { s as g } from "../../chunks/publicNotificationStore.js";
import { u as $ } from "../../chunks/useT9n.js";
import { html as m } from "lit";
import { createRef as _, ref as u } from "lit-html/directives/ref.js";
import { LitElement as R, createEvent as w, noShadowRoot as O, safeClassMap as A } from "@arcgis/lumina";
import { css as C } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const D = C`@layer{/** @license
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
 */:host{display:block}.div-visible{display:inherit}.div-not-visible{display:none!important}.padding-top-1-2{padding-top:.5rem}.main-label{display:flex;float:left}html[dir=rtl] .main-label{display:flex;float:right}.border{outline:1px solid var(--calcite-color-border-input)}.margin-top-1{margin-top:1rem}.esri-sketch{display:flex;flex-flow:column wrap}.esri-widget{box-sizing:border-box;color:#323232;font-size:14px;font-family:Avenir Next,Helvetica Neue,Helvetica,Arial,sans-serif;line-height:1.3em;background-color:var(--calcite-color-foreground-1)}.esri-sketch__panel{align-items:center;display:flex;flex-flow:row nowrap;padding:0}*/ .esri-sketch__tool-section{border-right:1px solid rgba(110,110,110,.3)}.esri-sketch__section{align-items:center;display:flex;flex-flow:row nowrap;padding:0 7px;margin:6px 0;border-right:1px solid rgba(110,110,110,.3)}.display-flex{display:flex}.font-bold{font-weight:700}.width-full{width:100%}.label-margin-0{--calcite-label-margin-bottom: 0}.padding-start-1-2{padding-inline-start:.5rem}.font-weight-500{font-weight:500}.word-wrap-anywhere{word-wrap:anywhere}.tooltip-message{padding:5px 8px;font-weight:var(--calcite-font-weight-normal);color:var(--calcite-color-text-2);max-width:400px}}`;
class T extends R {
  constructor() {
    super(...arguments), this.enabledLayerIds = [], this.selectionSets = [], this._translations = $({ name: "refine-selection" }), this._selectionMode = o.ADD, this._addEnabled = !0, this._drawTools = _(), this._refineSets = [], this._enabledLayerIds = [], this._layerPicker = _(), this._featuresCollection = {}, this.selectionLoadingChange = w(), this.selectionSetsChanged = w();
  }
  static {
    this.properties = { addresseeLayer: 0, enabledLayerIds: 0, locale: 1, mapView: 0, selectionSets: 0, sketchLineSymbol: 0, sketchPointSymbol: 0, sketchPolygonSymbol: 0, _translations: 16, _selectionMode: 16, _refineLayer: 16 };
  }
  static {
    this.styles = D;
  }
  static {
    this.shadowRootOptions = O;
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
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    this._enabledLayerIds = this._getEnabledLayerIds(), await this._setRefineSet(this._enabledLayerIds[0]);
  }
  /** Renders the component. */
  render() {
    const e = this._enabledLayerIds.length > 1 ? "display-block" : "display-none";
    return m`<div class=${A(e + " padding-top-sides-1")}><div class="display-flex"><calcite-label class="font-bold width-full label-margin-0"><div class="display-flex">${this._translations.inputLayer}<calcite-icon class="padding-start-1-2 icon" .flipRtl=${this.locale?.toLowerCase() !== "he"} icon=question id=refine-input-layer scale=s></calcite-icon></div><map-layer-picker .enabledLayerIds=${this._enabledLayerIds} .locale=${this.locale} .mapView=${this.mapView} @layerSelectionChange=${(t) => {
      this._layerSelectionChange(t);
    }} .selectedIds=${[this._refineLayer.layer.id]} ${u(this._layerPicker)}></map-layer-picker></calcite-label><calcite-popover closable label overlay-positioning=fixed reference-element=refine-input-layer><span class="tooltip-message">${this._translations.inputLayerTip}</span></calcite-popover></div></div><div class="padding-1"><div class="padding-bottom-1"><calcite-segmented-control class="w-100" width=full><calcite-segmented-control-item .checked=${this._addEnabled} class="w-50 word-wrap-anywhere" @click=${() => this._setSelectionMode(o.ADD)} .value=${o.ADD}><span class="font-weight-500">${this._translations.add}</span></calcite-segmented-control-item><calcite-segmented-control-item .checked=${!this._addEnabled} class="w-50 word-wrap-anywhere" @click=${() => this._setSelectionMode(o.REMOVE)} .value=${o.REMOVE}><span class="font-weight-500">${this._translations.remove}</span></calcite-segmented-control-item></calcite-segmented-control></div><div><map-draw-tools active .drawMode=${k.REFINE} .locale=${this.locale} .mapView=${this.mapView} @drawRedo=${() => this._redo()} @drawUndo=${() => this._undo()} @sketchGraphicsChange=${this._sketchGraphicsChanged} .pointSymbol=${this.sketchPointSymbol} .polygonSymbol=${this.sketchPolygonSymbol} .polylineSymbol=${this.sketchLineSymbol} .redoEnabled=${this._refineSelectionSet?.redoStack && this._refineSelectionSet.redoStack.length > 0} .undoEnabled=${this._refineSelectionSet?.undoStack && this._refineSelectionSet.undoStack.length > 0} ${u(this._drawTools)}></map-draw-tools></div><br>${m`<calcite-list class="list-border" label>${this._getRefineSelectionSetList()}</calcite-list>`}</div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Set the user selected layer as the current refine layer
   *
   * @param evt contains the selected layer id
   * @protected
   */
  _layerSelectionChange(e) {
    const t = e.detail[0];
    this._setRefineSet(t);
  }
  /**
   * Store the current selection mode
   *
   * @param selectionMode the current selection mode ADD || REMOVE
   * @protected
   */
  _setSelectionMode(e) {
    this._selectionMode = e;
  }
  /**
   * Select features based on the user drawn geometry
   *
   * @param evt ISketchGraphicsChange stores the new graphics and a boolean useOIDs
   * useOIDs is leveraged in some situations to use the feature OIDs rather than the graphic geometry
   * @protected
   */
  _sketchGraphicsChanged(e) {
    const t = e.detail?.graphics[0].geometry;
    this._selectFeatures(t);
  }
  /**
   * Get the layer ids for all layers in the selection sets
   *
   * @protected
   */
  _getEnabledLayerIds() {
    return this.selectionSets.reduce((e, t) => {
      const i = t?.layerView?.layer.id;
      return i && e.indexOf(i) < 0 ? e.push(i) : t.workflowType === f.REFINE && Object.keys(t.refineInfos).forEach((s) => {
        e.indexOf(s) < 0 && e.push(s);
      }), e;
    }, []);
  }
  /**
   * Set the refine layer...any adds or removes will be done against this layer
   *
   * @param id the id of the layer that should be used as the current refine layer
   * @protected
   */
  async _setRefineSet(e) {
    this.selectionSets.some((t) => t.workflowType === f.REFINE ? (this._refineSelectionSet = t, Object.keys(t.refineInfos).indexOf(e) > -1) : !1) || await this._initRefineSet(e, this._refineSelectionSet), this._refineLayer = this._refineSelectionSet.refineInfos[e].layerView;
  }
  /**
   * Initialize the refine selection set
   *
   * @param id the layer id to use for the refine selection set
   * @param selectionSet the current refine selection set
   * @protected
   */
  async _initRefineSet(e, t) {
    const i = {};
    i[e] = {
      addIds: [],
      removeIds: [],
      layerView: await v(this.mapView, e)
    }, t ? t.refineInfos = { ...t.refineInfos, ...i } : (this._refineSelectionSet = {
      id: Date.now(),
      searchResult: void 0,
      buffer: void 0,
      distance: 0,
      download: !0,
      unit: "feet",
      label: "Refine",
      selectedIds: [],
      layerView: void 0,
      geometries: [],
      graphics: [],
      selectLayers: [],
      workflowType: f.REFINE,
      searchDistanceEnabled: !1,
      useLayerFeaturesEnabled: !1,
      refineInfos: i,
      redoStack: [],
      undoStack: [],
      sketchGraphic: void 0
    }, this.selectionSets.push(this._refineSelectionSet));
  }
  /**
   * Undo the most current ADD or REMOVE operation
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  _undo() {
    const e = this._refineSelectionSet.undoStack && this._refineSelectionSet.undoStack.pop();
    e && this._refineSelectionSet.redoStack && this._updateIds(e.ids, e.mode === o.ADD ? o.REMOVE : o.ADD, this._refineSelectionSet.redoStack, e.layerView);
  }
  /**
   * Redo the most current ADD or REMOVE operation
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  _redo() {
    const e = this._refineSelectionSet.redoStack && this._refineSelectionSet.redoStack.pop();
    e && this._refineSelectionSet.undoStack && this._updateIds(e.ids, e.mode === o.ADD ? o.REMOVE : o.ADD, this._refineSelectionSet.undoStack, e.layerView);
  }
  /**
   * Create a list to show the number added/removed/total unique selected
   *
   * @returns the list node
   * @protected
   */
  _getRefineSelectionSetList() {
    const e = this._getTotal(this.selectionSets);
    let t;
    this.selectionSets.some((d) => d.workflowType === f.REFINE ? (t = d, !0) : !1);
    let i = 0, s = 0;
    Object.keys(t.refineInfos).forEach((d) => {
      i += t.refineInfos[d].addIds.length, s += t.refineInfos[d].removeIds.length;
    });
    const n = this._translations.featuresAdded || "", S = this._translations.featuresRemoved || "", c = this._translations.totalSelected || "";
    return [
      m`<calcite-list-item .label=${n.replace("{{n}}", i.toString())}></calcite-list-item>`,
      m`<calcite-list-item .label=${S.replace("{{n}}", s.toString())}></calcite-list-item>`,
      m`<calcite-list-item .label=${c.replace("{{n}}", e.toString())}></calcite-list-item>`
    ];
  }
  /**
   * Get the total number od ids across all selection sets
   *
   * @returns the total number of ids
   * @protected
   */
  _getTotal(e) {
    const t = E(e);
    return Object.keys(t).reduce((i, s) => {
      const n = t[s];
      return i += n.ids.length, i;
    }, 0);
  }
  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof RefineSelection_T9n;
  // }
  /**
   * Select features based on the input geometry
   *
   * @param geom the geometry used for selection
   * @returns Promise resolving when function is done
   * @protected
   */
  async _selectFeatures(e) {
    this.selectionLoadingChange.emit(!0), this._featuresCollection[this._refineLayer?.layer.id] = [];
    const t = await x(0, this._refineLayer?.layer, e, this._featuresCollection);
    this.selectionLoadingChange.emit(!1);
    let i = [];
    Object.keys(t).forEach((n) => {
      n === this._refineLayer?.layer.id && (i = i.concat(t[n]));
    });
    const s = Array.isArray(i) ? i.map((n) => n.attributes[n?.layer?.objectIdField]) : [];
    this._refineSelectionSet.undoStack && await this._updateIds(s, this._selectionMode, this._refineSelectionSet.undoStack, this._refineLayer), this._drawTools.value && this._drawTools.value.clear();
  }
  /**
   * Highlight any selected features in the map
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _highlightFeatures() {
    this._clearHighlight(), g.highlightHandles = await L(this.selectionSets);
  }
  /**
   * Clear any highlighted features in the map
   *
   * @protected
   */
  _clearHighlight() {
    console.log("_clearHighlight"), g.removeHandles();
  }
  /**
   * Update the ids for any ADD or REMOVE operation and highlight the features.
   *
   * @param oids the ids to add or remove
   * @param mode ADD or REMOVE this will control if the ids are added or removed
   * @param operationStack the undo or redo stack to push the operation to
   * @param operationMode ADD or REMOVE the mode of the individual refine operation
   * @returns Promise resolving when function is done
   * @protected
   */
  async _updateIds(e, t, i, s) {
    let n = !1;
    const S = this._refineSelectionSet.refineInfos, c = s.layer.id, d = {};
    d[c] = {
      addIds: [],
      removeIds: [],
      layerView: s
    };
    const a = Object.keys(S).indexOf(c) > -1 ? S[c] : d[c];
    if (t === o.ADD)
      a.addIds = [.../* @__PURE__ */ new Set([...e, ...a.addIds])], a.addIds.length > 0 && i.push({
        ids: e,
        mode: t,
        layerView: s
      }), a.removeIds.length > 0 && (a.removeIds = a.removeIds.filter((p) => e.indexOf(p) < 0));
    else {
      const p = this.selectionSets.reduce((r, l) => (e.forEach((h) => {
        l.workflowType !== f.REFINE ? l.selectedIds.indexOf(h) > -1 && r.push(h) : Object.keys(l.refineInfos).some((b) => {
          const y = l.refineInfos[b];
          return y.layerView.layer.id === s.layer.id && y.addIds.indexOf(h) > -1 ? (r.push(h), !0) : !1;
        });
      }), r), []);
      a.removeIds = [.../* @__PURE__ */ new Set([...p, ...a.removeIds])], a.addIds = a.addIds.filter((r) => p.indexOf(r) < 0), a.removeIds.length > 0 && i.push({
        ids: p,
        mode: t,
        layerView: s
      }), this.selectionSets = this.selectionSets.reduce((r, l) => (l.workflowType !== f.REFINE && l.layerView.layer.id === s.layer.id ? (l.selectedIds = l.selectedIds.filter((h) => a.removeIds.indexOf(h) < 0), l.selectedIds.length > 0 ? r.push(l) : n = !0) : r.push(l), r), []);
    }
    this._refineSelectionSet.refineInfos[c] = a, this.selectionSets = [...this.selectionSets], n && this.selectionSetsChanged.emit(this.selectionSets), await this._highlightFeatures();
  }
}
I("refine-selection", T);
export {
  T as RefineSelection
};
