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

### Graph
```mermaid
graph TD;
  crowdsource-manager --> delete-dialog
  delete-button --> delete-dialog
  style delete-dialog fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
