# `sketch3d.circular_pattern`

Copies of points and curves about an axis and a second one, bound to their originals.

A command of [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch). Run as `{"cmd": "sketch3d.circular_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axes` | array of object |  |  | yes | One or two axes |
| `entities` | array of string |  |  | yes | p<n>, c<n>: points and lines, arcs, circles and splines |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "axes": [
    {
      "angle": "360 deg",
      "axis": {
        "frame": "z"
      },
      "count": 4
    }
  ],
  "cmd": "sketch3d.circular_pattern",
  "entities": [
    "c1"
  ],
  "sketch": "F1"
}
```

## Result

as `sketch3d.mirror`'s, `Circular Pattern in 3DSketch1`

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
