# map-layer-picker



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                    | Description | Type                                   | Default          |
| ------------------------- | ---------------------------- | ----------- | -------------------------------------- | ---------------- |
| `appearance`              | `appearance`                 |             | `"solid" \| "transparent"`             | `"transparent"`  |
| `defaultLayerId`          | `default-layer-id`           |             | `string`                               | `""`             |
| `display`                 | `display`                    |             | `"inline-block" \| "inline-flex"`      | `"inline-block"` |
| `enabledLayerIds`         | --                           |             | `string[]`                             | `[]`             |
| `enabledTableIds`         | --                           |             | `string[]`                             | `[]`             |
| `height`                  | `height`                     |             | `number`                               | `undefined`      |
| `isMobile`                | `is-mobile`                  |             | `boolean`                              | `undefined`      |
| `locale`                  | `locale`                     |             | `string`                               | `undefined`      |
| `mapView`                 | --                           |             | `MapView`                              | `undefined`      |
| `onlyShowUpdatableLayers` | `only-show-updatable-layers` |             | `boolean`                              | `undefined`      |
| `placeholderIcon`         | `placeholder-icon`           |             | `string`                               | `""`             |
| `scale`                   | `scale`                      |             | `"l" \| "m" \| "s"`                    | `"m"`            |
| `selectedIds`             | --                           |             | `string[]`                             | `[]`             |
| `showSingleLayerAsLabel`  | `show-single-layer-as-label` |             | `boolean`                              | `false`          |
| `showTables`              | `show-tables`                |             | `boolean`                              | `undefined`      |
| `showTablesDisabled`      | `show-tables-disabled`       |             | `boolean`                              | `undefined`      |
| `type`                    | `type`                       |             | `"combobox" \| "dropdown" \| "select"` | `"select"`       |


## Events

| Event                  | Description | Type                             |
| ---------------------- | ----------- | -------------------------------- |
| `idsFound`             |             | `CustomEvent<ILayerAndTableIds>` |
| `layerSelectionChange` |             | `CustomEvent<string[]>`          |
| `noLayersFound`        |             | `CustomEvent<void>`              |


## Methods

### `updateLayer() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [map-card](../map-card)

### Graph
```mermaid
graph TD;
  map-card --> map-layer-picker
  style map-layer-picker fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
