# `sketch.add_dimension`

Adds a dimension, driving (with a parameter) or driven.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | object |  |  | yes | What the dimension measures, as in the sketch definition, without id, value and driven; model_reference {"feature": "sketch"} gives each type's fields |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `driven` | boolean |  | `false` | no | Only measures |
| `scale_sketch` | boolean |  | `false` | no | The first driving dimension scales the sketch to itself |
| `text` | array of number | mm |  | no | Where its value is shown: [x, y] in mm, sketch coordinates (numbers only) |
| `tolerance` | object | mm |  | no | A dimension's tolerance, mm for lengths and degrees for angles: {"type": "symmetric", "value"}, {"type": "deviations" or "limits", "upper", "lower"}, or {"type": "fit", "code" (ISO 286, H7, g6), "deviations"} |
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

## Result

Notes: adds the dimension, driving (with a parameter of its own) or driven; the result's `dimensions` has its id; undo step `Add Dimension to Sketch1`. A driving dimension the others already imply is refused ("the new dimension would over-constrain the sketch: … (it can be added as a driven dimension)"); one that conflicts is refused naming what blocks it (see [Sketch conflict messages as whole messages](../topics/sketch-commands.md#sketch-conflict-messages-as-whole-messages)). The point slots of `distance`, `horizontal_distance`, `vertical_distance` and `point_line_distance` take a line's or an arc's midpoint `c<n>:mid` (see [Sketch dimensions from midpoints](../topics/sketch-commands.md#sketch-dimensions-from-midpoints))

## Refusals and errors

- A driving dimension the others already imply is refused ("the new dimension would over-constrain the sketch: … (it can be added as a driven dimension)"); one that conflicts is refused naming what blocks it (see [Sketch conflict messages as whole messages](../topics/sketch-commands.md#sketch-conflict-messages-as-whole-messages)).

## Also described in

- [References within a command array](../topics/references-within-a-command-array.md)
- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Feature definitions › sketch › Texts of a sketch](../topics/feature-definitions.md#texts-of-a-sketch)
- [Sketch commands › Sketch dimensions from midpoints](../topics/sketch-commands.md#sketch-dimensions-from-midpoints)
- [Sketch commands › Partly implied and redundant constraints](../topics/sketch-commands.md#partly-implied-and-redundant-constraints)
- [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch)
- [Sketch commands › Linked and edited Convert to Curve](../topics/sketch-commands.md#linked-and-edited-convert-to-curve)
- [Kinds of sketch constraints › Constraints on control polygon segments](../topics/kinds-of-sketch-constraints.md#constraints-on-control-polygon-segments)
- [Kinds of sketch constraints › Constraints on Fit Point Spline handles](../topics/kinds-of-sketch-constraints.md#constraints-on-fit-point-spline-handles)
- [Kinds of sketch dimensions › Arc sweep dimensions](../topics/kinds-of-sketch-dimensions.md#arc-sweep-dimensions)
- [Kinds of sketch dimensions › Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)
- [Kinds of sketch dimensions › Tangent dimensions between circles](../topics/kinds-of-sketch-dimensions.md#tangent-dimensions-between-circles)
- [Kinds of sketch dimensions › Tangent dimensions to the far side](../topics/kinds-of-sketch-dimensions.md#tangent-dimensions-to-the-far-side)
- [Kinds of sketch dimensions › Tangent distance from a cutting line](../topics/kinds-of-sketch-dimensions.md#tangent-distance-from-a-cutting-line)
- [Kinds of sketch dimensions › A full circle's cap past the radius](../topics/kinds-of-sketch-dimensions.md#a-full-circles-cap-past-the-radius)
- [Kinds of sketch dimensions › Tolerances of dimensions](../topics/kinds-of-sketch-dimensions.md#tolerances-of-dimensions)
- [Kinds of sketch dimensions › Placed values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-values-follow-translated-geometry)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [Drawing sketches › The design sketch's commands on a drawing sketch](../topics/drawing-sketches.md#the-design-sketchs-commands-on-a-drawing-sketch)
