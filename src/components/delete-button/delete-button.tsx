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
import { ButtonType, EditType } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './delete-button.css';

declare global {
  interface DeclareElements {
    'delete-button': DeleteButton;
  }
}

export class DeleteButton extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** calcite-dialog: Use this prop when using the button within a parent like a dropdown that would constrain the dialog and that is not desired */
  @property() deleteDialog: any; //HTMLDeleteDialog;

  /** ButtonType (button | action): Support usage as action or button */
  @property() buttonType: ButtonType = 'button';

  /** boolean: This overrides internal enable/disable logic that is based on checks if the layer supports delete */
  @property() disabled = false;

  /** string: The icon to display in the component */
  @property() icon: string;

  /** number[]: The ids that would be deleted */
  @property() ids: number[] = [];

  /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @property() layer: __esri.FeatureLayer;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true the user will be asked to confirm the delete operation */
  @state() _confirmDelete = false;

  /** boolean: When true the user can delete the current features */
  @state() _deleteEndabled = false;

  /** boolean: When true the layer supports delete and a button will be returned */
  @state() _supportsDelete: boolean;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "delete-button"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** watch for changes in layer view and verify if it has editing enabled */
  private async idsWatchHandler(): Promise<void> {
    this._setDeleteEnabled();
  }

  /** watch for changes in layer view and verify if it has editing enabled */
  private async layerWatchHandler(): Promise<void> {
    this._setDeleteEnabled();
  }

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

  /** Emitted on demand when features have been deleted */
  editsComplete = createEvent<EditType>();

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <>
        {this.buttonType === 'button' ? (
          <calcite-button appearance="outline" disabled={!this._deleteEndabled} id="solutions-delete" kind="danger" onClick={() => this._delete()} width="full">
            {this._translations.deleteCount?.replace('{{n}}', this.ids.length.toString())}
          </calcite-button>
        ) : (
          <calcite-action appearance="solid" disabled={!this._deleteEndabled} id={this.icon} onClick={() => this._delete()} scale="s" text={this._translations.delete || ""}>
            <calcite-button appearance="transparent" iconStart={this.icon} kind="danger">
              {this._translations.delete}
            </calcite-button>
          </calcite-action>
        )}
        {this._deleteMessage()}
        <calcite-tooltip placement={'bottom'} referenceElement={this.buttonType === 'button' ? 'solutions-delete' : this.icon}>
          <span>{this._translations.delete}</span>
        </calcite-tooltip>
      </>
    );
  }

  /** StencilJS: Called once just after the component is fully loaded and the first render() occurs. */
  loaded(): void {
    this._setDeleteEnabled();
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /** Verify if the layer supports delete and that we have 1 or more ids */
  protected _setDeleteEnabled(): void {
    this._supportsDelete = this.layer?.editingEnabled && this.layer?.capabilities?.operations?.supportsDelete ? true : false;
    this._deleteEndabled = !this.disabled || (this._supportsDelete && this.ids.length > 0);
  }

  /**
   * Delete all selected records or shows an alert if the layer does not have editing enabled
   *
   * @returns a promise that will resolve when the operation is complete
   */
  protected _delete(): void {
    this._confirmDelete = true;
  }

  /**
   * Show delete confirmation message
   *
   * @returns node to confirm or deny the delete operation
   */
  protected _deleteMessage(): JsxNode {
    return this.deleteDialog ? (
      this.deleteDialog
    ) : (
      <delete-dialog
        id="solution-delete-dialog"
        ids={this.ids}
        layer={this.layer}
        locale={this.locale}
        ondeleteDialogClose={() => (this._confirmDelete = false)}
        open={this._confirmDelete}
      />
    );
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof DeleteButton_T9n;
  // }

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('ids') && (this.hasUpdated || this.ids?.length > 0)) {
      this.idsWatchHandler();
    }

    if (changes.has('layer')) {
      this.layerWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }
}
