# `sketch3d.offset`

Copies a chain that lies in one plane aside in that plane, as plain curves; a chain in no one plane is refused.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.offset", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | c<n>: curves joined end to end, or one closed curve |
| `distance` | number or string | mm or rad |  | yes | Above zero to the right of the chain seen against the plane's normal, out of a circle or an ellipse, or to the side of toward; read once: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `corners` | one of `sharp`, `round` |  | `sharp` | no | The outer corners |
| `preview` | boolean |  | `false` | no | Only the curves it would make, as paths of points; nothing changes |
| `toward` | array of number |  |  | no | A place on the side the copy goes to with a distance above zero, whichever way the chain runs: [x, y, z] in the sketch's frame (numbers only) |

## Example

```json
{
  "cmd": "sketch3d.offset",
  "curves": [
    "c1",
    "c2"
  ],
  "distance": 5,
  "sketch": "F1"
}
```

## Result

made, normal (the plane's).

a copy of a chain in its plane, `Offset in 3DSketch1`: [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)

## Refusals and errors

- Copies a chain that lies in one plane aside in that plane, as plain curves; a chain in no one plane is refused.

## Also described in

- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
