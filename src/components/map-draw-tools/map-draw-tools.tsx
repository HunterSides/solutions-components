/**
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
 */

import { EDrawMode, ESelectionType, ISketchGraphicsChange } from '../../utils/interfaces';
import { loadModules } from '../../utils/loadModules';
//import state from '../../utils/publicNotificationStore';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
  useContextProvider,
  useContextConsumer,
} from '@arcgis/lumina';
import { styles } from './map-draw-tools.css';
import { managedLayersContext } from '../../utils/publicNotificationContext';

declare global {
  interface DeclareElements {
    'map-draw-tools': MapDrawTools;
  }
}

export class MapDrawTools extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    console.log("MDT")
    super();
    // this._managedLayersProvider = useContextProvider({context: managedLayersContext});
    // this._managedLayersProvider["managed layers"].setValue(["MDT"])

    // this._c = useContextConsumer({context: managedLayersContext, subscribe: true});
  }

  // @state() _managedLayersProvider: any;

  // @state() _c;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('graphics')) {
      this.graphicsWatchHandler(this.graphics, changes.get('graphics'));
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler(this.mapView, changes.get('mapView'));
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** boolean: sketch is used by multiple components...need a way to know who should respond... */
  @property() active = false;

  /**
   * utils/interfaces: Controls how the draw tools are rendered
   *
   * SKETCH mode supports snapping
   * REFINE mode supports undo/redo
   */
  @property() drawMode: EDrawMode = EDrawMode.SKETCH;

  /** boolean: when true you will be able to make additional modifications to the sketched geometry */
  @property() editGraphicsEnabled = true;

  /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  @property() graphics: __esri.Graphic[];

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** esri/symbols/SimpleMarkerSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html */
  @property() pointSymbol: __esri.SimpleMarkerSymbol;

  /** esri/symbols/SimpleLineSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html */
  @property() polylineSymbol: __esri.SimpleLineSymbol;

  /** esri/symbols/SimpleFillSymbol: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html */
  @property() polygonSymbol: __esri.SimpleFillSymbol;

  /** boolean: when eanbled the user can redo the previous operation */
  @property() redoEnabled = false;

  /** boolean: when eanbled the user can undo the previous operation */
  @property() undoEnabled = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "map-draw-tools"});

  /** utils/interfaces/ESelectionType: POINT, LINE, POLY, RECT */
  @state() _selectionMode: ESelectionType;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** esri/layers/GraphicsLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html?#constructors-summary */
  protected GraphicsLayer: typeof import('esri/layers/GraphicsLayer');

  /**
   * esri/widgets/Sketch/SketchViewModel: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch-SketchViewModel.html
   * The sketch view model constructor
   */
  protected SketchViewModel: typeof import('esri/widgets/Sketch/SketchViewModel');

  /** esri/widgets/Sketch: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html#constructors-summary */
  protected Sketch: typeof import('esri/widgets/Sketch');

  /**
   * esri/layers/GraphicsLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html
   * The graphics layer used to show selections.
   */
  protected _sketchGraphicsLayer: __esri.GraphicsLayer;

  /** esri/widgets/Sketch/SketchViewModel: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch-SketchViewModel.html */
  protected _sketchViewModel: __esri.SketchViewModel;

  /** esri/widgets/Sketch: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html#constructors-summary */
  protected _sketchWidget: __esri.Sketch;

  /** The container element for the sketch widget */
  protected _sketchElement = createRef<HTMLDivElement>();

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Called each time the graphics prop is changed. */
  private graphicsWatchHandler(v: __esri.Graphic[], oldV?: __esri.Graphic[]): void {
    if (v && v.length > 0 && JSON.stringify(v) !== JSON.stringify(oldV) && this._sketchGraphicsLayer) {
      this._updateGraphicsSymbols(v);
      this._sketchGraphicsLayer.removeAll();
      this._sketchGraphicsLayer.addMany(v);
    }
  }

  /** Fetch translations when the locale is updated */

  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Called each time the mapView prop is changed. */

  private mapViewWatchHandler(v: __esri.MapView, oldV?: __esri.MapView): void {
    if (v && v !== oldV) {
      this._init();
    }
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
  @method()
  async clear(): Promise<void> {
    this._clearSketch();
  }

  /**
   * Set the sketch widget to update mode with the current graphic
   *
   * @returns Promise that resolves when the operation is complete
   */
  @method()
  async updateGraphics(): Promise<void> {
    this._updateGraphics();
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when selection starts or ends. */
  selectionLoadingChange = createEvent<boolean>();

  /** Emitted on demand when the sketch graphics change. */
  sketchGraphicsChange = createEvent<ISketchGraphicsChange>();

  /** Emitted on demand when the undo action is clicked. */
  drawUndo = createEvent();

  /** Emitted on demand when the redo action is clicked. */
  drawRedo = createEvent();

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
    await this._initModules();
  }

  /**
   * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
   *
   * @returns Promise when complete
   */
  loaded(): void {
    this._init();
  }

  /** StencilJS: Called every time the component is disconnected from the DOM */
  override disconnectedCallback(): void {
    // cancel any existing create operations
    this._sketchWidget.cancel();
    // clear any current temp sketch
    this._clearSketch();
  }

  /** Renders the component. */
  override render(): JsxNode {
    // console.log(`MDT consumer: ${this._c.value}`)
    // console.log(`MDT provider: ${this._managedLayersProvider.value}`)
    const containerClass = this.drawMode === EDrawMode.SKETCH ? 'border' : 'border esri-widget esri-sketch__panel';

    const undoRedoClass = this.drawMode === EDrawMode.SKETCH ? 'display-none' : 'esri-widget esri-sketch__panel border-left esri-sketch__section';

    return (
      <div class={containerClass}>
        <div ref={this._sketchElement} />
        <div class={undoRedoClass}>
          <calcite-action
            disabled={!this.undoEnabled}
            icon="undo"
            onClick={() => this._undo()}
            scale="s"
            text={this._translations.undo || ""}
          />
          <calcite-action
            disabled={!this.redoEnabled}
            icon="redo"
            onClick={() => this._redo()}
            scale="s"
            text={this._translations.redo || ""}
          />
        </div>
      </div>
    );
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
  protected async _initModules(): Promise<void> {
    const [GraphicsLayer, Sketch, SketchViewModel] = await loadModules(['esri/layers/GraphicsLayer', 'esri/widgets/Sketch', 'esri/widgets/Sketch/SketchViewModel']);
    this.GraphicsLayer = GraphicsLayer;
    this.Sketch = Sketch;
    this.SketchViewModel = SketchViewModel;
  }

  /**
   * Initialize the graphics layer and the tools that support creating new graphics
   *
   * @protected
   */
  protected _init(): void {
    if (this.mapView && this._sketchElement.value) {
      this._initGraphicsLayer();
      this._initSketch();
    }
  }

  /**
   * Initialize the graphics layer
   *
   * @returns Promise when the operation has completed
   * @protected
   */
  protected _initGraphicsLayer(): void {
    const title = this._translations.sketchLayer;
    const sketchIndex = this.mapView.map.layers.findIndex(l => l.title === title);
    if (sketchIndex > -1) {
      this._sketchGraphicsLayer = this.mapView.map.layers.getItemAt(sketchIndex) as __esri.GraphicsLayer;
    } else {
      this._sketchGraphicsLayer = new this.GraphicsLayer({ title, listMode: 'hide' });
      if (title !== undefined) {
        const ml: any = {};
        ml[title] = 'sketch';
        //this._managedLayersProvider.setValue(ml);
        //console.log(`MDT: ${this._managedLayersProvider.value}`)
      }
      // TODO state
      //state.managedLayers[title] = 'sketch';
      this.mapView.map.layers.add(this._sketchGraphicsLayer);
    }

    if (this.graphics && this.graphics.length > 0) {
      this._sketchGraphicsLayer.addMany(this.graphics);
    }
  }

  /**
   * Initialize the skecth widget
   *
   * @protected
   */
  protected _initSketch(): void {
    const sketchOptions: __esri.SketchViewModelProperties | __esri.SketchProperties = {
      layer: this._sketchGraphicsLayer,
      view: this.mapView,
      defaultCreateOptions: {
        mode: 'hybrid',
      },
      defaultUpdateOptions: {
        preserveAspectRatio: false,
        enableScaling: false,
        enableRotation: false,
        tool: 'reshape',
        toggleToolOnClick: false,
      },
    };
    this._sketchWidget = new this.Sketch({
      ...sketchOptions,
      container: this._sketchElement.value,
      creationMode: 'single',
      toolbarKind: 'docked',
      visibleElements: {
        duplicateButton: false,
        selectionTools: {
          'lasso-selection': false,
          'rectangle-selection': false,
        },
        createTools: {
          circle: false,
        },
        undoRedoMenu: false,
        settingsMenu: this.drawMode === EDrawMode.SKETCH,
      },
    } as any);

    this._sketchViewModel = new this.SketchViewModel({
      ...sketchOptions,
    });

    this._sketchWidget.viewModel.polylineSymbol = this.polylineSymbol;
    this._sketchWidget.viewModel.pointSymbol = this.pointSymbol;
    this._sketchWidget.viewModel.polygonSymbol = this.polygonSymbol;

    let forceCreate = false;
    this._sketchWidget.on('create', evt => {
      if (evt.state === 'complete') {
        this.graphics = [evt.graphic];
        this.sketchGraphicsChange.emit({
          graphics: this.graphics,
          useOIDs: false,
        });

        if (this.drawMode === EDrawMode.REFINE) {
          // calling create during complete will force the cancel event
          // https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html#event-create
          forceCreate = true;
          this._sketchWidget.viewModel.create(evt.tool);
        }
      }

      if (evt.state === 'cancel' && this.drawMode === EDrawMode.REFINE && forceCreate) {
        forceCreate = !forceCreate;
        this._sketchWidget.viewModel.create(evt.tool);
      }
    });

    this._sketchWidget.on('update', evt => {
      if (!this.editGraphicsEnabled) {
        this._sketchWidget.viewModel.cancel();
        this._sketchViewModel.cancel();
      } else {
        const eventType = evt?.toolEventInfo?.type;
        if (eventType === 'reshape-stop' || eventType === 'move-stop') {
          this.graphics = evt.graphics;
          this.sketchGraphicsChange.emit({
            graphics: this.graphics,
            useOIDs: false,
          });
        }
      }
    });

    this._sketchWidget.on('delete', () => {
      this.graphics = [];
      this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: false,
      });
    });

    this._sketchWidget.on('undo', evt => {
      this.graphics = evt.graphics;
      this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: false,
      });
    });

    this._sketchWidget.on('redo', evt => {
      this.graphics = evt.graphics;
      this.sketchGraphicsChange.emit({
        graphics: this.graphics,
        useOIDs: false,
      });
    });
  }

  /**
   * Clear any stored graphics and remove all graphics from the graphics layer
   *
   * @protected
   */
  protected _clearSketch(): void {
    this._sketchWidget?.viewModel.cancel();
    this.graphics = [];
    this._sketchGraphicsLayer?.removeAll();
  }

  /**
   * Emit the undo event
   *
   * @protected
   */
  protected _undo(): void {
    this.drawUndo.emit();
  }

  /**
   * Emit the undo event
   *
   * @protected
   */
  protected _redo(): void {
    this.drawRedo.emit();
  }

  /**
   * Set the sketch widget to update mode with the current graphic
   *
   * reshape tool only supports a single graphic
   *
   * @protected
   */
  protected _updateGraphics(): void {
    setTimeout(() => {
      if (this.graphics.length === 1) {
        void this._sketchWidget.update(this.graphics, {
          tool: 'reshape',
          enableRotation: false,
          enableScaling: false,
          preserveAspectRatio: false,
          toggleToolOnClick: false,
        });
      }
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
  protected _updateGraphicsSymbols(graphics: __esri.Graphic[]): void {
    // graphics will only be of one gemetry type
    const graphic = graphics[0];
    const type = graphic?.geometry?.type;
    const symbol = type === 'point' ? this.pointSymbol : type === 'polyline' ? this.polylineSymbol : type === 'polygon' ? this.polygonSymbol : undefined;
    if (symbol) {
      graphics.forEach(g => (g.symbol = symbol));
    }
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof MapDrawTools_T9n;
  // }
}
