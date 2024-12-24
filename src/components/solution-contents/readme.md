# solution-inventory



<!-- Auto Generated Below -->


## Properties

| Property            | Attribute          | Description                                   | Type               | Default     |
| ------------------- | ------------------ | --------------------------------------------- | ------------------ | ----------- |
| `selectedItemId`    | `selected-item-id` | Contains the current item that is selected.   | `string`           | `undefined` |
| `templateHierarchy` | --                 | Contains the public value for this component. | `IInventoryItem[]` | `[]`        |


## Events

| Event                  | Description | Type                  |
| ---------------------- | ----------- | --------------------- |
| `solutionItemSelected` |             | `CustomEvent<string>` |


## Dependencies

### Used by

 - [solution-configuration](../solution-configuration)

### Depends on

- [solution-item-icon](../solution-item-icon)

### Graph
```mermaid
graph TD;
  solution-contents --> solution-item-icon
  solution-configuration --> solution-contents
  style solution-contents fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
