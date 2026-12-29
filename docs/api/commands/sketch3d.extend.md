# `sketch3d.extend`

Extends an open curve at its end nearest to at: a line along its line, an arc along its circle, a spline straight along its end's tangent; to the next curve of the sketch, or to a plane or face, which then holds the new end.

A command of [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches). Run as `{"cmd": "sketch3d.extend", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number |  |  | yes | A place nearest to the end to extend: [x, y, z] in the sketch's frame (numbers only) |
| `curve` | string |  |  | yes | c<n>: a line, an arc or an open spline of the sketch |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `preview` | boolean |  | `false` | no | Only what would be added, as a path of points; nothing changes |
| `to` | object |  |  | no | {"construction": "F3"} (a construction plane), {"face": {"body": "F2.b0", "face": "F2:top"}} (with occurrence for another component's), {"sketch": "F4"} (another sketch's plane) or {"frame": "x"\|"y"\|"z"} (the sketch's plane square to the axis); the next curve of the sketch when left out |

## Example

```json
{
  "at": [
    0,
    0,
    20
  ],
  "cmd": "sketch3d.extend",
  "curve": "c1",
  "sketch": "F1",
  "to": {
    "construction": "F2"
  }
}
```

## Result

extended, end, reached.

`Extend in 3DSketch1`: [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)

## Also described in

- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
