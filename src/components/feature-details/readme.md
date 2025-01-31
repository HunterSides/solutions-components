# feature-details



<!-- Auto Generated Below -->


## Properties

| Property                      | Attribute                          | Description                                                                                               | Type                | Default     |
| ----------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| `enableSnapping`              | `enable-snapping`                  | When true the snapping options will be exposed                                                            | `boolean`           | `false`     |
| `graphics`                    | --                                 | esri/Graphic: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html             | `Graphic[]`         | `undefined` |
| `layerItemsHash`              | --                                 | ILayerItemsHash: LayerDetailsHash for each layer in the map                                               | `ILayerItemsHash`   | `undefined` |
| `locale`                      | `locale`                           | string: Locale to use for translation of stings in the UI                                                 | `string`            | `undefined` |
| `mapView`                     | --                                 | esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html | `MapView`           | `undefined` |
| `reportingOptions`            | --                                 | IReportingOptions: Key options for reporting                                                              | `IReportingOptions` | `undefined` |
| `showFullCommentTitle`        | `show-full-comment-title`          | boolean: When false comment will shown in single line in the comments list                                | `boolean`           | `true`      |
| `showUserImageInCommentsList` | `show-user-image-in-comments-list` | boolean: When true the profile image of the comment creator will be shown in the comments list            | `boolean`           | `false`     |


## Events

| Event                    | Description                                                       | Type                                                                         |
| ------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `addComment`             | Emitted on demand when comment icon is clicked                    | `CustomEvent<void>`                                                          |
| `commentSelect`          | Emitted on demand when comment is selected using the feature-list | `CustomEvent<Graphic>`                                                       |
| `featureSelectionChange` | Emitted on demand when the selected index changes                 | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |
| `likeOrDislikeClicked`   | Emitted on demand when like or dislike button is clicked          | `CustomEvent<void>`                                                          |
| `loadingStatus`          | Emitted on demand when like or dislike button is clicked          | `CustomEvent<boolean>`                                                       |


## Methods

### `back() => Promise<void>`

Go to the previous feature in the features widget

#### Returns

Type: `Promise<void>`



### `next() => Promise<void>`

Go to the next feature in the features widget

#### Returns

Type: `Promise<void>`



### `refresh(graphic?: __esri.Graphic) => Promise<void>`

Refresh the features comments which will fetch like, dislike and update the component

#### Parameters

| Name      | Type      | Description |
| --------- | --------- | ----------- |
| `graphic` | `Graphic` |             |

#### Returns

Type: `Promise<void>`

Promise that resolves when the operation is complete

### `toggleListView() => Promise<void>`

Toggle the visibility of the features list view

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [crowdsource-reporter](../crowdsource-reporter)

### Depends on

- [info-card](../info-card)
- [feature-list](../feature-list)

### Graph
```mermaid
graph TD;
  feature-details --> info-card
  feature-details --> feature-list
  info-card --> delete-button
  info-card --> edit-card
  delete-button --> delete-dialog
  crowdsource-reporter --> feature-details
  style feature-details fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
