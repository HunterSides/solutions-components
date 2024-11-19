# delete-dialog



<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                                                                                                 | Type           | Default     |
| -------- | --------- | --------------------------------------------------------------------------------------------------------------------------- | -------------- | ----------- |
| `ids`    | --        | number[]: The ids that would be deleted                                                                                     | `any[]`        | `[]`        |
| `layer`  | --        | esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html | `FeatureLayer` | `undefined` |
| `locale` | `locale`  | string: Locale to use for translation of stings in the UI                                                                   | `string`       | `undefined` |
| `open`   | `open`    | boolean: When true the delete dialog will be displayed                                                                      | `boolean`      | `false`     |


## Events

| Event               | Description                                       | Type                                         |
| ------------------- | ------------------------------------------------- | -------------------------------------------- |
| `deleteDialogClose` | Emitted on demand when features have been deleted | `CustomEvent<void>`                          |
| `editsComplete`     | Emitted on demand when features have been deleted | `CustomEvent<"add" \| "delete" \| "update">` |


## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)
 - [delete-button](../delete-button)

### Depends on

- calcite-dialog
- calcite-button

### Graph
```mermaid
graph TD;
  delete-dialog --> calcite-dialog
  delete-dialog --> calcite-button
  calcite-dialog --> calcite-scrim
  calcite-dialog --> calcite-panel
  calcite-scrim --> calcite-loader
  calcite-panel --> calcite-action
  calcite-panel --> calcite-action-menu
  calcite-panel --> calcite-scrim
  calcite-action --> calcite-loader
  calcite-action --> calcite-icon
  calcite-action-menu --> calcite-action
  calcite-action-menu --> calcite-popover
  calcite-popover --> calcite-action
  calcite-popover --> calcite-icon
  calcite-button --> calcite-loader
  calcite-button --> calcite-icon
  crowdsource-manager --> delete-dialog
  delete-button --> delete-dialog
  style delete-dialog fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
