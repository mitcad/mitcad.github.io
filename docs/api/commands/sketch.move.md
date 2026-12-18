# `sketch.move`

Moves, rotates or copies geometry once; the constraints are kept.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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

Notes: a move keeps the constraints (the points are dragged); a copy copies the constraints among the entities; a derived offset's curves move their source chain, their copies are ordinary curves; `made` lists the copies; a rotation turns what holds the moved geometry to the axes, see [Rotating sketch geometry](../topics/sketch-commands.md#rotating-sketch-geometry)

## Refusals and errors

- `entities` and/or `texts` (texts moved or copied with them, see [Moving and copying texts](../topics/sketch-commands.md#moving-and-copying-texts)), and `by` [dx, dy], or `from` and `to` (point inputs: Point to Point, by `to` − `from`, both read before the move), or `rotate` {`center` (point input; left out: the entities' middle), `angle`}; `copy`; `hold` (constraints added after the move where it was dropped, a moved entity standing for its copy, see [Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)); a move is read once: a coordinate written as an expression in `by`, `from`, `to` or `rotate`'s `center` is refused in words

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Placed dimension values follow translated geometry](../topics/sketch-commands.md#placed-dimension-values-follow-translated-geometry)
- [Sketch commands › Rotating sketch geometry](../topics/sketch-commands.md#rotating-sketch-geometry)
- [Sketch commands › Holding moved geometry where it was dropped](../topics/sketch-commands.md#holding-moved-geometry-where-it-was-dropped)
- [Sketch commands › Moving and copying texts](../topics/sketch-commands.md#moving-and-copying-texts)
- [Sketch text numbers as parameters](../topics/sketch-text-numbers-as-parameters.md)
- [Equal spacing in sketches](../topics/equal-spacing-in-sketches.md)
- [Inactive constraints and dimensions](../topics/inactive-constraints-and-dimensions.md)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
