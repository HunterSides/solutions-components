# refine-selection



<!-- Auto Generated Below -->


## Properties

| Property              | Attribute | Description                                                                                                                                                | Type                 | Default     |
| --------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------- |
| `addresseeLayer`      | --        | esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html                  | `FeatureLayerView`   | `undefined` |
| `enabledLayerIds`     | --        | string[]: Optional list of enabled layer ids  If empty all layers will be available                                                                        | `string[]`           | `[]`        |
| `locale`              | `locale`  | string: The current user locale.                                                                                                                           | `string`             | `undefined` |
| `mapView`             | --        | esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html                                                  | `MapView`            | `undefined` |
| `selectionSets`       | --        | utils/interfaces/ISelectionSet: An array of user defined selection sets                                                                                    | `ISelectionSet[]`    | `[]`        |
| `sketchLineSymbol`    | --        | esri/symbols/SimpleLineSymbol \| JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html    | `SimpleLineSymbol`   | `undefined` |
| `sketchPointSymbol`   | --        | esri/symbols/SimpleMarkerSymbol \| JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html | `SimpleMarkerSymbol` | `undefined` |
| `sketchPolygonSymbol` | --        | esri/symbols/SimpleFillSymbol \| JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html     | `SimpleFillSymbol`   | `undefined` |


## Events

| Event                    | Description                                      | Type                           |
| ------------------------ | ------------------------------------------------ | ------------------------------ |
| `selectionLoadingChange` | Emitted on demand when selection starts or ends. | `CustomEvent<boolean>`         |
| `selectionSetsChanged`   | Emitted on demand when selection sets change.    | `CustomEvent<ISelectionSet[]>` |


## Dependencies

### Used by

 - [public-notification](../public-notification)

### Depends on

- [map-layer-picker](../map-layer-picker)
- [map-draw-tools](../map-draw-tools)

### Graph
```mermaid
graph TD;
  refine-selection --> map-layer-picker
  refine-selection --> map-draw-tools
  public-notification --> refine-selection
  style refine-selection fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
