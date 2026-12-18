# Convert to Curve

`sketch.convert_to_curve` replaces one path of joined sketch pieces with one smooth, editable cubic spline within a tolerance, as one undo step `Convert to Curve in <sketch>`.

| Field | Type | Meaning |
|---|---|---|
| `sketch` | feature uid | The sketch. |
| `curves` | curve ids (`c11`, …) | The pieces, in any order: two or more joined lines, arcs, elliptical arcs, open splines, open fitted splines and conics in any mix, an open chain or a simple closed loop (of lines: three or more). |
| `tolerance` | mm, optional | How far the spline may be from the path, both ways (the path's samples to the spline and the spline's to the path, along every piece and at the joins). Left out: 5% of the median nonzero piece length. Zero or less: "the tolerance must be greater than zero". |

```json
{"cmd": "sketch.convert_to_curve", "sketch": "F1", "curves": ["c11", "c12", "c13"], "tolerance": 0.2}
```

- **The path.** The pieces are ordered by how they join (shared points and point-to-point Coincidents), so the pick order does not matter. A joint where three or more of the pieces meet ("the pieces fork"), two or more separate groups or a single piece is refused, as are circles, closed splines and centerlines, two curves neither of which is a line, and a mix of construction and normal pieces. A closed loop is lines only; it closes at its one joint that something outside the path is attached to (two such joints are refused), else at its first joint.
- The deviation is measured both ways at 48 samples a piece. When it is over the tolerance the sketch keeps its pieces and the command fails: "the closest smooth curve is X mm off the path, more than the tolerance of Y mm: raise the tolerance or convert fewer pieces".
- **What stays.** The path's two end points keep their ids (an open path) and so every curve, constraint and dimension attached there; a closed spline starts and ends on its kept join point and is tangent-continuous there, and its region stays a profile. The spline is construction when every piece was.
- **What goes, and the refusals.** The points between the pieces go. Nothing changes, with the reason in words, when:
  - another curve meets the path at such a point or uses it;
  - a removed point is fixed or cannot be merged;
  - a constraint ties a piece or a removed point to other geometry ("a constraint ties the path to other geometry: delete it first, then convert");
  - a dimension holds a piece: a driving one, or a driven one to other geometry ("a dimension holds the path: delete it first, then convert");
  - a piece is projected, an offset's source or result, a pattern's original or copy, part of a block instance, fixed, a text's path, an equation curve or a conic with rhos;
  - a later feature of the timeline uses a profile the path bounds, or one of its curves or removed points (a sweep's path, a projection in a later sketch): "<feature> uses a profile the path bounds: converting the path would break it". Constraints and driven dimensions among the pieces themselves (a Horizontal on one line, a Coincident at an inner joint) are dropped with them and listed in `dropped`.
- **Result.** The editing commands' result plus `made` (`["c<spline>"]`), `replaced` (the pieces in path order), `removed_points`, `dropped`, `closed`, `tolerance` (the one used), `deviation` (the fit's, at most the tolerance) and `control_points`.
