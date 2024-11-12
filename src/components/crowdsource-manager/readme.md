# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property           | Attribute       | Description | Type         | Default     |
| ------------------ | --------------- | ----------- | ------------ | ----------- |
| `enabledLayerIds`  | --              |             | `string[]`   | `[]`        |
| `enabledTableIds`  | --              |             | `string[]`   | `[]`        |
| `graphicIndex`     | `graphic-index` |             | `number`     | `0`         |
| `mapInfos`         | --              |             | `IMapInfo[]` | `[]`        |
| `mapView`          | --              |             | `MapView`    | `undefined` |
| `open`             | `open`          |             | `boolean`    | `false`     |
| `selectedLayerIds` | --              |             | `string[]`   | `[]`        |


## Events

| Event              | Description | Type                                                                         |
| ------------------ | ----------- | ---------------------------------------------------------------------------- |
| `selectionChanged` |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
