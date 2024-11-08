# info-card



<!-- Auto Generated Below -->


## Properties

| Property            | Attribute            | Description | Type        | Default      |
| ------------------- | -------------------- | ----------- | ----------- | ------------ |
| `allowEditing`      | `allow-editing`      |             | `boolean`   | `true`       |
| `graphics`          | --                   |             | `Graphic[]` | `undefined`  |
| `highlightEnabled`  | `highlight-enabled`  |             | `boolean`   | `true`       |
| `isLoading`         | `is-loading`         |             | `boolean`   | `undefined`  |
| `mapView`           | --                   |             | `MapView`   | `undefined`  |
| `paginationEnabled` | `pagination-enabled` |             | `boolean`   | `true`       |
| `position`          | `position`           |             | `string`    | `'absolute'` |


## Events

| Event              | Description | Type                                                                         |
| ------------------ | ----------- | ---------------------------------------------------------------------------- |
| `popupClosed`      |             | `CustomEvent<void>`                                                          |
| `selectionChanged` |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |


## Dependencies

### Used by

 - [card-manager](../card-manager)
 - [crowdsource-reporter](../crowdsource-reporter)
 - [feature-details](../feature-details)

### Depends on

- calcite-shell
- calcite-button
- [edit-card](../edit-card)

### Graph
```mermaid
graph TD;
  info-card --> calcite-shell
  info-card --> calcite-button
  info-card --> edit-card
  calcite-button --> calcite-loader
  calcite-button --> calcite-icon
  card-manager --> info-card
  crowdsource-reporter --> info-card
  feature-details --> info-card
  style info-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
