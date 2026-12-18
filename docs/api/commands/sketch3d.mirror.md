# `sketch3d.mirror`

Mirrored copies of points and curves across a plane, bound to their originals.

A command of [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch). Run as `{"cmd": "sketch3d.mirror", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entities` | array of string |  |  | yes | p<n>, c<n>: points and lines, arcs, circles and splines |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `plane` | object |  |  | no | The mirror plane; the sketch's YZ plane when left out: {"frame": "x"\|"y"\|"z"} (the sketch's own axis, or for a mirror the plane square to it) or {"reference": …} (a plane or axis of the component as features take it: "yz", "z", "F5", {"body", "edge"}, {"body", "face"}, another sketch's {"sketch", "curve"}) |

## Example

```json
{
  "cmd": "sketch3d.mirror",
  "entities": [
    "c1"
  ],
  "plane": {
    "frame": "x"
  },
  "sketch": "F1"
}
```

## Result

one undo step `Mirror in 3DSketch1`; `pattern` (its id `k<n>`), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status`

## In the reference

```
{"cmd": "sketch3d.mirror", "sketch": "F1", "entities": ["c1", "c2", "p7"],
 "plane": {"frame": "x"}}
{"cmd": "sketch3d.rectangular_pattern", "sketch": "F1", "entities": ["c1"],
 "directions": [{"along": {"reference": "z"}, "count": 3, "distance": "10 mm"},
                {"along": {"frame": "x"}, "count": 2, "distance": "40 mm", "extent": true}]}
{"cmd": "sketch3d.circular_pattern", "sketch": "F1", "entities": ["c3"],
 "axes": [{"axis": {"reference": {"body": "F2.b0", "edge": "E{…}"}}, "count": 6, "angle": "360 deg"},
          {"axis": {"frame": "x"}, "count": 3, "angle": "90 deg", "symmetric": true}]}
→ {"pattern": "k9", "entities": [...], "points": [...], "curves": [...],
   "constraints": ["k9"], "parameters": [...], "status": {...}}
{"cmd": "sketch3d.edit_pattern", "sketch": "F1", "pattern": "k9",
 "directions": [{"along": {"reference": "z"}, "count": 5},
                {"along": {"frame": "x"}, "count": 2, "distance": "-25 mm"}]}
```

## Also described in

- [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)
