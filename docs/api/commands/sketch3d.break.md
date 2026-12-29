# `sketch3d.break`

Splits a curve into pieces that all stay: at the crossings and points on either side of at, or at one place. The first piece keeps the curve's id; paths and curve lists of later features that name it take the others.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.break", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` |  | mm |  | yes | A place [x, y, z] in mm on the curve, or a point that lies on it (p<n>), where it is then split |
| `curve` | string |  |  | yes | c<n>: a line, arc, circle, ellipse or spline of the sketch |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `mode` | one of `crossings`, `point` |  | `crossings` | no | With a place: at the crossings on either side of it, or at the curve's point there |
| `preview` | boolean |  | `false` | no | Only the places it would be split at; nothing changes |

## Example

```json
{
  "at": [
    5,
    0,
    0
  ],
  "cmd": "sketch3d.break",
  "curve": "c1",
  "mode": "point",
  "sketch": "F1"
}
```

## Result

pieces, ends.

splits it and keeps every piece, `Break in 3DSketch1`: [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)

## Also described in

- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
