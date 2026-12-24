# `sketch3d.move`

Moves, turns or copies points and curves once, rigidly; the relations are kept. Give by, from and to, or rotate.

A command of [Moving and copying 3D sketch geometry](../topics/moving-and-copying-3d-sketch-geometry.md). Run as `{"cmd": "sketch3d.move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entities` | array of string |  |  | yes | p<n>, c<n>: points and lines, arcs, circles and splines; a curve's points go with it |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `by` | array of number | mm |  | no | The offset in mm; a move is read once and cannot follow parameters: [x, y, z] in the sketch's frame (numbers only) |
| `copy` | boolean |  | `false` | no | Copies instead of moving, with the relations among the copied entities |
| `from` | string or array of number |  |  | no | Point to Point: from: an existing point "p<n>", or [x, y, z] in the sketch's frame (numbers: it is read once and cannot follow parameters) |
| `rotate` | object |  |  | no | A right-handed turn about an axis, read before the move |
| `to` | string or array of number |  |  | no | Point to Point: to: an existing point "p<n>", or [x, y, z] in the sketch's frame (numbers: it is read once and cannot follow parameters) |

## Example

```json
{
  "by": [
    0,
    0,
    10
  ],
  "cmd": "sketch3d.move",
  "entities": [
    "c1",
    "c2"
  ],
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch3d.move",
  "copy": true,
  "entities": [
    "c1"
  ],
  "rotate": {
    "angle": 1.5,
    "axis": {
      "reference": {
        "curve": "c2",
        "sketch": "F1"
      }
    }
  },
  "sketch": "F1"
}
```

## Result

made (the copies), held (what stopped the move short).

one undo step `Move in 3DSketch1`, with `copy` `Copy in 3DSketch1`; the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status`; `made` (with `copy`: the copy of each entity, in order); `held` and a warning when a relation kept geometry from where the move takes it (below)

## In the reference

`sketch3d.move` moves or copies points and curves of a 3D sketch once, rigidly: by an offset, from one point to another, or turned about an axis.

```
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2", "p7"], "by": [0, 0, 10]}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1"], "from": "p3", "to": [10, 0, 5]}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2"],
 "rotate": {"axis": {"reference": {"sketch": "F1", "curve": "c9"}}, "angle": 1.5707963}}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2"], "by": [0, 0, 10], "copy": true}
→ {"made": ["c21", "c22"], "entities": [...], "points": [...], "curves": [...],
   "constraints": [...], "status": {...}}
```

## Also described in

- [Moving and copying 3D sketch geometry](../topics/moving-and-copying-3d-sketch-geometry.md)
