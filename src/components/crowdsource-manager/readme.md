# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute                       | Description                                                                                                                                                                                                                                                                                        | Type                                      | Default     |
| --------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------- |
| `appLayout`                 | `app-layout`                    | AppLayout: The type of layout the application should use. Valid values: "mapView" or "tableView" or "splitView"                                                                                                                                                                                    | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `appProxies`                | `app-proxies`                   | Array of objects containing proxy information for premium platform services.                                                                                                                                                                                                                       | `any`                                     | `undefined` |
| `basemapConfig`             | --                              | IBasemapConfig: List of any basemaps to filter out from the basemap widget                                                                                                                                                                                                                         | `IBasemapConfig`                          | `undefined` |
| `coverPageEnabled`          | `cover-page-enabled`            | boolean: When true a cover page has been enabled in the consuming application. Also when true a floating button will be shown in the lower right of the window that will emit an event when clicked that the consuming application can respond to that will open the cover page.                   | `boolean`                                 | `undefined` |
| `customInfoText`            | `custom-info-text`              | string: custom notification text to display in the card manager                                                                                                                                                                                                                                    | `string`                                  | `undefined` |
| `defaultAppLayout`          | `default-app-layout`            | string: default layout the application should use                                                                                                                                                                                                                                                  | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `defaultCenter`             | `default-center`                | string: default center point values for the map ; delimited x;y pair                                                                                                                                                                                                                               | `string`                                  | `""`        |
| `defaultGlobalId`           | `default-global-id`             | string: Global ID of the feature to select                                                                                                                                                                                                                                                         | `string`                                  | `""`        |
| `defaultLayer`              | `default-layer`                 | string: when provided this layer ID will be used when the app loads                                                                                                                                                                                                                                | `string`                                  | `""`        |
| `defaultLevel`              | `default-level`                 | string: default zoom level                                                                                                                                                                                                                                                                         | `string`                                  | `""`        |
| `defaultOid`                | `default-oid`                   | string: Object ID of feature to select                                                                                                                                                                                                                                                             | `string`                                  | `""`        |
| `defaultWebmap`             | `default-webmap`                | string: Item ID of the web map that should be selected by default                                                                                                                                                                                                                                  | `string`                                  | `""`        |
| `enableAutoRefresh`         | `enable-auto-refresh`           | boolean: when true the layer table will auto refresh the data                                                                                                                                                                                                                                      | `boolean`                                 | `false`     |
| `enableBasemap`             | `enable-basemap`                | boolean: when true the basemap widget will be available                                                                                                                                                                                                                                            | `boolean`                                 | `true`      |
| `enableCSV`                 | `enable-c-s-v`                  | boolean: when true the export to csv button will be available                                                                                                                                                                                                                                      | `boolean`                                 | `true`      |
| `enableColumnReorder`       | `enable-column-reorder`         | boolean: when true the layer table will support drag/drop of columns to adjust order                                                                                                                                                                                                               | `boolean`                                 | `true`      |
| `enableFloorFilter`         | `enable-floor-filter`           | boolean: when true the fullscreen widget will be available                                                                                                                                                                                                                                         | `boolean`                                 | `true`      |
| `enableFullscreen`          | `enable-fullscreen`             | boolean: when true the fullscreen widget will be available                                                                                                                                                                                                                                         | `boolean`                                 | `true`      |
| `enableHome`                | `enable-home`                   | boolean: when true the home widget will be available                                                                                                                                                                                                                                               | `boolean`                                 | `true`      |
| `enableLegend`              | `enable-legend`                 | boolean: when true the legend widget will be available                                                                                                                                                                                                                                             | `boolean`                                 | `true`      |
| `enableSearch`              | `enable-search`                 | boolean: when true the search widget will be available                                                                                                                                                                                                                                             | `boolean`                                 | `true`      |
| `enableShare`               | `enable-share`                  | boolean: when true the share widget will be available                                                                                                                                                                                                                                              | `boolean`                                 | `false`     |
| `enableSnapping`            | `enable-snapping`               | When true the snapping options will be exposed                                                                                                                                                                                                                                                     | `boolean`                                 | `true`      |
| `enableZoom`                | `enable-zoom`                   | boolean: when true the zoom widget will be available                                                                                                                                                                                                                                               | `boolean`                                 | `true`      |
| `honorMapFieldSettings`     | `honor-map-field-settings`      | boolean: when true we will honor field order and visibility that may have been defined in the map viewer if no field order is defined in the mapInfo.  Field order defined in the mapInfo as would be the case for Instant App configurations will always override this map level setting.         | `boolean`                                 | `false`     |
| `introductionWindowEnabled` | `introduction-window-enabled`   | boolean: When true a introduction window has been enabled in the consuming application. Also when true a floating button will be shown in the lower right of the window that will emit an event when clicked that the consuming application can respond to that will open the introduction window. | `boolean`                                 | `false`     |
| `locale`                    | `locale`                        | string: Locale to use for translation of stings in the UI                                                                                                                                                                                                                                          | `string`                                  | `undefined` |
| `mapInfos`                  | --                              | IMapInfo[]: array of map infos (name and id)                                                                                                                                                                                                                                                       | `IMapInfo[]`                              | `[]`        |
| `onlyShowUpdatableLayers`   | `only-show-updatable-layers`    | boolean: When true only editable layers that support the update capability will be available                                                                                                                                                                                                       | `boolean`                                 | `true`      |
| `popupHeaderColor`          | `popup-header-color`            | string: The background color to apply to the popup header                                                                                                                                                                                                                                          | `string`                                  | `undefined` |
| `popupHeaderHoverColor`     | `popup-header-hover-color`      | string: The color that will be displayed on hover when expanding the popup header                                                                                                                                                                                                                  | `string`                                  | `undefined` |
| `popupHeaderHoverTextColor` | `popup-header-hover-text-color` | string: The font color that will be displayed on hover when expanding the popup header                                                                                                                                                                                                             | `string`                                  | `undefined` |
| `popupHeaderTextColor`      | `popup-header-text-color`       | string: The font color to apply to the popup header                                                                                                                                                                                                                                                | `string`                                  | `undefined` |
| `searchConfiguration`       | --                              | ISearchConfiguration: Configuration details for the Search widget                                                                                                                                                                                                                                  | `ISearchConfiguration`                    | `undefined` |
| `shareIncludeEmbed`         | `share-include-embed`           | boolean: When true the share options will include embed option                                                                                                                                                                                                                                     | `boolean`                                 | `undefined` |
| `shareIncludeSocial`        | `share-include-social`          | boolean: When true the share options will include social media sharing                                                                                                                                                                                                                             | `boolean`                                 | `undefined` |
| `showNewestFirst`           | `show-newest-first`             | boolean: when true the table will be sorted by objectid in descending order by default                                                                                                                                                                                                             | `boolean`                                 | `true`      |
| `theme`                     | `theme`                         | theme: "light" \| "dark" theme to be used                                                                                                                                                                                                                                                          | `"dark" \| "light"`                       | `"light"`   |
| `zoomAndScrollToSelected`   | `zoom-and-scroll-to-selected`   | boolean: When true the selected feature will zoomed to in the map and the row will be scrolled to within the table                                                                                                                                                                                 | `boolean`                                 | `false`     |
| `zoomToScale`               | `zoom-to-scale`                 | number: default scale to zoom to when zooming to a single point feature                                                                                                                                                                                                                            | `number`                                  | `undefined` |


