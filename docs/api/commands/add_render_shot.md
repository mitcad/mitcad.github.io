# `add_render_shot`

Adds a shot of the Render workspace: a named camera an image is rendered through.

A command of [Render settings › Render shots](../topics/render-settings.md#render-shots). Run as `{"cmd": "add_render_shot", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `display_state` | string or null |  |  | no | The display state whose bodies the image shows, by name, without applying it; null or left out: the bodies the design shows |
| `eye` | array of number | mm |  | no | Where the camera is, mm |
| `height` | number | mm |  | no | How much of the design the image shows: its height at the target, mm |
| `id` | string |  |  | no | Its id (the next free shot<n> when left out) |
| `name` | string |  |  | no | Its name, unique among the shots (Shot<n> when left out) |
| `perspective` | boolean |  | `true` | no | A perspective projection; orthographic when false |
| `target` | array of number | mm |  | no | The point it looks at, mm |
| `up` | array of number |  |  | no | Upwards in the image, a vector not along the line of sight |

## Example

```json
{
  "cmd": "add_render_shot",
  "eye": [
    300,
    -300,
    200
  ],
  "height": 120,
  "name": "Hero",
  "perspective": true,
  "target": [
    0,
    0,
    0
  ],
  "up": [
    0,
    0,
    1
  ]
}
```

## Result

id.

`id`; undo step `Add Shot <name>`
