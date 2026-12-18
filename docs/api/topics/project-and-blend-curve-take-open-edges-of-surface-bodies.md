# Project and Blend Curve take open edges of surface bodies

Follow-up of [Blend Curve from open edges of surface bodies](../topics/blend-curve-from-open-edges-of-surface-bodies.md), GitHub mitcad/. An open edge of a surface body (an edge of one face only, a free edge) has no topological name, so a projection keeps it as a Blend Curve end does: by its opening and a point on it.

**`sketch.project` of an open edge.** `source` may be the free edge in the form a Blend Curve end and a Composite Curve pick keep:

```json
{"cmd": "sketch.project", "sketch": "F3", "linked": true,
 "source": {"body": "F2.b0",
            "free_edges": {"opening": {"faces": ["F2:side(c1)"]}, "at": [[20, 0, 5]]}}}
```

- `free_edges`: `opening` (`faces`, `index`, as the surface features' openings) and exactly one point `at` (in the coordinates of the body's component; one point written bare, `[x, y, z]`, is taken too), which picks the opening's free edge nearest it. No `faces` narrowing; a whole opening (no point) is refused in words.
- The body is the source's `body` or the command's `body`; both given, they are the same body.
- `linked`, `keep_source`, `construction`, `occurrence` and `context` as for a named edge. Not as a section (`section`), not in a saved Position (`position`) and not with Link to Assembly: refused in words.
- The projection is stored in the sketch's `projections` (or, unlinked with `keep_source`, `unlinked_projections`) with `"body": "F2.b0"` and `"source": {"free_edges": {"opening": {...}, "at": [[x, y, z]]}}`. Each recompute of the sketch finds the opening again on the body (by its faces and index), and its free edge nearest the point, so the projection follows the surface when it changes. An opening or edge that is gone leaves the projection with a warning where the sketch's last edit left it (its stored definition), as a named source that is gone does. Copying the sketch with the surface renames the opening's faces; Reorient Design turns the point. A 3D sketch's Convert does not keep such a projection linked (refused in words).
- `sketch_curve_ends` and the Blend Curve feature already take this form; `OpeningEdgesRef`'s `at` now also reads one bare point, as the application names a picked free edge.

**`sketch.blend_curve` from a model edge.** `curve1` and `curve2` are a curve of the sketch (`"c3"`) or a model edge: a named edge `{"body", "edge"}` or an open edge `{"body", "free_edges": {"opening", "at"}}`.

```json
{"cmd": "sketch.blend_curve", "sketch": "F3",
 "curve1": {"body": "F2.b0", "free_edges": {"opening": {"faces": ["F2:side(c1)"]}, "at": [[15, 0, 10]]}},
 "at1": [15, 0, 10],
 "curve2": "c1", "at2": [30, 10], "continuity": "tangent"}
```

- A model edge is projected into the sketch first, as `sketch.project` makes it: linked unless `linked` is false (then a fixed copy whose source is remembered); another component's edge through `occurrence1` / `occurrence2`, the occurrence path that shows it. An edge projected before gives the curve the sketch has already.
- `at1` / `at2` of a model edge is where it was picked, `[x, y, z]` in its component's coordinates; it is moved into the sketch as the edge is, and the blend joins the projected curve's end nearer it. Of a sketch curve it stays `[x, y]` in sketch coordinates.
- The projections and the blend are one undo step, `Blend Curve in <sketch>`; a refusal of either (an edge that projects to a point, closed curves, ends that meet) leaves the design as it was. The answer is the blend's (`made`: the spline).
