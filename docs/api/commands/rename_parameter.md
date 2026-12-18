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
- [Properties in drawings' notes and texts](../topics/properties-in-drawings-notes-and-texts.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [Comments](../topics/comments.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [Parameters in drawings' texts](../topics/parameters-in-drawings-texts.md)
