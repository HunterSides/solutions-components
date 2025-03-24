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

import { loadModules } from '../../utils/loadModules';
import { PopupUtils } from '../../utils/popupUtils';
import { IPopupUtils, IReportingOptions, ISortingInfo } from '../../utils/interfaces';
import { getFeatureLayerView, getLayerOrTable, highlightFeatures } from '../../utils/mapViewUtils';
import T9nStrings from './assets/t9n/messages.en.json';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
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
import { styles } from './feature-list.css';

declare global {
  interface DeclareElements {
    'feature-list': FeatureList;
  }
}

export class FeatureList extends LitElement {

  static override styles = styles;

  static override shadowRootOptions = noShadowRoot;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: Layer id of the feature layer to show the list */
  @property() selectedLayerId: string;

  /** esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html */
  @property() mapView: __esri.MapView;

  /** string: Message to be displayed when features are not found */
  @property() noFeaturesFoundMsg?: string;

  /** number: Number features to be fetched per page, by default 100 features will be fetched */
  @property() pageSize?: number = 100;

  /** boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight and zoom to the extent of the feature geometry */
  @property() highlightOnMap?: boolean = false;

  /** boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight when hover on Feature in list */
  @property() highlightOnHover?: boolean = false;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** ISortingInfo: Sorting field and order using which features list will be sorted */
  @property() sortingInfo?: ISortingInfo;

  /** string: where clause to filter the features list */
  @property() whereClause?: string;

  /** string(small/large): Controls the font size of the title */
  @property() textSize?: 'small' | 'large' = 'large';

  /** boolean: Show initial loading indicator when creating list */
  @property() showInitialLoading?: boolean = true;

  /** boolean: If true will show error msg when features are not present */
  @property() showErrorWhenNoFeatures?: boolean = true;

  /** boolean: If true display's profile img on each feature item */
  @property() showUserImageInList?: boolean = false;

  /** boolean: If true display's feature symbol on each feature item */
  @property() showFeatureSymbol?: boolean = false;

  /** boolean: If true will consider the FeatureFilter applied on the layerview */
  @property() applyLayerViewFilter?: boolean = false;

  /** IReportingOptions: Key options for reporting */
  @property() reportingOptions: IReportingOptions;

  /** boolean: When false popup title will shown in single line */
  @property() showFullTitle: boolean = true;

  /** boolean: when true the feature from map view extent will shown */
  @property() filterByMapExtent = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** calcite-list-item list of features with popup titles */
  @state() _featureItems: any = [];

  /** number: Total number of feature count */
  @state() _featuresCount = 0;

  /** boolean: Check if selected layer's features fetching process is completed */
  @state() _isLoading = false;

  /** string: Placeholder string to show fields included in full text search */
  @state() _searchPlaceHolder: string = '';

  /** any[]: Contains full text search info object */
  @state() _fullTextSearchInfo: any[];

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "feature-list"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * "esri/Color": https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html
   * The Color instance
   */
  protected Color: typeof import('esri/Color');

  /**
   * "esri/config": https://developers.arcgis.com/javascript/latest/api-reference/esri-config.html
   * Esri config
   */
  protected esriConfig: typeof import('esri/config');

  /**
   * "esri/symbols/support/symbolUtils": https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-support-symbolUtils.html
   * Symbol utils
   */
  protected symbolUtils: typeof import('esri/symbols/support/symbolUtils');

  /** esri/core/reactiveUtils: https://developers.arcgis.com/javascript/latest/api-reference/esri-core-reactiveUtils.html */
  protected reactiveUtils: typeof import('esri/core/reactiveUtils');

  /** IPopupUtils: To fetch the list label using popup titles */
  protected _popupUtils: IPopupUtils;

  /** __esri.FeatureLayer: Selected feature layer from the layer list */
  protected _selectedLayer: __esri.FeatureLayer | undefined;

  /** __esri.Handle: Highlight handle of the selections */
  protected _highlightHandle: __esri.Handle | undefined;

