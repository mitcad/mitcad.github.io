# `add_render_light`

Adds a light of the render settings with the fields given (all optional).

A command of [Render settings › Render lights](../topics/render-settings.md#render-lights). Run as `{"cmd": "add_render_light", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `angle` | number | rad |  | no | Sun: the angular diameter of the sun's disc, radians (0: sharp shadows) |
| `color` | array of number |  |  | no | Its colour: sRGB [r, g, b], each in [0, 1] |
| `direction` | array of number |  |  | no | Where it shines (spot, area, sun), a vector |
| `enabled` | boolean |  | `true` | no | Off: kept but not lighting |
| `id` | string |  |  | no | Its id (the next free light<n> when left out) |
| `name` | string |  |  | no | Its name (Light<n> when left out) |
| `position` | array of number | mm |  | no | Where the light is, mm (not for sun) |
| `power` | number |  |  | no | Point, spot, area: watts; sun: W/m² where it falls straight |
| `shape` | one of `rectangle`, `disc` |  |  | no | Area: a rectangle or a disc |
| `size` | number | mm |  | no | Point, spot: the ball's diameter (0: hard shadows); area: the rectangle's width or the disc's diameter, mm |
| `size_y` | number | mm |  | no | Area: the rectangle's height, mm |
| `space` | one of `world`, `camera` |  |  | no | Where position and direction are given: in the design (world, the default) or relative to the camera, following the view |
| `spot_angle` | number | rad |  | no | Spot: the cone's full angle, radians |
| `spot_blend` | number |  |  | no | Spot: how softly the cone's edge fades, 0 (sharp) to 1 |
| `type` | one of `point`, `spot`, `area`, `sun` |  |  | no | Its kind (point, the default): sets the default power |

## Example

```json
{
  "cmd": "add_render_light",
  "direction": [
    0,
    0,
    -1
  ],
  "position": [
    0,
    0,
    300
  ],
  "power": 10,
  "type": "spot"
}
```

## Result

id.

`id`; undo step `Add Light <name>`
