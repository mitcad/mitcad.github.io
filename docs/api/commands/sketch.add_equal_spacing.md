# `sketch.add_equal_spacing`

Holds anchors equally spaced, with a common spacing dimension when asked.

A command of [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md). Run as `{"cmd": "sketch.add_equal_spacing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `anchors` | array of string |  |  | yes | The points and curves (p<n>, c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `mode` | one of `horizontal`, `vertical`, `along`, `point_to_point` |  |  | yes | What the intervals measure |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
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

Notes: the constraint and, with `dimension`, `spacing` or `driven`, its common spacing dimension (driven with `driven`; else driving, with `spacing` or the mean of the current intervals), in one undo step `Equal Spacing in Sketch1`; result as other edits, `made` [the constraint's id]. Refused with nothing changed when it or its dimension is implied by the others, even in part, or contradicts them

## Refusals and errors

- Refused with nothing changed when it or its dimension is implied by the others, even in part, or contradicts them

## In the reference

```json
{"cmd": "sketch.add_equal_spacing", "sketch": "F1", "anchors": ["p1", "p2", "p3"], "mode": "horizontal", "spacing": 10}
{"cmd": "sketch.edit_equal_spacing", "sketch": "F1", "constraint": "k7", "mode": "vertical"}
```

In the definition:

## Also described in

- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
