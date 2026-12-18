# `sketch_fragment`

Copies sketch geometry: the chosen curves, points and texts with what holds them, ready to paste into a sketch.

A query of [Copy and paste of 3D sketch geometry](../topics/copy-and-paste-of-3d-sketch-geometry.md). Asked as `{"query": "sketch_fragment", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "items": [
    "c2",
    "t5"
  ],
  "query": "sketch_fragment",
  "sketch": "F1"
}
```

```json
{
  "items": [
    "c3",
    "c5"
  ],
  "query": "sketch_fragment",
  "sketch": "F1"
}
```

## Refusals and errors

- **Refused**: a fragment of a newer version, one whose curves use points it lacks or that names an id twice, an empty one, a place that is not finite, `plane` with a 3D sketch's copy, and a paste that does not solve (nothing changes).
- `sketch.paste` refuses a 3D sketch's copy: `3D sketch geometry cannot be pasted into a 2D sketch: paste it into a 3D sketch`.

## In the reference

The `sketch_fragment` query ("Copy and paste of sketch geometry") copies a 3D sketch's points and curves too, and `sketch3d.paste` adds a copy to a 3D sketch: another 3D sketch's (its z, relations, dimensions and linked references kept) or a planar sketch's (onto a frame plane at a place). Cut is the copy and then `sketch3d.remove` of the same items.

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

| Command | Fields | Result |
|---|---|---|
| `sketch3d.paste` | `sketch`; `fragment` (a `sketch_fragment` answer's, of a 3D or a planar sketch); `at` [x, y, z] (where the base point goes: where it was for a 3D sketch's copy, the origin for a planar one); `plane` (`xy`, `yz` or `zx`: a planar copy's plane through `at`, `xy` by default) | one undo step `Paste in 3DSketch2`; `made` (new points, curves and texts in the fragment's order), `kept`, `left_out`, `dropped` (linked references left out), `values`, `warnings` (in words), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status` |

- **What is copied** (`items`: points `p3`, curves `c4`, texts `t5`; relations and dimensions listed are ignored, they come with their geometry): the selected points, curves and texts, the points the curves use and the points of a text's frame, each point with its three local coordinates. A relation or dimension is kept when it names copied geometry and nothing else but the sketch's reference curves (a reference curve it names comes with it); one that names copied geometry and other geometry of the sketch is left out and counted (`left_out`). On Sketch Plane and a shape's Plane-Bound relation keep the copied points they list. Attachments, points on faces and reference curves keep their sources as they are (`references` counts them). Driving dimensions keep their value and expression as a planar copy's do.
- **The fragment** has `curves` and no `entities` (a planar fragment always has `entities`): that tells the two apart. `sketch` is the sketch it was copied from; `base` the first selected item's first point (a line's or an arc's start, a circle's centre, a spline's first point, a text's anchor) in local coordinates.
- **`sketch3d.paste`** adds the copy with new ids (`made`: points, curves and texts in the fragment's order), as one undo step `Paste in 3DSketch2`. A 3D sketch's copy is moved by `at - base` (without `at` it goes where it was: the same local coordinates and z); it takes no `plane`. A Fix is fixed where the point goes; the copy's On Sketch Plane points join the sketch's own relation. A planar sketch's copy (its `held` does not apply) goes onto the frame plane `plane` (`xy`, the default, `yz` or `zx`) through `at` (the origin by default), its base point at `at`: its points on that plane, its arcs and circles bound to it (their normal its axis), its ellipses, elliptical arcs and texts on it, a coincidence of two points a 3D coincidence, its other constraints and dimensions in-plane ones of that plane (`in_plane` with `normal`), a fixed point a Fix where it goes, all its points kept in the plane by one Plane-Bound relation; a centre line becomes a construction line. Constraints and dimensions on the planar sketch's origin and axes, inactive ones and common spacings are left out and counted.
- **References outside the copy** are kept as the same references where the sketch can use their sources: the origin; geometry of features before the sketch in the timeline, of its own component; another component's (through a link) only when the copy's sketch is of the same component, where the link starts. Otherwise the attachment, the point on a face or the reference curve is left out (`dropped` counts them) with the relations that named a dropped reference curve (in `left_out`). A reference curve of a source the sketch has a record of already is that record. When a source kept does not evaluate in the sketch (a copy of another design), the paste is made again without its sources and says so.
- **Warnings**, in words with no ids: `N relation(s) and dimension(s) left out: they name geometry the copied geometry lacks` (what this paste or the planar copy's move onto a plane left out; what the copy left out was said at the copy), `N link(s) to geometry outside the copy left out: this sketch cannot use their sources`, and the dimensions that took their values (as a planar paste's).
- **Refused**: a fragment of a newer version, one whose curves use points it lacks or that names an id twice, an empty one, a place that is not finite, `plane` with a 3D sketch's copy, and a paste that does not solve (nothing changes). `sketch.paste` refuses a 3D sketch's copy: `3D sketch geometry cannot be pasted into a 2D sketch: paste it into a 3D sketch`.

The application's Copy, Cut and Paste in a 3D sketch use these ("3D sketches"): a 3D sketch's copy goes where it was, a planar one onto the active placement plane at the anchor.

Classes: `sketch3d.paste` is the model's.

## Also described in

- [Copy and paste of sketch geometry](../topics/copy-and-paste-of-sketch-geometry.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [Sketch blocks](../topics/sketch-blocks.md)
