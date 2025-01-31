# crowdsource-reporter



<!-- Auto Generated Below -->


## Properties

| Property                      | Attribute                          | Description                                                                                               | Type                   | Default     |
| ----------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `center`                      | `center`                           | string: Semicolon delimited numbers that will be used as the maps center point from URL params            | `string`               | `undefined` |
| `commentButtonText`           | `comment-button-text`              | string: User configurable text to display for the comment button                                          | `string`               | `undefined` |
| `commentSubmittedMessage`     | `comment-submitted-message`        | string: User configurable nessage to display when a comment is submitted                                  | `string`               | `undefined` |
| `defaultWebmap`               | `default-webmap`                   | string: Item ID of the web map that should be selected by default                                         | `string`               | `""`        |
| `description`                 | `description`                      | string: The text that will display under the title on the landing page                                    | `string`               | `undefined` |
| `enableAnonymousAccess`       | `enable-anonymous-access`          | boolean: When true the anonymous users will be allowed to submit reports and comments                     | `boolean`              | `undefined` |
| `enableAnonymousComments`     | `enable-anonymous-comments`        | boolean: When true the anonymous users will be allowed to submit comments                                 | `boolean`              | `undefined` |
| `enableComments`              | `enable-comments`                  | boolean: When true the user will be allowed to submit comments                                            | `boolean`              | `undefined` |
| `enableHome`                  | `enable-home`                      | boolean: when true the home widget will be available                                                      | `boolean`              | `true`      |
| `enableLogin`                 | `enable-login`                     | boolean: When true the user will be provided a login page                                                 | `boolean`              | `undefined` |
| `enableNewReports`            | `enable-new-reports`               | boolean: When true the user will be allowed to submit new reports                                         | `boolean`              | `undefined` |
| `enableSearch`                | `enable-search`                    | boolean: when true the search widget will be available                                                    | `boolean`              | `true`      |
| `enableSnapping`              | `enable-snapping`                  | When true the snapping options will be exposed                                                            | `boolean`              | `false`     |
| `enableZoom`                  | `enable-zoom`                      | boolean: when true the zoom widget will be available                                                      | `boolean`              | `true`      |
| `filterByMapExtent`           | `filter-by-map-extent`             | boolean: When true only the features from current extent will be shown                                    | `boolean`              | `false`     |
| `floorLevel`                  | `floor-level`                      | string: selected floor level                                                                              | `string`               | `undefined` |
| `isMobile`                    | `is-mobile`                        | boolean: When true the application will be in mobile mode, controls the mobile or desktop view            | `boolean`              | `undefined` |
| `layerExpressions`            | --                                 | ILayerExpression[]: Array of layer expressions for layers (filter configuration)                          | `ILayerExpression[]`   | `[]`        |
| `layerId`                     | `layer-id`                         | string: Layer id of the feature from URL params                                                           | `string`               | `undefined` |
| `level`                       | `level`                            | string: Id of the zoom level from URL params                                                              | `string`               | `undefined` |
| `locale`                      | `locale`                           | string: Locale to use for translation of stings in the UI                                                 | `string`               | `undefined` |
| `loginTitle`                  | `login-title`                      | string: The text that will display at the top of the landing page                                         | `string`               | `undefined` |
| `mapInfos`                    | --                                 | IMapInfo[]: array of map infos (name and id)                                                              | `IMapInfo[]`           | `[]`        |
| `mapView`                     | --                                 | esri/views/MapView: https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html | `MapView`              | `undefined` |
| `objectId`                    | `object-id`                        | string: Object id of the feature from URL params                                                          | `string`               | `undefined` |
| `reportButtonText`            | `report-button-text`               | string: The word(s) to display in the reports submit button                                               | `string`               | `undefined` |
| `reportSubmittedMessage`      | `report-submitted-message`         | string: The message to display when the report has been submitted                                         | `string`               | `undefined` |
| `reportingOptions`            | --                                 | IReportingOptions: Key options for reporting                                                              | `IReportingOptions`    | `undefined` |
| `reportsHeader`               | `reports-header`                   | string: The word(s) to display in the reports header                                                      | `string`               | `undefined` |
| `searchConfiguration`         | --                                 | ISearchConfiguration: Configuration details for the Search widget                                         | `ISearchConfiguration` | `undefined` |
| `showComments`                | `show-comments`                    | boolean: When true the comments from all users will be visible                                            | `boolean`              | `undefined` |
| `showFeatureSymbol`           | `show-feature-symbol`              | boolean: When true the feature symbology of the feature will shown in the features list                   | `boolean`              | `false`     |
| `showFullCommentTitle`        | `show-full-comment-title`          | boolean: When false comment will shown in single line in the comments list                                | `boolean`              | `true`      |
| `showMyReportsOnly`           | `show-my-reports-only`             | boolean: To show only those features which are created by the logged in user                              | `boolean`              | `false`     |
| `showUserImageInCommentsList` | `show-user-image-in-comments-list` | boolean: When true the profile image of the comment creator will be shown in the comments list            | `boolean`              | `false`     |
| `sortOption`                  | `sort-option`                      | string: sorting option to show the feature list                                                           | `string`               | `"newest"`  |
| `submitNewReportsMessage`     | `submit-new-reports-message`       | string: Text to be displayed that will allow user to know they can submit new reports                     | `string`               | `undefined` |
| `theme`                       | `theme`                            | theme: "light" \| "dark" theme to be used                                                                 | `"dark" \| "light"`    | `"light"`   |
| `zoomToScale`                 | `zoom-to-scale`                    | number: default scale to zoom to when zooming to a single point feature                                   | `number`               | `undefined` |


## Events

| Event         | Description                                             | Type                                                         |
| ------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `togglePanel` | Emitted when toggle panel button is clicked in reporter | `CustomEvent<{ panelState: boolean; isFormOpen: boolean; }>` |


## Methods

### `updateLayerExpressionsT9n(t9nLayerExpressions: ILayerExpression[]) => Promise<void>`

Method to update layerExpressions with the translated values

#### Parameters

| Name                  | Type                 | Description |
| --------------------- | -------------------- | ----------- |
| `t9nLayerExpressions` | `ILayerExpression[]` |             |

#### Returns

Type: `Promise<void>`




## Dependencies

### Depends on

- instant-apps-filter-list
- [layer-list](../layer-list)
- [create-feature](../create-feature)
- [feature-list](../feature-list)
- instant-apps-social-share
- [feature-details](../feature-details)
- [info-card](../info-card)
- [create-related-feature](../create-related-feature)

### Graph
```mermaid
graph TD;
  crowdsource-reporter --> instant-apps-filter-list
  crowdsource-reporter --> layer-list
  crowdsource-reporter --> create-feature
  crowdsource-reporter --> feature-list
  crowdsource-reporter --> instant-apps-social-share
  crowdsource-reporter --> feature-details
  crowdsource-reporter --> info-card
  crowdsource-reporter --> create-related-feature
  feature-details --> info-card
  feature-details --> feature-list
  info-card --> delete-button
  info-card --> edit-card
  delete-button --> delete-dialog
  style crowdsource-reporter fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
