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
import { queryFeaturesByID } from '../../utils/queryUtils';
import { getLayerOrTable } from '../../utils/mapViewUtils';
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
import { styles } from './card-manager.css';
import type { CreateFeature } from '../create-feature/create-feature';

declare global {
  interface DeclareElements {
    'card-manager': CardManager;
  }
}

export class CardManager extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listenOn<CustomEvent>(window, 'featureSelectionChange', this.featureSelectionChange);
    this.listenOn<CustomEvent>(window, 'layerSelectionChange', this.layerSelectionChange);
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: custom notice text to display */
  @property() customInfoText: string;

  /** When true the geometry of the current feature will be editable */
  @property() enableEditGeometry = false;

  /** When true the snapping options will be exposed */
  @property() enableSnapping = false;

  /** When true the component will render an optimized view for mobile devices */
  @property() isMobile: boolean;

  /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @property() layer: __esri.FeatureLayer | undefined;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table */
  @property() zoomAndScrollToSelected: boolean;

  /** A list of ids that are currently selected */
  @property() selectedFeaturesIds: number[];

  /** boolean: when true the users can have the option to create features */
  @property() enableCreateFeatures = true;

  /** boolean: When select feature from map message will shown */
  @property() selectingFeatureFromMap: boolean;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** When true a loading indicator will be shown in the current card */
  @state() _cardLoading = false;

  /** The current selected graphics */
  @state() _graphics: __esri.Graphic[];

  /** When true feature component is shown */
  @state() _showCreateFeatureComponent = false;

  /** boolean: When true show the create button */
  @state() _showSubmitBtn = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "card-manager"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** boolean: Flag to maintain if recently any feature has been created */
  protected _isFeatureCreated: boolean = false;

  /** HTMLCreateFeatureElement: Create Feature component instance */
  protected _createFeature = createRef<CreateFeature['el']>();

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

  /** Emits when create work flow started */
  createWorkFlowStarted = createEvent();

  /** Emits when back from create work flow */
  backFromCreateWorkFlow = createEvent();

  /** Emits when feature/record is submitted */
  featureOrRecordSubmitted = createEvent();

  /** Query the layer for the provided ids and store the result graphics */
  private async featureSelectionChange(evt: CustomEvent): Promise<void> {
    if (this._showCreateFeatureComponent && !this._isFeatureCreated) {
      void this._backFromCreateFeature();
    }
    const ids = evt.detail;
    this._graphics = await this._getFeaturesByIds(ids);
  }

  /** Get the layer view for the provided layer id */
  private async layerSelectionChange(evt: CustomEvent): Promise<void> {
    if (this._showCreateFeatureComponent) {
      void this._backFromCreateFeature();
    }
    const id: string = evt.detail[0];
    this.layer = await getLayerOrTable(this.mapView, id);
  }

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
    if (this.selectedFeaturesIds?.length > 0) {
      this._graphics = await this._getFeaturesByIds(this.selectedFeaturesIds);
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    const featuresClass = this._graphics?.length > 0 ? '' : 'display-none';
    const createFeatureClass = this._graphics?.length === 0 && this._showCreateFeatureComponent ? '' : 'display-none';
    const messageClass = this._graphics?.length > 0 || this._showCreateFeatureComponent ? 'display-none' : '';
    const isTable = this.layer?.isTable;
    const heading = isTable ? this._translations.createRecord : this._translations.createFeature;
    const guideMsg = this.customInfoText
      ? this.customInfoText
      : this.selectingFeatureFromMap
        ? this._translations.selectFeaturesFromMapToStart
        : this._translations.selectFeaturesToStart;
    const showCreateFeatureOrRecordBtn = this.enableCreateFeatures && this.layer?.capabilities?.operations?.supportsAdd;
    return (
      <div class="overflow-auto height-full">
        <calcite-shell class={'position-relative ' + featuresClass}>
          <div class="position-static z-index-500">
            <info-card
              enableEditGeometry={this.enableEditGeometry}
              enableSnapping={this.enableSnapping}
              graphics={this._graphics}
              highlightEnabled={false}
              isLoading={this._cardLoading}
              isMobile={this.isMobile}
              locale={this.locale}
              mapView={this.mapView}
              showCloseBtn={true}
            />
          </div>
        </calcite-shell>
        <calcite-shell class={'position-relative ' + messageClass}>
          <calcite-panel>
            <div class={'padding-1'}>
              <calcite-notice icon={this.selectingFeatureFromMap ? 'map' : 'table'} iconFlipRtl open>
                <div slot="message">{guideMsg}</div>
              </calcite-notice>
            </div>
            {!this.isMobile && showCreateFeatureOrRecordBtn && (
              <calcite-button disabled={!this.layer} onClick={() => this._createFeatureBtnClicked()} slot="footer" width="full">
                {isTable ? this._translations.createRecord : this._translations.createFeature}
              </calcite-button>
            )}
          </calcite-panel>
        </calcite-shell>

        <calcite-shell class={'position-relative ' + createFeatureClass}>
          <calcite-flow-item selected>
            <calcite-panel heading={heading}>
              <calcite-action
                class="back-button hydrated"
                icon="chevron-left"
                onClick={this._backFromCreateFeature}
                scale="s"
                slot="header-actions-start"
                text=""
              />
              {this.getEditorComponent()}
              {this._showSubmitBtn && (
                <calcite-button
                  appearance="solid"
                  class={'footer-top-button footer-button'}
                  onClick={() => this._createFeature.value && void this._createFeature.value.submit()}
                  slot="footer"
                  width="full"
                >
                  {this._translations.create}
                </calcite-button>
              )}
            </calcite-panel>
          </calcite-flow-item>
        </calcite-shell>
      </div>
    );
  }

  /**
   * Returns the editor component for adding feature
   *
   * @returns Node
   */
  protected getEditorComponent(): JsxNode {
    return (
      <div>
        {this._showCreateFeatureComponent && (
          <create-feature
            customizeSubmit
            enableSnapping={this.enableSnapping && this.enableCreateFeatures}
            locale={this.locale}
            mapView={this.mapView}
            ondrawComplete={() => {
              this._showSubmitBtn = true;
            }}
            oneditingAttachment={evt => {
              this._showSubmitBtn = !evt.detail;
            }}
            onprogressStatus={() => {
              setTimeout(() => {
                this._isFeatureCreated = false;
              }, 2000);
            }}
            onsuccess={this._featureCreated}
            ref={this._createFeature}
            selectedLayerId={this.layer?.id}
            showGuidingMsg={false}
          />
        )}
      </div>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Gets the Feature using its ids
   *
   * @param ids list of ids that are currently selected
   * @returns Promise when complete
   * @protected
   */
  protected async _getFeaturesByIds(ids: number[]): Promise<__esri.Graphic[]> {
    // only query if we have some ids...query with no ids will result in all features being returned
    const featureSet = ids.length > 0 && this.layer ?
      await queryFeaturesByID(ids, this.layer, [], true, this.mapView.spatialReference) : [];
    // https://github.com/Esri/solutions-components/issues/365
    return featureSet.sort((a, b) => ids.indexOf(Number(a.getObjectId())) - ids.indexOf(Number(b.getObjectId())));
  }

  /**
   * Displays the feature creation functionality and changes the layout
   *
   * @protected
   */
  protected _createFeatureBtnClicked(): void {
    this._showCreateFeatureComponent = true;
    this.createWorkFlowStarted.emit();
  }

  /**
   * Closes the Create feature component
   *
   * @protected
   */
  protected async _backFromCreateFeature(): Promise<void> {
    if (this._createFeature.value) {
      this._showCreateFeatureComponent = false;
      this.backFromCreateWorkFlow.emit();
    }
    this._showSubmitBtn = false;
  }

  /**
   * On Submitting the form show the creator feature again
   *
   * @protected
   */
  protected _featureCreated(): void {
    this._showCreateFeatureComponent = false;
    this._showSubmitBtn = false;
    this._isFeatureCreated = true;
    this.featureOrRecordSubmitted.emit();
    setTimeout(() => {
      this._showCreateFeatureComponent = true;
    }, 50);
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof CardManager_T9n;
  // }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }
}
