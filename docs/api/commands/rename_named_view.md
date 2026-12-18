# `rename_named_view`

Renames a named view.

A command of [Commands › Named views](../topics/commands.md#named-views). Run as `{"cmd": "rename_named_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The named view by its name |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_named_view",
  "name": "Front",
  "new_name": "Front view"
}
```
