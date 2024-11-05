# edit-card



<!-- Auto Generated Below -->


## Properties

| Property             | Attribute              | Description | Type        | Default     |
| -------------------- | ---------------------- | ----------- | ----------- | ----------- |
| `enableEditGeometry` | `enable-edit-geometry` |             | `boolean`   | `false`     |
| `graphicIndex`       | `graphic-index`        |             | `number`    | `0`         |
| `graphics`           | --                     |             | `Graphic[]` | `undefined` |
| `locale`             | `locale`               |             | `string`    | `undefined` |
| `mapView`            | --                     |             | `MapView`   | `undefined` |
| `open`               | `open`                 |             | `boolean`   | `false`     |


## Events

| Event       | Description | Type                |
| ----------- | ----------- | ------------------- |
| `closeEdit` |             | `CustomEvent<void>` |


## Dependencies

### Used by

 - [info-card](../info-card)

### Graph
```mermaid
graph TD;
  info-card --> edit-card
  style edit-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
