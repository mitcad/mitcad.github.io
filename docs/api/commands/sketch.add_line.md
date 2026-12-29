# `sketch.add_line`

A line.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `end` | string or array of number or string | mm |  | yes | Its end: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `center` | string or array of number or string | mm |  | no | Its middle (midpoint): an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `centerline` | boolean |  | `false` | no | A center line |
| `construction` | boolean |  | `false` | no | A construction line |
| `mode` | one of `two_point`, `midpoint` |  |  | no | two_point (the default: start, end) or midpoint (center, end: through center to end and as far on the other side) |
| `start` | string or array of number or string | mm |  | no | Its start (two_point): an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |

## Example

```json
{
  "cmd": "sketch.add_line",
  "end": [
    "w",
    0
  ],
  "sketch": "F1",
  "start": [
    0,
    0
  ]
}
```

```json
{
  "cmd": "sketch.add_line",
  "construction": true,
  "end": [
    10,
    20
  ],
  "sketch": "F1",
  "start": "p3"
}
```

```json
{
  "cmd": "sketch.add_line",
  "drawing_sketch": {
    "drawing": "Drawing1",
    "sketch": 1,
    "view": 1
  },
  "end": [
    15,
    6
  ],
  "start": [
    5,
    5
  ]
}
```

## Result

made (the line), inputs (the point at each point input).

Notes: `midpoint` makes a point at `center` (or takes the existing point given) and holds it at the line's middle with a `midpoint` constraint, see [Midpoint lines and normal arcs](../topics/sketch-commands.md#midpoint-lines-and-normal-arcs); `made`: the line

## Also described in

- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Midpoint lines and normal arcs](../topics/sketch-commands.md#midpoint-lines-and-normal-arcs)
- [Drawing sketches › The design sketch's commands on a drawing sketch](../topics/drawing-sketches.md#the-design-sketchs-commands-on-a-drawing-sketch)
