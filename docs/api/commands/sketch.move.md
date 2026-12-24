# `sketch.move`

Moves, rotates or copies geometry once; the constraints are kept.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `by` | array of number | mm |  | no | An offset [dx, dy] in mm (numbers: a move is read once and cannot follow parameters) |
| `copy` | boolean |  | `false` | no | Copies instead of moving |
| `entities` | array of string |  |  | no | The points and curves (p<n>, c<n>); entities, texts or both |
| `from` | string or array of number | mm |  | no | Point to Point: from: an existing point "p<n>", or [x, y] in mm (numbers: it is read once and cannot follow parameters) |
| `hold` | array of object |  |  | no | Constraints added after the move where it was dropped; a moved entity stands for its copy |
| `rotate` | object | rad |  | no | A rotation {"center": a point input of numbers or an existing point (left out: the entities' middle), "angle": radians} |
| `texts` | array of string |  |  | no | The texts and QR codes (t<n>) moved or copied with them; one in a frame moves its frame, one on a path is refused |
| `to` | string or array of number | mm |  | no | Point to Point: to: an existing point "p<n>", or [x, y] in mm (numbers: it is read once and cannot follow parameters) |

## Example

```json
{
  "by": [
    10,
    0
  ],
  "cmd": "sketch.move",
  "entities": [
    "c3",
    "c4"
  ],
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.move",
  "copy": true,
  "entities": [
    "c3"
  ],
  "rotate": {
    "angle": 0.5
  },
  "sketch": "F1"
}
```

## Result

made (the copies).

Notes: a move keeps the constraints (the points are dragged); a copy copies the constraints among the entities, not the dimensions, and a turned copy leaves out the horizontal and vertical ones; a derived offset's curves move their source chain, their copies are ordinary curves; `made` lists the copies, then the copied texts; a rotation turns what holds the moved geometry to the axes, see [Rotating sketch geometry](../topics/sketch-commands.md#rotating-sketch-geometry) and [Moving and copying sketch geometry](../topics/sketch-commands.md#moving-and-copying-sketch-geometry)

## Refusals and errors

- `entities` and/or `texts` (texts and QR codes moved or copied with them; either list may be empty, not both; see [Moving and copying texts](../topics/sketch-commands.md#moving-and-copying-texts)), and one of: `by` [dx, dy], `from` and `to` (point inputs: Point to Point, by `to` − `from`, both read before the move), `rotate` {`center` (point input; left out: the entities' middle), `angle` (radians)}; `copy` (default false); `hold` (constraints added after the move where it was dropped, a moved entity standing for its copy; see [Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)); a move is read once: a coordinate written as an expression in `by`, `from`, `to` or `rotate`'s `center` is refused in words

## Also described in

- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch commands › Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)
- [Sketch commands › Sketch texts and QR codes › Text numbers as parameters](../topics/sketch-commands.md#text-numbers-as-parameters)
- [Sketch commands › Moving and copying sketch geometry](../topics/sketch-commands.md#moving-and-copying-sketch-geometry)
- [Sketch commands › Moving and copying sketch geometry › Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)
- [Sketch commands › Moving and copying sketch geometry › Moving and copying texts](../topics/sketch-commands.md#moving-and-copying-texts)
- [Adding constraints and dimensions to a sketch › Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions)
- [Kinds of sketch dimensions › Placed dimension values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-dimension-values-follow-translated-geometry)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
