# `edit_render_light`

Changes the given fields of a light (null: the field's default).

A command of [Render settings › Render lights](../topics/render-settings.md#render-lights). Run as `{"cmd": "edit_render_light", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The light (light1); needed |
| `angle` | number | rad |  | no | Sun: the angular diameter of the sun's disc, radians (0: sharp shadows) |
| `color` | array of number |  |  | no | Its colour: sRGB [r, g, b], each in [0, 1] |
| `direction` | array of number |  |  | no | Where it shines (spot, area, sun), a vector |
| `enabled` | boolean |  | `true` | no | Off: kept but not lighting |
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
  "cmd": "edit_render_light",
  "enabled": false,
  "id": "light1",
  "power": 20
}
```

## Result

changed.

`changed`; undo step `Change Light <name>` unless nothing changes
