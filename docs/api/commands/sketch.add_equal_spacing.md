# `sketch.add_equal_spacing`

Holds anchors equally spaced, with a common spacing dimension when asked.

A command of [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md). Run as `{"cmd": "sketch.add_equal_spacing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `anchors` | array of string |  |  | yes | The points and curves (p<n>, c<n>) |
| `mode` | one of `horizontal`, `vertical`, `along`, `point_to_point` |  |  | yes | What the intervals measure |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `dimension` | boolean |  | `false` | no | A common spacing dimension |
| `direction` | string |  |  | no | along: the line (c<n>) |
| `driven` | boolean |  | `false` | no | The dimension only measures |
| `keep_order` | boolean |  | `false` | no | Keep the anchors' order |
| `spacing` | number or string | mm or rad |  | no | Its value (driving): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | array of number | mm |  | no | Where its value is shown: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "anchors": [
    "p1",
    "p2",
    "p3"
  ],
  "cmd": "sketch.add_equal_spacing",
  "mode": "horizontal",
  "sketch": "F1",
  "spacing": 10
}
```

## Result

Notes: the constraint and, with `dimension`, `spacing` or `driven`, its common spacing dimension (driving with `spacing`, else with the mean of the current intervals; driven with `driven`), in one undo step `Equal Spacing in Sketch1`; result as other edits, `made` [the constraint's id]
