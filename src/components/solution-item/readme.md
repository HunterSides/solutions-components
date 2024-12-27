# solution-item



<!-- Auto Generated Below -->


## Properties

| Property                | Attribute                | Description                                               | Type          | Default     |
| ----------------------- | ------------------------ | --------------------------------------------------------- | ------------- | ----------- |
| `authentication`        | --                       | Credentials for requests                                  | `UserSession` | `undefined` |
| `itemId`                | `item-id`                | A template's itemId.                                      | `string`      | `""`        |
| `locale`                | `locale`                 | string: Locale to use for translation of stings in the UI | `string`      | `undefined` |
| `organizationVariables` | `organization-variables` | Contains the organization based variables                 | `string`      | `""`        |
| `solutionVariables`     | `solution-variables`     | Contains the solution based variables                     | `string`      | `""`        |


## Dependencies

### Used by

 - [solution-configuration](../solution-configuration)

### Depends on

- [solution-item-details](../solution-item-details)
- [solution-item-sharing](../solution-item-sharing)
- [solution-template-data](../solution-template-data)
- [solution-resource-item](../solution-resource-item)

### Graph
```mermaid
graph TD;
  solution-item --> solution-item-details
  solution-item --> solution-item-sharing
  solution-item --> solution-template-data
  solution-item --> solution-resource-item
  solution-item-sharing --> solution-item-icon
  solution-template-data --> json-editor
  solution-template-data --> solution-organization-variables
  solution-template-data --> solution-variables
  solution-variables --> solution-item-icon
  solution-configuration --> solution-item
  style solution-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
