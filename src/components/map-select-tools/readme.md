# map-select-tools



<!-- Auto Generated Below -->


## Properties

| Property                     | Attribute                        | Description                                                                                                                                                | Type                                            | Default               |
| ---------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------- |
| `bufferColor`                | `buffer-color`                   | string \| number[] \|  object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html                               | `any`                                           | `[227, 139, 79, 0.8]` |
| `bufferOutlineColor`         | `buffer-outline-color`           | string \| number[] \| object with r, g, b, a: https://developers.arcgis.com/javascript/latest/api-reference/esri-Color.html                                | `any`                                           | `[255, 255, 255]`     |
| `customLabelEnabled`         | `custom-label-enabled`           | boolean: When true the user can define a name for each notification list                                                                                   | `boolean`                                       | `undefined`           |
| `defaultBufferDistance`      | `default-buffer-distance`        | number: The default value to show for the buffer distance                                                                                                  | `number`                                        | `undefined`           |
| `defaultBufferUnit`          | `default-buffer-unit`            | number: The default value to show for the buffer unit                                                                                                      | `"feet" \| "kilometers" \| "meters" \| "miles"` | `undefined`           |
| `enableLayerFeatures`        | `enable-layer-features`          | boolean: When true users will be allowed to optionally use features from a layer as the selection geometry                                                 | `boolean`                                       | `true`                |
| `enableLayerFeaturesOnLoad`  | `enable-layer-features-on-load`  | boolean: When true the use features from a layer options will be enabled when the component loads                                                          | `boolean`                                       | `false`               |
| `enableSearchDistance`       | `enable-search-distance`         | boolean: When true users will be allowed to optionally create a buffer around the selection geometry                                                       | `boolean`                                       | `true`                |
| `enableSearchDistanceOnLoad` | `enable-search-distance-on-load` | boolean: When true the serach distance options will be enabled when the component loads                                                                    | `boolean`                                       | `false`               |
| `enableSketchTools`          | `enable-sketch-tools`            | boolean: When true sketch tools will be provided to allow users to draw a selection geometry                                                               | `boolean`                                       | `true`                |
| `enabledLayerIds`            | --                               | string[]: Optional list of enabled layer ids  If empty all layers will be available                                                                        | `string[]`                                      | `[]`                  |
| `geometries`                 | --                               | esri/geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry.html                                                            | `Geometry[]`                                    | `[]`                  |
| `isUpdate`                   | `is-update`                      | boolean: When true a new label is not generated for the stored selection set                                                                               | `boolean`                                       | `false`               |
| `layerViews`                 | --                               | esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html                  | `FeatureLayerView[]`                            | `[]`                  |
| `locale`                     | `locale`                         | string: The current user locale.                                                                                                                           | `string`                                        | `undefined`           |
| `mapView`                    | --                               | esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html                                                  | `MapView`                                       | `undefined`           |
| `noResultText`               | `no-result-text`                 | string: The value to show for no results when left empty the default text "0 selected features from {layerTitle}" will be shown                            | `string`                                        | `undefined`           |
| `searchConfiguration`        | --                               | ISearchConfiguration: Configuration details for the Search widget                                                                                          | `ISearchConfiguration`                          | `undefined`           |
| `searchDistanceEnabled`      | `search-distance-enabled`        | boolean: when true buffer tools controls are enabled                                                                                                       | `boolean`                                       | `false`               |
| `selectLayerView`            | --                               | esri/views/layers/FeatureLayerView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-FeatureLayerView.html                  | `FeatureLayerView`                              | `undefined`           |
| `selectionLayerIds`          | --                               | string[]: List of layer ids that should be shown as potential selection layers when skectching with "Use layer features" option                            | `string[]`                                      | `[]`                  |
| `selectionSet`               | --                               | utils/interfaces/ISelectionSet: Used to store key details about any selections that have been made.                                                        | `ISelectionSet`                                 | `undefined`           |
| `sketchLineSymbol`           | --                               | esri/symbols/SimpleLineSymbol \| JSON representation : https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleLineSymbol.html    | `SimpleLineSymbol`                              | `undefined`           |
| `sketchPointSymbol`          | --                               | esri/symbols/SimpleMarkerSymbol \| JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleMarkerSymbol.html | `SimpleMarkerSymbol`                            | `undefined`           |
| `sketchPolygonSymbol`        | --                               | esri/symbols/SimpleFillSymbol \| JSON representation: https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-SimpleFillSymbol.html     | `SimpleFillSymbol`                              | `undefined`           |
| `useLayerFeaturesEnabled`    | `use-layer-features-enabled`     | boolean: when true drawn graphics will be used to select features                                                                                          | `boolean`                                       | `false`               |


## Events

| Event                | Description                                       | Type                  |
| -------------------- | ------------------------------------------------- | --------------------- |
| `selectionSetChange` | Emitted on demand when the selection set changes. | `CustomEvent<number>` |


## Methods

### `clearSelection() => Promise<void>`

Clear any selection results

#### Returns

Type: `Promise<void>`

Promise when the results have been cleared

### `getSelection() => Promise<ISelectionSet>`

Get the new selection set

#### Returns

Type: `Promise<ISelectionSet>`

Promise with the new selection set


## Dependencies

### Used by

 - [public-notification](../public-notification)

### Depends on

- [map-draw-tools](../map-draw-tools)
- [buffer-tools](../buffer-tools)
- [map-layer-picker](../map-layer-picker)

### Graph
```mermaid
graph TD;
  map-select-tools --> map-draw-tools
  map-select-tools --> buffer-tools
  map-select-tools --> map-layer-picker
  public-notification --> map-select-tools
  style map-select-tools fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
