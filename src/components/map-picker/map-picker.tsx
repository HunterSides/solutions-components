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

import { IBeforeMapChange, IMapInfo } from '../../utils/interfaces';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './map-picker.css';

declare global {
  interface DeclareElements {
    'map-picker': MapPicker;
  }
}

export class MapPicker extends LitElement {

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    console.log("MP willUpdate")
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */

    // This was not getting hit on load
    // if (changes.has('_webMapInfo')) {
    //   this._webMapInfoWatchHandler(this._webMapInfo, changes.get('_webMapInfo'));
    // }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('mapInfos') && (this.hasUpdated || this.mapInfos?.length > 0)) {
      this.mapInfosWatchHandler(this.mapInfos, changes.get('mapInfos'));
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** IMapInfo[]: array of map infos (name and id) */
  @property() mapInfos: IMapInfo[] = [];

  /** boolean: when true map list will shown in half width. */
  @property() isMapLayout?: boolean;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: controls the state of the map list */
  @state() _mapListExpanded = false;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "map-picker"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** HTMLCalciteListElement: this list of map names */
  protected _list = createRef<HTMLCalciteListElement>();

  /** string: the id of map currently displayed */
  protected _loadedId = '';

  /** IMapInfo: id and name of the map to display */
  protected _webMapInfo: IMapInfo;

  /** boolean: when true we will not test for any active edits onBeforeMapChange */
  protected _skipEditCheck = false;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Called each time the _webMapInfo prop is changed. */
  private _webMapInfoWatchHandler(v: IMapInfo, oldV?: IMapInfo): void {
    console.log("_webMapInfoWatchHandler")
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._loadedId = v?.id;
      this.mapInfoChange.emit(v);
    }
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
  }

  /** Called each time the mapInfos prop is changed. */
  private async mapInfosWatchHandler(v: IMapInfo[], oldV?: IMapInfo[]): Promise<void> {
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._webMapSelected(v[0]);
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  @method()
  async setMapByID(id: string, skipEditCheck = false): Promise<void> {
    this._skipEditCheck = skipEditCheck;
    const mapInfos = this.mapInfos?.filter(i => i.id === id);
    if (id && mapInfos?.length > 0) {
      this._webMapSelected(mapInfos[0]);
    }
    this._skipEditCheck = false;
  }

  /** Closes the list */
  @method()
  async close(): Promise<void> {
    if (this._mapListExpanded) {
      this._mapListExpanded = false;
    }
  }

  /** Expands the list */
  @method()
  async toggle(mapListExpanded: boolean): Promise<void> {
    this._mapListExpanded = mapListExpanded;
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted before a new map is loaded */
  beforeMapInfoChange = createEvent<IBeforeMapChange>();

  /** Emitted when a new map is loaded */
  mapInfoChange = createEvent<IMapInfo>();

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <>
        {this._getToolbar()}
        {this._getMapNameList(this._mapListExpanded)}
      </>
    );
  }

  /** Called once after the component has loaded */
  loaded(): void {
    console.log("MP loaded")
    const webMapInfo = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : undefined;
    if (webMapInfo) {
      this._webMapSelected(webMapInfo);
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Get a calcite action group for the map list
   * Actions do not support multiple icons so this uses a block
   *
   * @returns the dom node for the action group
   * @protected
   */
  protected _getMapPicker(): JsxNode {
    const id = 'map-picker-expand-toggle';
    const mapListIcon = this._mapListExpanded ? 'chevron-up' : 'chevron-down';
    return (
      <div class="width-full">
        <calcite-button
          alignment="icon-end-space-between"
          appearance="transparent"
          class="width-full height-full"
          iconEnd={mapListIcon}
          iconStart="map"
          id={id}
          kind="neutral"
          onClick={() => this._chooseMap()}
          width="full"
        >
          {this._webMapInfo?.name}
        </calcite-button>
        <calcite-tooltip placement="bottom" referenceElement={id}>
          <span>{this._translations.switchMap}</span>
        </calcite-tooltip>
      </div>
    );
  }

  /**
   * Create the toolbar (controls used for map and app interactions)
   *
   * @returns The dom node with the toolbar
   * @protected
   */
  protected _getToolbar(): JsxNode {
    return (
      <div class="display-flex border-right">
        <calcite-action-bar
          class="border-bottom-1 action-bar-size"
          expandDisabled
          layout="horizontal"
          slot="header"
        >
          {this._getMapPicker()}
        </calcite-action-bar>
      </div>
    );
  }

  /**
   * Get a pick list for all maps in mapInfos
   *
   * @param show boolean to indicate if the list should be shown or hidden
   * @returns the dom node for the list of maps
   * @protected
   */
  protected _getMapNameList(show: boolean): JsxNode {
    const width = this.isMapLayout ? 'width-26' : 'width-full';
    const listClass = show ? `map-list border-bottom-1 adjusted-height ${width}` : 'display-none';
    return (
      <div class={listClass}>
        <calcite-list id="mapList" label="" ref={this._list} selectionAppearance="border" selectionMode="single">
          {this.mapInfos.map(mapInfo => {
            return <calcite-list-item
              label={mapInfo.name} onClick={() => this._webMapSelected(mapInfo)}
              selected={mapInfo.id === this._loadedId}
              value={mapInfo.id}
            />;
          })}
        </calcite-list>
      </div>
    );
  }

  /**
   * Fired when the user clicks on the map list
   *
   * @param webMapInfo the web map id and name selected from the list
   */
  protected _webMapSelected(webMapInfo: IMapInfo): void {
    const currentId = this._loadedId;
    this._loadedId = webMapInfo.id;
    let updateWebMapInfo = false;
    if (this._skipEditCheck) {
      updateWebMapInfo = true;
    } else {
      const evt = this.beforeMapInfoChange.emit({
        currentId,
        mapInfo: webMapInfo,
        ref: this.el,
      });
      if (!evt.defaultPrevented) {
        updateWebMapInfo = true;
      }
    }
    if (updateWebMapInfo) {
      this._webMapInfoWatchHandler(webMapInfo, this._webMapInfo);
      this._webMapInfo = webMapInfo;
    }
    this._mapListExpanded = false;
  }

  /**
   * Toggles the open/close state of the map list
   *
   * @returns the dom node for the action group
   * @protected
   */
  protected _chooseMap(): void {
    this._mapListExpanded = !this._mapListExpanded;
  }
}
