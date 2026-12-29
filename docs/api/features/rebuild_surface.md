# `rebuild_surface`

B-spline faces of a surface body fitted again within a tolerance, with fewer control points or with a chosen degree and spans.

A feature definition of type `rebuild_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface Sweep: exact sides along a path's lines and arcs › rebuild_surface](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#rebuild_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F6.b0",
    "continuity": "g2",
    "degree": 5,
    "faces": [
      "F6:blend"
    ],
    "spans_u": 24,
    "spans_v": 1,
    "tolerance": 0.02,
    "type": "rebuild_surface"
  }
}
```

## In the reference

```json
{"type": "rebuild_surface", "body": "F6.b0", "faces": ["F6:blend"], "tolerance": 0.02,
 "degree": 5, "spans_u": 24, "spans_v": 1, "continuity": "g2"}
```

B-spline faces of a surface body fitted again within a tolerance, with fewer control points or with a chosen degree and spans. A blend, a fill or an import can have a control point net far denser than its shape needs; [fair_surface](../topics/feature-definitions.md#fair_surface) moves control points and keeps their number. The body keeps its id, the faces their names, and the body's faces are sewn again.

| Input | Meaning |
|---|---|
| `body` | A surface body. A solid is refused. |
| `faces` | The faces; every face when left out. Faces of other surface types stay as they are. |
| `tolerance` | The farthest a rebuilt face may lie from the face it was, a parameter (mm, more than 0; no default). |
| `degree`, `spans_u`, `spans_v` | The degree both ways (2 to 7) and the spans along U and V (1 to 200 each): all three, or none of them. Left out: automatic, the fewest control points found that stay within the tolerance. |
| `continuity` | What a face keeps along its edges, so that it meets its neighbours as before: `g0` its edges, `g1` (default) also its tangent plane there, `g2` also its curvature across them. |

- **The fit:** by least squares over the face's own parameters, its corners held, and for `g1` and `g2` the derivatives across its edges. A face that closes on itself keeps its curvature across the seam, whatever `continuity` says. A crease inside a face stays a crease.
- **Automatic** tries one span of degree 1 and 2, and spans of degree 3 and 5 from the fewest up, each way on its own, and takes the pair with the fewest control points that passes the comparison. The spans of a way are equally long (between creases), not placed where the shape bends abruptly, so a blend along sketch splines, whose bend changes abruptly at their points, takes more of them. Often the edges decide the number, not `tolerance`: they are held closer, see the comparison.
- **The comparison** is between the two faces, not at the fitted points alone: between the knots of both, from each to the other. Along the edges the gap may be 0.0005 mm at most (less with a smaller tolerance), so that the body can be sewn, and what `continuity` asks must hold there.
- **Faces that stay:** in the automatic way a face for which no fewer control points will do stays as it is, when another face is rebuilt or when it has the fewest already.
- **Refused in words**, with the face painted: a trimmed face (one not bounded by the four sides of its own surface), as a fit keeps only those sides; no face with fewer control points within the tolerance; a chosen degree and spans that leave the tolerance or do not keep the edges. Refused when added: a tolerance that is not more than 0, only some of `degree`, `spans_u` and `spans_v`, and values out of their ranges.

A preview of a `rebuild_surface` that succeeds reports under `rebuilt_faces` what became of each face, in the body's order:

```json
[{"face": "F6:blend", "outcome": "rebuilt", "before": [81, 6], "after": [21, 6],
  "deviation": 0.0004, "at": [36.0, 26.0, 40.0]}]
```

`outcome` is `rebuilt`, `other_surface` (not a B-spline face), `fewest` (no face has fewer control points) or `none_within` (fewer do not stay within the tolerance or do not keep the edges); `before` and `after` are the control points along U and V, the same for a face that stayed; `deviation` is the largest distance found between the two faces (mm), and `at` where it is.
