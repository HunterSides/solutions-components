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
import { IItemShare, IItemTemplateEdit } from '../../utils/interfaces';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  h,
  method,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-item-sharing.scss';

declare global {
  interface DeclareElements {
    'solution-item-sharing': SolutionItemSharing;
  }
}

export class SolutionItemSharing extends LitElement {

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('groupId') && (this.hasUpdated || this.groupId !== '')) {
      this.itemIdWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** A template's groupId. */
  @property({ reflect: true }) groupId = '';

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  private itemIdWatchHandler(): void {
    const itemEdit = _state.getItemInfo(this.groupId);
    this.sharing = itemEdit?.groupDetails || [];
  }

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

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <div class="container-border">
        <calcite-label>
          {this._translations.groupInfo}
        </calcite-label>
        {this._renderItems(this.sharing)}
      </div>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-item-sharing"});

  /** Contains the public sharing for this component. */
  @state() sharing: IItemShare[] = [];

  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------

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

  @method()
  async getShareInfo(): Promise<any> {
    return this.sharing;
  }

  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------

  /**
   * Render share options based on the list of share details
   *
   * @param objs list of IItemShare objects that are used to expose and store share info for the solutions items
   */
  private _renderItems(objs: IItemShare[]): JsxNode {
    return objs && objs.length > 0
      ? objs.map(item => {
          return (
            <calcite-label layout="inline">
              <calcite-switch
                checked={item.shareItem}
                id={item.id}
                name="setting"
                oncalciteSwitchChange={this._updateItem}
                scale="m"
                value="enabled"
              />
              <solution-item-icon
                type={item.type}
                typeKeywords={item.typeKeywords}
              />
              <span
                class="icon-text"
                title={item.title}
              >
                {item.title}
              </span>
            </calcite-label>
          );
        })
      : null;
  }

  /**
   * Update the items share prop based on the switch state
   *
   * @param event onCalciteSwitchChange event
   */
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  private _updateItem(event: any): void {
    const id: string = event.target.id;
    this.sharing = this.sharing.map((itemShare: IItemShare) => {
      if (itemShare.id === id) {
        // update the item
        itemShare.shareItem = event.target.checked;

        // update the item in the store
        const itemEdit: IItemTemplateEdit | undefined = _state.getItemInfo(id);

        if (itemEdit) {
          if (itemShare.shareItem) {
            // Add the group to the item if it's not already there
            if (!itemEdit.groups) {
              itemEdit.groups = [this.groupId];
            } else if (itemEdit.groups.indexOf(this.groupId) < 0) {
              itemEdit.groups.push(this.groupId);
            }
          } else {
            // Remove the group from the item if it's there
            if (itemEdit.groups) {
              const i = itemEdit.groups.indexOf(this.groupId);
              if (i > -1) {
                itemEdit.groups.splice(i, 1);
              }
            }
          }

          _state.setItemInfo(itemEdit);
        }
      }
      return itemShare;
    });
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionItemSharing_T9n;
  // }
}
