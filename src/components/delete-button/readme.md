# delete-button



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description                                                                                                                                 | Type                   | Default     |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `buttonType`   | `button-type`   | ButtonType (button \| action): Support usage as action or button                                                                            | `"action" \| "button"` | `"button"`  |
| `deleteDialog` | `delete-dialog` | calcite-dialog: Use this prop when using the button within a parent like a dropdown that would constrain the dialog and that is not desired | `any`                  | `undefined` |
| `disabled`     | `disabled`      | boolean: This overrides internal enable/disable logic that is based on checks if the layer supports delete                                  | `boolean`              | `false`     |
| `icon`         | `icon`          | string: The icon to display in the component                                                                                                | `string`               | `undefined` |
| `ids`          | --              | number[]: The ids that would be deleted                                                                                                     | `any[]`                | `[]`        |
| `layer`        | --              | esri/views/layers/FeatureLayer: https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html                 | `FeatureLayer`         | `undefined` |
| `locale`       | `locale`        | string: Locale to use for translation of stings in the UI                                                                                   | `string`               | `undefined` |


## Events

| Event           | Description                                       | Type                                         |
| --------------- | ------------------------------------------------- | -------------------------------------------- |
| `editsComplete` | Emitted on demand when features have been deleted | `CustomEvent<"add" \| "delete" \| "update">` |


## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)
 - [info-card](../info-card)

### Depends on

- [delete-dialog](../delete-dialog)

### Graph
```mermaid
graph TD;
  delete-button --> delete-dialog
  crowdsource-manager --> delete-button
  info-card --> delete-button
  style delete-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
