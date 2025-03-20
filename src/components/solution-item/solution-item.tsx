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
import { UserSession } from '@esri/solution-common';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  h,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-item.scss';

declare global {
  interface DeclareElements {
    'solution-item': SolutionItem;
  }
}

export class SolutionItem extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('itemId') && (this.hasUpdated || this.itemId !== '')) {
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

  /** Credentials for requests */
  @property() authentication: UserSession;

  /** A template's itemId. */
  @property({ reflect: true }) itemId = '';

  private itemIdWatchHandler(): void {
    const itemEdit = _state.getItemInfo(this.itemId);
    this.itemType = itemEdit?.type;
  }

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** Contains the solution based variables */
  @property({ reflect: true }) solutionVariables = '';

  /** Contains the organization based variables */
  @property({ reflect: true }) organizationVariables = '';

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

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <div class="configuration-container">
        <div class="configuration">
          {/* Using this rather than ternary operator as I was getting a tabIndex error
                            when switching between item and group type tab.
                            It was also not a smooth transition when the 3rd tab of an item was selected and you would switch to a group.
                         */}
          {this._showGroupTabs(this.itemType === 'Group')}
          {this._showItemTabs(this.itemType !== 'Group')}
        </div>
      </div>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  @state() itemType: string | undefined;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-item"});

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

  //--------------------------------------------------------------------------
  //
  //  Public Methods
  //
  //--------------------------------------------------------------------------

  /**
   * Render tabs based on group item types
   *
   * @param visible Should the current tab be visible
   */
  private _showGroupTabs(visible: boolean): JsxNode {
    return (
      <calcite-tabs
        class="config-tabs"
        style={{ display: visible ? 'inherit' : 'none' }}
      >
        <calcite-tab-nav slot="tab-nav">
          <calcite-tab-title>
            {this._translations.groupDetailsTab}
          </calcite-tab-title>
          <calcite-tab-title>
            {this._translations.sharingTab}
          </calcite-tab-title>
        </calcite-tab-nav>

        <calcite-tab
          class="config-tab"
          id="group-tab"
          selected={true}
        >
          <solution-item-details
            itemId={this.itemId}
            locale={this.locale}
          />
        </calcite-tab>
        <calcite-tab
          class="config-tab"
          id="share-tab"
        >
          <solution-item-sharing
            groupId={this.itemId}
            locale={this.locale}
          />
        </calcite-tab>
      </calcite-tabs>
    );
  }

  /**
   * Render tabs based for an items details, data, and props section from a template
   *
   * @param visible Should the current tab be visible
   */
  private _showItemTabs(visible: boolean): JsxNode {
    return (
      <calcite-tabs
        class="config-tabs"
        style={{ display: visible ? 'inherit' : 'none' }}
      >
        <calcite-tab-nav slot="tab-nav">
          <calcite-tab-title>
            {this._translations.itemDetailsTab}
          </calcite-tab-title>
          <calcite-tab-title>
            {this._translations.dataTab}
          </calcite-tab-title>
          <calcite-tab-title>
            {this._translations.propertiesTab}
          </calcite-tab-title>
          <calcite-tab-title>
            {this._translations.resourcesTab}
          </calcite-tab-title>
        </calcite-tab-nav>

        <calcite-tab
          class="config-tab"
          selected={true}
        >
          <solution-item-details
            itemId={this.itemId}
            locale={this.locale}
          />
        </calcite-tab>
        <calcite-tab
          class="config-tab"
          id="data-tab"
        >
          <solution-template-data
            instanceid="data"
            itemId={this.itemId}
            locale={this.locale}
            organizationVariables={this.organizationVariables}
            solutionVariables={this.solutionVariables}
          />
        </calcite-tab>
        <calcite-tab class="config-tab" id="props-tab">
          <solution-template-data
            instanceid="properties"
            itemId={this.itemId}
            locale={this.locale}
            organizationVariables={this.organizationVariables}
            solutionVariables={this.solutionVariables}
          />
        </calcite-tab>
        <calcite-tab
          class="config-tab"
          id="resources-tab"
        >
          <solution-resource-item
            authentication={this.authentication}
            class="solutions-resource-container"
            itemId={this.itemId}
            locale={this.locale}
          />
        </calcite-tab>
      </calcite-tabs>
    );
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionItem_T9n;
  // }
}
