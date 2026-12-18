# `sketch3d.edit_pattern`

Changes a Mirror's plane, or a pattern's directions or axes, counts and values; what is left out stays.

A command of [Mirror and patterns in a 3D sketch](../topics/mirror-and-patterns-in-a-3d-sketch.md). Run as `{"cmd": "sketch3d.edit_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `pattern` | string |  |  | yes | The Mirror or pattern (k<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `axes` | array of object |  |  | no | One or two axes |
| `directions` | array of object |  |  | no | One to three directions |
| `plane` | object |  |  | no | A Mirror's new plane: {"frame": "x"\|"y"\|"z"} (the sketch's own axis, or for a mirror the plane square to it) or {"reference": …} (a plane or axis of the component as features take it: "yz", "z", "F5", {"body", "edge"}, {"body", "face"}, another sketch's {"sketch", "curve"}) |

## Example

```json
{
  "cmd": "sketch3d.edit_pattern",
  "directions": [
    {
      "count": 4
    }
  ],
  "pattern": "k3",
  "sketch": "F1"
}
```

## Result

one undo step `Edit Pattern in 3DSketch1`: instances that stay keep their copies and ids, new ones get theirs, those gone take theirs with them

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

- [Mirror and patterns in a 3D sketch](../topics/mirror-and-patterns-in-a-3d-sketch.md)
- [A 3D sketch's patterns: Reorient Design, deleted copies, arcs ending at one point](../topics/a-3d-sketchs-patterns-reorient-design-deleted-copies-arcs-ending-at-one-point.md)
