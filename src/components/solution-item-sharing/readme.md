# solution-item-sharing



<!-- Auto Generated Below -->


## Properties

| Property  | Attribute  | Description                                               | Type     | Default     |
| --------- | ---------- | --------------------------------------------------------- | -------- | ----------- |
| `groupId` | `group-id` | A template's groupId.                                     | `string` | `""`        |
| `locale`  | `locale`   | string: Locale to use for translation of stings in the UI | `string` | `undefined` |


## Methods

### `getShareInfo() => Promise<any>`



#### Returns

Type: `Promise<any>`




## Dependencies

### Used by

 - [solution-item](../solution-item)

### Depends on

- calcite-label
- calcite-switch
- [solution-item-icon](../solution-item-icon)

### Graph
```mermaid
graph TD;
  solution-item-sharing --> calcite-label
  solution-item-sharing --> calcite-switch
  solution-item-sharing --> solution-item-icon
  solution-item --> solution-item-sharing
  style solution-item-sharing fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
