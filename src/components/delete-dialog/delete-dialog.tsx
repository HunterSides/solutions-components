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
import { EditType } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  h,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './delete-dialog.css';

declare global {
  interface DeclareElements {
    'delete-dialog': DeleteDialog;
  }
}

export class DeleteDialog extends LitElement {

  static override styles = styles;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** number[]: The ids that would be deleted */
  @property() ids: number[] = [];

  /** esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html */
  @property() layer: __esri.FeatureLayer;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** boolean: When true the delete dialog will be displayed */
  @property() open = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true a loading indicator will be shown in the delete button */
  @state() _isDeleting = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "delete-dialog"});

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

  /** Emitted on demand when features have been deleted */
  deleteDialogClose = createEvent();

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
    const confirmMessage = this.ids.length === 1 ? this._translations?.confirmSingle : this._translations?.confirmMultiple;

    return (
      <calcite-dialog
        heading={this._translations?.deleteFeature}
        kind="danger"
        modal={true}
        oncalciteDialogClose={() => this._close()}
        open={this.open}
        width="s"
      >
        <div>{confirmMessage}</div>
        <calcite-button
          appearance="outline"
          kind="danger"
          onClick={() => this._close()}
          slot="footer-end"
          width="full"
        >
          {this._translations?.cancel}
        </calcite-button>
        <calcite-button
          kind="danger"
          loading={this._isDeleting}
          onClick={() => void this._deleteFeatures()}
          slot="footer-end"
          width="full"
        >
          {this._translations?.delete}
        </calcite-button>
      </calcite-dialog>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /** Delete the currently selected features */
  protected async _deleteFeatures(): Promise<void> {
    this._isDeleting = true;
    const deleteFeatures = this.ids.map(objectId => {
      return { objectId };
    });
    await this.layer.applyEdits({
      deleteFeatures,
    });
    this._isDeleting = false;
    this._close();
    this.editsComplete.emit('delete');
  }

  /** Set the alertOpen member to false when the alert is closed */
  protected _close(): void {
    this.open = false;
    this.deleteDialogClose.emit();
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof DeleteDialog_T9n;
  // }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }
}
