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

- calcite-shell
- [info-card](../info-card)
- calcite-flow-item
- calcite-panel
- calcite-notice
- calcite-button
- calcite-action
- [create-feature](../create-feature)

### Graph
```mermaid
graph TD;
  card-manager --> calcite-shell
  card-manager --> info-card
  card-manager --> calcite-flow-item
  card-manager --> calcite-panel
  card-manager --> calcite-notice
  card-manager --> calcite-button
  card-manager --> calcite-action
  card-manager --> create-feature
  info-card --> calcite-shell
  info-card --> calcite-loader
  info-card --> calcite-button
  info-card --> delete-button
  info-card --> calcite-tooltip
  info-card --> calcite-action
  info-card --> edit-card
  info-card --> calcite-alert
  info-card --> calcite-panel
  calcite-button --> calcite-loader
  calcite-button --> calcite-icon
  delete-button --> calcite-button
  delete-button --> calcite-action
  delete-button --> calcite-tooltip
  delete-button --> delete-dialog
  calcite-action --> calcite-loader
  calcite-action --> calcite-icon
  delete-dialog --> calcite-modal
  delete-dialog --> calcite-button
  calcite-modal --> calcite-scrim
  calcite-modal --> calcite-icon
  calcite-scrim --> calcite-loader
  calcite-alert --> calcite-icon
  calcite-alert --> calcite-chip
  calcite-chip --> calcite-icon
  calcite-panel --> calcite-action
  calcite-panel --> calcite-action-menu
  calcite-panel --> calcite-scrim
  calcite-action-menu --> calcite-action
  calcite-action-menu --> calcite-popover
  calcite-popover --> calcite-action
  calcite-popover --> calcite-icon
  calcite-flow-item --> calcite-action
  calcite-flow-item --> calcite-panel
  calcite-notice --> calcite-icon
  create-feature --> calcite-notice
  create-feature --> calcite-loader
  crowdsource-manager --> card-manager
  style card-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
