# `sketch.rectangle`

Four joined lines, counter-clockwise; with radius four arcs too.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.rectangle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `mode` | one of `two_point`, `three_point`, `center` |  |  | yes | two_point (a, b: opposite corners), three_point (side a-b, c on the opposite side) or center (center, corner) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `a` | string or array of number or string | mm |  | no | A corner: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `b` | string or array of number or string | mm |  | no | A corner: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `c` | array of number | mm |  | no | three_point: a place on the opposite side: [x, y] in mm, sketch coordinates (numbers only) |
| `center` | string or array of number or string | mm |  | no | center: the centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | Construction lines |
| `corner` | string or array of number or string | mm |  | no | center: a corner: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `radius` | number or string | mm or rad |  | no | Rounded corners of this radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "a": [
    0,
    0
  ],
  "b": [
    "w",
    "h"
  ],
  "cmd": "sketch.rectangle",
  "mode": "two_point",
  "sketch": "F1"
}
```

```json
{
  "center": "p1",
  "cmd": "sketch.rectangle",
  "corner": [
    20,
    10
  ],
  "mode": "center",
  "radius": 2,
  "sketch": "F1"
}
```

## Result

made (the lines, then the arcs).

Notes: four joined lines (counter-clockwise), horizontal and vertical (perpendicular for `three_point`), a construction diagonal with the centre at its midpoint for `center`; with `radius` also four arcs (`made`: the lines, then the arcs)

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Sketch commands › Sketch Fillet › Rounded rectangles and fillets of several corners](../topics/sketch-commands.md#rounded-rectangles-and-fillets-of-several-corners)
