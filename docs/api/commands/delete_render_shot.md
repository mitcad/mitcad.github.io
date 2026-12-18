# `delete_render_shot`

Deletes a shot of the Render workspace.

A command of [Render settings › Render shots](../topics/render-settings.md#render-shots). Run as `{"cmd": "delete_render_shot", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The shot (shot1) |

## Example

```json
{
  "cmd": "delete_render_shot",
  "id": "shot1"
}
```

## Result

undo step `Delete Shot <name>`
