import { c as _ } from "../../chunks/runtime.js";
import { l as g } from "../../chunks/loadModules.js";
import { i as y, d as M } from "../../chunks/mapViewUtils.js";
import { u as v } from "../../chunks/useT9n.js";
import { html as c } from "lit";
import { createRef as m, ref as p } from "lit-html/directives/ref.js";
import { LitElement as b, createEvent as l, noShadowRoot as L, safeClassMap as f } from "@arcgis/lumina";
import { css as S } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const E = S`@layer{/** @license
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
 */:host{display:block}.hide-editor-toolbar .esri-editor__panel-toolbar{display:none!important}.esri-editor__panel-content{padding-block:0px!important}.esri-editor .esri-item-list__group__header,.esri-editor__panel-content__section .esri-widget__heading{display:none!important}.esri-editor .esri-item-list__filter-container--sticky{padding-block:0px!important;padding-inline:10px!important}.search-widget{width:92%!important;margin:5px 14px 20px}.display-none{display:none!important}.hide-map{height:1%;visibility:hidden}.show-map{padding:10px!important;position:absolute!important;bottom:0;height:auto!important;width:calc(100% - 22px)}.notice-msg{padding:10px;width:calc(100% - 20px)}.esri-editor__panel-content{padding-block:10px!important}@media only screen and (max-width: 600px){.esri-editor__panel-content{padding-block:0!important;min-height:0!important}}}`;
