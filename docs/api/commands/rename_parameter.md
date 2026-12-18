# `rename_parameter`

Renames a parameter; the expressions that use it follow.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "rename_parameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The parameter by its name |
| `new_name` | string |  |  | yes | Its new name: not a unit, function or constant |

## Example

```json
{
  "cmd": "rename_parameter",
  "name": "w",
  "new_name": "width"
}
```

## Also described in

- [Values › Formulas in the style of spreadsheets](../topics/values.md#formulas-in-the-style-of-spreadsheets)
- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Parameters and properties in drawings' texts › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings-texts.md#parameters-in-drawings-texts)
- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [Comments](../topics/comments.md)