## Events

| Event                    | Description                                           | Type                |
| ------------------------ | ----------------------------------------------------- | ------------------- |
| `showCoverPage`          | Emitted on demand when a cover page button is clicked | `CustomEvent<void>` |
| `showIntroductionWindow` | Emitted on demand when a info button is clicked       | `CustomEvent<void>` |


## Dependencies

### Depends on

- [delete-button](../delete-button)
- [map-card](../map-card)
- [card-manager](../card-manager)
- [layer-table](../layer-table)
- [delete-dialog](../delete-dialog)
- instant-apps-filter-list

### Graph
```mermaid
graph TD;
  crowdsource-manager --> delete-button
  crowdsource-manager --> map-card
  crowdsource-manager --> card-manager
  crowdsource-manager --> layer-table
  crowdsource-manager --> delete-dialog
  crowdsource-manager --> instant-apps-filter-list
  delete-button --> delete-dialog
  map-card --> map-tools
  map-card --> map-picker
  map-card --> map-layer-picker
  map-card --> instant-apps-social-share
  map-tools --> basemap-gallery
  map-tools --> map-search
  map-tools --> map-legend
  map-tools --> map-fullscreen
  map-tools --> floor-filter
  card-manager --> info-card
  card-manager --> create-feature
  info-card --> delete-button
  info-card --> edit-card
  layer-table --> map-layer-picker
  layer-table --> instant-apps-social-share
  layer-table --> instant-apps-filter-list
  style crowdsource-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
