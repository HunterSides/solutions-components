# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute                       | Description | Type                                      | Default     |
| --------------------------- | ------------------------------- | ----------- | ----------------------------------------- | ----------- |
| `appLayout`                 | `app-layout`                    |             | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `appProxies`                | `app-proxies`                   |             | `any`                                     | `undefined` |
| `basemapConfig`             | --                              |             | `IBasemapConfig`                          | `undefined` |
| `coverPageEnabled`          | `cover-page-enabled`            |             | `boolean`                                 | `undefined` |
| `customInfoText`            | `custom-info-text`              |             | `string`                                  | `undefined` |
| `defaultAppLayout`          | `default-app-layout`            |             | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `defaultCenter`             | `default-center`                |             | `string`                                  | `""`        |
| `defaultGlobalId`           | `default-global-id`             |             | `string`                                  | `""`        |
| `defaultLayer`              | `default-layer`                 |             | `string`                                  | `""`        |
| `defaultLevel`              | `default-level`                 |             | `string`                                  | `""`        |
| `defaultOid`                | `default-oid`                   |             | `string`                                  | `""`        |
| `defaultWebmap`             | `default-webmap`                |             | `string`                                  | `""`        |
| `enableAutoRefresh`         | `enable-auto-refresh`           |             | `boolean`                                 | `false`     |
| `enableBasemap`             | `enable-basemap`                |             | `boolean`                                 | `true`      |
| `enableCSV`                 | `enable-c-s-v`                  |             | `boolean`                                 | `true`      |
| `enableColumnReorder`       | `enable-column-reorder`         |             | `boolean`                                 | `true`      |
| `enableFloorFilter`         | `enable-floor-filter`           |             | `boolean`                                 | `true`      |
| `enableFullscreen`          | `enable-fullscreen`             |             | `boolean`                                 | `true`      |
| `enableHome`                | `enable-home`                   |             | `boolean`                                 | `true`      |
| `enableLegend`              | `enable-legend`                 |             | `boolean`                                 | `true`      |
| `enableSearch`              | `enable-search`                 |             | `boolean`                                 | `true`      |
| `enableShare`               | `enable-share`                  |             | `boolean`                                 | `false`     |
| `enableZoom`                | `enable-zoom`                   |             | `boolean`                                 | `true`      |
| `introductionWindowEnabled` | `introduction-window-enabled`   |             | `boolean`                                 | `false`     |
| `locale`                    | `locale`                        |             | `string`                                  | `undefined` |
| `mapInfos`                  | --                              |             | `IMapInfo[]`                              | `[]`        |
| `onlyShowUpdatableLayers`   | `only-show-updatable-layers`    |             | `boolean`                                 | `true`      |
| `popupHeaderColor`          | `popup-header-color`            |             | `string`                                  | `undefined` |
| `popupHeaderHoverColor`     | `popup-header-hover-color`      |             | `string`                                  | `undefined` |
| `popupHeaderHoverTextColor` | `popup-header-hover-text-color` |             | `string`                                  | `undefined` |
| `popupHeaderTextColor`      | `popup-header-text-color`       |             | `string`                                  | `undefined` |
| `searchConfiguration`       | --                              |             | `ISearchConfiguration`                    | `undefined` |
| `shareIncludeEmbed`         | `share-include-embed`           |             | `boolean`                                 | `undefined` |
| `shareIncludeSocial`        | `share-include-social`          |             | `boolean`                                 | `undefined` |
| `showNewestFirst`           | `show-newest-first`             |             | `boolean`                                 | `true`      |
| `theme`                     | `theme`                         |             | `"dark" \| "light"`                       | `"light"`   |
| `zoomAndScrollToSelected`   | `zoom-and-scroll-to-selected`   |             | `boolean`                                 | `false`     |
| `zoomToScale`               | `zoom-to-scale`                 |             | `number`                                  | `undefined` |


## Events

| Event                    | Description | Type                    |
| ------------------------ | ----------- | ----------------------- |
| `featureSelectionChange` |             | `CustomEvent<number[]>` |
| `showCoverPage`          |             | `CustomEvent<void>`     |
| `showIntroductionWindow` |             | `CustomEvent<void>`     |


## Dependencies

### Depends on

- [map-card](../map-card)
- [card-manager](../card-manager)

### Graph
```mermaid
graph TD;
  crowdsource-manager --> map-card
  crowdsource-manager --> card-manager
  map-card --> map-picker
  map-card --> map-layer-picker
  card-manager --> info-card
  info-card --> edit-card
  style crowdsource-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
