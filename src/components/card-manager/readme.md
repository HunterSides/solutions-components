# card-manager



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                     | Description | Type           | Default      |
| ------------------------- | ----------------------------- | ----------- | -------------- | ------------ |
| `allowEditing`            | `allow-editing`               |             | `boolean`      | `true`       |
| `customInfoText`          | `custom-info-text`            |             | `string`       | `undefined`  |
| `enableCreateFeatures`    | `enable-create-features`      |             | `boolean`      | `true`       |
| `enableEditGeometry`      | `enable-edit-geometry`        |             | `boolean`      | `false`      |
| `graphicIndex`            | `graphic-index`               |             | `number`       | `0`          |
| `highlightEnabled`        | `highlight-enabled`           |             | `boolean`      | `true`       |
| `isLoading`               | `is-loading`                  |             | `boolean`      | `false`      |
| `isMobile`                | `is-mobile`                   |             | `boolean`      | `undefined`  |
| `layer`                   | --                            |             | `FeatureLayer` | `undefined`  |
| `locale`                  | `locale`                      |             | `string`       | `undefined`  |
| `mapView`                 | --                            |             | `MapView`      | `undefined`  |
| `open`                    | `open`                        |             | `boolean`      | `false`      |
| `paginationEnabled`       | `pagination-enabled`          |             | `boolean`      | `true`       |
| `position`                | `position`                    |             | `string`       | `'absolute'` |
| `selectedFeaturesIds`     | --                            |             | `number[]`     | `undefined`  |
| `selectingFeatureFromMap` | `selecting-feature-from-map`  |             | `boolean`      | `undefined`  |
| `zoomAndScrollToSelected` | `zoom-and-scroll-to-selected` |             | `boolean`      | `undefined`  |


## Events

| Event                      | Description | Type                                                                         |
| -------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `backFromCreateWorkFlow`   |             | `CustomEvent<void>`                                                          |
| `createWorkFlowStarted`    |             | `CustomEvent<void>`                                                          |
| `featureOrRecordSubmitted` |             | `CustomEvent<void>`                                                          |
| `popupClosed`              |             | `CustomEvent<void>`                                                          |
| `selectionChanged`         |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |


## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)

### Graph
```mermaid
graph TD;
  crowdsource-manager --> card-manager
  style card-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
