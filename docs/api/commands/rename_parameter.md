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

- [Values](../topics/values.md)
- [Values › Formulas in the style of spreadsheets](../topics/values.md#formulas-in-the-style-of-spreadsheets)
- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly)
- [Exploded views › Explode views and edits of the design](../topics/exploded-views.md#explode-views-and-edits-of-the-design)
- [A linked skeleton's parameters](../topics/a-linked-skeletons-parameters.md)
- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [Comments](../topics/comments.md)
