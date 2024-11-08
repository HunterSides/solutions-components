/** @license
 * Copyright 2023 Esri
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

import { Component, Element, Event, EventEmitter, Host, h, Method, Prop, State, VNode, Watch } from '@stencil/core';
import { IMapInfo } from "../../utils/interfaces";
import MapPicker_T9n from "../../assets/t9n/map-picker/resources.json";
import { getLocaleComponentStrings } from "../../utils/locale";

@Component({
  tag: 'map-picker',
  styleUrl: 'map-picker.css',
  shadow: true,
})
export class MapPicker {

  @Element() el: HTMLMapPickerElement;

  @Prop() locale: string;

  @Prop() mapInfos: IMapInfo[] = [];

  @Prop() isMapLayout?: boolean;

  @State() _mapListExpanded = false;

  @State() _translations: typeof MapPicker_T9n;

  @State() _webMapInfo: IMapInfo;

  protected _loadedId = "";

  @Watch("_webMapInfo")
  _webMapInfoWatchHandler(v: IMapInfo, oldV: IMapInfo): void {
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._loadedId = v?.id;
      this.mapInfoChange.emit(v);
    }
  }

  @Watch("locale")
  async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    await this._getTranslations();
  }

  @Watch("mapInfos")
  async mapInfosWatchHandler(v: IMapInfo[], oldV: IMapInfo[]): Promise<void> {
    if (v && JSON.stringify(v) !== JSON.stringify(oldV)) {
      this._webMapSelected(v[0]);
    }
  }

  @Method()
  async setMapByID(
    id: string
  ): Promise<void> {
    const mapInfos = this.mapInfos?.filter(i => i.id === id);
    if (id && mapInfos?.length > 0) {
      this._webMapSelected(mapInfos[0])
    }
  }

  @Method()
  async close(): Promise<void> {
    if (this._mapListExpanded) {
      this._mapListExpanded = false;
    }
  }

  @Method()
  async toggle(mapListExpanded: boolean): Promise<void> {
    this._mapListExpanded = mapListExpanded
  }

  @Event() mapInfoChange: EventEmitter<IMapInfo>;

  async componentWillLoad(): Promise<void> {
    await this._getTranslations();
  }

  render() {
    return (
      <Host>
        {this._getToolbar()}
        {this._getMapNameList(this._mapListExpanded)}
      </Host>
    );
  }

  async componentDidLoad() {
    const webMapInfo = this.mapInfos && this.mapInfos.length > 0 ? this.mapInfos[0] : undefined;
    if (webMapInfo) {
      this._webMapSelected(webMapInfo);
    }
  }

  protected _getMapPicker(): VNode {
    const id = "map-picker-expand-toggle";
    const mapListIcon = this._mapListExpanded ? "chevron-up" : "chevron-down";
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
        <calcite-tooltip
          placement="bottom"
          reference-element={id}
        >
          <span>
            {this._translations.switchMap}
          </span>
        </calcite-tooltip>
      </div>
    );
  }

  protected _getToolbar(): VNode {
    return (
      <div class="display-flex border-right">
        <calcite-action-bar
          class="border-bottom-1 action-bar-size"
          expand-disabled
          layout="horizontal"
          slot="header"
        >
          {this._getMapPicker()}
        </calcite-action-bar>
      </div>
    );
  }

  protected _getMapNameList(
    show: boolean
  ): VNode {
    const width = this.isMapLayout ? "width-26" : "width-full";
    const listClass = show ? `map-list border-bottom-1 adjusted-height ${width}` : "display-none";
    return (
      <div class={listClass}>
        <calcite-list
          id="mapList"
          selectionAppearance="border"
          selectionMode="single"
        >
          {this.mapInfos.map(mapInfo => {
            return (
              <calcite-list-item
                label={mapInfo.name}
                onClick={() => this._webMapSelected(mapInfo)}
                selected={mapInfo.id === this._loadedId}
                value={mapInfo.id}
              />
            )
          })}
        </calcite-list>
      </div>
    );
  }

  protected _webMapSelected(
    webMapInfo: IMapInfo
  ): void {
    this._mapListExpanded = false;
    this._webMapInfo = webMapInfo;
  }

  protected _chooseMap(): void {
    this._mapListExpanded = !this._mapListExpanded;
  }

  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof MapPicker_T9n;
  }
}
