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
import { PopupUtils } from '../../utils/popupUtils';
import { IPopupUtils } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './info-card.css';

declare global {
  interface DeclareElements {
    'info-card': InfoCard;
  }
}

export class InfoCard extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listenOn(window, 'closeEdit', this.closeEdit);
    this.listenOn(window, 'layerSelectionChange', this.layerSelectionChange);
    this.listenOn<CustomEvent>(window, 'refreshGraphics', this.refreshGraphics);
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

  /** esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html */
  @property() graphics: __esri.Graphic[];

  /** boolean: when true a loading indicator will be shown */
  @property() isLoading = false;

  /** When true the component will render an optimized view for mobile devices */
  @property() isMobile: boolean;

  /** esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** boolean: If true will show edit button */
  @property() allowEditing?: boolean = true;

  /** boolean: If true will highlights the features on map using Features Widget */
  @property() highlightEnabled?: boolean = true;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** boolean: If true will show the pagination for multiple features */
  @property() paginationEnabled?: boolean = true;

  /** string: Set the position of the feature info */
  @property() position? = 'absolute';

  /** boolean: If true show close button on the feature info */
  @property() showCloseBtn?: boolean = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true a alert will be shown to indicate a problem or confirm the current action */
  @state() _alertOpen = false;

  /**
   * string: Current index of total string
   * This value is not displayed but will force a render if it changes
   */
  @state() _count = '';

  /** When true the add record modal will be displayed */
  @state() _editRecordOpen = false;

  /**
   * When isMobile is true we will handle the display of the title so
   * we can display beside a custom back button
   */
  @state() _mobileTitle = '';

  /** When true the features list view will be displayed */
  @state() _showListView = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({ name: "info-card" });

  /** boolean: When true user has been navigated to related feature */
  @state() _navigatedToRelatedFeature: boolean;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * esri/widgets/Feature: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Feature.html
   * used for module import
   */
  protected Features: typeof import('esri/widgets/Features');

  /** boolean: When false alerts will be shown to indicate that the layer must have editing enabled for edit actions */
  protected _editEnabled: boolean;

  /**
   * esri/widgets/Feature: https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Feature.html
   * used for widget instance
   */
  protected _features: __esri.Features;

  /** esri/widgets/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  protected _layer: __esri.FeatureLayer;

  /** IPopupUtils: When false alerts will be shown to indicate that the layer must have editing enabled for edit actions */
  protected _popupUtils: IPopupUtils;

  /** string: unique id for the features node */
  protected _featuresNodeId: string = 'features-node' + new Date().getMilliseconds().toString();

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** __esri.Graphic: Related feature selected from the features widget */
  protected _relatedFeature: __esri.Graphic | undefined;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Watch for changes to the graphic and update the feature widget */
  private async graphicsWatchHandler(): Promise<void> {
    // if user has been navigated to related record and graphics is changed then close the feature widget and then set graphics to avoid blank popup issue
    // https://github.com/Esri/solutions-components/issues/1113
    if (this._navigatedToRelatedFeature && this._features) {
      this._features.clear();
      this._features.close();
      this._count = '';
      this._navigatedToRelatedFeature = false;
    }
    await this.setGraphics();
  }

  /**
   * Watch for changes to the isMobile prop then init the Features widget
   * We need to know if the title should be displayed by the widget (non mobile)
   * or by us (mobile)
   */
  private async isMobileWatchHandler(): Promise<void> {
    await this._initFeaturesWidget();
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
    if (this._features) {
      const graphics = [...this.graphics];
      this.graphics = [];
      this.graphics = graphics;
    }
  }

  /** Watch for changes to the mapView and re-init the Feature widget */
  private async mapViewWatchHandler(): Promise<void> {
    return await this._initFeaturesWidget();
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Get the current selected feature from the Features widget
   *
   * @returns Promise resolving with the current feature
   */
  @method()
  async getSelectedFeature(): Promise<any> {
    return this._features.selectedFeature;
  }

  /**
   * Refresh the feature info
   *
   * @returns Promise when complete
   */
  @method()
  async refresh(): Promise<any> {
    await this.setGraphics();
  }

  /** Go to the previous feature in the features widget */
  @method()
  async back(): Promise<void> {
    this._features.previous();
    this._count = this._getCount();
  }

  /** Go to the next feature in the features widget */
  @method()
  async next(): Promise<void> {
    this._features.next();
    this._count = this._getCount();
  }

  /** Toggle the visibility of the features list view */
  @method()
  async toggleListView(): Promise<void> {
    this._showListView = !this._showListView;
    const i = this._features.selectedFeatureIndex;
    this._features.open({
      features: this.graphics,
      featureMenuOpen: this._showListView,
    });
    this._features.selectedFeatureIndex = i;
  }

  /** update the current graphics to the features widget */
  @method()
  async updateCurrentGraphic(selectedGraphic: __esri.Graphic): Promise<void> {
    if (this._features.selectedFeatureWidget) {
      console.log(selectedGraphic);
      // TODO
      //this._features.selectedFeatureWidget.graphic = selectedGraphic;
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the popup is closed */
  popupClosed = createEvent();

  /** Emitted on demand when close button is clicked */
  clearSelection = createEvent();

  /** Emitted on demand when the selected index changes */
  selectionChanged = createEvent<{ selectedFeature: __esri.Graphic[]; selectedFeatureIndex: number }>();

  /**
   * Respond to and close the edit record display
   *
   * @returns a promise when the operation has completed
   */
  private async closeEdit(): Promise<void> {
    this._editRecordOpen = false;
  }

  /** Reset key properties when the layer selection changes */
  private async layerSelectionChange(): Promise<void> {
    this._showListView = false;
    if (this._features?.viewModel) {
      (this._features.viewModel as any).featureMenuOpen = false;
      this._features.close();
    }
  }

  /** Refresh the info-card graphics */
  private async refreshGraphics(evt: CustomEvent): Promise<void> {
    // if if user is not navigated to related feature then only update the graphics otherwise the related feature will shown instead of selected feature
    if (!this._navigatedToRelatedFeature) {
      this.graphics = [...evt.detail];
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
    this._popupUtils = new PopupUtils();
  }

  /**
   * StencilJS: Called once just after the component is fully loaded and the first render() occurs.
   *
   * @returns Promise when complete
   */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    if (this.graphics?.length > 0) {
      await this.setGraphics();
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    const loadingClass = this.isLoading ? '' : 'display-none';
    const featureNodeClass = this.isLoading || this._editRecordOpen ? 'visibility-hidden' : 'position-absolute';
    const editClass = !this.isLoading && this._editRecordOpen ? 'position-absolute' : 'display-none';
    const editButtonClass = (!this.isLoading && this._editRecordOpen) || this._showListView ? 'display-none' : '';
    const nextBackDisabled = this._features?.features?.length < 2 || this._navigatedToRelatedFeature;
    const nextBackClass = this.isMobile ? 'display-none' : '';
    const id = Number(this._features?.selectedFeature?.getObjectId());
    const ids = isNaN(id) ? [] : [id];
    const deleteEnabled = this._layer?.editingEnabled && this._layer?.capabilities?.operations?.supportsDelete;
    // if user has navigated to the related feature then pass the related feature to the graphics
    const graphics = this._relatedFeature ? [this._relatedFeature] : this.graphics;
    const selectedFeatureIndex = this._navigatedToRelatedFeature ? 0 : this._features?.selectedFeatureIndex;
    return (
      <calcite-shell
        class="z-index-1"
        style={{ position: this.position }}
      >
        {this._getHeader()}
        <calcite-loader
          class={loadingClass}
          label={this._translations.fetchingData || ""}
        />
        <div
          class={'esri-widget feature-node ' + featureNodeClass}
          id={this._featuresNodeId}
        />
        <div
          class={`${editButtonClass} width-100`}
          slot="footer"
        >
          {this.allowEditing && (
            <div class="display-flex top-border padding-1-2">
              <calcite-button
                appearance="solid"
                id="solutions-edit"
                onClick={() => this._openEditRecord()}
                width="full"
              >
                {this._translations.edit}
              </calcite-button>
              {this.isMobile && deleteEnabled ? (
                <delete-button
                  class="padding-inline-start-1 width-100"
                  id="solutions-delete"
                  ids={ids}
                  layer={this._layer}
                  locale={this.locale}
                  oneditsComplete={() => this._closePopup()}
                />
              ) : undefined}
              <calcite-tooltip placement="bottom" referenceElement="solutions-edit">
                <span>{this._translations.edit}</span>
              </calcite-tooltip>
              {this.isMobile && deleteEnabled ? (
                <calcite-tooltip placement="bottom" referenceElement="solutions-delete">
                  <span>{this._translations.delete}</span>
                </calcite-tooltip>
              ) : undefined}
            </div>
          )}
          {this.paginationEnabled && !nextBackDisabled && (
            <div class={`display-flex padding-1-2 button-container top-border ${nextBackClass}`}>
              <div>
                <calcite-button
                  appearance="transparent"
                  disabled={nextBackDisabled}
                  iconFlipRtl="both"
                  iconStart="chevron-left"
                  id="solutions-back"
                  onClick={() => this._back()}
                  width="full"
                />
                <calcite-tooltip
                  placement="top"
                  referenceElement="solutions-back"
                >
                  <span>{this._translations.back}</span>
                </calcite-tooltip>
              </div>
              <calcite-action
                class="pagination-action"
                iconFlipRtl
                onClick={() => this._toggleListView()}
                scale="s"
                text=""
                textEnabled={true}
              >
                <span class="pagination-count">{this._count}</span>
              </calcite-action>
              <div>
                <calcite-button
                  appearance="transparent"
                  disabled={nextBackDisabled}
                  iconFlipRtl="both"
                  iconStart="chevron-right"
                  id="solutions-next"
                  onClick={() => this._next()}
                  width="full"
                />
                <calcite-tooltip placement="top" referenceElement="solutions-next">
                  <span>{this._translations.next}</span>
                </calcite-tooltip>
              </div>
            </div>
          )}
        </div>
        <edit-card
          class={editClass}
          enableEditGeometry={this.enableEditGeometry}
          enableSnapping={this.enableSnapping}
          graphicIndex={selectedFeatureIndex}
          graphics={graphics}
          locale={this.locale}
          mapView={this.mapView}
          open={this._editRecordOpen}
        />
        <calcite-alert icon={'layer-broken'} kind={'warning'} label="" oncalciteAlertClose={() => this._alertClosed()} open={this._alertOpen} placement="top">
          <div slot="title">{this._translations.editDisabled}</div>
          <div slot="message">{this._translations.enableEditing}</div>
        </calcite-alert>
      </calcite-shell>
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
    const [Features, reactiveUtils] = await loadModules(['esri/widgets/Features', 'esri/core/reactiveUtils']);
    this.Features = Features;
    this.reactiveUtils = reactiveUtils;
  }

  /**
   * Initializes the features widget if not created and updates the feature widget and other required states
   *
   * @protected
   */
  protected async setGraphics(): Promise<void> {
    if (!this._features) {
      await this._initFeaturesWidget();
    }
    if (this.graphics.length > 0) {
      this._layer = this.graphics[0]?.layer as __esri.FeatureLayer;
      this._editEnabled = this._layer.editingEnabled && this._layer.capabilities?.operations.supportsUpdate ? true : false;
      this._mobileTitle = await this._popupUtils.getPopupTitle(this.graphics[0], this.mapView.map);
      this._features.open({
        features: this.graphics,
      });
    } else {
      this._features?.clear();
      this._features?.close();
    }
    this._count = this._getCount();
  }

  /**
   * Init the Feature widget so we can display the popup content
   *
   * @returns a promise when the operation has completed
   * @protected
   */
  protected async _initFeaturesWidget(): Promise<void> {
    return this.isMobile !== undefined
      ? await this.mapView?.when(() => {
        if (!this._features) {
          this._features = new this.Features({
            view: this.mapView,
            container: this._featuresNodeId,
            visibleElements: {
              actionBar: false,
              closeButton: this.showCloseBtn,
              featureMenuHeading: false,
              heading: !this.isMobile,
            },
          });
          // TODO has to be a better way to avoid truthy/falsey to explicit
          this._features.viewModel.highlightEnabled = this.highlightEnabled ? true : false;
          this.reactiveUtils.watch(
            () => (this._features.viewModel as any).featureMenuOpen,
            isOpen => {
              this._count = this._getCount();
              if (!isOpen) {
                this._showListView = isOpen;
              }
            },
          );
          this.reactiveUtils.watch(
            () => this._features.selectedFeatureIndex,
            i => {
              if (i > -1) {
                if (this._features.selectedFeature) {
                  this.selectionChanged.emit({
                    selectedFeature: [this._features.selectedFeature],
                    selectedFeatureIndex: this._features.selectedFeatureIndex
                  });
                }
              }
            },
          );

          this.reactiveUtils.watch(
            () => (this._features as any).selectedDrillInFeature,
            f => {
              if (f) {
                this._relatedFeature = f;
                this._navigatedToRelatedFeature = true;
              } else {
                this._relatedFeature = undefined;
                this._navigatedToRelatedFeature = false;
              }
            },
          );

          // get the info card node element and emit clear selection while clicking the close button
          const infoCard = this.el.querySelector('#' + this._featuresNodeId);
          this.listenOn(infoCard, 'calciteFlowItemClose', () => {
            this.clearSelection.emit();
          });
        } else {
          this._features.view = this.mapView;
          this._features.visibleElements.actionBar = false;
          this._features.visibleElements.closeButton = this.showCloseBtn ? true : false;
          this._features.visibleElements.heading = !this.isMobile;
        }
      })
      : Promise.resolve();
  }

  /**
   * Get the mobile header
   *
   * @returns the header node to display when in mobile mode
   * @protected
   */
  protected _getHeader(): JsxNode {
    return this.isMobile && !this._editRecordOpen ? (
      <calcite-panel
        class="border-width-0"
        slot="header"
      >
        <calcite-action
          class="end-border"
          icon={'chevron-left'}
          iconFlipRtl={true}
          onClick={() => this._closePopup()}
          scale="s"
          slot="header-actions-start"
          text=""
        />
        <span
          class="font-bold"
          slot="header-content"
        >
          {this._mobileTitle}
        </span>
      </calcite-panel>
    ) : undefined;
  }

  /** Close the popup and emit the selected features */
  protected _closePopup(): void {
    this.popupClosed.emit();
  }

  /** Set the alertOpen member to false when the alert is closed */
  protected _alertClosed(): void {
    this._alertOpen = false;
  }

  /** Open the edit record */
  protected _openEditRecord(): void {
    if (this._editEnabled) {
      this._editRecordOpen = true;
    } else {
      this._alertOpen = true;
    }
  }

  /** Go to the previous feature in the features widget */
  protected _back(): void {
    this._features.previous();
    this._count = this._getCount();
  }

  /** Go to the next feature in the features widget */
  protected _next(): void {
    this._features.next();
    this._count = this._getCount();
  }

  /**
   * Get the current index of total string
   *
   * @returns the index of total string
   */
  protected _getCount(): string {
    const index = (this._features?.viewModel.selectedFeatureIndex + 1).toString();
    const total = this._features?.features?.length.toString();
    return this._translations.indexOfTotal?.replace('{{index}}', index).replace('{{total}}', total) || "";
  }

  /** Toggle the visibility of the features list view */
  protected _toggleListView(): void {
    this._showListView = !this._showListView;
    const i = this._features.selectedFeatureIndex;
    this._features.open({
      features: this.graphics,
      featureMenuOpen: this._showListView,
    });
    this._features.selectedFeatureIndex = i;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof InfoCard_T9n;
  // }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('graphics')) {
      this.graphicsWatchHandler();
    }

    if (changes.has('isMobile')) {
      this.isMobileWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapView')) {
      this.mapViewWatchHandler();
    }
  }
}
