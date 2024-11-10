# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute                       | Description | Type                                      | Default      |
| --------------------------- | ------------------------------- | ----------- | ----------------------------------------- | ------------ |
| `allowEditing`              | `allow-editing`                 |             | `boolean`                                 | `true`       |
| `appLayout`                 | `app-layout`                    |             | `"mapView" \| "splitView" \| "tableView"` | `undefined`  |
| `appProxies`                | `app-proxies`                   |             | `any`                                     | `undefined`  |
| `basemapConfig`             | --                              |             | `IBasemapConfig`                          | `undefined`  |
| `coverPageEnabled`          | `cover-page-enabled`            |             | `boolean`                                 | `undefined`  |
| `customInfoText`            | `custom-info-text`              |             | `string`                                  | `undefined`  |
| `defaultAppLayout`          | `default-app-layout`            |             | `"mapView" \| "splitView" \| "tableView"` | `undefined`  |
| `defaultCenter`             | `default-center`                |             | `string`                                  | `""`         |
| `defaultGlobalId`           | `default-global-id`             |             | `string`                                  | `""`         |
| `defaultLayer`              | `default-layer`                 |             | `string`                                  | `""`         |
| `defaultLevel`              | `default-level`                 |             | `string`                                  | `""`         |
| `defaultOid`                | `default-oid`                   |             | `string`                                  | `""`         |
| `defaultWebmap`             | `default-webmap`                |             | `string`                                  | `""`         |
| `enableAutoRefresh`         | `enable-auto-refresh`           |             | `boolean`                                 | `false`      |
| `enableBasemap`             | `enable-basemap`                |             | `boolean`                                 | `true`       |
| `enableCSV`                 | `enable-c-s-v`                  |             | `boolean`                                 | `true`       |
| `enableColumnReorder`       | `enable-column-reorder`         |             | `boolean`                                 | `true`       |
| `enableCreateFeatures`      | `enable-create-features`        |             | `boolean`                                 | `true`       |
| `enableEditGeometry`        | `enable-edit-geometry`          |             | `boolean`                                 | `false`      |
| `enableFloorFilter`         | `enable-floor-filter`           |             | `boolean`                                 | `true`       |
| `enableFullscreen`          | `enable-fullscreen`             |             | `boolean`                                 | `true`       |
| `enableHome`                | `enable-home`                   |             | `boolean`                                 | `true`       |
| `enableLegend`              | `enable-legend`                 |             | `boolean`                                 | `true`       |
| `enableSearch`              | `enable-search`                 |             | `boolean`                                 | `true`       |
| `enableShare`               | `enable-share`                  |             | `boolean`                                 | `false`      |
| `enableZoom`                | `enable-zoom`                   |             | `boolean`                                 | `true`       |
| `graphicIndex`              | `graphic-index`                 |             | `number`                                  | `0`          |
| `highlightEnabled`          | `highlight-enabled`             |             | `boolean`                                 | `true`       |
| `introductionWindowEnabled` | `introduction-window-enabled`   |             | `boolean`                                 | `false`      |
| `isLoading`                 | `is-loading`                    |             | `boolean`                                 | `false`      |
| `isMobile`                  | `is-mobile`                     |             | `boolean`                                 | `undefined`  |
| `locale`                    | `locale`                        |             | `string`                                  | `undefined`  |
| `mapInfos`                  | --                              |             | `IMapInfo[]`                              | `[]`         |
| `onlyShowUpdatableLayers`   | `only-show-updatable-layers`    |             | `boolean`                                 | `true`       |
| `open`                      | `open`                          |             | `boolean`                                 | `false`      |
| `paginationEnabled`         | `pagination-enabled`            |             | `boolean`                                 | `true`       |
| `popupHeaderColor`          | `popup-header-color`            |             | `string`                                  | `undefined`  |
| `popupHeaderHoverColor`     | `popup-header-hover-color`      |             | `string`                                  | `undefined`  |
| `popupHeaderHoverTextColor` | `popup-header-hover-text-color` |             | `string`                                  | `undefined`  |
| `popupHeaderTextColor`      | `popup-header-text-color`       |             | `string`                                  | `undefined`  |
| `position`                  | `position`                      |             | `string`                                  | `'absolute'` |
| `searchConfiguration`       | --                              |             | `ISearchConfiguration`                    | `undefined`  |
| `selectedFeaturesIds`       | --                              |             | `number[]`                                | `undefined`  |
| `selectingFeatureFromMap`   | `selecting-feature-from-map`    |             | `boolean`                                 | `undefined`  |
| `shareIncludeEmbed`         | `share-include-embed`           |             | `boolean`                                 | `undefined`  |
| `shareIncludeSocial`        | `share-include-social`          |             | `boolean`                                 | `undefined`  |
| `showNewestFirst`           | `show-newest-first`             |             | `boolean`                                 | `true`       |
| `theme`                     | `theme`                         |             | `"dark" \| "light"`                       | `"light"`    |
| `zoomAndScrollToSelected`   | `zoom-and-scroll-to-selected`   |             | `boolean`                                 | `false`      |
| `zoomToScale`               | `zoom-to-scale`                 |             | `number`                                  | `undefined`  |


## Events

| Event                      | Description | Type                                                                         |
| -------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `backFromCreateWorkFlow`   |             | `CustomEvent<void>`                                                          |
| `createWorkFlowStarted`    |             | `CustomEvent<void>`                                                          |
| `featureOrRecordSubmitted` |             | `CustomEvent<void>`                                                          |
| `selectionChanged`         |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |
| `showCoverPage`            |             | `CustomEvent<void>`                                                          |
| `showIntroductionWindow`   |             | `CustomEvent<void>`                                                          |


## Dependencies

### Depends on

- [map-card](../map-card)

### Graph
```mermaid
graph TD;
  crowdsource-manager --> map-card
  map-card --> map-picker
  map-card --> map-layer-picker
  style crowdsource-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
