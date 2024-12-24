# solution-variables



<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                               | Type     | Default     |
| -------- | --------- | --------------------------------------------------------- | -------- | ----------- |
| `locale` | `locale`  | string: Locale to use for translation of stings in the UI | `string` | `undefined` |
| `value`  | `value`   | Contains the public value for this component.             | `string` | `""`        |


## Events

| Event                      | Description | Type                                              |
| -------------------------- | ----------- | ------------------------------------------------- |
| `solutionVariableSelected` |             | `CustomEvent<{ itemId: string; value: string; }>` |


## Dependencies

### Used by

 - [solution-template-data](../solution-template-data)

### Depends on

- [solution-item-icon](../solution-item-icon)

### Graph
```mermaid
graph TD;
  solution-variables --> solution-item-icon
  solution-template-data --> solution-variables
  style solution-variables fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
