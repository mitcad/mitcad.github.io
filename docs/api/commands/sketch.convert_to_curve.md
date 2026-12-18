# `sketch.convert_to_curve`

Convert to Curve: one path of two or more joined pieces (lines, arcs, elliptical arcs, open splines and conics in any mix, in any pick order; an open path or a simple closed loop) replaced by one smooth cubic spline that stays within the tolerance of every piece and joint. An open path keeps its two end points (what attaches to them keeps holding the spline); a closed loop becomes a closed spline, smooth at its join, that still bounds the profile. Constraints and driven dimensions among the pieces go with them. keep_originals keeps the pieces as construction geometry with their constraints and dimensions (a one-time fit). max_control_points (4 to 60) replaces the automatic budget. keep_corners (open paths) splits the path where it turns by more than corner_angle (degrees, default 30): each stretch of two or more pieces becomes its own spline, a single piece stays. endpoint_conditions sets position or tangent at the path's end points; tangent is the default where the end piece is Tangent or Smooth to an outside curve, and such a Tangent moves to the spline. Refused in words, the sketch unchanged, for a fork, pieces that do not join, a circle or closed spline, a fit that misses the tolerance, a projected, fixed, offset, patterned or block piece, and a later feature that uses its curves, points or a profile it bounds; without keep_originals also another curve on a joint, a constraint tying the path to other geometry and a driving dimension on it. One undo step.

A command of [Convert to Curve](../topics/convert-to-curve.md). Run as `{"cmd": "sketch.convert_to_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The pieces (c<n>), in any order |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `corner_angle` | number | ° |  | no | Keep Sharp Corners' angle in degrees, 0 to 180; default 30 |
| `endpoint_conditions` | array of object |  |  | no | End conditions at the path's end points |
| `keep_corners` | boolean |  | `false` | no | Keep joins that turn by more than corner_angle sharp (open paths) |
| `keep_originals` | boolean |  | `false` | no | Keep the pieces as construction geometry |
| `max_control_points` | number |  |  | no | The most control points a spline may have, a whole number from 4 to 60; default the pieces' need plus three |
| `tolerance` | number | mm |  | no | How far the spline may be from the path, mm; default 5 % of the median piece length |

## Example

```json
{
  "cmd": "sketch.convert_to_curve",
  "curves": [
    "c1",
    "c2",
    "c3"
  ],
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.convert_to_curve",
  "curves": [
    "c1",
    "c2"
  ],
  "keep_originals": true,
  "max_control_points": 12,
  "sketch": "F1"
}
```

## Result

made (the splines), replaced (the pieces converted, in path order), removed_points, dropped (constraint and dimension ids), moved (Tangent relations now on a spline), closed, kept_originals, tolerance, deviation (mm, both ways, the largest), control_points (the most), end_conditions, stretches (per stretch: pieces, spline, deviation, control_points, or unchanged).

## Refusals and errors

- A joint where three or more of the pieces meet ("the pieces fork"), two or more separate groups or a single piece is refused, as are circles, closed splines and centerlines, two curves neither of which is a line, and a mix of construction and normal pieces.
- A closed loop is lines only; it closes at its one joint that something outside the path is attached to (two such joints are refused), else at its first joint.
- When it is over the tolerance the sketch keeps its pieces and the command fails: "the closest smooth curve is X mm off the path, more than the tolerance of Y mm: raise the tolerance or convert fewer pieces".
- **What goes, and the refusals.** The points between the pieces go.
- Refused in words, the sketch unchanged, for a fork, pieces that do not join, a circle or closed spline, a fit that misses the tolerance, a projected, fixed, offset, patterned or block piece, and a later feature that uses its curves, points or a profile it bounds; without keep_originals also another curve on a joint, a constraint tying the path to other geometry and a driving dimension on it.

## In the reference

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

## Also described in

- [Convert to Curve's options](../topics/convert-to-curves-options.md)
