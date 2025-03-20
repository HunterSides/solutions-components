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
import { styles } from './solution-template-data.scss';

declare global {
  interface DeclareElements {
    'solution-template-data': SolutionTemplateData;
  }
}

export class SolutionTemplateData extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    window.addEventListener('solutionEditorContentChanged', evt => {
      if (this.itemId) {
        const { id, contents } = (evt as any).detail;
        const [itemId, instanceId] = id.split('|');
        if (itemId == this.itemId && instanceId === this.instanceid) {
          if (!this._initializing && contents.length > 0) {
            const itemEdit = _state.getItemInfo(itemId);
            if (itemEdit) {
              if (instanceId === 'data') {
                itemEdit.data = JSON.parse(contents);
              } else {
                itemEdit.properties = JSON.parse(contents);
              }
              _state.setItemInfo(itemEdit);
            }
          }
          this._initializing = false;
        }
      }
    }) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
  }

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

  /**
   * Contains the public value for this component.
   *
   * When working with a resource item this should contain an IResourceItem
   *
   * When working with a json type item this should contain the data and vars
   */
  /** This needs to be unique for props vs data of an item */
  //@Prop({ mutable: true, reflect: true }) value: ITemplateData = {};

  @property({ reflect: true }) instanceid = '';

  /**
   * A template's itemId.
   * This is used to get the correct model from a store in the json-editor
   */
  @property({ reflect: true }) itemId = '';

  private itemIdWatchHandler(): void {
    this._initializing = true;
    if (this.itemId) {
      this.value = JSON.stringify(this.instanceid === 'data' ?
        _state.getItemInfo(this.itemId)?.data : _state.getItemInfo(this.itemId)?.properties, null, 2);
    }
  }

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /*
   * Contains the organization based variables
   */
  @property({ reflect: true }) organizationVariables = '';

  /** Contains the solution based variables */
  @property({ reflect: true }) solutionVariables = '';

  /** Used to show/hide the variable containers */
  @property({ reflect: true }) varsOpen = true;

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
      <div class="solution-data-container">
        <calcite-shell
          class="light var-container"
          dir="ltr"
        >
          <calcite-panel class="json-editor">
            <div class="solution-data-child-container calcite-match-height">
              <json-editor
                class="solution-data-editor-container"
                instanceid={this.itemId + '|' + this.instanceid} locale={this.locale} value={this.value}
              />
            </div>
          </calcite-panel>

          <calcite-shell-panel
            height="l"
            position="end"
            slot="contextual-panel"
            width="s"
          >
            <div class={this.varsOpen ? 'solution-data-child-container' : 'solution-data-child-container-collapsed'}>
              <calcite-button
                appearance="transparent"
                class="collapse-btn"
                iconStart={this.varsOpen ? 'chevrons-right' : 'chevrons-left'}
                id="collapse-vars"
                onClick={() => this._toggleVars()}
                scale="s"
                title={this.varsOpen ? this._translations.collapse : this._translations.expand}
              />
              <div
                class={this.varsOpen ? 'org-vars' : 'org-vars display-none'}
                id="orgVars"
              >
                <solution-organization-variables
                  locale={this.locale}
                  value={this.organizationVariables}
                />
              </div>
              <div
                class={this.varsOpen ? 'sol-vars' : 'sol-vars display-none'}
                id="solVars"
              >
                <solution-variables
                  locale={this.locale}
                  value={this.solutionVariables}
                />
              </div>
            </div>
          </calcite-shell-panel>
        </calcite-shell>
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
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-template-data"});

  @state() protected value: string | undefined = '';

  protected _initializing = false;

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
  //  Private Methods
  //
  //--------------------------------------------------------------------------

  /** Toggle varsOpen prop to show/hide variable containers */
  private _toggleVars(): void {
    this.varsOpen = !this.varsOpen;
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionTemplateData_T9n;
  // }
}
