# map-picker



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute       | Description | Type         | Default     |
| ------------- | --------------- | ----------- | ------------ | ----------- |
| `isMapLayout` | `is-map-layout` |             | `boolean`    | `undefined` |
| `locale`      | `locale`        |             | `string`     | `undefined` |
| `mapInfos`    | --              |             | `IMapInfo[]` | `[]`        |


## Events

| Event           | Description | Type                    |
| --------------- | ----------- | ----------------------- |
| `mapInfoChange` |             | `CustomEvent<IMapInfo>` |


## Methods

### `close() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `setMapByID(id: string) => Promise<void>`



#### Parameters

| Name | Type     | Description |
| ---- | -------- | ----------- |
| `id` | `string` |             |

#### Returns

Type: `Promise<void>`



### `toggle(mapListExpanded: boolean) => Promise<void>`



#### Parameters

| Name              | Type      | Description |
| ----------------- | --------- | ----------- |
| `mapListExpanded` | `boolean` |             |

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [map-card](../map-card)

### Graph
```mermaid
graph TD;
  map-card --> map-picker
  style map-picker fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
