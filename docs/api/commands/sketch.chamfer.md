# `sketch.chamfer`

A line across a corner with its distance (and distance or angle) dimensions, or across several corners: the first corner dimensioned, the others by expressions of its parameters. Give a and b, or curves and/or points.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.chamfer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `distance` | number or string | mm or rad |  | yes | The distance along a (at several corners: along the line from which a counter-clockwise turn of less than 180 degrees reaches the other): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `a` | string |  |  | no | A line of the corner (c<n>) |
| `angle` | number or string | mm or rad |  | no | Instead of distance2: the angle: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `b` | string |  |  | no | The other line |
| `curves` | array of string |  |  | no | Several corners: where two of these lines end together (two lines alone: their corner, the first taking distance) |
| `distance2` | number or string | mm or rad |  | no | The distance along b: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `flip` | array of array of string |  |  | no | With curves or points: corners, each by its two lines in either order, whose lines swap (which takes distance) |
| `points` | array of string |  |  | no | Several corners: these corner points (p<n>) |

## Example

```json
{
  "a": "c1",
  "b": "c2",
  "cmd": "sketch.chamfer",
  "distance": 2,
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.chamfer",
  "curves": [
    "c1",
    "c2",
    "c3",
    "c4"
  ],
  "distance": 2,
  "distance2": 5,
  "flip": [
    [
      "c1",
      "c4"
    ]
  ],
  "sketch": "F1"
}
```

## Result

Notes: a line across each corner and its distance (and distance or angle) dimensions from the kept corner, the corners after the first dimensioned by expressions of the first one's parameters; a trimmed line's Midpoint, midpoint references and Equal length move to its full side between the kept corners; result `made` (the chamfer lines), `parameters`; one undo step `Chamfer in <sketch>`; see [Sketch Chamfer](../topics/sketch-commands.md#sketch-chamfer)

## Also described in

- [Feature definitions › sketch › Patterns of a sketch](../topics/feature-definitions.md#patterns-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Sketch Chamfer](../topics/sketch-commands.md#sketch-chamfer)
- [Sketch commands › Sketch Chamfer › Sketch Chamfer at several corners at once](../topics/sketch-commands.md#sketch-chamfer-at-several-corners-at-once)
- [Sketch commands › Sketch Chamfer and Fillet keep midpoints and equal lengths](../topics/sketch-commands.md#sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Kinds of sketch dimensions › Angle dimensions](../topics/kinds-of-sketch-dimensions.md#angle-dimensions)
