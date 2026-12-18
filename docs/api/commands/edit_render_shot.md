# `edit_render_shot`

Changes the given fields of a shot: name renames it, the camera's fields move it (null: the field's default).

A command of [Render settings › Render shots](../topics/render-settings.md#render-shots). Run as `{"cmd": "edit_render_shot", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The shot (shot1); needed |
| `eye` | array of number | mm |  | no | Where the camera is, mm |
| `height` | number | mm |  | no | How much of the design the image shows: its height at the target, mm |
| `name` | string |  |  | no | Its name, unique among the shots (Shot<n> when left out) |
| `perspective` | boolean |  | `true` | no | A perspective projection; orthographic when false |
| `target` | array of number | mm |  | no | The point it looks at, mm |
| `up` | array of number |  |  | no | Upwards in the image, a vector not along the line of sight |

## Example

```json
{
  "cmd": "edit_render_shot",
  "id": "shot1",
  "name": "Front"
}
```

## Result

changed.

`changed`; undo step `Rename Shot <old> to <new>` or `Change Shot <name>` unless nothing changes
