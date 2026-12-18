# `sketch.paste`

Pastes copied sketch geometry (a sketch_fragment answer's fragment).

A command of [Copy and paste of sketch geometry](../topics/copy-and-paste-of-sketch-geometry.md). Run as `{"cmd": "sketch.paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fragment` | object |  |  | yes | The fragment |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `at` | array of number | mm |  | no | Where its base point goes; where it was when left out: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "at": [
    20,
    0
  ],
  "cmd": "sketch.paste",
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

## Refusals and errors

- Refused: a fragment of a newer version (`version`), one whose curves use points it lacks, an empty one, a place that is not finite.
- **3D sketches**: the query copies a 3D sketch's geometry too (`kind` `3d`), which `sketch3d.paste` takes, as does a planar copy; `sketch.paste` refuses a 3D sketch's copy.

## In the reference

Copy, Cut and Paste of sketch geometry: a query copies selected points, curves and texts of a sketch as a fragment, and `sketch.paste` adds a fragment to a sketch, of this design or of another (the fragment is plain JSON). Cut is a copy and then `sketch.remove` of the same items.

```json
{"query": "sketch_fragment", "sketch": "F1", "items": ["c2", "t5"]}
→ {"sketch": "F1", "sketch_name": "Sketch1", "base": [10, 10],
   "outline": [[[10, 10], [40, 10]], ...], "points": [],
   "entities": 3, "texts": 1, "kept": 3, "left_out": 1, "held": [false, true],
   "fragment": {"version": 1, "base": [10, 10], "entities": [...], "texts": [...],
                "constraints": [...], "dimensions": [...],
                "references": [{"id": "p1", "is": "origin"}], "left_out": 1}}
{"cmd": "sketch.paste", "sketch": "F2", "fragment": {...}, "at": [30, 10]}
→ {"made": ["p2", "p3", "c4"], "kept": 3, "left_out": 1,
   "entities": [...], "constraints": [...], "dimensions": [...], "status": {...}}
```

- **What is copied.** The selected points, curves and texts (`p3`, `c4`, `t5`; constraints and dimensions listed are ignored: they come with their geometry), the points the curves use, and for a text the points of its frame and the curve it runs along. Projected and intersected geometry becomes ordinary geometry: free, not reference geometry and following nothing. Patterns and offsets come as the geometry they made. Construction and centre lines, splines of both kinds, arcs, conics, points and texts (with their fonts and stored outlines) keep what they are.
- **Constraints and dimensions** are kept when every entity they reference is copied or is the sketch's origin or one of its axes; an equal spacing's common spacing goes with its equal spacing. Those that reference copied geometry and something else are left out and counted (`left_out`); the others are not about the copy. Inactive ones stay inactive.
- **The origin and the axes** are not copied: the fragment's `references` name the ids that stood for them (`origin`, `x`, `y`, and `x_end`, `y_end` for an axis's far end), and a paste uses the target sketch's own, made when it has none (as `sketch.axis` makes them). A curve that starts at the origin point starts at the target's.
- **Values.** A driving dimension keeps its value (`value`, mm or radians) and, when its parameter uses other parameters (or it uses a parameter of the design as it is), its `expression` and the `parameters` it uses. A paste takes the expression where every one of those parameters exists in the target design, else the value, and lists the dimension in the answer's `values` with a warning. A text that follows a text parameter keeps it the same way, else its text.
- **The base point** (`base`) is the first selected item's first point (a line's or an arc's start, a circle's centre, a spline's first point, a text's anchor). `sketch.paste` moves the fragment by `at - base`; without `at` it goes where it was. The coordinates are the sketch's own, so a paste into a sketch on another plane keeps the 2D coordinates.
- **Held directions.** Constraints and dimensions kept to the origin and the axes hold the fragment where it was in the directions they fix, and the solve puts it back there whatever `at` says. The query's `held` (`[x, y]`) gives those directions: a point at the origin (or an axis's end) holds both; a point or line on the x axis, a vertical distance from the origin or a level alignment with it (`horizontal_points`) hold y (the y axis, a horizontal distance or `vertical_points`: x); a distance from the origin holds both; parallels, perpendiculars, angles and sizes hold none, nor inactive ones. The application places a paste only in the free directions.
- **Warnings** of a paste: the constraints and dimensions it dropped itself (of a fragment that names entities it lacks; what the copy left out is said at the copy, and `left_out` counts both), and dimensions that took their values.
- **One undo step** `Paste into Sketch2`; the new entities and texts get new ids, in `made` in the fragment's order. Refused: a fragment of a newer version (`version`), one whose curves use points it lacks, an empty one, a place that is not finite.
- `outline` (the curves and the texts' glyph contours as polylines) and `points` (lone points) are for a preview, in the source sketch's coordinates; `sketch.paste` takes only the `fragment`.
- **3D sketches**: the query copies a 3D sketch's geometry too (`kind` `3d`), which `sketch3d.paste` takes, as does a planar copy; `sketch.paste` refuses a 3D sketch's copy. See "Copy and paste of 3D sketch geometry".

The application keeps the query's answer on the clipboard under the type `application/x-mitcad-sketch-fragment+json` (Sketch mode, "Copy, Cut and Paste").

Classes: the model's.

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [Copy and paste of 3D sketch geometry](../topics/copy-and-paste-of-3d-sketch-geometry.md)
- [Paste a sketch as a new sketch](../topics/paste-a-sketch-as-a-new-sketch.md)
