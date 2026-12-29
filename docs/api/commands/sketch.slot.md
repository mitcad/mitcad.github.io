# `sketch.slot`

A slot: two end arcs, two tangent sides and a construction center line or arc.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.slot", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `mode` | one of `center_to_center`, `center_point`, `arc` |  |  | yes | center_to_center (a, b), center_point (center, end) or arc (center, start, end) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `width` | number | mm |  | yes | Its width, mm |
| `a` | string or array of number or string | mm |  | no | An end's center: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `b` | string or array of number or string | mm |  | no | An end's center: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `center` | string or array of number or string | mm |  | no | The middle, or the arc slot's center: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | The outline as construction geometry too |
| `end` | string or array of number or string | mm |  | no | center_point: an end's center; arc: the direction of the far end, a position of numbers: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `start` | string or array of number or string | mm |  | no | arc: the first end's center: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |

## Example

```json
{
  "a": [
    0,
    0
  ],
  "b": [
    30,
    0
  ],
  "cmd": "sketch.slot",
  "mode": "center_to_center",
  "sketch": "F1",
  "width": 6
}
```

## Result

Notes: two end arcs, two tangent sides, a construction centre line or arc with the arc centres at its ends; a straight slot's end arcs held Equal, an arc slot's equal by its tangents alone (no Equal, which would repeat them)

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
