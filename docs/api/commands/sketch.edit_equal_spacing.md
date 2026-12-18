# `sketch.edit_equal_spacing`

Changes an equal spacing.

A command of [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md). Run as `{"cmd": "sketch.edit_equal_spacing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | string |  |  | yes | The equal spacing (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `anchors` | array of string |  |  | no | Its anchors |
| `direction` | string |  |  | no | along: the line (c<n>) |
| `keep_order` | boolean |  | `false` | no | Keep the anchors' order |
| `mode` | one of `horizontal`, `vertical`, `along`, `point_to_point` |  |  | no | What the intervals measure |

## Example

```json
{
  "cmd": "sketch.edit_equal_spacing",
  "constraint": "k7",
  "mode": "vertical",
  "sketch": "F1"
}
```

## Result

Notes: the members, their order, the mode or the direction; what is not given stays, a directional spacing is sorted again unless `keep_order`; its dimension stays and keeps driving; undo step `Edit Equal Spacing in Sketch1`
