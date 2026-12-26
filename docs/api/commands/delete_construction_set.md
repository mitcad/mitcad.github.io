# `delete_construction_set`

Deletes a construction set; its items stay and go back to their usual Browser folders.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "delete_construction_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |

## Example

```json
{
  "cmd": "delete_construction_set",
  "name": "Guides"
}
```

## Result

Effect: the set alone, never its items, which go back to their usual Browser folders; undo step `Dissolve Construction Set Guides`

## In the reference

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
