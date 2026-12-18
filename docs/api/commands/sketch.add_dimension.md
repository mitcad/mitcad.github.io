# `sketch.add_dimension`

Adds a dimension, driving (with a parameter) or driven.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.add_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | object |  |  | yes | What the dimension measures, as in the sketch definition, without id, value and driven; model_reference {"feature": "sketch"} gives each type's fields |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `driven` | boolean |  | `false` | no | Only measures |
| `scale_sketch` | boolean |  | `false` | no | The first driving dimension scales the sketch to itself |
| `text` | array of number | mm |  | no | Where its value is shown: [x, y] in mm, sketch coordinates (numbers only) |
| `value` | number or string | mm or rad |  | no | Its value; left out: what it measures now: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.add_dimension",
  "dimension": {
    "a": "p1",
    "b": "p2",
    "type": "distance"
  },
  "sketch": "F1",
  "value": "w"
}
```

## Also described in

- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Sketch commands › Placed dimension values follow translated geometry](../topics/sketch-commands.md#placed-dimension-values-follow-translated-geometry)
- [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch)
- [Constraints and dimensions on control polygon segments](../topics/constraints-and-dimensions-on-control-polygon-segments.md)
- [Arc sweep dimensions](../topics/arc-sweep-dimensions.md)
- [Constraints and dimensions on Fit Point Spline handles](../topics/constraints-and-dimensions-on-fit-point-spline-handles.md)
- [Tangent distance from a line that cuts the circle](../topics/tangent-distance-from-a-line-that-cuts-the-circle.md)
- [A full circle keeps its cap past the radius](../topics/a-full-circle-keeps-its-cap-past-the-radius.md)
- [Sketch dimensions from a line's or an arc's midpoint](../topics/sketch-dimensions-from-a-lines-or-an-arcs-midpoint.md)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [Signed point dimensions](../topics/signed-point-dimensions.md)
- [Tangent dimensions between circles](../topics/tangent-dimensions-between-circles.md)
- [Tangent dimensions to the far side](../topics/tangent-dimensions-to-the-far-side.md)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