  /** __esri.Handle: Handle for filter by map extent */
  protected _filterByMapExtentHandle: __esri.Handle;

  /** __esri.Collection: Highlight options for the selected layer */
  protected _highlights: any;

  /** HTMLCalcitePaginationElement: Calcite pagination element instance */
  protected _pagination = createRef<HTMLCalcitePaginationElement>();

  /** HTMLCalciteListElement: Calcite List element instance */
  protected _calciteList = createRef<HTMLCalciteListElement>();

  /** string[]: Valid field types for like */
  protected _validFieldTypes = ['small-integer', 'integer', 'big-integer', 'single', 'long'];

  /** string: Abbrivated like count of the feature */
  protected _abbreviatedLikeCount: string;

  /** boolean: When true configured like field is available in selected layer */
  protected _likeFieldAvailable = false;

  /** string: The current search expression */
  protected _searchExpression: string | undefined;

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

  /** Watch for selectedLayerId change and update layer instance and features list for new layerId */
  private async selectedLayerWatchHandler(): Promise<void> {
    this._selectedLayer = await getLayerOrTable(this.mapView, this.selectedLayerId);
    await this.initializeFeatureItems();
  }

  /** Watch for sorting field or order change and update the features list */
  private async sortingInfoWatchHandler(): Promise<void> {
    await this.initializeFeatureItems();
  }

  /** Watch for whereclause change and update the features list */
  private async whereClauseHandler(): Promise<void> {
    await this.initializeFeatureItems();
  }

