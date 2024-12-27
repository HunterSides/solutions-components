# solution-configuration



<!-- Auto Generated Below -->


## Properties

| Property                   | Attribute                   | Description                                                     | Type          | Default               |
| -------------------------- | --------------------------- | --------------------------------------------------------------- | ------------- | --------------------- |
| `authentication`           | --                          | Credentials for requests, which can be a serialized UserSession | `UserSession` | `new UserSession({})` |
| `locale`                   | `locale`                    | string: Locale to use for translation of stings in the UI       | `string`      | `undefined`           |
| `serializedAuthentication` | `serialized-authentication` |                                                                 | `string`      | `""`                  |
| `showLoading`              | `show-loading`              | Used to show/hide loading indicator                             | `boolean`     | `false`               |
| `solutionItemId`           | `solution-item-id`          | Contains the current solution item id                           | `string`      | `""`                  |


## Methods

### `getSpatialReferenceInfo() => Promise<ISolutionSpatialReferenceInfo>`



#### Returns

Type: `Promise<ISolutionSpatialReferenceInfo>`



### `saveSolution() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `unloadSolution() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Dependencies

### Depends on

- [solution-contents](../solution-contents)
- [solution-item](../solution-item)
- [solution-spatial-ref](../solution-spatial-ref)

### Graph
```mermaid
graph TD;
  solution-configuration --> solution-contents
  solution-configuration --> solution-item
  solution-configuration --> solution-spatial-ref
  solution-contents --> solution-item-icon
  solution-item --> solution-item-details
  solution-item --> solution-item-sharing
  solution-item --> solution-template-data
  solution-item --> solution-resource-item
  solution-item-sharing --> solution-item-icon
  solution-template-data --> json-editor
  solution-template-data --> solution-organization-variables
  solution-template-data --> solution-variables
  solution-variables --> solution-item-icon
  style solution-configuration fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
