# layer-table



<!-- Auto Generated Below -->


## Properties

| Property                  | Attribute                     | Description                                                                                                                                                                                                                                                                                | Type                                      | Default     |
| ------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- | ----------- |
| `appLayout`               | `app-layout`                  | AppLayout: the current app layout                                                                                                                                                                                                                                                          | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `createFilterModal`       | `create-filter-modal`         | boolean: create filter modal optional (default true) boolean value to create filter modal in layer table                                                                                                                                                                                   | `boolean`                                 | `true`      |
| `defaultGlobalId`         | --                            | string: Global ID of the feature to select                                                                                                                                                                                                                                                 | `string[]`                                | `undefined` |
| `defaultLayerId`          | `default-layer-id`            | string: when provided this layer ID will be used when the app loads                                                                                                                                                                                                                        | `string`                                  | `undefined` |
| `defaultOid`              | --                            | number: when provided this will be used to select a feature in the table by default                                                                                                                                                                                                        | `number[]`                                | `undefined` |
| `enableAutoRefresh`       | `enable-auto-refresh`         | boolean: when true the layer table will auto refresh the data                                                                                                                                                                                                                              | `boolean`                                 | `undefined` |
| `enableCSV`               | `enable-c-s-v`                | boolean: when true the export to csv button will be available                                                                                                                                                                                                                              | `boolean`                                 | `undefined` |
| `enableColumnReorder`     | `enable-column-reorder`       | boolean: when true the layer table will support drag/drop of columns to adjust order                                                                                                                                                                                                       | `boolean`                                 | `true`      |
| `enableInlineEdit`        | `enable-inline-edit`          | boolean: when true edits can be applied directly within the table                                                                                                                                                                                                                          | `boolean`                                 | `undefined` |
| `enableShare`             | `enable-share`                | boolean: when true the share widget will be available                                                                                                                                                                                                                                      | `boolean`                                 | `undefined` |
| `honorMapFieldSettings`   | `honor-map-field-settings`    | boolean: when true we will honor field order and visibility that may have been defined in the map viewer if no field order is defined in the mapInfo.  Field order defined in the mapInfo as would be the case for Instant App configurations will always override this map level setting. | `boolean`                                 | `undefined` |
| `isMobile`                | `is-mobile`                   | When true the component will render an optimized view for mobile devices                                                                                                                                                                                                                   | `boolean`                                 | `undefined` |
| `locale`                  | `locale`                      | string: Locale to use for translation of stings in the UI                                                                                                                                                                                                                                  | `string`                                  | `undefined` |
| `mapHidden`               | `map-hidden`                  | boolean: when true the map is hidden and map specific controls should be hidden                                                                                                                                                                                                            | `boolean`                                 | `undefined` |
| `mapInfo`                 | --                            | IMapInfo: key configuration details about the current map                                                                                                                                                                                                                                  | `IMapInfo`                                | `undefined` |
| `mapView`                 | --                            | esri/views/View: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html                                                                                                                                                                                     | `MapView`                                 | `undefined` |
| `selectedIds`             | --                            | number[]: A list of ids that are currently selected                                                                                                                                                                                                                                        | `number[]`                                | `[]`        |
| `shareIncludeEmbed`       | `share-include-embed`         | boolean: When true the share options will include embed option                                                                                                                                                                                                                             | `boolean`                                 | `undefined` |
| `shareIncludeSocial`      | `share-include-social`        | boolean: When true the share options will include social media sharing                                                                                                                                                                                                                     | `boolean`                                 | `undefined` |
| `showNewestFirst`         | `show-newest-first`           | boolean: when true the table will be sorted by objectid in descending order by default                                                                                                                                                                                                     | `boolean`                                 | `undefined` |
| `showUpdatableLayersOnly` | `show-updatable-layers-only`  | boolean: When true only editable layers that support the update capability will be available                                                                                                                                                                                               | `boolean`                                 | `undefined` |
| `zoomAndScrollToSelected` | `zoom-and-scroll-to-selected` | boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table                                                                                                                                                                         | `boolean`                                 | `undefined` |
| `zoomToScale`             | `zoom-to-scale`               | number: default scale to zoom to when zooming to a single point feature                                                                                                                                                                                                                    | `number`                                  | `undefined` |


## Events

| Event                    | Description                                                   | Type                      |
| ------------------------ | ------------------------------------------------------------- | ------------------------- |
| `featureSelectionChange` | Emitted on demand when a layer is selected                    | `CustomEvent<number[]>`   |
| `showDelete`             | Emitted on demand when when the delete dialog should be shown | `CustomEvent<IDeleteIds>` |
| `toggleFilter`           | Emitted on demand when filter action is clicked               | `CustomEvent<void>`       |


## Methods

### `closeFilter() => Promise<void>`

Closes the filter

#### Returns

Type: `Promise<void>`



### `filterReset() => Promise<void>`

Reset the filter

#### Returns

Type: `Promise<void>`



### `filterUpdate(filterActive: boolean, keepTableUpdatingOnMapExtentChange?: boolean) => Promise<void>`

Updates the filter

#### Parameters

| Name                                 | Type      | Description |
| ------------------------------------ | --------- | ----------- |
| `filterActive`                       | `boolean` |             |
| `keepTableUpdatingOnMapExtentChange` | `boolean` |             |

#### Returns

Type: `Promise<void>`



### `refresh() => Promise<void>`

refresh the feature table

#### Returns

Type: `Promise<void>`



### `validateActiveEdits() => Promise<boolean>`

Validate if the editor has any pending edits

#### Returns

Type: `Promise<boolean>`



### `validateTableUpdate(shouldUpdateTableOnExtentChange: boolean) => Promise<void>`

Validate if the table should update

#### Parameters

| Name                              | Type      | Description |
| --------------------------------- | --------- | ----------- |
| `shouldUpdateTableOnExtentChange` | `boolean` |             |

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [crowdsource-manager](../crowdsource-manager)

### Depends on

- [map-layer-picker](../map-layer-picker)
- instant-apps-social-share
- instant-apps-filter-list

### Graph
```mermaid
graph TD;
  layer-table --> map-layer-picker
  layer-table --> instant-apps-social-share
  layer-table --> instant-apps-filter-list
  crowdsource-manager --> layer-table
  style layer-table fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
