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

### Graph
```mermaid
graph TD;
  map-card --> map-picker
  map-card --> map-layer-picker
  crowdsource-manager --> map-card
  style map-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
