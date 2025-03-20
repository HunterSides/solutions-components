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

import { IVariableItem } from '../../utils/interfaces';
import type T9nStrings from './assets/t9n/messages.en.json';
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
import { styles } from './solution-variables.scss';

declare global {
  interface DeclareElements {
    'solution-variables': SolutionVariables;
  }
}

export class SolutionVariables extends LitElement {

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('value') && (this.hasUpdated || this.value !== '')) {
      this.valueWatchHandler();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** Contains the public value for this component. */
  @property({ reflect: true }) value = '';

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

  private valueWatchHandler(): void {
    this._solutionVariables = JSON.parse(this.value);
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  load(): void {
    //return this._getTranslations();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <>
        <div>
          <h4 class="org-var-header">
            {this._translations.solVariables}
          </h4>
        </div>
        <div class="container-border">
          <calcite-tree id="variable-label">
            {this._renderHierarchy(this._solutionVariables)}
          </calcite-tree>
        </div>
      </>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  @state() protected _solutionVariables: IVariableItem[] = [];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-variables"});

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

  solutionVariableSelected = createEvent<{ itemId: string; value: string }>();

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

  /**
   * Render the solution item variables that the user can insert into temaplates at runtime.
   *
   * @param objs a list of variable items that have been gathered from the solutions templates
   */
  private _renderHierarchy(objs: IVariableItem[]): JsxNode {
    const hierarchy = objs.map(obj => {
      return obj.dependencies && obj.dependencies.length > 0 ? (
        <calcite-tree-item onClick={this._toggleExpand}>
          <solution-item-icon type={obj.type} />
          <span class="icon-text" title={obj.title}>
            {obj.title}
          </span>
          <calcite-tree slot="children">
            {this._renderHierarchy(obj.dependencies)}
          </calcite-tree>
        </calcite-tree-item>
      ) : (
        <calcite-tree-item
          onClick={() => this._treeItemSelected(obj.id, obj.value)}
        >
          {obj.title}
        </calcite-tree-item>
      );
    });
    return hierarchy;
  }

  /**
   * Publishes the `solutionVariableSelected` event containing `itemId`, the id of the selected variable and the value of the variable.
   *
   * @param id Item id as reported by click event
   * @param value Variable id as reported by click event
   */
  protected _treeItemSelected(id: string, value: string): void {
    this.solutionVariableSelected.emit({
      itemId: id,
      value,
    });
  }

  /**
   * Toggle the tree item that was clicked
   *
   * @param evt the clicks mouse event
   */
  protected _toggleExpand(evt: any = undefined): void {
    const treeItem = evt?.target?.closest('calcite-tree-item');
    if (treeItem) {
      treeItem.expanded = !treeItem.expanded;
    }
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionVariables_T9n;
  // }
}
