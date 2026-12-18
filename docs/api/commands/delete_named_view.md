# `delete_named_view`

Deletes a named view.

A command of [Named views](../topics/named-views.md). Run as `{"cmd": "delete_named_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The named view by its name |

## Example

```json
{
  "cmd": "delete_named_view",
  "name": "Front"
}
```

## Result

undo step
