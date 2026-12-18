# `sketch.circular_pattern`

Copies turned about a centre.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.circular_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | The centre: an existing point, or a new point (fixed when its coordinates are numbers, held by dimensions when one is an expression): an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `count` | integer |  |  | yes | Instances turned about the centre, the originals included; at least 2 without radial rows |
| `entities` | array of string |  |  | yes | The originals (p<n>, c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number or string | mm or rad |  | no | The angle; default a full turn; negative: clockwise: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `radial_count` | integer |  | `1` | no | Rows outward along each turned direction, the first row included |
| `radial_spacing` | number or string | mm or rad |  | no | The distance between radial rows (positive), along the line from the centre through the middle of the originals; needed for more than one row: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `symmetric` | boolean |  | `false` | no | The originals in the middle of an odd count, the others turned to both sides over the angle in all |

## Example

```json
{
  "center": [
    "w/2",
    0
  ],
  "cmd": "sketch.circular_pattern",
  "count": 6,
  "entities": [
    "c5"
  ],
  "sketch": "F1"
}
```

## Result

constraints (the pattern's id).

Notes: a `patterns` record (see [Sketch patterns](../topics/sketch-commands.md#sketch-patterns)); 2 to 1000 instances in all (`count` times `radial_count`); radial rows need the originals' middle away from the centre; result `constraints` [the pattern's id]

## Also described in

- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
- [Sketch commands › Sketch patterns](../topics/sketch-commands.md#sketch-patterns)
