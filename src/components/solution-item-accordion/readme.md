# solution-item-accordion



<!-- Auto Generated Below -->


## Properties

| Property        | Attribute | Description                                               | Type              | Default     |
| --------------- | --------- | --------------------------------------------------------- | ----------------- | ----------- |
| `locale`        | `locale`  | string: Locale to use for translation of stings in the UI | `string`          | `undefined` |
| `templateInfos` | --        | ITemplateInfo[]: Collection of template infos             | `ITemplateInfo[]` | `[]`        |


## Events

| Event                | Description | Type                                 |
| -------------------- | ----------- | ------------------------------------ |
| `solutionItemHover`  |             | `CustomEvent<ISolutionItemHover>`    |
| `solutionItemSelect` |             | `CustomEvent<ISolutionItemSelected>` |
| `solutionTypeHover`  |             | `CustomEvent<ISolutionTypeHover>`    |


## Dependencies

### Depends on

- [solution-item-icon](../solution-item-icon)

### Graph
```mermaid
graph TD;
  solution-item-accordion --> solution-item-icon
  style solution-item-accordion fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
