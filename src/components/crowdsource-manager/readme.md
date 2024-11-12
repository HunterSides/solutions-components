# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property                 | Attribute                    | Description | Type                                      | Default     |
| ------------------------ | ---------------------------- | ----------- | ----------------------------------------- | ----------- |
| `appLayout`              | `app-layout`                 |             | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `appProxies`             | `app-proxies`                |             | `any`                                     | `undefined` |
| `defaultLayerId`         | `default-layer-id`           |             | `string`                                  | `undefined` |
| `defaultWebmapId`        | `default-webmap-id`          |             | `string`                                  | `""`        |
| `enabledLayerIds`        | --                           |             | `string[]`                                | `[]`        |
| `enabledTableIds`        | --                           |             | `string[]`                                | `[]`        |
| `graphicIndex`           | `graphic-index`              |             | `number`                                  | `0`         |
| `hidden`                 | `hidden`                     |             | `boolean`                                 | `undefined` |
| `mapInfos`               | --                           |             | `IMapInfo[]`                              | `[]`        |
| `mapView`                | --                           |             | `MapView`                                 | `undefined` |
| `mapWidgetsIndex`        | `map-widgets-index`          |             | `number`                                  | `0`         |
| `open`                   | `open`                       |             | `boolean`                                 | `false`     |
| `selectedLayerIds`       | --                           |             | `string[]`                                | `[]`        |
| `showSingleLayerAsLabel` | `show-single-layer-as-label` |             | `boolean`                                 | `false`     |
| `showTables`             | `show-tables`                |             | `boolean`                                 | `undefined` |
| `showTablesDisabled`     | `show-tables-disabled`       |             | `boolean`                                 | `undefined` |
| `type`                   | `type`                       |             | `"combobox" \| "dropdown" \| "select"`    | `"select"`  |


## Events

| Event              | Description | Type                                                                         |
| ------------------ | ----------- | ---------------------------------------------------------------------------- |
| `selectionChanged` |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
