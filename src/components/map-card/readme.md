# map-card



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                    | Description | Type           | Default     |
| ------------------------- | ---------------------------- | ----------- | -------------- | ----------- |
| `appProxies`              | `app-proxies`                |             | `any`          | `undefined` |
| `defaultLayerId`          | `default-layer-id`           |             | `string`       | `undefined` |
| `defaultWebmapId`         | `default-webmap-id`          |             | `string`       | `""`        |
| `hidden`                  | `hidden`                     |             | `boolean`      | `undefined` |
| `mapInfo`                 | --                           |             | `IMapInfo`     | `undefined` |
| `mapInfos`                | --                           |             | `IMapInfo[]`   | `[]`        |
| `mapView`                 | --                           |             | `MapView`      | `undefined` |
| `mapWidgetsIndex`         | `map-widgets-index`          |             | `number`       | `0`         |
| `onlyShowUpdatableLayers` | `only-show-updatable-layers` |             | `boolean`      | `undefined` |
| `selectedFeaturesIds`     | --                           |             | `number[]`     | `undefined` |
| `selectedLayer`           | --                           |             | `FeatureLayer` | `undefined` |


## Events

| Event              | Description | Type                      |
| ------------------ | ----------- | ------------------------- |
| `beforeMapChanged` |             | `CustomEvent<void>`       |
| `mapChanged`       |             | `CustomEvent<IMapChange>` |


## Methods

### `updateLayer() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)

### Depends on

- [map-picker](../map-picker)
- [map-layer-picker](../map-layer-picker)
- calcite-progress

### Graph
```mermaid
graph TD;
  map-card --> map-picker
  map-card --> map-layer-picker
  map-card --> calcite-progress
  map-picker --> calcite-button
  map-picker --> calcite-tooltip
  map-picker --> calcite-action-bar
  map-picker --> calcite-list
  map-picker --> calcite-list-item
  calcite-button --> calcite-loader
  calcite-button --> calcite-icon
  calcite-action-bar --> calcite-action-group
  calcite-action-group --> calcite-action-menu
  calcite-action-group --> calcite-action
  calcite-action-menu --> calcite-action
  calcite-action-menu --> calcite-popover
  calcite-action --> calcite-loader
  calcite-action --> calcite-icon
  calcite-popover --> calcite-action
  calcite-popover --> calcite-icon
  calcite-list --> calcite-scrim
  calcite-list --> calcite-stack
  calcite-list --> calcite-filter
  calcite-scrim --> calcite-loader
  calcite-filter --> calcite-input
  calcite-input --> calcite-progress
  calcite-input --> calcite-icon
  calcite-list-item --> calcite-icon
  calcite-list-item --> calcite-handle
  calcite-list-item --> calcite-action
  calcite-handle --> calcite-icon
  map-layer-picker --> calcite-notice
  map-layer-picker --> calcite-tooltip
  map-layer-picker --> calcite-icon
  map-layer-picker --> calcite-label
  map-layer-picker --> calcite-select
  map-layer-picker --> calcite-combobox
  map-layer-picker --> calcite-dropdown
  map-layer-picker --> calcite-dropdown-group
  map-layer-picker --> calcite-action
  map-layer-picker --> calcite-button
  map-layer-picker --> calcite-combobox-item
  map-layer-picker --> calcite-option
  map-layer-picker --> calcite-dropdown-item
  calcite-notice --> calcite-icon
  calcite-select --> calcite-icon
  calcite-combobox --> calcite-combobox-item
  calcite-combobox --> calcite-chip
  calcite-combobox --> calcite-icon
  calcite-combobox-item --> calcite-icon
  calcite-chip --> calcite-icon
  calcite-dropdown-item --> calcite-icon
  crowdsource-manager --> map-card
  style map-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
