# edit-card



<!-- Auto Generated Below -->


## Properties

| Property             | Attribute              | Description                                                                                               | Type        | Default     |
| -------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------- | ----------- | ----------- |
| `enableEditGeometry` | `enable-edit-geometry` | When true the geometry of the current feature will be editable                                            | `boolean`   | `false`     |
| `enableSnapping`     | `enable-snapping`      | When true the snapping options will be exposed                                                            | `boolean`   | `false`     |
| `graphicIndex`       | `graphic-index`        | The index of the current graphic                                                                          | `number`    | `0`         |
| `graphics`           | --                     | esri/Graphic[]: https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html           | `Graphic[]` | `undefined` |
| `locale`             | `locale`               | string: Locale to use for translation of stings in the UI                                                 | `string`    | `undefined` |
| `mapView`            | --                     | esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html | `MapView`   | `undefined` |
| `open`               | `open`                 | When true the component is displayed                                                                      | `boolean`   | `false`     |


## Events

| Event               | Description                                                                                                                                       | Type                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `closeEdit`         | Emitted on demand when the Editor widget should be closed                                                                                         | `CustomEvent<void>`      |
| `editorInitialized` | Emit the Editor when it is initialized                                                                                                            | `CustomEvent<Editor>`    |
| `editsComplete`     | Emitted on demand when edits are completed on current edit layer                                                                                  | `CustomEvent<void>`      |
| `refreshGraphics`   | Emitted on demand when the editor is closed to handle things like attachment updates that don't fire the standard edit update event when complete | `CustomEvent<Graphic[]>` |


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