  /** Watch for filterByMapExtent change and update the features list */
  private async filterByMapExtentHandler(enabled: boolean): Promise<void> {
    if (enabled) {
      this.initializeMapExtentFilter();
    } else if (this._filterByMapExtentHandle) {
      this._filterByMapExtentHandle.remove();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Refresh the feature list which will fetch the latest features and update the features list
   *
   * @param maintainPageState If true feature list page state will be maintained
   * @returns Promise that resolves when the operation is complete
   */
  @method()
  async refresh(maintainPageState?: boolean): Promise<void> {
    if (maintainPageState && this._pagination.value) {
      const event = {
        target: {
          startItem: this._pagination.value.startItem,
        },
      };
      await this.pageChanged(event);
    } else if (this._searchExpression) {
      await this._searchFullText();
    } else {
      await this.initializeFeatureItems();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when feature is selected using the list */
  featureSelect = createEvent<__esri.Graphic>();

  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    await this.initModules();
    //await this._getTranslations();
    this._isLoading = this.showInitialLoading ? true : false;
    this._popupUtils = new PopupUtils();
    if (this.mapView && this.selectedLayerId) {
      this._selectedLayer = await getLayerOrTable(this.mapView, this.selectedLayerId);
      this._getFullTextSearchInfo();
    }
    if (this.filterByMapExtent) {
      this.initializeMapExtentFilter();
    }
  }

  /** Called once just after the component is fully loaded and the first render() occurs. */
  /** This lifecycle method is not expected to return a promise. The returned promise will be ignored by Lit rather than awaited. */
  async loaded(): Promise<void> {
    await this.initializeFeatureItems();
  }

  /** Renders the component. */
  override render(): JsxNode {
    const showSearch = this._canShowFullTextSearch();
    return (
      <calcite-panel>
        {showSearch && (
          <calcite-input
            class={'search'}
            clearable
            icon="search"
            oncalciteInputChange={this._searchTextChanged}
            placeholder={this._searchPlaceHolder}
            title={''}
            type="search"
          />
        )}
        {this._isLoading && <calcite-loader label="" scale="m" />}
        {this.showErrorWhenNoFeatures && this._featureItems.length === 0 && !this._isLoading && (
          <calcite-notice class="error-msg" icon="feature-details" kind="info" open>
            <div slot="message">
              {this.filterByMapExtent ? this._translations.featureErrorMsgInCurrentMapView : this.noFeaturesFoundMsg ? this.noFeaturesFoundMsg : this._translations.featureErrorMsg}
            </div>
          </calcite-notice>
        )}
        <calcite-list
          class={this.textSize === 'small' && !this.showFullTitle ? 'overflow-hidden' : ''}
          label=""
          ref={this._calciteList}
          selectionAppearance="border"
          selectionMode="none"
        >
          {!this._isLoading && this._featureItems.length > 0 && this._featureItems}
        </calcite-list>
        {this.pageSize && (this._featuresCount > this.pageSize) && (
          <div class="width-full" slot="footer">
            <calcite-pagination
              class="pagination"
              oncalcitePaginationChange={this.pageChanged}
              pageSize={this.pageSize}
              ref={this._pagination}
              startItem={1}
              totalItems={this._featuresCount}
            />
          </div>
        )}
      </calcite-panel>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async initModules(): Promise<void> {
    const [Color, esriConfig, symbolUtils, reactiveUtils] = await loadModules([
      'esri/Color',
      'esri/config',
      'esri/symbols/support/symbolUtils',
      'esri/core/reactiveUtils'
    ]);
    this.Color = Color;
    this.esriConfig = esriConfig;
    this.symbolUtils = symbolUtils;
    this.reactiveUtils = reactiveUtils;
  }

  /**
   * Return the where condition string considering the defined where clause and layer's definition expression
   *
   * @protected
   */
  protected async getWhereCondition(): Promise<string> {
    //By Default load all the features
    let whereClause = '1=1';
    //if where clause is defined use it
    if (this.whereClause) {
      whereClause = this.whereClause;
    }
    //if layer has definitionExpression append it to the where clause
    if (this._selectedLayer?.definitionExpression) {
      whereClause = whereClause + ' AND ' + this._selectedLayer.definitionExpression;
    }
    // if layerView has any applied filter, use it
    if (this.applyLayerViewFilter) {
      const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
      if (selectedLayerView?.filter?.where) {
        whereClause = whereClause + ' AND ' + selectedLayerView.filter.where;
      }
    }
    return whereClause;
  }

  /**
   * Initialize the features list using the selected layer
   *
   * @protected
   */
  protected async initializeFeatureItems(): Promise<void> {
    if (this._selectedLayer) {
      void this._pagination.value?.goTo('start');
      this._isLoading = this.showInitialLoading ? true : false;
      this._featureItems = await this.queryPage(0);
      const whereCondition = await this.getWhereCondition();
      const query: any = {
        where: whereCondition,
        geometry: this.filterByMapExtent ? this.mapView.extent : null,
      };
      this._featuresCount = await this._selectedLayer.queryFeatureCount(query);
      this._isLoading = false;
    }
  }

  /** Updates the feature list based on map view extent */
  protected initializeMapExtentFilter(): void {
    this._filterByMapExtentHandle = this.reactiveUtils.when(
      () => this.mapView.stationary,
      () => {
        void this.initializeFeatureItems();
      },
      {
        initial: true,
      },
    );
  }

  /**
   * On page change get the next updated feature list
   *
   * @param event page change event
   * @protected
   */
  protected async pageChanged(event: any): Promise<void> {
    this._isLoading = true;

    // TODO move these to auto cleanup if we can
    if (this._highlightHandle) {
      this._highlightHandle.remove();
      this._highlightHandle = undefined;
    }
    const page = event.target.startItem - 1;
    this._featureItems = await this.queryPage(page);
    this._isLoading = false;
  }

  /**
   * Validates if full text search is enabled and and indexes for fullTextSearch is set as display field on layer
   *
   * @protected
   */
  protected _canShowFullTextSearch(): boolean {
    return (
      (this._selectedLayer as any)?.capabilities?.query?.supportsFullTextSearch &&
      (this._selectedLayer as any).indexes.items.filter((i: any) => i.indexType == 'FullText').length > 0
    );
  }

  /** Create list of full text search info */
  protected _getFullTextSearchInfo(): void {
    this._fullTextSearchInfo = [];
    //combine all the fullText index
    if ((this._selectedLayer as any)?.capabilities?.query?.supportsFullTextSearch) {
      const fullTextIndexes = (this._selectedLayer as any).indexes?.filter((i: any) => i.indexType == 'FullText');
      if (fullTextIndexes?.length) {
        //create the search placeholder text
        const onFields: any[] = [];
        fullTextIndexes.forEach((index: any) => {
          onFields.push(...index.fields.split(','));
        });
        //get field alias for fields
        const fieldAlias: string[] = [];
        onFields.forEach(fieldName => {
          //We splitting the fields array so we get leading/trailing spaces, hence trim the fieldName
          const fieldInfo = this._selectedLayer?.getField(fieldName.trim());
          fieldAlias.push(fieldInfo?.alias || "");
        });
        this._searchPlaceHolder = this._translations.searchPlaceholder ?
          this._translations.searchPlaceholder.replace('{{fields}}', fieldAlias.join(', ')) : "";
        this._fullTextSearchInfo.push({
          onFields: ['*'],
          searchTerm: '',
          searchType: 'prefix',
        });
      }
    }
  }

  /**
   * Search using the fullTextSearch on layer and filter the list
   *
   * @param event The input change event
   * @protected
   */
  protected async _searchTextChanged(event: any): Promise<void> {
    this._fullTextSearchInfo.forEach(searchInfo => {
      searchInfo.searchTerm = event.target.value;
    });
    await this._searchFullText();
  }

  /**
   * Search using the fullTextSearch on layer
   *
   * @param event The input change event
   * @protected
   */
  protected async _searchFullText(): Promise<void> {
    //always clear previous search definition
    if (this._searchExpression) {
      this._clearSearchDefinitionExpression();
    }
    let searchedIds: any = [];
    if (this._fullTextSearchInfo) {
      if (this._fullTextSearchInfo[0].searchTerm) {
        const searchQueryParams: any = this._selectedLayer?.createQuery();
        if (searchQueryParams) {
          (searchQueryParams as any).fullText = this._fullTextSearchInfo;
          searchedIds = await this._selectedLayer?.queryObjectIds(searchQueryParams);
          await this._updateSearchDefinitionExpression(searchedIds?.length ? searchedIds : [-1]);
        }
      }
    }
    await this.initializeFeatureItems();
  }

  /**
   * Update the search expression in layer
   *
   * @param searchedIds Array of objectIds satisfying the full search text
   * @protected
   */
  protected async _updateSearchDefinitionExpression(searchedIds: number[]): Promise<void> {
    if (this._selectedLayer) {
      const defExp = this._selectedLayer.definitionExpression;
      if (searchedIds?.length) {
        const searchExp = `objectId in(${searchedIds})`;
        this._selectedLayer.definitionExpression =
          this._searchExpression && defExp && defExp?.indexOf(this._searchExpression) > -1 ?
            defExp.replace(this._searchExpression, searchExp) : defExp ? `${defExp} AND (${searchExp})` : searchExp;
        this._searchExpression = searchExp;
      } else {
        this._clearSearchDefinitionExpression();
      }
    }
  }

  /**
   * Clears the applied search expression on the layer
   *
   * @protected
   */
  protected _clearSearchDefinitionExpression(): void {
    if (this._selectedLayer) {
      const defExp = this._selectedLayer?.definitionExpression;
      //remove previous search expression first
      if (this._searchExpression && defExp && defExp?.indexOf(this._searchExpression) > -1) {
        // eslint-disable-next-line unicorn/prefer-ternary
        if (defExp?.indexOf(' AND (' + this._searchExpression) > -1) {
          this._selectedLayer.definitionExpression = defExp.replace(` AND (${this._searchExpression})`, '');
        } else {
          this._selectedLayer.definitionExpression = defExp.replace(this._searchExpression, '');
        }
      }
    }
    this._searchExpression = undefined;
  }

  /**
   * On feature click in feature list highlight the feature on the map
   *
   * @param event feature clicked event
   * @param selectedFeature selected feature graphic
   * @protected
   */
  protected async featureClicked(event: any, selectedFeature: __esri.Graphic): Promise<void> {
    //clear previous highlight and remove the highlightHandle
    this.clearHighlights();
    //highlight on map only if it is selected item
    if (this.highlightOnMap) {
      const selectedFeatureObjectId = Number(event.target.value);
      const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
      this._highlightHandle = selectedLayerView ?
        await highlightFeatures([selectedFeatureObjectId], selectedLayerView, this.mapView, true) : undefined;
    }
    await this.emitSelectedFeature(selectedFeature);
  }

  /**
   * Emit selected feature with its complete graphics and attributes
   *
   * @param graphic selected feature graphic
   * @protected
   */
  protected async emitSelectedFeature(graphic: __esri.Graphic): Promise<void> {
    const layer = graphic.layer as __esri.FeatureLayer;
    const query: any = layer.createQuery();
    query.returnGeometry = true;
    const id = Number(graphic.getObjectId());
    if (!isNaN(id) && query) {
      query.objectIds = [id];
      const completeGraphic = await layer.queryFeatures(query);
      this.featureSelect.emit(completeGraphic.features[0]);
    }
  }

  /**
   * On feature hover in feature list highlight the feature on the map
   *
   * @param selectedFeature mouse hovered feature graphic
   * @protected
   */
  protected async onFeatureHover(selectedFeature: __esri.Graphic): Promise<void> {
    //clear previous highlight and remove the highlightHandle
    this.clearHighlights();
    if (this.highlightOnHover) {
      const oId = Number(selectedFeature.getObjectId());
      const selectedLayerView = await getFeatureLayerView(this.mapView, this.selectedLayerId);
      if (selectedLayerView) {
        // this is a workaround added for https://github.com/Esri/solutions-components/issues/920
        if (this._highlights) {
          (selectedLayerView as any).highlights = JSON.parse(this._highlights);
        }
        selectedLayerView.highlightOptions = { color: new this.Color('#FFFF00') } as any;

        this._highlights = JSON.stringify((selectedLayerView as any).highlights);
        this._highlightHandle = selectedLayerView.highlight([oId]);
      }
    }
  }

  /**
   * Clears the highlight
   *
   * @protected
   */
  protected clearHighlights(): void {
    //if a feature is already highlighted, then remove the highlight
    if (this._highlightHandle) {
      this._highlightHandle.remove();
    }
  }

  /**
   * Query the selected feature layer, in descending order of object id's
   *
   * @param page 0th page number in the pagination item
   * @returns List of features items to be rendered
   * @protected
   */
  protected async queryPage(page: number): Promise<JsxNode> {
    const featureLayer = this._selectedLayer;
    if (featureLayer) {
      const sortField: string = this.sortingInfo?.field ? this.sortingInfo.field : featureLayer.objectIdField;
      const sortOrder: 'asc' | 'desc' = this.sortingInfo?.order ? this.sortingInfo.order : 'desc';
      const whereCondition = await this.getWhereCondition();
      const query: any = {
        start: page,
        num: this.pageSize,
        outFields: ['*'],
        returnGeometry: true,
        where: whereCondition,
        outSpatialReference: this.mapView.spatialReference.toJSON(),
        geometry: this.filterByMapExtent ? this.mapView.extent : null,
      };
      //sort only when sort field and order is valid
      if (sortField && sortOrder) {
        query.orderByFields = [sortField.toString() + ' ' + sortOrder];
      }
      const featureSet = await featureLayer.queryFeatures(query);
      return await this.createFeatureItem(featureSet);
    } else {
      return undefined;
    }
  }

  /**
   * Creates list of items using the popup titles
   *
   * @param featureSet Queried FeatureSet
   * @returns List of features items to be rendered
   * @protected
   */
  protected async createFeatureItem(featureSet: any): Promise<JsxNode> {
    const currentFeatures = featureSet?.features;
    const showLikeCount = this.reportingOptions && this.reportingOptions[this.selectedLayerId].like;
    const items = currentFeatures.map(async (feature: any) => {
      const popupTitle = await this._popupUtils.getPopupTitle(feature, this.mapView.map);
      //fetch the feature creator user info to show the creator user image
      let userInfo;
      let featureSymbol;
      if (this.showUserImageInList) {
        const creatorField = this._selectedLayer?.editFieldsInfo?.creatorField;
        // if feature's creator field is present then only we can fetch the information of user
        if (creatorField) {
          userInfo = await this.getUserInformation(feature);
        }
      }
      if (this.showFeatureSymbol) {
        featureSymbol = await this.getFeatureSymbol(feature);
      }
      if (showLikeCount) {
        void this.getAbbreviatedLikeCount(feature);
      }
      return this.getFeatureItem(feature, popupTitle, featureSymbol, userInfo);
    });
    return Promise.all(items);
  }

  /**
   * Displays the abbrivated like count on the feature list
   *
   * @param feature feature of the layer
   * @protected
   */
  protected getAbbreviatedLikeCount(feature: __esri.Graphic): void {
    const selectedLayer = this._selectedLayer;
    if (selectedLayer) {
      const likeField = this.reportingOptions[selectedLayer.id].likeField;
      selectedLayer.fields.forEach((eachField: __esri.Field) => {
        if (this._validFieldTypes.indexOf(eachField.type) > -1) {
          if (eachField.name === likeField && this.reportingOptions[selectedLayer.id].like) {
            this._likeFieldAvailable = true;
            let likes = feature.attributes[likeField] || 0;
            if (likes > 999 && this._translations.millionsAbbreviation && this._translations.thousandsAbbreviation) {
              likes =
                likes > 999999
                  ? this._translations.millionsAbbreviation.replace('{{abbreviated_value}}', Math.floor(likes / 1000000).toString())
                  : this._translations.thousandsAbbreviation.replace('{{abbreviated_value}}', Math.floor(likes / 1000).toString());
            }
            this._abbreviatedLikeCount = likes;
          }
        }
      });
    }
  }

  /**
   * Get each feature item
   *
   * @param selectedFeature Each individual feature instance to be listed
   * @param popupTitle feature popup title
   * @param featureSymbol feature symbol preview html
   * @returns individual feature item to be rendered
   * @protected
   */
  protected getFeatureItem(selectedFeature: __esri.Graphic, popupTitle: string, featureSymbol: HTMLDivElement | undefined, userInfo: any): JsxNode {
    if (this._selectedLayer?.id && this._calciteList.value && this.reportingOptions) {
      //get the object id value of the feature
      const oId = selectedFeature.attributes[this._selectedLayer.objectIdField].toString();
      //use object id if popupTitle is null or undefined
      popupTitle = popupTitle ?? oId;
      // get the formatted like count
      const formattedLikeCount = Number(selectedFeature.attributes[this.reportingOptions?.[this._selectedLayer.id].likeField || ""]).toLocaleString();
      const popupTitleClass =
        this.textSize === 'small' && !this.showFullTitle
          ? 'feature-list-popup-title-small-ellipsis'
          : this.textSize === 'small'
            ? 'feature-list-popup-title-small'
            : 'feature-list-popup-title';
      // Set the width of the popuptitle class depending on calcite list width to avoid icon's overflow
      const deductedWidth = this.showUserImageInList ? 115 : 65;
      const width = this._calciteList.value.offsetWidth - deductedWidth;
      return (
        <calcite-list-item
          onMouseLeave={() => {
            void this.clearHighlights();
          }}
          onMouseOver={() => {
            void this.onFeatureHover(selectedFeature);
          }}
          oncalciteListItemSelect={e => {
            void this.featureClicked(e, selectedFeature);
          }}
          value={oId}
        >
          {this.showUserImageInList && (
            <calcite-avatar
              class={'profile-img'}
              fullName={userInfo?.fullName}
              scale="m"
              slot="content-start"
              thumbnail={userInfo?.userProfileUrl}
              userId={userInfo?.id}
              username={userInfo?.fullName ? userInfo.username : undefined}
            />
          )}

          {this.showFeatureSymbol && featureSymbol && <div class={'feature-symbol'} ref={el => el && el.replaceChildren(featureSymbol)} slot="content-start" />}

          <div class={`popup-title ${popupTitleClass}`} slot="content-start" style={{ maxWidth: this.textSize === 'large' ? 'none' : `${width}px` }}>
            {popupTitle}
          </div>

          {this._likeFieldAvailable && (
            <div class={'like-container'} id={oId.concat('like')} slot="content-end">
              <span>{this._abbreviatedLikeCount}</span>
              <calcite-icon icon="thumbs-up" scale="s" />
              <calcite-tooltip overlayPositioning="fixed" placement="top" referenceElement={oId.concat('like')}>
                {formattedLikeCount}
              </calcite-tooltip>
            </div>
          )}

          <calcite-icon flipRtl icon="chevron-right" scale="s" slot="content-end" />
        </calcite-list-item>
      );
    } else {
      return undefined;
    }
  }

  /**
   *
   * @param feature Each individual feature instance to be listed
   * @returns user information
   * @protected
   */
  protected async getUserInformation(feature: __esri.Graphic): Promise<any> {
    let creatorField = this._selectedLayer?.editFieldsInfo?.creatorField;
    if (creatorField) {
      if (feature.attributes.hasOwnProperty(creatorField.toLowerCase())) {
        creatorField = creatorField.toLowerCase();
      } else if (feature.attributes.hasOwnProperty(creatorField.toUpperCase())) {
        creatorField = creatorField.toUpperCase();
      }
      //get the user information
      let url = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${feature.attributes[creatorField]}?f=json&returnUserLicensedItems=true`;
      const userToken = (this.mapView.map as any).portalItem.portal?.credential?.token;
      if (userToken) {
        url += `&token=${userToken}`;
      }
      const data = await fetch(url);
      const userInfo = await data.json();
      //construct the url to get the user profile image
      const userName = userInfo?.username ?? feature.attributes[creatorField];
      let userProfileUrl = `${this.esriConfig.portalUrl}/sharing/rest/community/users/${userName}/info/blob.png`;
      if (userInfo?.access && userToken) {
        userProfileUrl += `?token=${userToken}`;
      }
      userInfo.userProfileUrl = userProfileUrl;
      return userInfo;
    } else {
      return undefined;
    }
  }

  /**
   * Creates a feature symbology
   *
   * @param feature Each individual feature
   * @returns Feature symbology
   * @protected
   */
  protected async getFeatureSymbol(feature: __esri.Graphic): Promise<HTMLDivElement> {
    const nodeHtml = document.createElement('div');
    await this.symbolUtils.getDisplayedSymbol(feature).then(async symbol => {
      symbol &&
        (await this.symbolUtils?.renderPreviewHTML(symbol as __esri.symbolsSymbol, {
          node: nodeHtml,
        }));
      if (nodeHtml.children?.length) {
        const imgOrSvgElm = nodeHtml.children[0];
        if (imgOrSvgElm) {
          const height = Number(imgOrSvgElm.getAttribute('height'));
          const width = Number(imgOrSvgElm.getAttribute('width'));
          if (width > 30) {
            imgOrSvgElm.setAttribute('width', '30');
          }
          if (height > 30) {
            imgOrSvgElm.setAttribute('height', '30');
          }
          imgOrSvgElm.setAttribute('viewBox', `0 0 ${width} ${height}`);
        }
      }
    });
    return nodeHtml;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof FeatureList_T9n;
  // }

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('selectedLayerId')) {
      this.selectedLayerWatchHandler();
    }

    if (changes.has('sortingInfo')) {
      this.sortingInfoWatchHandler();
    }

    if (changes.has('whereClause')) {
      this.whereClauseHandler();
    }

    if (changes.has('filterByMapExtent') && (this.hasUpdated || this.filterByMapExtent !== false)) {
      this.filterByMapExtentHandler(this.filterByMapExtent);
    }
  }
}
