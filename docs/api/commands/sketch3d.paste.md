# `sketch3d.paste`

Pastes copied sketch geometry (a sketch_fragment answer's fragment, of a 3D or a planar sketch).

A command of [3D sketch commands › Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry). Run as `{"cmd": "sketch3d.paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fragment` | object |  |  | yes | The fragment |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `at` | array of number |  |  | no | Where the copy's base point goes: [x, y, z] in the sketch's frame (numbers only) |
| `plane` | one of `xy`, `yz`, `zx` |  |  | no | The frame plane a planar copy lies on, through at |

## Example

```json
{
  "at": [
    0,
    0,
    10
  ],
  "cmd": "sketch3d.paste",
  "fragment": {
    "base": [
      0,
      0
    ],
    "entities": [],
    "version": 1
  },
  "sketch": "F1"
}
```

## Result

one undo step `Paste in 3DSketch2`; `made` (new points, curves and texts in the fragment's order), `kept`, `left_out`, `dropped` (linked references left out), `values`, `warnings` (in words), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status`

## In the reference

The `sketch_fragment` query (sketch-geometry.md, "Copy and paste of sketch geometry") copies a 3D sketch's points and curves too, and `sketch3d.paste` adds a copy to a 3D sketch: another 3D sketch's (its z, relations, dimensions and linked references kept) or a planar sketch's (onto a frame plane at a place). Cut is the copy and then `sketch3d.remove` of the same items.

```json
{"query": "sketch_fragment", "sketch": "F1", "items": ["c3", "c5"]}
→ {"sketch": "F1", "sketch_name": "3DSketch1", "kind": "3d", "base": [0, 0, 0],
   "entities": 5, "texts": 0, "kept": 5, "left_out": 0, "references": 1,
   "fragment": {"version": 1, "sketch": "F1", "base": [0, 0, 0],
                "points": [...], "curves": [...], "constraints": [...],
                "dimensions": [...], "left_out": 0}}
{"cmd": "sketch3d.paste", "sketch": "F2", "fragment": {...}}
{"cmd": "sketch3d.paste", "sketch": "F2", "fragment": {...}, "at": [100, 10, 5]}
{"cmd": "sketch3d.paste", "sketch": "F2", "fragment": {<a planar sketch's>},
 "plane": "yz", "at": [0, 5, 7]}
→ {"made": ["p1", "p2", "p3", "c4", "c5"], "kept": 5, "left_out": 0, "dropped": 0,
   "entities": [...], "constraints": [...], "dimensions": [...], "status": {...},
   "warnings": [...]}
```

- **`sketch3d.paste`** adds the copy with new ids. A 3D sketch's copy is moved by `at - base` (without `at` it goes where it was: the same local coordinates and z); it takes no `plane`. A Fix is fixed where the point goes; the copy's On Sketch Plane points join the sketch's own relation. A planar sketch's copy (its `held` does not apply) goes onto the frame plane `plane` (`xy`, the default, `yz` or `zx`) through `at` (the origin by default), its base point at `at`: its points on that plane, its arcs and circles bound to it (their normal its axis), its ellipses, elliptical arcs and texts on it, a coincidence of two points a 3D coincidence, its other constraints and dimensions in-plane ones of that plane (`in_plane` with `normal`), a fixed point a Fix where it goes, all its points kept in the plane by one Plane-Bound relation; a centre line becomes a construction line. Constraints and dimensions on the planar sketch's origin and axes, inactive ones, common spacings and those on control polygon segments are left out and counted.

Classes: `sketch3d.paste` is the model's.

## Also described in

- [Sketch commands › Copy and paste of sketch geometry](../topics/sketch-commands.md#copy-and-paste-of-sketch-geometry)
- [Sketch queries](../topics/sketch-queries.md)
- [3D sketch commands › Copy and paste of 3D sketch geometry](../topics/3d-sketch-commands.md#copy-and-paste-of-3d-sketch-geometry)
