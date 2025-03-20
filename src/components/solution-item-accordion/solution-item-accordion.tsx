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
import { ISolutionItemHover, ISolutionItemSelected, ISolutionTypeHover, ITemplateInfo } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  state,
  JsxNode,
  ToElement,
} from '@arcgis/lumina';
import { styles } from './solution-item-accordion.css';

declare global {
  interface DeclareElements {
    'solution-item-accordion': SolutionItemAccordion;
  }
}

export class SolutionItemAccordion extends LitElement {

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

    if (changes.has('templateInfos') && (this.hasUpdated || this.templateInfos?.length > 0)) {
      this.templateInfosWatchHandler();
    }
  }

  override el!: ToElement<this> & { childElem?: HTMLElement };

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /**
   * Specifies the selection mode of the item-type lists used in the component, where:
   *   "multiple" allows any number of selections,
   *   "single" allows only one selection,
   *   "single-persist" allows one selection and prevents de-selection, and
   *   "none" does not allow any selections (default)
   */
  @property() listSelectionMode: 'multiple' | 'single' | 'single-persist' | 'none' = 'none';

  /** ITemplateInfo[]: Collection of template infos */
  @property() templateInfos: ITemplateInfo[] = [];

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** ITemplateInfo[]: Collection of sorted template infos */
  @state() _sortedTemplateInfos: ITemplateInfo[] = [];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-item-accordion"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** string[]: The order we should sort templates based on */
  protected _sortOrder = [
    'Hub Site Application',
    'Hub Page',
    'Web Experience',
    'Instant App',
    'Web Mapping Application',
    'Dashboard',
    'StoryMap',
    'Form',
    'QuickCapture Project',
    'Workflow',
    'Big Data Analytic (hosted)',
    'Real Time Analytic (hosted)',
    'Feed (hosted)',
    'Tool',
    'Notebook',
    'Data Pipeline',
    'Project Package',
    'Desktop Application Template',
    'TypeNotFound',
    'Web Map',
    'Web Scene',
    'Feature Layer (hosted, view)',
    'Feature Layer (hosted)',
    'Table (hosted, view)',
    'Table (hosted)',
    'Tile Layer',
    'CSV',
    'Microsoft Excel',
    'Microsoft Word',
    'Report Template',
    'Rule Package',
    'Group',
  ];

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

  private async templateInfosWatchHandler(): Promise<void> {
    this._sortedTemplateInfos = this._sortTemplates();
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /** Collapses all items in the accordion. */
  @method()
  async collapseAll(): Promise<void> {
    const items = this.el?.shadowRoot?.querySelectorAll('calcite-accordion-item');
    items?.forEach(item => {
      item.expanded = false;
    });
  }

  /**
   * Deselects all items in the accordion and closes the accordion item containing it.
   * Only applies when selectionMode is "single" or "single-persist".
   */
  @method()
  async deselectAll(): Promise<void> {
    if (this.listSelectionMode === 'single' || this.listSelectionMode === 'single-persist') {
      const items = this.el?.shadowRoot?.querySelectorAll('calcite-list-item');
      items?.forEach(item => {
        if (item.selected) {
          item.selected = false;
          (item.parentElement?.parentElement as HTMLCalciteAccordionItemElement).expanded = false;
        }
      });
    }
  }

  /**
   * Selects an item in the accordion and expands the accordion item containing it.
   * Only applies when selectionMode is "single" or "single-persist".
   *
   * @param id the id of the item to select
   */
  @method()
  async selectItem(id: string): Promise<void> {
    if (this.listSelectionMode === 'single' || this.listSelectionMode === 'single-persist') {
      const items = this.el?.shadowRoot?.querySelectorAll('calcite-list-item');
      items?.forEach(item => {
        if (item.id === id) {
          item.selected = true;
          (item.parentElement?.parentElement as HTMLCalciteAccordionItemElement).expanded = true;
        }
      });
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  solutionItemHover = createEvent<ISolutionItemHover>();

  solutionItemSelect = createEvent<ISolutionItemSelected>();

  solutionTypeHover = createEvent<ISolutionTypeHover>();

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    this._sortedTemplateInfos = this._sortTemplates();
    //await this._getTranslations();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <>{this._getAccordion()}</>;
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Deselect all items in the accordion except the one with the provided id.
   * Only applies when selectionMode is "single" or "single-persist".
   *
   * @param id the id of the item to keep selected
   * @protected
   */
  protected _deselectOthers(id: string): void {
    if (this.listSelectionMode === 'single' || this.listSelectionMode === 'single-persist') {
      const items = this.el?.shadowRoot?.querySelectorAll('calcite-list-item');
      items?.forEach(item => {
        if (item.id !== id) {
          item.selected = false;
        }
      });
    }
  }

  /**
   * Get the Accordion component
   *
   * @returns the Accordion component
   * @protected
   */
  protected _getAccordion(): JsxNode {
    const types: string[] = [];
    const accordion = this._sortedTemplateInfos.reduce((prev, cur) => {
      const displayType = this._getTypeForDisplay(cur.type, cur.typeKeywords);

      if (types.indexOf(displayType) < 0) {
        types.push(displayType);
        prev.push(this._getAccordionItem(cur));
      }
      return prev;
    }, [] as JsxNode[]);

    return (
      <calcite-accordion
        class="border-override"
        selectionMode="single"
      >
        {accordion}
      </calcite-accordion>
    );
  }

  /**
   * Get the Accordion Item component with the appropriate icon and template type
   * Only one accordion item per type.
   *
   * @param templateInfo the current templateInfo to handle
   * @returns the Accordion Item component
   * @protected
   */
  protected _getAccordionItem(templateInfo: ITemplateInfo): JsxNode {
    const _type = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);
    const templateInfos = this._sortedTemplateInfos.filter(t => {
      const tType = this._getTypeForDisplay(t.type, t.typeKeywords);
      return tType === _type;
    });
    return (
      <calcite-accordion-item
        description={`${_type} (${templateInfos.length})`}
        onMouseEnter={() => this.solutionTypeHover.emit({ itemType: _type, entering: true })}
        onMouseLeave={() => this.solutionTypeHover.emit({ itemType: _type, entering: false })}
      >
        <solution-item-icon
          class="padding-start-1 display-flex align-center"
          slot="actions-start"
          type={templateInfo.type}
          typeKeywords={templateInfo.typeKeywords}
        />
        {this._getList(templateInfos)}
      </calcite-accordion-item>
    );
  }

  /**
   * Get the list of template infos for the current type
   *
   * @param templateInfos filtered list of templateInfos for the current type
   * @returns the List component
   * @protected
   */
  protected _getList(templateInfos: ITemplateInfo[]): JsxNode {
    const sortedTemplateInfos = this._sortTemplatesByTitle(templateInfos);
    return (
      <calcite-list
        label=""
        selectionAppearance="border"
        selectionMode={this.listSelectionMode}
      >
        {sortedTemplateInfos.map(t => this._getListItem(t))}
      </calcite-list>
    );
  }

  /**
   * Get list item for the current type
   *
   * @param templateInfo the current templateInfo to handle
   * @returns the List item component
   * @protected
   */
  protected _getListItem(templateInfo: ITemplateInfo): JsxNode {
    return (
      <calcite-list-item
        id={templateInfo.id}
        onMouseEnter={() => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: true })}
        onMouseLeave={() => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: false })}
        oncalciteListItemSelect={() => {
          this._deselectOthers(templateInfo.id);
          this.solutionItemSelect.emit({ itemId: templateInfo.id, selected: true });
        }}
        value={templateInfo.id}
      >
        <div
          class="solution-list-item-content"
          slot="content"
        >
          <div class="solution-list-item-label">
            {templateInfo.title}
          </div>
          <div class="solution-list-item-description">
            {templateInfo.snippet}
          </div>
        </div>
        {templateInfo.url ? (
          <div slot="actions-end">
            <calcite-action
              icon="launch"
              id={templateInfo.id + '-launch'}
              onClick={() => window.open(templateInfo.url, '_blank')}
              text=""
            />
            <calcite-tooltip
              overlayPositioning="fixed"
              referenceElement={templateInfo.id + '-launch'}
            >
              <span>
                {this._translations?.openDetails}
              </span>
            </calcite-tooltip>
          </div>
        ) : null}
      </calcite-list-item>
    );
  }

  /**
   * Sort the templates based on the title
   *
   * @returns the sorted templates
   * @protected
   */
  protected _sortTemplatesByTitle(templateInfos: ITemplateInfo[]): ITemplateInfo[] {
    return templateInfos.sort((a, b) => {
      if (a.title < b.title) {
        return -1;
      }
      if (a.title > b.title) {
        return 1;
      }
      return 0;
    });
  }

  /**
   * Sort the templates based on the defined order in _sortOrder
   *
   * @returns the sorted templates
   * @protected
   */
  protected _sortTemplates(): ITemplateInfo[] {
    return this.templateInfos.sort((a, b) => {
      const aType = this._getTypeForSort(a);
      const bType = this._getTypeForSort(b);

      const indexA = this._sortOrder.indexOf(aType);
      const indexB = this._sortOrder.indexOf(bType);

      return indexA - indexB;
    });
  }

  /**
   * This function will update the type value to match how we would like it sorted.
   *
   * @param templateInfo
   * @returns the sorted templates
   * @protected
   */
  protected _getTypeForSort(templateInfo: ITemplateInfo): string {
    let updatedType = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);

    if (this._sortOrder.indexOf(updatedType) < 0) {
      // If we encounter an item type that is not in the list
      // put it between the "Desktop Application Template" and "Web Map" section
      updatedType = 'TypeNotFound';
    }

    return updatedType;
  }

  /**
   * This function will update the type value to match how we would like it displayed.
   *
   * @param type the current item type
   * @param typeKeywords the type keywords for the current item
   * @returns the updated type value
   * @protected
   */
  protected _getTypeForDisplay(type: string, typeKeywords: string[]): string {
    let _type = type;
    if (type === 'Feature Service') {
      const isView = typeKeywords.indexOf('View Service') > -1;
      const isTable = typeKeywords.indexOf('Table') > -1;
      _type = isView && isTable ? 'Table (hosted, view)' : isTable ?
        'Table (hosted)' : isView ? 'Feature Layer (hosted, view)' : 'Feature Layer (hosted)';
    }

    if (type === 'Web Mapping Application') {
      _type = typeKeywords.indexOf('configurableApp') > -1 ? 'Instant App' : _type;
    }

    _type = type === 'Geoprocessing Service' ? 'Tool' : _type;

    _type = type === 'Feed' ? 'Feed (hosted)' : _type;

    _type = type === 'Real Time Analytic' ? 'Real Time Analytic (hosted)' : _type;

    _type = type === 'Big Data Analytic' ? 'Big Data Analytic (hosted)' : _type;

    _type = type === 'Vector Tile Service' ? 'Tile Layer' : _type;

    return _type;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof SolutionItemAccordion_T9n;
  // }
}
