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

import { IInventoryItem /*, ISolutionTemplateEdit */ } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  h,
  noShadowRoot,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-contents.scss';
import { LuminaCalciteTreeItem } from '@esri/calcite-components/types/lumina';

declare global {
  interface DeclareElements {
    'solution-contents': SolutionContents;
  }
}

/** TODO: [MIGRATION] This component had a `@Component()` decorator with a "assetsDirs" prop. It needs to be migrated manually.
 * Please refer to https://qawebgis.esri.com/components/lumina/assets */
export class SolutionContents extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('templateHierarchy') && (this.hasUpdated || this.templateHierarchy?.length > 0)) {
      this.valueWatchHandler(this.templateHierarchy, changes.get('templateHierarchy'));
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** Contains the current item that is selected. */
  @property({ reflect: true }) selectedItemId: string;

  /** Contains the public value for this component. */
  @property({ reflect: true }) templateHierarchy: IInventoryItem[] = [];

  private valueWatchHandler(v: IInventoryItem[], oldV?: IInventoryItem[]): void {
    if (v && v !== oldV && Array.isArray(v) && v.length > 0) {
      this._treeItemSelected(v[0].id);
    }
  }

  load(): void {
    this.valueWatchHandler(this.templateHierarchy, []);
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <calcite-tree>{this.renderHierarchy(this.templateHierarchy)}</calcite-tree>;
  }

  private renderHierarchy(objs: IInventoryItem[]): LuminaCalciteTreeItem[] {
    return objs.map(obj => {
      const selected: boolean = this.selectedItemId && this.selectedItemId === obj.id ? true : false;
      return obj.dependencies && obj.dependencies.length > 0 ? (
        <calcite-tree-item
          onClick={evt => this._treeItemSelected(obj.id, evt)}
          selected={selected}
        >
          <solution-item-icon
            type={obj.type}
            typeKeywords={obj.typeKeywords}
          />
          <span class="icon-text" title={obj.title}>
            {obj.title}
          </span>
          <calcite-tree slot="children">
            {this.renderHierarchy(obj.dependencies)}
          </calcite-tree>
        </calcite-tree-item>
      ) : (
        <calcite-tree-item
          onClick={evt => this._treeItemSelected(obj.id, evt)}
          selected={selected}
        >
          <solution-item-icon
            type={obj.type}
            typeKeywords={obj.typeKeywords}
          />
          <span class="icon-text" title={obj.title}>
            {obj.title}
          </span>
        </calcite-tree-item>
      );
    }) as LuminaCalciteTreeItem[];
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------

  /*@Listen("solutionLoaded", { target: "window" })
    _solutionLoaded(): void {
      this._treeItemSelected(this.templateHierarchy[0].solutionItem);
    }*/

  //--------------------------------------------------------------------------
  //
  //  Events
  //
  //--------------------------------------------------------------------------

  /**
   * Publishes the `solutionItemSelected` event containing `solutionItem` of the selected item.
   *
   * Also toggles the expanded state of the tree item.
   *
   * @param solutionItem the selected solution item to emit
   * @param evt MouseEvent or undefined
   */
  solutionItemSelected = createEvent<string>();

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

  protected _treeItemSelected(itemId: string, evt: any = undefined): void {
    const treeItem = evt?.target?.closest('calcite-tree-item');
    if (treeItem) {
      treeItem.expanded = !treeItem?.expanded;
    }
    this.selectedItemId = itemId;
    this.solutionItemSelected.emit(itemId);
  }
}
