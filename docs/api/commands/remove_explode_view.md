# `remove_explode_view`

Removes an explode view; the design stays as it is.

A command of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Run as `{"cmd": "remove_explode_view", …}`.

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

`{}`; the view alone, never the design; undo step `Delete Explode1`
