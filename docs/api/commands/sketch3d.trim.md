# `sketch3d.trim`

Removes a piece of a curve up to where the sketch's other curves cross it in space or points lie on it on either side; a curve nothing cuts is deleted. The first piece left keeps the curve's id, so features that use it keep working. Give curve and at, or pieces.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.trim", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `at` | array of number |  |  | no | A place on or near the piece to remove: [x, y, z] in the sketch's frame (numbers only) |
| `curve` | string |  |  | no | c<n>: a line, arc, circle, ellipse or spline of the sketch |
| `pieces` | array of object |  |  | no | Several pieces in one undo step, one after another |
| `preview` | boolean |  | `false` | no | Only the pieces that would go, as paths of points; nothing changes |

## Example

```json
{
  "at": [
    10,
    0,
    5
  ],
  "cmd": "sketch3d.trim",
  "curve": "c3",
  "sketch": "F1"
}
```

## Result

trimmed [{pieces, ends}] per pick.

removes each piece up to the nearest cuts on either side, one undo step `Trim in 3DSketch1`: [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)

## Also described in

- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
