# `rename_construction_set`

Renames a construction set; a name another set has is refused.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "rename_construction_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_construction_set",
  "name": "ConstructionSet1",
  "new_name": "Guides"
}
```

## Result

name.

Effect: undo step `Rename Construction Set ConstructionSet1`; refused: an empty name, a name another set has

## Refusals and errors

- undo step `Rename Construction Set ConstructionSet1`; refused: an empty name, a name another set has
- Renames a construction set; a name another set has is refused.

## In the reference

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
