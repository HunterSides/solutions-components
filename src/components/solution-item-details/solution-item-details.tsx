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

import _state from '../../utils/solution-store';
import type T9nStrings from './assets/t9n/messages.en.json';
import { IItemGeneralized } from '@esri/solution-common';
import { IItemTemplateEdit } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  h,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-item-details.scss';

declare global {
  interface DeclareElements {
    'solution-item-details': SolutionItemDetails;
  }
}

export class SolutionItemDetails extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this.listen('calciteInputInput', this.inputReceivedHandler);
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** A template's itemId. */
  @property({ reflect: true }) itemId = '';

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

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

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  load(): void {
    //return this._getTranslations();
  }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    this.itemEdit = _state.getItemInfo(this.itemId);
    if (this.itemEdit) {
      this.itemDetails = this.itemEdit.item;
      this.itemType = this.itemDetails.type;
    }
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <div class="parent-container">
        <div class="inputBottomSeparation">
          <calcite-input
            id="item-title"
            value={this.itemDetails.title}
          />
        </div>

        <div class="inputBottomSeparation">
          <input
            accept=".jpg,.gif,.png,image/jpg,image/gif,image/png"
            class="display-none"
            onChange={event => this._updateThumbnail(event)}
            ref={this.browseForThumbnail}
            type="file"
          />

          <button
            class="font-size--3 btn-link inline-block trailer-quarter"
            onClick={() => this._getThumbnail()}
          >
            <svg
              class="icon-inline icon-inline--on-left"
              height="16"
              viewBox="0 0 16 16"
              width="16"
            >
              <path d="M14.792 2.666l-1.414-1.413a.965.965 0 0 0-1.385-.03l-1.444 1.444-8.763 8.72L.03 15.481a.371.371 0 0 0 .488.488l4.096-1.756 8.763-8.72-.001-.001.002.002 1.443-1.444a.965.965 0 0 0-.03-1.385zM1.569 14.431l.554-1.293.74.739zm2.338-.924l-1.414-1.414 7.963-7.92 1.414 1.415zm8.67-8.626l-1.413-1.414 1.29-1.29a.306.306 0 0 1 .433 0l.981.98a.306.306 0 0 1 0 .433z" />
            </svg>
            {this._translations.editThumbnail}
          </button>

          <div class="flex">
            <div
              class="img-container"
              ref={this.thumbnailContainer}
            >
              <img
                class="scale-down"
                height="133"
                id="item-thumbnail"
                ref={this.thumbnail}
                width="200"
              />
            </div>
            <div class="snippet-count-container">
              <calcite-input
                id="item-snippet"
                maxLength={250}
                type="textarea"
                value={this.itemDetails.snippet}
              />
              <label
                class="font-size--3"
                id="item-snippet-count"
                ref={this.itemSnippetCount}
              />
            </div>
          </div>
        </div>

        <calcite-label>
          {this._translations.description}
          <label id="item-description-label">
            <calcite-input
              id="item-description"
              type="textarea"
              value={this.itemDetails.description}
            />
          </label>
        </calcite-label>

        <calcite-label>
          {this._translations.tags}
          <label id="item-tags-label">
            <calcite-input
              id="item-tags"
              value={(this.itemDetails.tags && Array.isArray(this.itemDetails.tags) ?
                this.itemDetails.tags : [this.itemDetails.tags]).join(',')}
            />
          </label>
        </calcite-label>

        {this.itemType !== 'Group' ? (
          <calcite-label>
            {this._translations.credits}
            <label id="item-credits-label">
              <calcite-input
                id="item-credits"
                value={this.itemDetails.accessInformation}
              />
            </label>
          </calcite-label>
        ) : null}

        {this.itemType !== 'Group' ? (
          <calcite-label>
            <label id="item-terms-label">
              {this._translations.termsOfUse}
              <calcite-input
                id="item-terms"
                type="textarea"
                value={this.itemDetails.licenseInfo}
              />
            </label>
          </calcite-label>
        ) : null}
      </div>
    );
  }

  override updated(): void {
    this._loadThumb();
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** Handle to the element for browsing for a file. */
  protected browseForThumbnail = createRef<HTMLInputElement>();

  @state() itemDetails: IItemGeneralized = {
    accessInformation: '',
    description: '',
    licenseInfo: '',
    snippet: '',
    tags: [],
    title: '',
  } as any;

  @state() protected itemEdit: IItemTemplateEdit | undefined;

  protected itemType: string;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-item-details"});

  /** Handle to the snippet character-count feedback. */
  protected itemSnippetCount = createRef<HTMLLabelElement>();

  /** Handle to the thumbnail image display. */
  @state() protected thumbnail = createRef<HTMLImageElement>();

  /** Handle to the thumbnail image container. */
  @state() protected thumbnailContainer = createRef<HTMLDivElement>();

  /** Updates the component's value with changes to the input fields. */

  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------

  private inputReceivedHandler(event: any): void {
    switch (event.target.id) {
      case 'item-title':
        this.itemDetails.title = event.target.value;
        this._updateStore();
        break;
      case 'item-snippet':
        if (event.target.value.length > 250) {
          event.target.value = event.target.value.substring(0, 250);
        }
        this.itemDetails.snippet = event.target.value;
        this._updateLengthLabel(this.itemDetails.snippet || "");
        this._updateStore();
        break;
      case 'item-description':
        this.itemDetails.description = event.target.value;
        this._updateStore();
        break;
      case 'item-tags':
        this.itemDetails.tags = event.target.value;
        this._updateStore();
        break;
      case 'item-credits':
        this.itemDetails.accessInformation = event.target.value;
        this._updateStore();
        break;
      case 'item-terms':
        this.itemDetails.licenseInfo = event.target.value;
        this._updateStore();
        break;
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------

  /** Opens image file browse dialog. */
  protected _getThumbnail(): void {
    this.browseForThumbnail.value && this.browseForThumbnail.value.click();
  }

  /** Load the templates thumbnail */
  protected _loadThumb(): void {
    if (this.thumbnail.value && this.itemEdit?.thumbnail) {
      // Show the thumbnail
      this.thumbnail.value.src = URL.createObjectURL(this.itemEdit.thumbnail);
      this.thumbnailContainer.value && this.thumbnailContainer.value.classList.remove('empty-box');
      this.thumbnail.value.classList.remove('display-none');
    } else {
      // Replace the thumbnail with an empty box
      this.thumbnailContainer.value && this.thumbnailContainer.value.classList.add('empty-box');
      this.thumbnail.value && this.thumbnail.value.classList.add('display-none');
    }
  }

  /**
   * Updates the length label to reflect the current number of characters
   * relative to the max number of characters supported.
   *
   * @param phrase the current phrase from the control
   */
  protected _updateLengthLabel(phrase: string): void {
    if (this.itemSnippetCount.value) {
      const pattern = (this._translations.snippetCountPattern || "");
      this.itemSnippetCount.value.innerText = pattern.replace('{{n}}', phrase.length.toString());
    }
  }

  /** Add or remove the value from the store */
  protected _updateStore(): void {
    this.itemEdit = _state.getItemInfo(this.itemId);
    if (this.itemEdit) {
      this.itemEdit.item = this.itemDetails;
      _state.setItemInfo(this.itemEdit);
    }
  }

  /**
   * Gets and displays image result from browse and updates the item in the store.
   *
   * @param event The input controls event that contains the new file
   * @param updateStore boolean that controls if the new value is written to the store
   *  should be false on the initial load but true the rest of the time
   */
  protected _updateThumbnail(event: any): void {
    const files = event.target.files;
    if (files && files[0]) {
      if (this.thumbnail.value) {
        // Update UI
        this.thumbnail.value.src = URL.createObjectURL(files[0]);

        // Update info in store
        this.itemEdit = _state.getItemInfo(this.itemId);
        if (this.itemEdit) {
          this.itemEdit.thumbnail = files[0];
          _state.replaceItemThumbnail(this.itemEdit);
        }
      }
    }
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionItemDetails_T9n;
  // }
}
