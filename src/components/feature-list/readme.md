# feature-list



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                     | Description                                                                                                                                          | Type                 | Default     |
| ------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------- |
| `applyLayerViewFilter`    | `apply-layer-view-filter`     | boolean: If true will consider the FeatureFilter applied on the layerview                                                                            | `boolean`            | `false`     |
| `filterByMapExtent`       | `filter-by-map-extent`        | boolean: when true the feature from map view extent will shown                                                                                       | `boolean`            | `false`     |
| `highlightOnHover`        | `highlight-on-hover`          | boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight when hover on Feature in list                  | `boolean`            | `false`     |
| `highlightOnMap`          | `highlight-on-map`            | boolean: Highlight feature on map optional (default false) boolean to indicate if we should highlight and zoom to the extent of the feature geometry | `boolean`            | `false`     |
| `locale`                  | `locale`                      | string: Locale to use for translation of stings in the UI                                                                                            | `string`             | `undefined` |
| `mapView`                 | --                            | esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html                                               | `MapView`            | `undefined` |
| `noFeaturesFoundMsg`      | `no-features-found-msg`       | string: Message to be displayed when features are not found                                                                                          | `string`             | `undefined` |
| `pageSize`                | `page-size`                   | number: Number features to be fetched per page, by default 100 features will be fetched                                                              | `number`             | `100`       |
| `reportingOptions`        | --                            | IReportingOptions: Key options for reporting                                                                                                         | `IReportingOptions`  | `undefined` |
| `selectedLayerId`         | `selected-layer-id`           | string: Layer id of the feature layer to show the list                                                                                               | `string`             | `undefined` |
| `showErrorWhenNoFeatures` | `show-error-when-no-features` | boolean: If true will show error msg when features are not present                                                                                   | `boolean`            | `true`      |
| `showFeatureSymbol`       | `show-feature-symbol`         | boolean: If true display's feature symbol on each feature item                                                                                       | `boolean`            | `false`     |
| `showFullTitle`           | `show-full-title`             | boolean: When false popup title will shown in single line                                                                                            | `boolean`            | `true`      |
| `showInitialLoading`      | `show-initial-loading`        | boolean: Show initial loading indicator when creating list                                                                                           | `boolean`            | `true`      |
| `showUserImageInList`     | `show-user-image-in-list`     | boolean: If true display's profile img on each feature item                                                                                          | `boolean`            | `false`     |
| `sortingInfo`             | --                            | ISortingInfo: Sorting field and order using which features list will be sorted                                                                       | `ISortingInfo`       | `undefined` |
| `textSize`                | `text-size`                   | string(small/large): Controls the font size of the title                                                                                             | `"large" \| "small"` | `"large"`   |
| `whereClause`             | `where-clause`                | string: where clause to filter the features list                                                                                                     | `string`             | `undefined` |


## Events

| Event           | Description                                               | Type                   |
| --------------- | --------------------------------------------------------- | ---------------------- |
| `featureSelect` | Emitted on demand when feature is selected using the list | `CustomEvent<Graphic>` |


## Methods

### `refresh(maintainPageState?: boolean) => Promise<void>`

Refresh the feature list which will fetch the latest features and update the features list

#### Parameters

| Name                | Type      | Description                                        |
| ------------------- | --------- | -------------------------------------------------- |
| `maintainPageState` | `boolean` | If true feature list page state will be maintained |

#### Returns

Type: `Promise<void>`

Promise that resolves when the operation is complete


## Dependencies

### Used by

 - [crowdsource-reporter](../crowdsource-reporter)
 - [feature-details](../feature-details)

### Graph
```mermaid
graph TD;
  crowdsource-reporter --> feature-list
  feature-details --> feature-list
  style feature-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
