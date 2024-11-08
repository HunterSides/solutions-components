# card-manager



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                     | Description | Type           | Default     |
| ------------------------- | ----------------------------- | ----------- | -------------- | ----------- |
| `customInfoText`          | `custom-info-text`            |             | `string`       | `undefined` |
| `enableCreateFeatures`    | `enable-create-features`      |             | `boolean`      | `true`      |
| `enableEditGeometry`      | `enable-edit-geometry`        |             | `boolean`      | `false`     |
| `isMobile`                | `is-mobile`                   |             | `boolean`      | `undefined` |
| `layer`                   | --                            |             | `FeatureLayer` | `undefined` |
| `locale`                  | `locale`                      |             | `string`       | `undefined` |
| `mapView`                 | --                            |             | `MapView`      | `undefined` |
| `selectedFeaturesIds`     | --                            |             | `number[]`     | `undefined` |
| `selectingFeatureFromMap` | `selecting-feature-from-map`  |             | `boolean`      | `undefined` |
| `zoomAndScrollToSelected` | `zoom-and-scroll-to-selected` |             | `boolean`      | `undefined` |


## Events

| Event                      | Description | Type                |
| -------------------------- | ----------- | ------------------- |
| `backFromCreateWorkFlow`   |             | `CustomEvent<void>` |
| `createWorkFlowStarted`    |             | `CustomEvent<void>` |
| `featureOrRecordSubmitted` |             | `CustomEvent<void>` |


## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)

### Depends on

- [info-card](../info-card)

### Graph
```mermaid
graph TD;
  card-manager --> info-card
  info-card --> edit-card
  crowdsource-manager --> card-manager
  style card-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
