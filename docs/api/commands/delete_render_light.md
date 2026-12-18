# `delete_render_light`

Deletes a light of the render settings.

A command of [Render settings › Render lights](../topics/render-settings.md#render-lights). Run as `{"cmd": "delete_render_light", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The light (light1) |

## Example

```json
{
  "cmd": "delete_render_light",
  "id": "light1"
}
```

## Result

undo step `Delete Light <name>`
