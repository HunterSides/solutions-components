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

import { IInventoryItem, IItemTemplateEdit, ISolutionSpatialReferenceInfo } from '../../utils/interfaces';
import * as utils from '../../utils/templates';
import _state from '../../utils/solution-store';
import { UserSession } from '@esri/solution-common';
import type T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  Fragment,
  h,
  method,
  noShadowRoot,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './solution-configuration.scss';
import type { SolutionContents } from '../solution-contents/solution-contents';

declare global {
  interface DeclareElements {
    'solution-configuration': SolutionConfiguration;
  }
}

export class SolutionConfiguration extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  constructor() {
    super();
    if (this.serializedAuthentication) {
      this.authentication = UserSession.deserialize(this.serializedAuthentication);
    }

    this.solutionItemId && void this._loadSolution(this.solutionItemId);

    window.addEventListener('solutionStoreHasChanges', evt => {
      this._updateSaveability((this._solutionStoreHasChanges = (evt as any).detail), this._solutionEditorHasChanges, this._solutionEditorHasErrors);
    }) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
    window.addEventListener('solutionEditorHasChanges', evt => {
      this._updateSaveability(this._solutionStoreHasChanges, (this._solutionEditorHasChanges = (evt as any).detail), this._solutionEditorHasErrors);
    }) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
    window.addEventListener('solutionEditorHasErrors', evt => {
      this._updateSaveability(this._solutionStoreHasChanges, this._solutionEditorHasChanges, (this._solutionEditorHasErrors = (evt as any).detail));
    }) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
    this.listenOn<CustomEvent>(window, 'solutionItemSelected', this._solutionItemSelected);
  }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('serializedAuthentication') && (this.hasUpdated || this.serializedAuthentication !== '')) {
      this.serializedAuthenticationWatchHandler();
    }

    if (changes.has('solutionItemId') && (this.hasUpdated || this.solutionItemId !== '')) {
      this.valueWatchHandler();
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

  /** Credentials for requests, which can be a serialized UserSession */
  @property() authentication = new UserSession({});

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  @property() serializedAuthentication = '';

  private async serializedAuthenticationWatchHandler(): Promise<void> {
    this.authentication = this.serializedAuthentication ?
      UserSession.deserialize(this.serializedAuthentication) : new UserSession({});
  }

  /** Contains the current solution item id */
  @property({ reflect: true }) solutionItemId: string | undefined = '';

  private async valueWatchHandler(): Promise<void> {
    this.solutionItemId && await this._loadSolution(this.solutionItemId);
  }

  /** Used to show/hide loading indicator */
  @property({ reflect: true }) showLoading = false;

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

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  load(): void {
    //return this._getTranslations();
  }

  /** Renders the component. */
  override render(): JsxNode {
    const spatialReferenceInfo = _state.getStoreInfo('spatialReferenceInfo');
    const hasServices: boolean = _state.getStoreInfo('featureServices').length > 0;

    const solutionData = _state.getStoreInfo('solutionData');
    this._solutionVariables = JSON.stringify(utils.getSolutionVariables(solutionData.templates, this._translations));
    this._organizationVariables = JSON.stringify(utils.getOrganizationVariables(this._translations));

    return (
      <>
        {!this._solutionIsLoaded ? <calcite-loader label="" /> : null}
        <div class="configuration-container">
          <div class="configuration">
            <calcite-tabs class="config-tabs">
              <calcite-tab-nav slot="tab-nav">
                <calcite-tab-title>
                  {this._translations.definitionTab}
                </calcite-tab-title>
                {hasServices ? <calcite-tab-title>{this._translations.spatialReferenceTab}</calcite-tab-title> : null}
              </calcite-tab-nav>
              <calcite-tab class="config-tab" selected={true}>
                <div class="config-solution">
                  <div class={this._treeOpen ? 'config-inventory' : 'config-inventory-hide'}>
                    <solution-contents
                      id="configInventory"
                      key={`${this.solutionItemId}-contents`}
                      ref={this._solutionContentsComponent}
                    />
                  </div>
                  <calcite-button
                    appearance="transparent"
                    class="collapse-btn"
                    iconStart={this._treeOpen ? 'chevrons-left' : 'chevrons-right'}
                    id="collapse-vars"
                    onClick={() => this._toggleTree()}
                    scale="s"
                    title={this._treeOpen ? this._translations.collapse : this._translations.expand}
                  />
                  <div class="config-item">
                    <solution-item
                      authentication={this.authentication}
                      itemId={this._currentEditItemId}
                      key={`${this.solutionItemId}-item`}
                      locale={this.locale}
                      organizationVariables={this._organizationVariables}
                      solutionVariables={this._solutionVariables}
                    />
                  </div>
                </div>
              </calcite-tab>
              {hasServices ? (
                <calcite-tab class="config-tab">
                  <div class="config-solution">
                    <solution-spatial-ref
                      enableDefault={!!spatialReferenceInfo.default}
                      enabled={spatialReferenceInfo?.enabled}
                      featureServices={_state.getStoreInfo('featureServices').map((fs: any) => fs.name)}
                      id="configure-solution-spatial-ref"
                      key={`${this.solutionItemId}-spatial-ref`}
                      locale={this.locale}
                    />
                  </div>
                </calcite-tab>
              ) : null}
            </calcite-tabs>
          </div>
        </div>
      </>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** Contains the current item we are working with */
  @state() protected _currentEditItemId = '';

  @state() protected _organizationVariables = '';

  @state() protected _solutionContentsComponent = createRef<SolutionContents['el']>();

  @state() protected _solutionIsLoaded = false;

  @state() protected _solutionVariables = '';

  /** Contains the hierarchy of template items for the current solution. */
  @state() protected _templateHierarchy: IInventoryItem[] = [];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "solution-configuration"});

  /** Used to show/hide the content tree */
  @state() protected _treeOpen = true;

  protected _solutionStoreHasChanges = false;

  protected _solutionEditorHasChanges = false;

  protected _solutionEditorHasErrors = false;

  protected _canSave = false;

  //--------------------------------------------------------------------------
  //
  //  Event Listeners
  //
  //--------------------------------------------------------------------------

  private _solutionItemSelected(event: CustomEvent): void {
    this._currentEditItemId = event.detail;
  }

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

  /*
  @Method()
  async getEditModels(): Promise<ISolutionItems> {
    return Promise.resolve(state.items);
  }
  */
  @method()
  async getSpatialReferenceInfo(): Promise<ISolutionSpatialReferenceInfo> {
    return Promise.resolve(_state.getStoreInfo('spatialReferenceInfo'));
  }

  /*
  @Method()
  async getSourceTemplates(): Promise<any> {
    return Promise.resolve(this._templates);
  }
  */
  @method()
  async saveSolution(): Promise<void> {
    this._solutionIsLoaded = false;
    await _state.saveSolution();
    this._solutionIsLoaded = true;
    this.solutionItemId = undefined;
  }

  @method()
  async unloadSolution(): Promise<void> {
    this.solutionItemId = undefined;
  }

  /**
   * Update the store with the initial values
   *
   * @param templates the solution items templates
   * @param isReset (defaults to false) indicates if we are resetting the controls after save
   */

  /**
   * Set Props with the initial values
   *
   * @protected
   */

  //--------------------------------------------------------------------------
  //
  //  Private Methods
  //
  //--------------------------------------------------------------------------

  /*
    protected _initState(
      templates: any[],
      isReset = false
    ): Promise<any> {
      return new Promise((resolve, reject) => {
        if (isReset) {
          // clear models and state so we can refresh after save
          this.modelsSet = false;
          state.reset();
        }
        getModels(templates, this.authentication, this.solutionItemId).then(models => {
          state.models = models;

          state.featureServices = getFeatureServices(templates);
          state.getStoreInfo("spatialReferenceInfo") = getSpatialReferenceInfo(state.featureServices, this._sourceItemData);

          if (isReset) {
            // reset for undo/redo stack and diff editor tracking
            const jsonEditors = Array.from(this.el.getElementsByTagName("json-editor"));
            // eslint-disable-next-line @typescript-eslint/no-floating-promises
            jsonEditors.forEach(e => void e.reset());
          }

          this.modelsSet = true;
          resolve(true);
        }, () => reject);
      });
    }
    */

  protected _initProps(): void {
    const solutionData = _state.getStoreInfo('solutionData');

    this._templateHierarchy = [...utils.getInventoryItems(solutionData.templates)];

    if (this._solutionContentsComponent.value) {
      this._solutionContentsComponent.value.templateHierarchy = this._templateHierarchy;
    }

    let firstItem: IItemTemplateEdit | undefined = undefined;
    if (this._templateHierarchy.length > 0) {
      // Start with the first item in the contents
      firstItem = _state.getItemInfo(this._templateHierarchy[0].id);
    }
    this._currentEditItemId = firstItem ? firstItem.itemId : '';
  }

  /**
   * Loads a solution.
   *
   * @param solutionItemId AGO id of solution to load
   * @returns Resolved promise when task is done
   * @protected
   */
  protected async _loadSolution(solutionItemId: string): Promise<void> {
    if (solutionItemId) {
      this._solutionIsLoaded = false;
      await _state.loadSolution(solutionItemId, this.authentication);
      this._initProps();
      this._solutionIsLoaded = true;
    } else {
      this._reset();
    }
    return Promise.resolve();
  }

  /**
   * Resets internal variables.
   *
   * @protected
   */
  protected _reset(): void {
    this._currentEditItemId = '';
    this._organizationVariables = '';
    this._solutionVariables = '';
    this._templateHierarchy = [];
  }

  /**
   * Toggle _treeOpen prop to show/hide content tree.
   *
   * @protected
   */
  protected _toggleTree(): void {
    this._treeOpen = !this._treeOpen;
  }

  /**
   * Dispatches an event indicating if the configuration is saveable or not. It's not saveable if there are no
   * changes or if there's an error in the JSON editor.
   *
   * @param solutionStoreHasChanges Are there changes in the configuration editor's internal store?
   * @param solutionEditorHasChanges Are there changes in the configuration editor's JSON editor?
   * @param solutionEditorHasErrors Are there errors in the configuration editor's JSON editor?
   * @protected
   */
  protected _updateSaveability(solutionStoreHasChanges: boolean, solutionEditorHasChanges: boolean, solutionEditorHasErrors: boolean): void {
    const updateSaveability = (solutionStoreHasChanges || solutionEditorHasChanges) && !solutionEditorHasErrors;

    if (this._canSave !== updateSaveability) {
      window.dispatchEvent(
        new CustomEvent('solutionCanSave', {
          detail: updateSaveability,
          bubbles: true,
          cancelable: false,
          composed: true,
        }),
      );
    }

    this._canSave = updateSaveability;
  }

  /**
   * Save all edits from the current configuration
   *
   * @returns a response that will indicate success or failure and any associated messages
   */

  /**
   * Update the solutions templates based on the stored changes
   *
   * @returns an object that contains the updated templates as well as any errors that were found
   */

  /**
   * Review all models and store itemIds that should be added or removed from group dependencies
   *
   * @param models the corresponding models for the current templates
   * @returns group info (an object with keys of groupIds and
   * arrays of itemIds that should be added or removed from group dependencies)
   */

  /**
   * Updates group dependency arrays by adding or removing itemIds
   *
   * @param templates the current templates to update
   * @param models the corresponding models for the current templates
   * @returns updated templates array
   */

  /**
   * Add group IDs to items that should be shared
   * This function will update the provided template when shareInfo is available
   *
   * @param template the current template to update
   * @param shareInfo the corresponding shareInfo from the model for the current template
   */

  /**
   * Set a templates data property with changes from the models
   *
   * @param template the current template to update
   * @param model the corresponding model for the current template (stores any user changes)
   * @returns a boolean that indicates if any errors were detected
   */

  /**
   * Set a templates properties property with changes from the models
   *
   * @param template the current template to update
   * @param model the corresponding model for the current template (stores any user changes)
   * @returns a boolean that indicates if any errors were detected
   */

  /**
   * Generic function used to set properties or data property on a given template
   *
   * @param template the current template to update
   * @param originValue the original value from the solution template
   * @param modelValue the current value from the model (will contain any edits that have been made)
   * @param path the path to the property we should update if any changes are found
   * @returns a boolean that indicates if any errors were detected
   */

  /**
   * Set a templates item property with changes from the models
   *
   * @param template the current template to update
   * @param model the corresponding model for the current template (stores any user changes)
   *
   * This function will update the template argument when edits are found
   */

  /**
   * Set spatial reference info in the solutions data
   *
   * @param templates a list of item templates from the solution
   * @returns a cloned copy of the solutions data that has been updated with spatial reference info
   */

  /**
   * Fetches the component's translations
   *
   * @protected
   */

  /*
    protected async _save() {
      const templateUpdates = await this._updateTemplates();
      const data = this._setSrInfo(templateUpdates.templates);
      return templateUpdates.errors.length === 0 ? save(
        this.solutionItemId,
        data,
        state.models,
        this.authentication,
        this._translations
      ).then(saveResult => {
        // need to trigger re-render...and re-fetch
        this._fetchData = true;
        this.modelsSet = false;
        return Promise.resolve(saveResult)
      }).catch(e => Promise.reject(e)) : Promise.reject({
        success: false,
        message: `The following templates have errors: ${templateUpdates.errors.join(", ")}`
      } as IResponse);
    }
    */

  /*
    protected async _updateTemplates(): Promise<IUpdateTemplateResponse> {
      const errors = [];
      const models = await this.getEditModels();
      let templates = this._updateGroupDependencies(models, this._templates);
      Object.keys(models).forEach(k => {
        const m = models[k];
        templates = templates.map(t => {
          if (t.itemId === m.itemId) {
            this._setItem(t, m);
            const hasDataError = this._setData(t, m);
            const hasPropError = this._setProps(t, m);
            if (hasDataError || hasPropError) {
              errors.push(m.itemId);
            }
          }
          return t;
        });
      });
      errors.concat(window.monaco.editor.getModelMarkers({}));
      return Promise.resolve({
        templates,
        errors
      });
    }
    */

  /*
    protected _getGroupInfo(
      models: any
    ): any {
      const groupInfo = {}
      Object.keys(models).forEach(k => {
        const m = models[k];
        if (m.shareInfo) {
          const groupId = m.shareInfo.groupId;
          const type = m.shareInfo.shared ? "share" : "unshare";
          if (groupInfo[groupId]) {
            groupInfo[groupId][type].push(m.itemId);
          } else {
            groupInfo[groupId] = {};
            groupInfo[groupId][type] = [m.itemId];
            if (m.shareInfo.shared) {
              groupInfo[groupId]["unshare"] = [];
            } else {
              groupInfo[groupId]["share"] = [];
            }
          }
        }
      });
      return groupInfo;
    }
    */

  /*
    protected _updateGroupDependencies(
      models: any,
      templates: any[]
    ): any[] {
      const groupInfo = this._getGroupInfo(models);
      Object.keys(groupInfo).forEach(k => {
        templates.some(t => {
          if (t.itemId === k) {
            // add share items as deps
            groupInfo[k].share.forEach(s => {
              if (t.dependencies.indexOf(s) < 0) {
                t.dependencies.push(s);
              }
            });

            // remove unshare items from deps
            groupInfo[k].unshare.forEach(s => {
              const index = t.dependencies.indexOf(s);
              if (index > -1) {
                t.dependencies.splice(index, 1);
              }
            });
            return true;
          } else {
            return false;
          }
        })
      })
      return templates;
    }
    */

  /*
    protected _updateItemGroups(
      template: any,
      shareInfo: any
    ): void {
      if (shareInfo) {
        const groupIndex = template.groups.indexOf(shareInfo.groupId);
        if (groupIndex < 0 && shareInfo.shared) {
          template.groups.push(shareInfo.groupId);
        }
        if (groupIndex > -1 && !shareInfo.shared) {
          template.groups.splice(groupIndex, 1);
        }
      }
    }
    */

  /*
    protected _setData(
      template: any,
      model: any
    ): boolean {
      return this._setTemplateProp(
        template,
        model.dataOriginalValue,
        model.dataCurrentValue,
        "data"
      );
    }
    */

  /*
    protected _setProps(
      template: any,
      model: any
    ): boolean {
      return this._setTemplateProp(
        template,
        model.propsOriginalValue,
        model.propsCurrentValue,
        "properties"
      );
    }
    */

  /*
    protected _setTemplateProp(
      template: any,
      originValue: any,
      modelValue: any,
      path: string
    ): boolean {
      let hasError = false;
      try {
        const _originValue = JSON.parse(originValue);
        const _modelValue = JSON.parse(modelValue);

        if (_originValue && _modelValue && (JSON.stringify(_originValue) !== JSON.stringify(_modelValue))) {
          setProp(template, path, _modelValue);
        }
      } catch (e) {
        console.error(e);
        hasError = true;
      }
      return hasError;
    }
    */

  /*
    protected _setItem(
      template: any,
      model: any
    ): void {
      this._updateItemGroups(template, model.shareInfo);
      if (model.updateItemValues && Object.keys(model.updateItemValues).length > 0) {
        Object.keys(model.updateItemValues).forEach(k => {
          template.item[k] = model.updateItemValues[k];
        });
      }
    }
    */

  /*
    protected _setSrInfo(
      templates: any[]
    ): any {
      const srInfo: any = state.getStoreInfo("spatialReferenceInfo");

      const serviceEnabled = typeof srInfo?.services === "undefined" ?
        false : Object.keys(srInfo.services).some(k => srInfo.services[k]);

      const data = cloneObject(this._sourceItemData);
      data.templates = templates;
      if (srInfo && srInfo.enabled && serviceEnabled) {
        const wkid = srInfo.spatialReference.wkid.toString();

        const wkidParam = {
          "label": "Spatial Reference",
          "default": wkid,
          "valueType": "spatialReference",
          "attributes": {
            "required": "true"
          }
        };

        const params = getProp(data, "params");
        const hasWkid = params && params.wkid;
        setCreateProp(
          data,
          hasWkid ? "params.wkid.default" : "params.wkid",
          hasWkid ? wkid : params ? wkidParam : wkid
        );
      } else if (!srInfo.enabled) {
        if (getProp(data, "params.wkid")) {
          delete (data.params.wkid);
        }
      }
      return data;
    }
    */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof SolutionConfiguration_T9n;
  // }
}
