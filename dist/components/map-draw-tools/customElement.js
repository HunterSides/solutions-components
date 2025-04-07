import { c as l } from "../../chunks/runtime.js";
import { d as s } from "../../chunks/interfaces.js";
import { l as c } from "../../chunks/loadModules.js";
import { s as d } from "../../chunks/publicNotificationStore.js";
import { u as n } from "../../chunks/useT9n.js";
import { html as p } from "lit";
import { createRef as g, ref as m } from "lit-html/directives/ref.js";
import { LitElement as f, createEvent as o, noShadowRoot as y, safeClassMap as h } from "@arcgis/lumina";
import { css as w } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const k = w`@layer{/** @license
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
 */:host{display:block}.border{outline:1px solid var(--calcite-color-border-input)}.div-visible{display:inherit}.div-not-visible{display:none!important}.padding-top-1-2{padding-top:.5rem}.main-label{display:flex;float:left}html[dir=rtl] .main-label{display:flex;float:right}.margin-top-1{margin-top:1rem}.border-left{border-left:1px solid rgba(110,110,110,.3)}.border-left[dir=rtl]{border-right:1px solid rgba(110,110,110,.3)}.esri-widget{box-sizing:border-box;color:#323232;font-size:14px;font-family:Avenir Next,Helvetica Neue,Helvetica,Arial,sans-serif;line-height:1.3em;background-color:#fff;--esri-widget-padding-v: 12px;--esri-widget-padding-h: 15px;--esri-widget-padding: var(--esri-widget-padding-v) var(--esri-widget-padding-h)}.esri-sketch__panel{align-items:center;display:flex;flex-flow:row wrap;padding:0;justify-content:flex-start!important}.esri-sketch__section{align-items:center;display:flex;flex-flow:row wrap;padding:0 7px;margin:6px 0}.esri-responsive-toolbar__bar--horizontal{--calcite-action-group-border-color: var(--calcite-color-border-3) !important}}`;