class V extends b {
  constructor() {
    super(...arguments), this.customizeSubmit = !1, this.enableSearch = !1, this.enableSnapping = !1, this.showGuidingMsg = !0, this._currentPage = "templatePicker", this._editorLoading = !1, this._translations = v({ name: "create-feature" }), this._calciteNotice = m(), this._isSubmitBtnClicked = !1, this._mapViewContainer = m(), this._searchDiv = m(), this.success = l(), this.fail = l(), this.drawComplete = l(), this.editingAttachment = l(), this.progressStatus = l(), this.modeChanged = l();
  }
  static {
    this.properties = { customizeSubmit: 5, enableSearch: 5, enableSnapping: 5, floorLevel: 1, formElements: 1, isMobile: 5, locale: 1, mapView: 0, searchConfiguration: 0, selectedLayerId: 1, showGuidingMsg: 5, submitNewReportsMessage: 1, _currentPage: 16, _editorLoading: 16, _translations: 16 };
  }
  static {
    this.styles = E;
  }
  static {
    this.shadowRootOptions = L;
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
  /** Called each time when isMobile prop is changed. */
  async isMobileHandler() {
    this.modeChanged.emit();
  }
  /** When _editorLoading is true the container node will be hidden while starting the create workflow */
  async _editorLoadingWatchHandler(e) {
    if (e) {
      if (this._container?.classList.add("display-none"), this._selectedLayer?.isTable) {
        if (this._selectedLayer.templates) {
          const t = this._selectedLayer.templates[0], s = {
            layer: this._selectedLayer,
            template: t
          };
          await this._editor.startCreateFeaturesWorkflowAtFeatureCreation(s), await this.hideEditorsElements();
        }
      } else
        await this.startCreate();
      this._container?.classList.remove("display-none"), this._editorLoading = !1;
    }
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Submit the created feature
   *
   * @returns Promise that resolves when the operation is complete
   */
  async submit() {
    this._editor?.viewModel?.featureFormViewModel && (this._isSubmitBtnClicked = !0, this._editor.viewModel.featureFormViewModel.submit());
  }
  /**
   * refresh the feature form
   *
   * @returns Promise that resolves when the operation is complete
   */
  async refresh(e) {
    this._editor && this._setFloorLevel(e);
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this.initModules();
  }
  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded() {
    await this.init();
  }
  /**
   * Called after each render
   * Used to adjust the map top in case of mobile
   */
  updated() {
    if (this.isMobile && this._calciteNotice.value && this._searchDiv.value && this._mapViewContainer.value) {
      const e = this._calciteNotice.value.offsetHeight + this._searchDiv.value.offsetHeight + 80;
      this._mapViewContainer.value.style.top = `${e}px`;
    }
  }
  /** Called every time the component is disconnected from the DOM, */
  disconnectedCallback() {
    super.disconnectedCallback(), this._editor && (this._editor.viewModel.sketchViewModel && this._editor.viewModel.sketchViewModel?.destroy(), this._editor.destroy(), this.enableSnapping && (this.mapView.ui.view.grid = null));
  }
  /** Renders the component. */
  render() {
    const e = this._currentPage === "drawing" ? "" : "display-none", t = this._editorLoading ? "" : "display-none", s = this._editorLoading ? "display-none" : "", i = this.isMobile ? "show-map" : "display-none", a = this.showGuidingMsg && this._currentPage !== "templatePicker";
    let n = this._translations.chooseCategoryMsg;
    return this._currentPage === "drawing" ? n = this._translations.provideLocationMsg : this._currentPage === "featureForm" && (n = this._translations.provideDetailsMsg), c`${a && c`<calcite-notice class="notice-msg" icon=lightbulb kind=success open ${p(this._calciteNotice)}><div slot=message>${n}</div></calcite-notice>` || ""}<calcite-loader class=${f(t)} label scale=s></calcite-loader><div class=${f(s)} id=feature-form></div>${this.enableSearch && c`<div class=${`search-widget ${e} ${s}`} id=search-widget-ref ${p(this._searchDiv)}></div>` || ""}<div class=${`${i}`} ${p(this._mapViewContainer)}></div>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /** Init Editor widget and Search widget */
  async init() {
    this.mapView && this.selectedLayerId && (this._updatedMapView = this.mapView, await (this.isMobile ? this.createMobileMapView() : this._loadWidgets()));
  }
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async initModules() {
    const [e, t, s, i, a, n, o] = await g([
      "esri/widgets/Editor",
      "esri/core/reactiveUtils",
      "esri/widgets/Search",
      "esri/form/ExpressionInfo",
      "esri/form/elements/FieldElement",
      "esri/form/FormTemplate",
      "esri/views/MapView"
    ]);
    this.Editor = e, this.reactiveUtils = t, this.Search = s, this.ExpressionInfo = i, this.FieldElement = a, this.FormTemplate = n, this.MapView = o;
  }
  /**
   * updates the map view (in case of mobile)
   *
   * @protected
   */
  async createMobileMapView() {
    this._mapViewContainer.value && (this._mapViewContainer.value.classList.add("hide-map"), await new this.MapView({
      map: this.mapView.map,
      container: this._mapViewContainer.value,
      zoom: this.mapView.zoom
    }).when((e) => {
      this._updatedMapView = e, this._loadWidgets();
    }, (e) => {
      console.log(e);
    }));
  }
  /**
   * Loads the Editor and Search widgets
   *
   * @protected
   */
  async _loadWidgets() {
    await this.createEditorWidget(), this.enableSearch && await this.createSearchWidget();
  }
  /**
   * Display editor widget to create the new feature
   *
   * @protected
   */
  async createEditorWidget() {
    this._editor && this._editor.destroy();
    const e = [];
    this._container = document.createElement("div"), this._container?.classList.add("display-none"), this.enableSnapping || this._container.classList.add("hide-editor-toolbar");
    const t = await y(this._updatedMapView), s = await M(this.mapView, this.selectedLayerId);
    s && (this._selectedLayer = s, this._selectedLayer?.isTable || t.forEach((r) => {
      e.push({
        layer: r,
        enabled: r?.type === "feature" && r?.id === this.selectedLayerId,
        addEnabled: !0,
        // default is true, set to false to disable the ability to add a new feature
        updateEnabled: !1,
        // if true, enable ability to edit an existing feature
        deleteEnabled: !1
        // default is true, set to false to disable the ability to delete features
      });
    })), this._editor = new this.Editor({
      view: this._updatedMapView,
      layerInfos: e,
      visibleElements: {
        settingsMenu: this.enableSnapping,
        snappingControls: this.enableSnapping,
        createFeaturesSection: !0,
        editFeaturesSection: !1,
        flow: !0,
        sketch: !1
      },
      container: this._container
    }), this._mapViewContainer.value ? this.el.insertBefore(this._container, this._mapViewContainer.value) : this.el.appendChild(this._container);
    const i = this.reactiveUtils.watch(() => this._editor.viewModel.state, (r) => {
      r === "adding-attachment" || r === "editing-attachment" ? (this._addingAttachment = !0, this.editingAttachment.emit(!0)) : this._addingAttachment && (this.editingAttachment.emit(!1), this._addingAttachment = !1);
    });
    this._editor.viewModel.addHandles(i);
    const a = this.reactiveUtils.watch(() => this._editor.viewModel.featureTemplatesViewModel.state, (r) => {
      r === "ready" && this._editor.viewModel?.activeWorkflow?.type !== "create-features" && (this.progressStatus.emit(50), this._editorLoading = !0);
    });
    this._editor.viewModel.addHandles(a);
    const n = this.reactiveUtils.watch(() => this._editor.viewModel.featureFormViewModel?.state, (r) => {
      r === "ready" && this._editor.viewModel.featureFormViewModel && (this._mapViewContainer.value?.classList?.replace("show-map", "hide-map"), this._editor.viewModel.featureFormViewModel.addHandles(this._editor.viewModel.featureFormViewModel.on("submit", this.submitted.bind(this))), setTimeout(() => {
        this._setFloorLevel(this.floorLevel);
      }, 50), this._currentPage = "featureForm", this.progressStatus.emit(100), this.drawComplete.emit());
    });
    this._editor.viewModel.addHandles(n);
    const o = this.reactiveUtils.watch(() => this._editor.viewModel.state, (r) => {
      r === "creating-features" && this._editor.viewModel.featureFormViewModel && this._editor.viewModel.featureFormViewModel.state === "disabled" && (this._mapViewContainer.value?.classList?.replace("hide-map", "show-map"), this._selectedLayer && !this._selectedLayer.isTable && (this._currentPage = "drawing"));
    });
    this._editor.viewModel.addHandles(o);
  }
  /**
   * Start creating the feature
   *
   * @protected
   */
  async startCreate() {
    return await this.hideEditorsElements(), new Promise((e, t) => {
      if (this._editor.viewModel.featureTemplatesViewModel.items?.length) {
        const s = this._editor.viewModel.featureTemplatesViewModel.items[0].items;
        this._editor.viewModel.featureTemplatesViewModel.addHandles(this._editor.viewModel.featureTemplatesViewModel.on("select", () => {
          this.progressStatus.emit(75), setTimeout(() => {
            this.hideEditorsElements().then(() => {
              e({});
            }, (a) => t(a));
          }, 700);
        })), s.length === 1 && this._editor.viewModel.featureTemplatesViewModel.select(s[0]);
        const i = s.length > 1;
        this.hideEditorsElements().then(() => {
          i && e({});
        }, (a) => i && t(a));
      }
    });
  }
  /**
   * Display search widget to search location
   *
   * @protected
   */
  async createSearchWidget() {
    let e = {
      view: this._updatedMapView
    };
    this.searchConfiguration && (e = {
      ...this._getSearchConfig(this.searchConfiguration, this._updatedMapView)
    }), this._search = new this.Search(e), this._search.container = "search-widget-ref", this._search.popupEnabled = !1, this._search.resultGraphicEnabled = !1;
    let t;
    this._search.viewModel.addHandles(this._search.on("search-complete", (i) => {
      this._updatedMapView.goTo(i.results[0].results[0].extent), this._selectedLayer.geometryType === "point" && (t = i.results[0].results[0]?.feature.geometry);
    }));
    const s = this.reactiveUtils.watch(() => this._search.viewModel.state, (i) => {
      i === "ready" && setTimeout(() => {
        this._editor.viewModel.sketchViewModel?.createGraphic && t && (this._editor.viewModel.sketchViewModel.createGraphic.set("geometry", t), this._editor.viewModel.sketchViewModel.complete(), this.hideEditorsElements());
      }, 100);
    });
    this._search.viewModel.addHandles(s);
  }
  /**
   * Initialize the search widget based on user defined configuration
   *
   * @param searchConfiguration search configuration defined by the user
   * @param view the current map view
   * @protected
   */
  _getSearchConfig(e, t) {
    const s = "includeDefaultSources", i = e.sources;
    return i && i?.length > 0 ? (e[s] = !1, i.forEach((a) => {
      if (a.hasOwnProperty("layer")) {
        const o = a, r = o.layer?.id, h = r ? t.map.findLayerById(r) : "", d = o?.layer?.url;
        h ? o.layer = h : d && (o.layer = new this.FeatureLayer(d));
      }
    }), i?.forEach((a) => {
      if (a.hasOwnProperty("locator")) {
        const o = a;
        if (o?.name === "ArcGIS World Geocoding Service") {
          const r = o.outFields || ["Addr_type", "Match_addr", "StAddr", "City"];
          o.outFields = r, o.singleLineFieldName = "SingleLine";
        }
        o.url = o.url, delete o.url;
      }
    })) : e = {
      ...e,
      includeDefaultSources: !0
    }, e;
  }
  /**
   * Add the floor level value to form
   *
   * @param level selected floor level
   * @protected
   */
  async _setFloorLevel(e) {
    if (!e)
      return;
    const t = this._selectedLayer, s = t?.floorInfo?.floorField;
    if (s) {
      const i = t.fields.find((a) => a.name === s);
      if (i && !t?.formTemplate)
        this._editor.viewModel.featureFormViewModel && (this._editor.viewModel.featureFormViewModel.setValue(i.name, e), i.editable = !1);
      else if (t.formTemplate && this.formElements) {
        const a = new this.ExpressionInfo({
          expression: `"${e}"`,
          name: "floor-info-test",
          title: "Floor Info",
          returnType: "string"
        }), n = new this.FieldElement({
          label: s,
          editableExpression: "false",
          fieldName: s,
          input: {
            type: "text-box",
            maxLength: 50,
            minLength: 0
          },
          valueExpression: a.name
        });
        this._updatedMapView.map.editableLayers.forEach((o) => {
          const r = this.formElements.orgElements, h = this.formElements.orgExpressionInfos, d = [...r];
          if (d.push(n), o.type === "feature") {
            const u = o, w = new this.FormTemplate({
              title: u?.formTemplate?.title,
              description: u?.formTemplate?.description,
              elements: d,
              expressionInfos: [a].concat(h)
            });
            o.formTemplate = w;
          }
        });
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
    if (this._isSubmitBtnClicked) {
      this._isSubmitBtnClicked = !1;
      try {
        this._editor?.activeWorkflow && (await this._editor.activeWorkflow.commit(), this._editor.viewModel.failures?.length && this._editor.viewModel.failures.some((t) => {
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
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler(), e.has("mapView") && this.mapViewWatchHandler(), e.has("isMobile") && this.isMobileHandler(), e.has("_editorLoading") && (this.hasUpdated || this._editorLoading !== !1) && this._editorLoadingWatchHandler(this._editorLoading);
  }
}
_("create-feature", V);
export {
  V as CreateFeature
};
