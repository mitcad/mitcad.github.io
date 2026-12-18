# `sketch.chamfer`

A line across a corner with its distance (and distance or angle) dimensions, or across several corners: the first corner dimensioned, the others by expressions of its parameters. Give a and b, or curves and/or points.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.chamfer", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `distance` | number or string | mm or rad |  | yes | The distance along a (at several corners: along the line from which a counter-clockwise turn of less than 180 degrees reaches the other): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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

Notes: a line and its distance (and distance or angle) dimensions from the kept corner; a trimmed line's Midpoint, midpoint references and Equal length move to its full side between the kept corners (Sketch Chamfer and Fillet keep midpoints and equal lengths)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch Chamfer at several corners at once](../topics/sketch-chamfer-at-several-corners-at-once.md)
- [Sketch Chamfer and Fillet keep midpoints and equal lengths](../topics/sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths.md)
- [Angle dimensions](../topics/angle-dimensions.md)