class _ extends f {
  constructor() {
    super(...arguments), this.active = !1, this.drawMode = s.SKETCH, this.editGraphicsEnabled = !0, this.redoEnabled = !1, this.undoEnabled = !1, this._translations = n({ name: "map-draw-tools" }), this._sketchElement = g(), this.selectionLoadingChange = o(), this.sketchGraphicsChange = o(), this.drawUndo = o(), this.drawRedo = o();
  }
  static {
    this.properties = { active: 5, drawMode: 0, editGraphicsEnabled: 5, graphics: 0, locale: 1, mapView: 0, pointSymbol: 0, polylineSymbol: 0, polygonSymbol: 0, redoEnabled: 5, undoEnabled: 5, _translations: 16, _selectionMode: 16 };
  }
  static {
    this.styles = k;
  }
  static {
    this.shadowRootOptions = y;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("graphics") && this.graphicsWatchHandler(this.graphics, e.get("graphics")), e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(this.mapView, e.get("mapView"));
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Called each time the graphics prop is changed. */
  graphicsWatchHandler(e, t) {
    e && e.length > 0 && JSON.stringify(e) !== JSON.stringify(t) && this._sketchGraphicsLayer && (this._updateGraphicsSymbols(e), this._sketchGraphicsLayer.removeAll(), this._sketchGraphicsLayer.addMany(e));
  }
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  /** Called each time the mapView prop is changed. */
  mapViewWatchHandler(e, t) {
    e && e !== t && this._init();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Clears the user drawn graphics
   *
   * @returns Promise that resolves when the operation is complete
   */
  async clear() {
    this._clearSketch();
  }
  /**
   * Set the sketch widget to update mode with the current graphic
   *
   * @returns Promise that resolves when the operation is complete
   */
  async updateGraphics() {
    this._updateGraphics();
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
   * Called once just after the component is fully loaded and the first render() occurs.
   *
   * @returns Promise when complete
   */
  loaded() {
    this._init();
  }
  /** Called every time the component is disconnected from the DOM */
  disconnectedCallback() {
    super.disconnectedCallback(), this._sketchWidget.cancel(), this._clearSketch();
  }
  /** Renders the component. */
  render() {
    const e = this.drawMode === s.SKETCH ? "border" : "border esri-widget esri-sketch__panel", t = this.drawMode === s.SKETCH ? "display-none" : "esri-widget esri-sketch__panel border-left esri-sketch__section";
    return p`<div class=${h(e)}><div ${m(this._sketchElement)}></div><div class=${h(t)}><calcite-action .disabled=${!this.undoEnabled} icon=undo @click=${() => this._undo()} scale=s .text=${this._translations.undo || ""}></calcite-action><calcite-action .disabled=${!this.redoEnabled} icon=redo @click=${() => this._redo()} scale=s .text=${this._translations.redo || ""}></calcite-action></div></div>`;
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
   * @protected
   */
  async _initModules() {
    const [e, t, i] = await c([
      "esri/layers/GraphicsLayer",
      "esri/widgets/Sketch",
      "esri/widgets/Sketch/SketchViewModel"
    ]);
    this.GraphicsLayer = e, this.Sketch = t, this.SketchViewModel = i;
  }
  /**
   * Initialize the graphics layer and the tools that support creating new graphics
   *
   * @protected
   */
  _init() {
    this.mapView && this._sketchElement.value && (this._initGraphicsLayer(), this._initSketch());
  }
  /**
   * Initialize the graphics layer
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  _initGraphicsLayer() {
    const e = this._translations.sketchLayer || "", t = this.mapView.map.layers.findIndex((i) => i.title === e);
    t > -1 ? this._sketchGraphicsLayer = this.mapView.map.layers.getItemAt(t) : (this._sketchGraphicsLayer = new this.GraphicsLayer({ title: e, listMode: "hide" }), d.managedLayers[e] = "sketch", this.mapView.map.layers.add(this._sketchGraphicsLayer)), this.graphics && this.graphics.length > 0 && this._sketchGraphicsLayer.addMany(this.graphics);
  }
  /**
   * Initialize the skecth widget
   *
   * @protected
   */
  _initSketch() {
    const e = {
      layer: this._sketchGraphicsLayer,
      view: this.mapView,
      defaultCreateOptions: {
        mode: "hybrid"
      },
      defaultUpdateOptions: {
        preserveAspectRatio: !1,
        enableScaling: !1,
        enableRotation: !1,
        tool: "reshape",
        toggleToolOnClick: !1
      }
    };
    this._sketchWidget = new this.Sketch({
      ...e,
      container: this._sketchElement.value,
      creationMode: "single",
      toolbarKind: "docked",
      visibleElements: {
        duplicateButton: !1,
        selectionTools: {
          "lasso-selection": !1,
          "rectangle-selection": !1
        },
        createTools: {
          circle: !1
        },
        undoRedoMenu: !1,
        settingsMenu: this.drawMode === s.SKETCH
      }
    }), this._sketchViewModel = new this.SketchViewModel({
      ...e
    }), this._sketchWidget.viewModel.polylineSymbol = this.polylineSymbol, this._sketchWidget.viewModel.pointSymbol = this.pointSymbol, this._sketchWidget.viewModel.polygonSymbol = this.polygonSymbol;
    let t = !1;
    this._sketchWidget.viewModel.addHandles(this._sketchWidget.on("create", (i) => {
      i.state === "complete" && (this.graphics = [i.graphic], this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: !1
      }), this.drawMode === s.REFINE && (t = !0, this._sketchWidget.viewModel.create(i.tool))), i.state === "cancel" && this.drawMode === s.REFINE && t && (t = !t, this._sketchWidget.viewModel.create(i.tool));
    })), this._sketchWidget.viewModel.addHandles(this._sketchWidget.on("update", (i) => {
      if (!this.editGraphicsEnabled)
        this._sketchWidget.viewModel.cancel(), this._sketchViewModel.cancel();
      else {
        const a = i?.toolEventInfo?.type;
        (a === "reshape-stop" || a === "move-stop") && (this.graphics = i.graphics, this.sketchGraphicsChange.emit({
          graphics: this.graphics,
          useOIDs: !1
        }));
      }
    })), this._sketchWidget.viewModel.addHandles(this._sketchWidget.on("delete", () => {
      this.graphics = [], this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: !1
      });
    })), this._sketchWidget.viewModel.addHandles(this._sketchWidget.on("undo", (i) => {
      this.graphics = i.graphics, this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: !1
      });
    })), this._sketchWidget.viewModel.addHandles(this._sketchWidget.on("redo", (i) => {
      this.graphics = i.graphics, this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: !1
      });
    }));
  }
  /**
   * Clear any stored graphics and remove all graphics from the graphics layer
   *
   * @protected
   */
  _clearSketch() {
    this._sketchWidget?.viewModel.cancel(), this.graphics = [], this._sketchGraphicsLayer?.removeAll();
  }
  /**
   * Emit the undo event
   *
   * @protected
   */
  _undo() {
    this.drawUndo.emit();
  }
  /**
   * Emit the undo event
   *
   * @protected
   */
  _redo() {
    this.drawRedo.emit();
  }
  /**
   * Set the sketch widget to update mode with the current graphic
   *
   * reshape tool only supports a single graphic
   *
   * @protected
   */
  _updateGraphics() {
    setTimeout(() => {
      this.graphics.length === 1 && this._sketchWidget && this._sketchWidget.update(this.graphics, {
        tool: "reshape",
        enableRotation: !1,
        enableScaling: !1,
        preserveAspectRatio: !1,
        toggleToolOnClick: !1
      });
    }, 100);
  }
  /**
   * Any time graphics are added update the symbology so they will always be consistent
   * regardless of where they are from.
   * https://github.com/Esri/solutions-components/issues/246
   *
   * reshape tool only supports a single graphic
   *
   * @protected
   */
  _updateGraphicsSymbols(e) {
    const i = e[0]?.geometry?.type, a = i === "point" ? this.pointSymbol : i === "polyline" ? this.polylineSymbol : i === "polygon" ? this.polygonSymbol : void 0;
    a && e.forEach((r) => r.symbol = a);
  }
}
l("map-draw-tools", _);
export {
  _ as MapDrawTools
};
