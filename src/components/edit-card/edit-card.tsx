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

import { loadModules } from '../../utils/loadModules';
import T9nStrings from './assets/t9n/messages.en.json';
import { getAllFeatureLayers } from '../../utils/mapViewUtils';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  h,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './edit-card.css';

declare global {
  interface DeclareElements {
    'edit-card': EditCard;
  }
}

export class EditCard extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listenOn(window, 'featureSelectionChange', this.featureSelectionChange);
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** When true the geometry of the current feature will be editable */
  @property() enableEditGeometry = false;

  /** When true the snapping options will be exposed */
  @property() enableSnapping = false;

  /** The index of the current graphic */
  @property() graphicIndex = 0;

  /** esri/Graphic[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  @property() graphics: __esri.Graphic[];

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** When true the component is displayed */
  @property() open = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true a loading indicator will be shown while the editor loads */
  @state() _editorLoading = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({ name: "edit-card" });

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _activeWorkflowHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _addRelatedRecordHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _attachmentHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _editHandle: __esri.WatchHandle;

  /** esri/core/Accessor: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-Accessor.html#WatchHandle */
  protected _layerEditHandle: __esri.WatchHandle;

  /**
   * esri/widgets/Editor: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html
   * The Editor constructor
   */
  protected Editor: typeof import('esri/widgets/Editor');

  /**
   * esri/widgets/Editor: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html
   * The Editor instance
   */
  protected _editor: __esri.Editor;

  /**
   * esri/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html
   * OR
   * esri/layers/support/SubtypeSublayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-SubtypeSublayer.html
   */
  protected _layer: __esri.FeatureLayer | __esri.SubtypeSublayer;

  /** HTMLDivElement: https://developer.mozilla.org/en-US/docs/Web/API/HTMLDivElement */
  protected _editContainer = createRef<HTMLDivElement>();

  /**
   * any[]: Collection of edit controls created in "MULTI" edit mode
   * These can be calcite-input-text, calcite-input-number, calcite-input-date-picker, calcite-input-time-picker, or calcite-combobox
   */
  protected _editControlElements: any[];

  /** boolean: When true edit controls will be disabled */
  protected _editingDisabled: boolean;

  /**
   * boolean: When true the Editor widget should be closed
   * Without this logic we are taken to the Editors "Select" workflow step
   */
  protected _shouldClose = false;

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Watch for changes to the graphics and update the feature widget */
  private async graphicsWatchHandler(): Promise<void> {
    if (this.graphics.length === 0 && this.open) {
      await this._closeEdit(true);
    }
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  // TODO doc
  private async openWatchHandler(v: boolean): Promise<void> {
    if (v && this.graphics?.length > 0 && this.graphicIndex > -1) {
      this._editorLoading = true;
      await this._initEditorWidget();
      if (this.graphicIndex > -1 && this.graphics.length > 0 && this.open && !this._shouldClose) {
        await this._startUpdate();
      }
      this._editorLoading = false;
    }
    if (!v) {
      await this._closeEdit(true);
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the Editor widget should be closed */
  closeEdit = createEvent();

  /** Emit the Editor when it is initialized */
  editorInitialized = createEvent<__esri.Editor>();

  /** Emitted on demand when edits are completed on current edit layer */
  editsComplete = createEvent();

  /**
   * Emitted on demand when the editor is closed to handle
   * things like attachment updates that don't fire the standard edit update event when complete
   */
  refreshGraphics = createEvent<__esri.Graphic[]>();

  // TODO doc
  private async featureSelectionChange(): Promise<void> {
    if (this.open) {
      await this._closeEdit(false);
    }
  }

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    await this._initModules();
    //await this._getTranslations();
  }

  /**
   * Special handeling when used with layer-table.
   * This allows us to only fetch graphics when the modal is opened rather than with every render of the layer-table.
   *
   * @returns Promise when complete
   */
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('graphics')) {
      this.graphicsWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('open') && (this.hasUpdated || this.open !== false)) {
      this.openWatchHandler(this.open);
    }

    if (this.graphics?.length > 0 && this.graphics[0]?.layer) {
      this._layer = this.graphics[0].layer as __esri.FeatureLayer | __esri.SubtypeSublayer;
      if (this._layerEditHandle) {
        this._layerEditHandle.remove();
      }

      // #896 Editing on sybtype group layer is failing in Manager
      const layer = this._layer.type === 'subtype-sublayer' ? this._layer.parent : this._layer;

      this._layerEditHandle = (layer as any).on('edits', () => {
        // added timeout to update the editor state
        setTimeout(() => {
          this.editsComplete.emit();
        }, 50);
      });
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    // This is a temp workaround hopefully...this._editingDisabled should reflect the current state but does not
    // when you use MULTI edit mode...is fine in SINGLE
    const editDisabled = this.graphics?.length > 0 && this.graphics[0] ? !(this.graphics[0].layer as __esri.FeatureLayer).editingEnabled : true;
    const tableNodeClass = this._editorLoading ? 'display-none' : 'position-absolute';
    const loadingClass = this._editorLoading ? '' : 'display-none';
    return (
      <div class="position-absolute">
        {editDisabled ? (
          <calcite-notice kind="warning" open={true} slot="content-top" width="full">
            <div slot="message">{this._translations.enableEditing}</div>
          </calcite-notice>
        ) : undefined}
        <div class="position-absolute">
          <div class={tableNodeClass} id="feature-form" ref={this._editContainer} />
          <calcite-loader class={loadingClass} label="" scale="s" />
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
   */
  protected async _initModules(): Promise<void> {
    const [Editor, reactiveUtils] = await loadModules(['esri/widgets/Editor', 'esri/core/reactiveUtils']);
    this.Editor = Editor;
    this.reactiveUtils = reactiveUtils;
  }

  /** Init the Editor widget so we can display the popup content */
  protected async _initEditorWidget(): Promise<void> {
    if (this.mapView && this.graphics && this.graphics.length > 0 && this.graphics[0]) {
      if (this._editor) {
        this._editor.destroy();
      }
      const container = document.createElement('div');
      const layers = await getAllFeatureLayers(this.mapView);
      const showSnappingTools = this.enableSnapping && this.enableEditGeometry;
      const layerInfos = layers.map(layer => {
        return {
          layer,
          geometryUpdatesEnabled: this.enableEditGeometry,
        } as any;
      });
      this._editor = new this.Editor({
        view: this.mapView,
        layerInfos,
        visibleElements: {
          flow: true,
          settingsMenu: showSnappingTools,
          sketch: false,
          snappingControls: showSnappingTools,
        } as any,
        container,
      });

      if (this._attachmentHandle && this._activeWorkflowHandle) {
        this._attachmentHandle.remove();
        this._activeWorkflowHandle.remove();
      }

      this._attachmentHandle = this.reactiveUtils.when(
        () => this._editor.viewModel.state === 'adding-attachment' || this._editor.viewModel.state === 'editing-attachment' || this._editor.viewModel.state === 'creating-features',
        () => {
          this._shouldClose = false;
        },
      );

      this._activeWorkflowHandle = this.reactiveUtils.watch(
        () => (this._editor.viewModel.activeWorkflow as any)?.activeWorkflow,
        activeWorkflow => {
          if (activeWorkflow?.type === 'update-table-record' || activeWorkflow?.type === 'create-features') {
            this._shouldClose = false;
          }

          // Handle back click and when feature is de-selected from the table
          // this ensures that we are not shown the Editors "Select" workflow step
          if ((!activeWorkflow?.type && !activeWorkflow?.hasPendingEdits && !this._editor.activeWorkflow) || !this._editor?.activeWorkflow?.started) {
            this.open = false;
          }
        },
      );

      if (!this.enableSnapping) {
        container.classList.add('hide-editor-toolbar');
      }

      if (this._editContainer.value) {
        // had issues with destroy before adding like this
        this._editContainer.value.appendChild(container);
      }

      this.editorInitialized.emit(this._editor);
    }
  }

  /** Close the edit widget */
  protected async _closeEdit(destroyOnClose: boolean): Promise<void> {
    this._shouldClose = true;
    if (destroyOnClose && this._editor?.activeWorkflow) {
      if ((this._editor.activeWorkflow as any)?.activeWorkflow?.hasPendingEdits) {
        await this._editor.activeWorkflow.reset();
        await this._editor.cancelWorkflow();
      }
      this._editor.destroy();
    } else {
      if (this.graphicIndex > -1 && this.graphics?.length > 0) {
        this.refreshGraphics.emit(this.graphics);
      }
    }
    // While closing edit card clear the grid from map if enabled from snapping tools
    if (this.enableSnapping) {
      (this.mapView.ui.view as any).grid = null;
    }
    this._shouldClose = false;
    this.closeEdit.emit();
  }

  /** Start the update workflow for the editor widget */
  protected async _startUpdate(): Promise<void> {
    await this._editor.startUpdateWorkflowAtFeatureEdit(this.graphics[this.graphicIndex]);
    this._shouldClose = true;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof EditCard_T9n;
  // }
}
