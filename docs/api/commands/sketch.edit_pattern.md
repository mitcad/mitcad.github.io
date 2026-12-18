# `sketch.edit_pattern`

Changes a pattern; the copies follow.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.edit_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `pattern` | string |  |  | yes | The pattern (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number or string | mm or rad |  | no | A circular pattern's angle: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `center` | string or array of number or string | mm |  | no | A circular pattern's centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `count` | integer or array |  |  | no | n, or [n1, n2] |
| `direction` | array of number |  |  | no | A rectangular pattern's first direction |
| `direction2` | array or null |  |  | no | A rectangular pattern's second direction; null: a quarter turn from the first |
| `distance_type` | array of one of `spacing`, `extent`, `fit` |  |  | no | A rectangular pattern's Distance Types, as sketch.rectangular_pattern's |
| `entities` | array of string |  |  | no | The originals |
| `gap` | array of number or string |  |  | no | A rectangular pattern's Minimum Gaps, as sketch.rectangular_pattern's |
| `guide` | object or null |  |  | no | A rectangular pattern's guide, as sketch.rectangular_pattern's; null takes it away |
| `radial_count` | integer |  |  | no | A circular pattern's rows outward |
| `radial_spacing` | number or string | mm or rad |  | no | A circular pattern's distance between radial rows: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `size_increment` | object or null |  |  | no | A rectangular pattern's size increment, as sketch.rectangular_pattern's; null takes it away |
| `spacing` | array of number or string |  |  | no | A rectangular pattern's spacing |
| `symmetric` | boolean or array |  |  | no | The originals in the middle (an odd count): a circular pattern's true or false, a rectangular pattern's [bool, bool] |

## Example

```json
{
  "cmd": "sketch.edit_pattern",
  "count": 8,
  "pattern": "k5",
  "sketch": "F1"
}
```

## Result

Notes: the copies follow

## Also described in

- [Values](../topics/values.md)
- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Guided copies and size increments of sketch rectangular patterns](../topics/guided-copies-and-size-increments-of-sketch-rectangular-patterns.md)
- [Sketch Rectangular Pattern's Distance Type](../topics/sketch-rectangular-patterns-distance-type.md)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
