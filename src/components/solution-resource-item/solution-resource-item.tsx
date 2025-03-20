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

import { EUpdateType, IResourcePath } from '../../utils/interfaces';
import { EFileType, UserSession } from '@esri/solution-common';
import _state from '../../utils/solution-store';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  h,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-resource-item.scss';
import { LuminaCalciteList, LuminaCalciteListItem } from '@esri/calcite-components/types/lumina';

declare global {
  interface DeclareElements {
    'solution-resource-item': SolutionResourceItem;
  }
}

export class SolutionResourceItem extends LitElement {

  static override styles = styles;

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

  /**
   * A template's itemId.
   * This is used to get the correct model from a store in the json-editor
   */
  @property({ reflect: true }) itemId = '';

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  private itemIdWatchHandler(): void {
    const item = _state.getItemInfo(this.itemId);
    this.resourceFilePaths = item?.resourceFilePaths || [];
    this.resources = item?.resources.map(
      // False linting error
      // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
      path => path.substring(path.lastIndexOf('/') + 1),
    ) || [];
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
    const hasValidResources = this._hasValidResources();
    return (
      <div class="resource-item">
        <div class="margin-bottom-1">
          <calcite-button
            appearance="solid"
            class="resource-button"
            onClick={() => this._addNewResource()}
          >
            {this._translations.addResource}
          </calcite-button>
          <calcite-button
            appearance="solid"
            disabled={!hasValidResources}
            onClick={() => this._downloadAll()}
          >
            {this._translations.downloadAll}
          </calcite-button>
        </div>
        <div
          class="resources-container"
          style={{ display: hasValidResources ? 'inherit' : 'none' }}
        >
          {this._renderResourceList()}
        </div>
      </div>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** The templates resourceFilePaths. */
  @state() resourceFilePaths: IResourcePath[] = [];

  /** The templates resources. */
  @state() resources: string[] = [];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-resource-item"});

  protected _removedResources: any = {};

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

  /** Render resources while avoiding thumbnail resoures that are managed by solution-item */
  private _renderResourceList(): LuminaCalciteList {
    return (
      <calcite-list
        label=""
        selectionMode='multiple'
      >
        {this.resourceFilePaths.reduce((prev, cur) => {
          if (cur.type !== EFileType.Thumbnail) {
            prev.push(this._renderResource(cur));
          }
          return prev;
        }, [] as LuminaCalciteListItem[])}
      </calcite-list>
    ) as any;
  }

  /**
   * Render the resource and supporting actions for download/update/delete/(reset..if deleted)
   *
   * @param resource the filename and url used to interact with the resource
   */
  private _renderResource(resource: IResourcePath): LuminaCalciteListItem {
    const resettable = resource.updateType === EUpdateType.Remove;
    const fullname = resource.folder ? resource.folder + '/' + resource.filename : resource.filename;
    return (
      <calcite-list-item
        class={resettable ? 'disabled' : ''}
        label={fullname}
        value={resource.url}
      >
        <calcite-action-group
          expanded={false}
          layout="horizontal"
          slot="actions-end"
        >
          <calcite-action
            disabled={resettable}
            icon="download"
            label={this._translations.download}
            onClick={() => this._download(resource.url, resource.filename)}
            scale="m"
            text={this._translations.download || ""}
            title={this._translations.download}
          />
          <calcite-action
            disabled={resettable}
            icon="upload-to"
            label={this._translations.update}
            onClick={() => this._upload(resource)}
            scale="m"
            text={this._translations.update || ""}
            title={this._translations.update}
          />
          <calcite-action
            disabled={resettable}
            icon="trash"
            label={this._translations.delete}
            onClick={() => this._delete(resource)}
            scale="m"
            text={this._translations.delete || ""}
            title={this._translations.delete}
          />
          {resettable ? (
            <calcite-action
              icon="reset"
              label={this._translations.reset}
              onClick={() => this._reset(resource.filename)}
              scale="m"
              text={this._translations.reset || ""}
              title={this._translations.reset}
            />
          ) : (
            <div class="display-none" />
          )}
        </calcite-action-group>
      </calcite-list-item>
    ) as LuminaCalciteListItem;
  }

  /**
   * Adds the name to the deleted array so it will be skipped while rendering
   *  but still exist if the user chooses to reset
   *
   * @param resource the resource to be updated
   */
  private _delete(resource: IResourcePath): void {
    resource.updateType = EUpdateType.Remove;
    this.resourceFilePaths = [...this.resourceFilePaths]; // to trigger refresh
    this._updateStore();
  }

  /**
   * Remove the name from the deleted array so it will again be rendered
   *
   * @param name the name to be added to the deleted array
   */
  private _reset(name: string): void {
    // need to make sure I know if this reset is from the source or a new one
    // Because the item's `resources` array is not updated until (and if) the solution is saved,
    // we can use it for the reset info
    this.resources.some(resourceName => resourceName === name)
      ? // Undo removing an existing resource
        (this.resourceFilePaths = this.resourceFilePaths.map(p => {
          if (p.filename === name) {
            p.updateType = EUpdateType.None;
          }
          return p;
        }))
      : // Undo cancelling the adding of a resource
        (this.resourceFilePaths = this.resourceFilePaths.map(p => {
          if (p.filename === name) {
            p.updateType = EUpdateType.Add;
          }
          return p;
        }));
    this._updateStore();
  }

  /** Download all of the templates resources */
  private _downloadAll(): void {
    this.resourceFilePaths.forEach((resource: IResourcePath) => {
      this._download(resource.url, resource.filename);
    });
  }

  /**
   * Download the current resource
   *
   * @param url the resource url
   * @param name the resource name
   */
  private _download(url: string, name: string): void {
    // files that have been added manually do not need to be requested from the item
    if (url.startsWith('blob')) {
      this.downloadFile(url, name);
    } else {
      const _url = `${url}?token=${this.authentication.token}`;
      void this.fetchAndDownload(_url, name);
    }
  }

  /**
   * Dynamically creates an anchor and downloads the file
   *
   * @param url the url of the resource
   * @param name the name of the resource
   */
  private downloadFile(url: string, name: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.target = '_blank';
    link.click();
  }

  /**
   * Check if the template resources have any non-thumbnail resources
   *
   * @returns true if we have data resources and false if only thumbnail
   */
  private _hasValidResources(): boolean {
    return this.resourceFilePaths.some(r => r.url.indexOf('_info_thumbnail') < 0);
  }

  /**
   * Fetches and downloads the resource from the solution
   *
   * @param url the url of the resource
   * @param name the name of the resource
   */
  private async fetchAndDownload(url: string, name: string): Promise<void> {
    const image = await fetch(url);
    const b = await image.blob();
    const bURL = URL.createObjectURL(b);
    this.downloadFile(bURL, name);
  }

  /**
   * Create an input element to support the uploading of the resource and upload the resource
   *
   * @param resource the resource to be updated
   */
  private _upload(resource: IResourcePath): void {
    const _input = document.createElement('input');
    _input.classList.add('display-none');
    _input.onchange = this._updateResource.bind(this, resource);
    _input.type = 'file';
    _input.click();
  }

  /** Create an input element to support the uploading of a resource and add the new resource */
  private _addNewResource(): void {
    const _input = document.createElement('input');
    _input.classList.add('display-none');
    _input.onchange = this._add.bind(this);
    _input.type = 'file';
    _input.click();
  }

  /**
   * Replace the resource file path when update action is used
   *
   * @param resourcePath the resource to be updated
   * @param event the input event that contains the file
   */
  private _updateResource(resourcePath: IResourcePath, event: any): void {
    const files = event.target.files;
    if (files && files[0]) {
      resourcePath.blob = files[0];
      resourcePath.updateType = EUpdateType.Update;

      this._updateStore();
    }
  }

  /**
   * Add the new resource to the resource file paths
   *
   * @param event the inputs event that contains the new file
   */
  private _add(event: any): void {
    const files = event.target.files;
    if (files && files[0]) {
      const url = URL.createObjectURL(files[0]);
      const filename = files[0].name;

      // Add the item if it's not already in the resource file paths list
      if (!this.resourceFilePaths.some(r => r.filename === filename && r.url === url)) {
        this.resourceFilePaths = [
          ...this.resourceFilePaths,
          {
            url,
            type: EFileType.Data,
            folder: "",
            filename,
            blob: files[0],
            updateType: EUpdateType.Add,
          },
        ];
        this._updateStore();
      }
    }
  }

  /** Add or remove the value from the store */
  protected _updateStore(): void {
    const item = _state.getItemInfo(this.itemId);
    if (item) {
      item.resourceFilePaths = this.resourceFilePaths;
      _state.setItemInfo(item);
    }
  }

  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionResourceItem_T9n;
  // }
}
