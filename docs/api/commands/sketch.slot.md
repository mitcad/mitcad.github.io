# `sketch.slot`

A slot: two end arcs, two tangent sides and a construction centre line or arc.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.slot", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `mode` | one of `center_to_center`, `center_point`, `arc` |  |  | yes | center_to_center (a, b), center_point (center, end) or arc (center, start, end) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `width` | number | mm |  | yes | Its width, mm |
| `a` | string or array of number or string | mm |  | no | An end's centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `b` | string or array of number or string | mm |  | no | An end's centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `center` | string or array of number or string | mm |  | no | The middle, or the arc slot's centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | The outline as construction geometry too |
| `end` | string or array of number or string | mm |  | no | center_point: an end's centre; arc: the direction of the far end, a position of numbers: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `start` | string or array of number or string | mm |  | no | arc: the first end's centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |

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
