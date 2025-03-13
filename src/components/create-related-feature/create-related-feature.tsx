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

import type T9nStrings from './assets/t9n/messages.en.json';
import { loadModules } from '../../utils/loadModules';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './create-related-feature.css';

declare global {
  interface DeclareElements {
    'create-related-feature': CreateRelatedFeature;
  }
}

export class CreateRelatedFeature extends LitElement {


  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /**
   * boolean: Set this to true when have a custom submit button in the app.
   * This will hide the header and footer elements of the editor and user needs to execute the submit method manually.
   */
  @property() customizeSubmit?: boolean = false;

  /** When true the snapping options will be exposed */
  @property() enableSnapping = false;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** __esri.Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  @property() selectedFeature: __esri.Graphic;

  /** boolean: When true the notice message should be shown */
  @property() showGuidingMsg?: boolean = true;

  /** __esri.FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @property() table: __esri.FeatureLayer;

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
  @state() _translations = useT9n<typeof T9nStrings>({name: "create-related-feature"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * esri/widgets/Editor: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html
   * The Editor constructor
   */
  protected Editor: typeof import('esri/widgets/Editor');

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** boolean: Flag to maintain the add attachment */
  protected _addingAttachment: boolean;

  /** HTMLDivElement: The node the editor will be added to */
  protected _container: HTMLDivElement;

  /**
   * esri/widgets/Editor: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html
   * The Editor instance
   */
  protected _editor: __esri.Editor;

