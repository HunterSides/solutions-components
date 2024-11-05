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

| Event             | Description | Type                     |
| ----------------- | ----------- | ------------------------ |
| `closeEdit`       |             | `CustomEvent<void>`      |
| `refreshGraphics` |             | `CustomEvent<Graphic[]>` |


## Dependencies

### Used by

 - [info-card](../info-card)

### Depends on

- calcite-notice
- calcite-loader

### Graph
```mermaid
graph TD;
  edit-card --> calcite-notice
  edit-card --> calcite-loader
  calcite-notice --> calcite-icon
  info-card --> edit-card
  style edit-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
