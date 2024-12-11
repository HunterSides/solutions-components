# consent-manager



<!-- Auto Generated Below -->


## Properties

| Property                      | Attribute              | Description                                                                                                                       | Type       | Default     |
| ----------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------- |
| `amazonAppId`                 | `amazon-app-id`        | string: The app id for the amazon tracking instance                                                                               | `string`   | `undefined` |
| `amazonAppName`               | `amazon-app-name`      | string: The app name for the amazon tracking instance                                                                             | `string`   | `undefined` |
| `amazonUserPoolID`            | `amazon-user-pool-i-d` | string: The user pool id for the amazon tracking instance                                                                         | `string`   | `undefined` |
| `amazonVersion`               | `amazon-version`       | string: The version for the amazon tracking instance                                                                              | `string`   | `undefined` |
| `firstUseVar` _(required)_    | `first-use-var`        | string: The name to use for the variable stored in the browsers local storge that will keep track of the users choice for consent | `string`   | `undefined` |
| `locale`                      | `locale`               | string: Locale to use for translation of stings in the UI                                                                         | `string`   | `undefined` |
| `measurementIds` _(required)_ | --                     | string[]: Any ids for the analytics configured to receive events from the telemety instance                                       | `string[]` | `undefined` |
| `portal`                      | --                     | esri/portal/Portal: https://developers.arcgis.com/javascript/latest/api-reference/esri-portal-Portal.html                         | `Portal`   | `undefined` |


## Events

| Event            | Description                                               | Type                            |
| ---------------- | --------------------------------------------------------- | ------------------------------- |
| `consentGranted` | Emitted on demand when the user accepts or denies consent | `CustomEvent<IConsentResponse>` |


## Methods

### `getInstance() => Promise<Telemetry | undefined>`

Initialize and return the telemetry instance if consent has been granted

#### Returns

Type: `Promise<any>`




## Dependencies

### Depends on

- calcite-alert
- calcite-button

### Graph
```mermaid
graph TD;
  consent-manager --> calcite-alert
  consent-manager --> calcite-button
  calcite-alert --> calcite-icon
  calcite-alert --> calcite-chip
  calcite-chip --> calcite-icon
  calcite-button --> calcite-loader
  calcite-button --> calcite-icon
  style consent-manager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
