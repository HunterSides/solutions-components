# crowdsource-manager



<!-- Auto Generated Below -->


## Properties

| Property              | Attribute       | Description | Type                                      | Default     |
| --------------------- | --------------- | ----------- | ----------------------------------------- | ----------- |
| `appLayout`           | `app-layout`    |             | `"mapView" \| "splitView" \| "tableView"` | `undefined` |
| `appProxies`          | `app-proxies`   |             | `any`                                     | `undefined` |
| `graphicIndex`        | `graphic-index` |             | `number`                                  | `0`         |
| `mapInfos`            | --              |             | `IMapInfo[]`                              | `[]`        |
| `open`                | `open`          |             | `boolean`                                 | `false`     |
| `selectedFeaturesIds` | --              |             | `number[]`                                | `undefined` |


## Events

| Event                      | Description | Type                                                                         |
| -------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `featureOrRecordSubmitted` |             | `CustomEvent<void>`                                                          |
| `selectionChanged`         |             | `CustomEvent<{ selectedFeature: Graphic[]; selectedFeatureIndex: number; }>` |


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
