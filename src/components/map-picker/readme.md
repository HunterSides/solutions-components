# map-picker



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute       | Description                                               | Type         | Default     |
| ------------- | --------------- | --------------------------------------------------------- | ------------ | ----------- |
| `isMapLayout` | `is-map-layout` | boolean: when true map list will shown in half width.     | `boolean`    | `undefined` |
| `locale`      | `locale`        | string: Locale to use for translation of stings in the UI | `string`     | `undefined` |
| `mapInfos`    | --              | IMapInfo[]: array of map infos (name and id)              | `IMapInfo[]` | `[]`        |


## Events

| Event                 | Description                        | Type                            |
| --------------------- | ---------------------------------- | ------------------------------- |
| `beforeMapInfoChange` | Emitted before a new map is loaded | `CustomEvent<IBeforeMapChange>` |
| `mapInfoChange`       | Emitted when a new map is loaded   | `CustomEvent<IMapInfo>`         |


## Methods

### `close() => Promise<void>`

Closes the list

#### Returns

Type: `Promise<void>`



### `setMapByID(id: string, skipEditCheck?: boolean) => Promise<void>`



#### Parameters

| Name            | Type      | Description |
| --------------- | --------- | ----------- |
| `id`            | `string`  |             |
| `skipEditCheck` | `boolean` |             |

#### Returns

Type: `Promise<void>`



### `toggle(mapListExpanded: boolean) => Promise<void>`

Expands the list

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
