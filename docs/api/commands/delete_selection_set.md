# `delete_selection_set`

Deletes a selection set; its items stay.

A command of [Selection sets](../topics/selection-sets.md). Run as `{"cmd": "delete_selection_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |

## Example

```json
{
  "cmd": "delete_selection_set",
  "name": "Favourites"
}
```

## Result

Effect: the set alone, never its items; undo step `Delete Selection Set Favourites`

## In the reference

In the application: the Browser's Selection Sets folder, Create Selection Set in the row and view menus (app/COMMANDS.md "Selection Sets").

## Also described in

- [Selection sets](../topics/selection-sets.md)
