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
import { ISpatialRefRepresentation, IWkidDescription } from '../../utils/interfaces';
import { IValueChange } from '../../utils/interfaces';
import { nodeListToArray } from '../../utils/common';
import { wkids } from './spatialreferences';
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
import { styles } from './spatial-ref.scss';

declare global {
  interface DeclareElements {
    'spatial-ref': SpatialRef;
  }
}

export class SpatialRef extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    this._spatialRef = this._createSpatialRefDisplay(this.value);
  }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('value') && (this.hasUpdated || this.value !== this.defaultWkid.toString())) {
      this.valueChanged(this.value);
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** The wkid that will be used as the default when no user selection has been made. */
  @property({ reflect: true }) defaultWkid = 102100;

  /** When true, all are disabled to prevent interaction. */
  @property({ reflect: true }) disabled = false;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** Contains the public value for this component, which is a wkid or a wkt. */
  @property({ reflect: true }) value: string = this.defaultWkid.toString();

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

  private valueChanged(newValue: string): void {
    this._spatialRef = this._createSpatialRefDisplay(newValue);
    const searchBox = document.getElementById('calcite-sr-search') as HTMLCalciteInputElement;
    if (searchBox) {
      searchBox.value = this._srSearchText = '';
    }
    this._clearSelection();

    if (this._cachedValue !== this.value) {
      this.spatialReferenceChange.emit({
        oldValue: this._cachedValue,
        newValue: this.value,
      });
      this._cachedValue = this.value;
    }
  }

  /** StencilJS: Called once just after the component is first connected to the DOM. */
  load(): void {
    //return this._getTranslations();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <div>
        <calcite-input
          disabled={this.disabled}
          id="calcite-sr-search"
          onKeyUp={this._searchInputKeyDown}
          placeholder={this._translations.spatialReferencePlaceholder}
        />
        <calcite-tree id="calcite-sr-tree" slot="children">
          {this._getTreeContent()}
        </calcite-tree>
      </div>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** Holds a pre-change value of the wkid so that an event can be posted with the cached and new values. */
  @state() protected _cachedValue = this.defaultWkid.toString();

  /** Internal representation of component's value for display purposes. */
  @state() protected _spatialRef: ISpatialRefRepresentation;

  /** Current text that is being used to filter the list of spatial references. */
  @state() protected _srSearchText: string;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "spatial-ref"});

  protected _lastHighlightedSref: number;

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

  spatialReferenceChange = createEvent<IValueChange>();

  //--------------------------------------------------------------------------

  //

  //  Public Methods (async)

  //

  //--------------------------------------------------------------------------

  /**
   * Returns the spatial reference description of the supplied value.
   * (Exposes protected method `_createSpatialRefDisplay` for testing.)
   *
   * @param value WKID or WKT or null for default
   * @returns If component is using a WKID, description using WKID; otherwise, the WKT; defaults to 102100
   */
  @method()
  async createSpatialRefDisplay(value: string): Promise<ISpatialRefRepresentation> {
    return this._createSpatialRefDisplay(value);
  }

  /**
   * Returns the current spatial reference description.
   * (Exposes protected variable `spatialRef` for testing.)
   */
  @method()
  async getSpatialRef(): Promise<ISpatialRefRepresentation> {
    return this._spatialRef;
  }

  /**
   * Converts a WKID into a spatial reference description.
   * (Exposes protected method `_wkidToDisplay` for testing.)
   *
   * @param wkid WKID to look up
   * @returns Description, or "WKID &lt;wkid&gt;" if a description doesn't exist for the WKID
   */
  @method()
  async wkidToDisplay(wkid: number): Promise<string> {
    return this._wkidToDisplay(wkid);
  }

  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------

  /**
   * Returns the spatial reference description of the supplied value.
   *
   * @param value WKID or WKT or null for default
   * @returns If component is using a WKID, description using WKID; otherwise, the WKT; defaults to 102100
   */
  protected _createSpatialRefDisplay(value: string): ISpatialRefRepresentation {
    let spatialRef: ISpatialRefRepresentation;

    if (!value) {
      spatialRef = {
        display: this._wkidToDisplay(this.defaultWkid),
        usingWkid: true,
        wkid: this.defaultWkid,
        wkt: '',
      };
    } else {
      const wkid = Number.parseInt(value);
      spatialRef = isNaN(wkid)
        ? {
            display: value,
            usingWkid: false,
            wkid: 0,
            wkt: value,
          }
        : {
            display: this._wkidToDisplay(wkid),
            usingWkid: true,
            wkid: wkid,
            wkt: '',
          };
    }

    return spatialRef;
  }

  /** Stores the wkid as the components value. */
  protected _setSpatialRef(wkid: string): void {
    if (this.value !== wkid) {
      this.value = wkid;
    }
  }

  /**
   * Converts a WKID into a spatial reference description.
   *
   * @param wkid WKID to look up
   * @returns Description, or "WKID &lt;wkid&gt;" if a description doesn't exist for the WKID
   */
  protected _wkidToDisplay(wkid: number): string {
    const description: IWkidDescription = wkids[wkid];
    return description ? description.label + ' (' + wkid.toString() + ')' : 'WKID ' + wkid.toString();
  }

  /**
   * Sets the search text State and cause render; if Enter key, selects the first child.
   *
   * @param event The keyboard event
   */
  protected _searchInputKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this._selectFirstChild();
    } else {
      const searchBox = document.getElementById('calcite-sr-search') as HTMLCalciteInputElement;
      if (searchBox) {
        this._srSearchText = searchBox.value;
      }
    }
  }

  /**
   * Tracks the movement through the list of projections, and selects the one for which Enter is used twice.
   *
   * @param event The keyboard event
   */
  protected _projListInputKeyDown(event: KeyboardEvent): void {
    const highlightedSref = (event.target as any).id;
    if (event.key === 'Enter' && this._lastHighlightedSref === highlightedSref) {
      // "Enter" twice on the same projection selects it
      this._clearSelection();
      this._setSpatialRef(this._lastHighlightedSref.toString());
    } else {
      // Save the projection in case it's selected a second time
      this._lastHighlightedSref = highlightedSref;
    }
  }

  /** Clear any selected items in the elements tree. */
  protected _clearSelection(): void {
    const selectedItems = nodeListToArray(this.el.querySelectorAll('calcite-tree-item[selected]'));
    selectedItems.forEach((treeItem: any) => {
      treeItem.selected = false;
    });
  }

  /**
   * Select the first child from the tree.
   *
   * @param autoFocus Boolean to indicate if focus should also be shifted to the first child.
   */
  protected _selectFirstChild(): void {
    const wkidContainer = document.getElementById('solution-wkid-container');
    if (wkidContainer && wkidContainer.firstChild) {
      const firstChild = wkidContainer.firstChild as HTMLCalciteTreeItemElement;
      firstChild.selected = true;
      this._setSpatialRef(firstChild.id);
    }
  }

  /** Get the tree items for the current spatial reference search */
  protected _getTreeContent(): JsxNode {
    const id = 'solution-wkid-container';
    const containerClass = 'spatial-ref-container';
    if (this._srSearchText && this._srSearchText.length > 1) {
      const regEx = new RegExp(`${this._srSearchText}`, 'gi');
      const matches = Object.keys(wkids).filter((wkid: any) => {
        return regEx.test(wkid.toString()) || regEx.test(wkids[wkid].label);
      });
      return matches.length > 0 ? (
        <div class={containerClass} id={id} onKeyDown={this._projListInputKeyDown}>
          {matches.map(wkid => this._getTreeItem(wkid, false))}
        </div>
      ) : null;
    } else {
      return (
        <div class={containerClass} id={id}>
          {this._getTreeItem(this.value.toString(), true)}
        </div>
      );
    }
  }

  /**
   * Get the individual spatial reference tree item
   *
   * @param wkid The wkid for the spatial reference that will be displayed.
   * @param selected Should the item be selected by default.
   */
  protected _getTreeItem(wkid: any, selected: boolean): JsxNode {
    const label = wkids[wkid]?.label;
    return label ? (
      <calcite-tree-item
        ariaSelected={selected}
        id={wkid}
        onClick={() => this._setSpatialRef(wkid)}
        selected={selected}
      >
        <div>
          {`${label} (${wkid})`}
        </div>
      </calcite-tree-item>
    ) : (
      <calcite-tree-item
        ariaSelected={selected}
        id={wkid}
        onClick={() => this._setSpatialRef(wkid)}
        selected={selected}
      >
        <div>
          {`${wkid}`}
        </div>
      </calcite-tree-item>
    );
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SpatialRef_T9n;
  // }
}