  /** boolean: Flag to maintain form submission using submit button */
  protected _isSubmitBtnClicked = false;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
  }

  /** Called each time the mapView prop is changed. */
  private async mapViewWatchHandler(): Promise<void> {
    await this.mapView.when(async () => {
      await this.init();
    });
  }

  /** When _editorLoading is true the container node will be hidden while starting the create workflow */
  private async _editorLoadingWatchHandler(v: boolean): Promise<void> {
    if (v) {
      this._container?.classList.add('display-none');
      await this.startCreate();
      this._container?.classList.remove('display-none');
      this._editorLoading = false;
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /** Submit the comment */
  @method()
  async submit(): Promise<void> {
    if (this._editor?.viewModel?.featureFormViewModel) {
      this._isSubmitBtnClicked = true;
      this._editor.viewModel.featureFormViewModel.submit();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the comment is submitted successfully */
  success = createEvent();

  /** Emitted on demand when the comment submission is failed */
  fail = createEvent<Error>();

  /** Emitted on demand when any action is pending or completed */
  isActionPending = createEvent<boolean>();

  /** Emitted on demand when form is ready */
  formReady = createEvent();

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
    await this.initModules();
  }

  /** Init Editor widget and starts the create workflow */
  protected async init(): Promise<void> {
    if (this.mapView) {
      await this.createEditorWidget();
    }
  }

  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async initModules(): Promise<void> {
    const [Editor, reactiveUtils] = await loadModules(['esri/widgets/Editor', 'esri/core/reactiveUtils']);
    this.Editor = Editor;
    this.reactiveUtils = reactiveUtils;
  }

  override render(): JsxNode {
    const loaderClass = this._editorLoading ? '' : 'display-none';
    return (
      <>
        {this.showGuidingMsg && (
          <calcite-notice class="notice-msg" icon="lightbulb" kind="success" open>
            <div slot="message">{this._translations.provideDetailsMsg}</div>
          </calcite-notice>
        )}
        <calcite-loader class={loaderClass} label="" scale="s" />
      </>
    );
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    await this.init();
  }

  /** StencilJS: Called every time the component is disconnected from the DOM, */
  override disconnectedCallback(): void {
    if (this._editor) {
      this._editor.destroy();
    }
  }

  /**
   * Display editor widget to create the new feature
   *
   * @protected
   */
  protected async createEditorWidget(): Promise<void> {
    if (this._editor) {
      this._editor.destroy();
    }
    this._container = document.createElement('div');
    this._container?.classList.add('display-none');

    if (!this.enableSnapping) {
      this._container.classList.add('hide-editor-toolbar');
    }

    this._editor = new this.Editor({
      view: this.mapView,
      visibleElements: {
        flow: true,
        settingsMenu: this.enableSnapping,
        sketch: false,
        snappingControls: this.enableSnapping,
      } as any,
      container: this._container,
    });
    this.el.appendChild(this._container);

    //Add handle to watch featureTemplatesViewModel ready state and then start the creation
    const handle = this.reactiveUtils.watch(
      () => this._editor.viewModel.featureTemplatesViewModel.state,
      state => {
        if (state === 'ready') {
          this._editorLoading = true;
        }
      },
    );
    this._editor.viewModel.addHandles(handle);

    // Add handle to watch if attachments are added/edited
    const attachmentHandle = this.reactiveUtils.watch(
      () => this._editor.viewModel.state,
      state => {
        if (state === 'adding-attachment' || state === 'editing-attachment') {
          this._addingAttachment = true;
          this.isActionPending.emit(true);
        } else {
          if (this._addingAttachment) {
            this.isActionPending.emit(false);
            this._addingAttachment = false;
          }
        }
      },
    );
    this._editor.viewModel.addHandles(attachmentHandle);

    //Add handle to watch featureFormViewModel ready state
    const formHandle = this.reactiveUtils.watch(
      () => this._editor.viewModel.featureFormViewModel?.state,
      state => {
        if (state === 'ready') {
          this.formReady.emit();
        }
      },
    );
    this._editor.viewModel.addHandles(formHandle);
  }

  /**
   * Start creating the feature feature form
   *
   * @protected
   */
  protected async startCreate(): Promise<void> {
    const parentLayer = this.selectedFeature.layer as __esri.FeatureLayer;
    const childTable = this.table;
    if (parentLayer?.relationships &&
      childTable?.relationships &&
      this._editor.viewModel.featureFormViewModel &&
      this.selectedFeature &&
      childTable.templates
    ) {
      const parentRelationship = parentLayer.relationships[0];
      const childRelationship = childTable.relationships.find(rel => parentLayer.layerId === rel.relatedTableId);
      const oid = Number(this.selectedFeature.getObjectId());
      if (!isNaN(oid) && childRelationship) {
        const queryResult = await parentLayer.queryFeatures({
          objectIds: [oid],
          outFields: [parentLayer.objectIdField, parentRelationship.keyField],
        });
        const parentFeature = queryResult.features[0];
        const template = childTable.templates[0];
        const attributeOverrides = this.makeAttributesForRelatedFeature(parentFeature, parentRelationship, childRelationship);
        const creationInfo = {
          attributeOverrides,
          layer: childTable,
          template,
        };
        await this._editor.startCreateFeaturesWorkflowAtFeatureCreation(creationInfo);
        //hides the header and footer elements in editor widget
        await this.hideEditorsElements();
        this._editor.viewModel.featureFormViewModel.on('submit', this.submitted.bind(this));
      }
    }
  }

  /**
   * Hides the elements of editor widget
   *
   * @protected
   */
  protected async hideEditorsElements(): Promise<void> {
    if (!this.customizeSubmit) {
      return;
    }
    await this.timeout(700);
    //hides the header and footer on the featureForm
    this.el
      .querySelector('.esri-editor')
      ?.querySelectorAll('calcite-flow-item')
      ?.forEach(flowItem => {
        const article = flowItem.shadowRoot?.querySelector('calcite-panel')?.shadowRoot?.querySelector('article');
        //hide the header
        article?.querySelector('header')?.setAttribute('style', 'display: none');
        //hide the footer
        article?.querySelector('footer')?.setAttribute('style', 'display: none');
      });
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
  protected makeAttributesForRelatedFeature(
    parentFeature: __esri.Graphic,
    parentRelationship: __esri.Relationship,
    childRelationship: __esri.Relationship
  ): any {
    const parentKeyField = parentRelationship.keyField;
    let parentKeyValue;
    if (parentFeature.attributes.hasOwnProperty(parentKeyField)) {
      parentKeyValue = parentFeature.getAttribute(parentKeyField);
    } else if (parentFeature.attributes.hasOwnProperty(parentKeyField.toLowerCase())) {
      parentKeyValue = parentFeature.getAttribute(parentKeyField.toLowerCase());
    } else if (parentFeature.attributes.hasOwnProperty(parentKeyField.toUpperCase())) {
      parentKeyValue = parentFeature.getAttribute(parentKeyField.toUpperCase());
    }
    let childKeyField = childRelationship.keyField;
    // get the field from table which name is same as childKeyField and use that field name as childKeyField
    const field = this.table.fields.find(field => field.name.toLocaleLowerCase() === childKeyField.toLocaleLowerCase());
    if (field) {
      childKeyField = field.name;
      const childAttributes = {
        [childKeyField]: parentKeyValue,
      };
      return childAttributes;
    } else {
      return undefined;
    }
  }

  /**
   * On creation of feature emit the event that the feature is created
   *
   * @param evt feature submit event
   * @protected
   */
  protected async submitted(evt: any): Promise<void> {
    //return if any attribute is invalid , focus will be shifted to the invalid attribute in feature form
    if (evt.invalid.length) {
      this._isSubmitBtnClicked = false;
      return;
    }
    //Submit only when valid attributes
    //emit success or fail based on the result
    if (evt.valid.length && this._isSubmitBtnClicked) {
      this._isSubmitBtnClicked = false;
      try {
        if (this._editor.activeWorkflow) {
          await this._editor.activeWorkflow.commit();
          //throw errors if any failures
          if (this._editor.viewModel.failures?.length) {
            this._editor.viewModel.failures.some(failure => {
              if (failure.error) {
                throw failure.error;
              }
            });
          }
        }
      } catch (e: any) {
        this.fail.emit(e);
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
  protected timeout(delay: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof T9nStrings;
  // }

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }

    if (changes.has('_editorLoading') && (this.hasUpdated || this._editorLoading !== false)) {
      this._editorLoadingWatchHandler(this._editorLoading);
    }
  }
}
