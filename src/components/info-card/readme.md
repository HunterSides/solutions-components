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

### Depends on

- [edit-card](../edit-card)

### Graph
```mermaid
graph TD;
  info-card --> edit-card
  card-manager --> info-card
  style info-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
