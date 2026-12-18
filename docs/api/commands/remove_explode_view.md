# `remove_explode_view`

Removes an explode view; the design stays as it is.

A command of [Exploded views](../topics/exploded-views.md). Run as `{"cmd": "remove_explode_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The view |

## Example

```json
{
  "cmd": "remove_explode_view",
  "name": "Apart"
}
```

## Result

Effect: the view alone, never the design; undo step `Delete Explode1`
