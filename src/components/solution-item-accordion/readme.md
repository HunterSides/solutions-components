# solution-item-accordion



<!-- Auto Generated Below -->


## Properties

| Property            | Attribute             | Description                                                                                                                                                                                                                                                                                   | Type                                                   | Default     |
| ------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ----------- |
| `listSelectionMode` | `list-selection-mode` | Specifies the selection mode of the item-type lists used in the component, where:   "multiple" allows any number of selections,   "single" allows only one selection,   "single-persist" allows one selection and prevents de-selection, and   "none" does not allow any selections (default) | `"multiple" \| "none" \| "single" \| "single-persist"` | `"none"`    |
| `locale`            | `locale`              | string: Locale to use for translation of stings in the UI                                                                                                                                                                                                                                     | `string`                                               | `undefined` |
| `templateInfos`     | --                    | ITemplateInfo[]: Collection of template infos                                                                                                                                                                                                                                                 | `ITemplateInfo[]`                                      | `[]`        |


## Events

| Event                | Description | Type                                 |
| -------------------- | ----------- | ------------------------------------ |
| `solutionItemHover`  |             | `CustomEvent<ISolutionItemHover>`    |
| `solutionItemSelect` |             | `CustomEvent<ISolutionItemSelected>` |
| `solutionTypeHover`  |             | `CustomEvent<ISolutionTypeHover>`    |


## Methods

### `collapseAll() => Promise<void>`

Collapses all items in the accordion.

#### Returns

Type: `Promise<void>`



### `deselectAll() => Promise<void>`

Deselects all items in the accordion and closes the accordion item containing it.
Only applies when selectionMode is "single" or "single-persist".

#### Returns

Type: `Promise<void>`



### `selectItem(id: string) => Promise<void>`

Selects an item in the accordion and expands the accordion item containing it.
Only applies when selectionMode is "single" or "single-persist".

#### Parameters

| Name | Type     | Description                  |
| ---- | -------- | ---------------------------- |
| `id` | `string` | the id of the item to select |

#### Returns

Type: `Promise<void>`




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
