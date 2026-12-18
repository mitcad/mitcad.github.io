# `rename_selection_set`

Renames a selection set; a name another set has is refused.

A command of [Selection sets](../topics/selection-sets.md). Run as `{"cmd": "rename_selection_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_selection_set",
  "name": "SelectionSet1",
  "new_name": "Favourites"
}
```

## Result

name.

Effect: undo step `Rename Selection Set SelectionSet1`; refused: an empty name, a name another set has

## Refusals and errors

- undo step `Rename Selection Set SelectionSet1`; refused: an empty name, a name another set has
- Renames a selection set; a name another set has is refused.

## In the reference

In the application: the Browser's Selection Sets folder, Create Selection Set in the row and view menus (app/COMMANDS.md "Selection Sets").

## Also described in

- [Selection sets](../topics/selection-sets.md)
