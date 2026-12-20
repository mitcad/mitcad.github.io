# `sketch.simplify_spline`

Simplify Spline: one open or closed spline (fit points, or control points, rational too) loses the points its shape does not need, changed in place (same id, kind, degree and rationality, no new point). Greedy: each step tries removing every point that may go with Remove Point's operation (sketch.remove_spline_point), takes the one nearest the original spline (deviation measured both ways by sampling) and keeps it while within tolerance. Kept: open ends and a closed control spline's closing point, points other curves use, a control spline's corner points with their knots and directions; with keep_constrained points with constraints or dimensions, fixed points and fit points with their own tangent (else they may go, their constraints and dimensions with them); with keep_end_directions an open spline's end directions (a fit point spline's ends get their own tangents). Solved once more at the end: further off than the tolerance or not solving is refused and nothing changes. Refused in words: no spline, a projected spline, a derived offset's, an equation curve, a fixed spline, a tolerance not above 0. A pattern's spline is freed from its pattern. One undo step; none when no point goes.

A command of [Simplify Spline](../topics/simplify-spline.md). Run as `{"cmd": "sketch.simplify_spline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | The spline (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `keep_constrained` | boolean |  | `true` | no | Keep points with constraints or dimensions, fixed points and fit points with their own tangent |
| `keep_end_directions` | boolean |  | `true` | no | Keep an open spline's end directions |
| `tolerance` | number | mm |  | no | How far the simplified spline may be from the original, mm; default 0.01 |

## Example

```json
{
  "cmd": "sketch.simplify_spline",
  "curve": "c12",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.simplify_spline",
  "curve": "c12",
  "keep_constrained": false,
  "sketch": "F1",
  "tolerance": 0.05
}
```

## Result

simplify {status (simplified or unchanged), unchanged (fewest_points, all_kept or none_within_tolerance), reason, points_before, points_after, removed_points, removed_conditions, deviation, tolerance (mm), original {type, geometry}}.

## Refusals and errors

- **Checked:** the sketch is solved once more at the end; a solved spline further from the original than the tolerance, or a sketch that no longer solves, is refused in words and nothing changes.
- **Unchanged, not refused:** when no point goes the design and its undo history stay as they are and `unchanged` says why: `fewest_points` (an open fitted spline has 2, a closed one 3, a spline by control points its degree + 1), `all_kept` (every point is kept) or `none_within_tolerance`.
- **Refused in words:** a curve that is no spline, a projected spline, a derived offset's spline (also a linked Convert to Curve's spline and a block instance's), an equation curve, a fixed spline, a tolerance that is not a number above 0.
- Solved once more at the end: further off than the tolerance or not solving is refused and nothing changes.
- Refused in words: no spline, a projected spline, a derived offset's, an equation curve, a fixed spline, a tolerance not above 0.

## In the reference

`sketch.simplify_spline` removes the points a spline's shape does not need, within a tolerance. The spline changes in place: the same id and kind, the same degree and rationality, no new point.

```json
{"cmd": "sketch.simplify_spline", "sketch": "F1", "curve": "c12", "tolerance": 0.01,
 "keep_constrained": true, "keep_end_directions": true}
```

| Field | Meaning |
|---|---|
| `curve` | one `spline` (by control points, rational too) or `fitted_spline`, open or closed |
| `tolerance` | how far the result may be from the original, mm; default 0.01; refused unless a number above 0 |
| `keep_constrained` | default true: points with a constraint or a dimension, fixed points and fit points with their own tangent stay; false lets them go, their constraints and dimensions with them |
| `keep_end_directions` | default true: an open spline keeps its end directions |

- **How:** greedy removal by Remove Point's own operation ([`sketch.remove_spline_point`](../topics/sketch-commands.md#remove-point-on-a-spline)). Each step tries removing every point that may go (a fitted spline fitted again through the rest, a control point removed with one knot), takes the trial nearest the original (on a tie the first in the stored order) and makes it when it is within the tolerance; the spline is solved again after each removal, and the steps end when no trial fits.
- **Deviation:** measured both ways by sampling, as Convert to Curve's check: from points along the spline as it was when the command started to the trial, and from points along the trial back; the larger counts.
- **Kept:** an open spline's ends; a closed spline by control points' closing point; points other curves use; with `keep_constrained` the constrained, dimensioned and fixed points and own tangents; a spline by control points' corners (an interior knot as often as the degree): the corner's point and knot stay and its directions on both sides do not turn, likewise a closed one's directions where it closes; with `keep_end_directions` a spline by control points keeps its end directions (within rounding: an exact knot removal does), and a fitted spline's ends get their own tangents in the directions they had (an end a Tangent or Smooth already holds keeps that). A trial that would move a point that stays put (shared, fixed, constrained, an end or a corner's point) is not made. Conditions on the curve itself stay.
- **Checked:** the sketch is solved once more at the end; a solved spline further from the original than the tolerance, or a sketch that no longer solves, is refused in words and nothing changes.
- **Unchanged, not refused:** when no point goes the design and its undo history stay as they are and `unchanged` says why: `fewest_points` (an open fitted spline has 2, a closed one 3, a spline by control points its degree + 1), `all_kept` (every point is kept) or `none_within_tolerance`.
- **Refused in words:** a curve that is no spline, a projected spline, a derived offset's spline (also a linked Convert to Curve's spline and a block instance's), an equation curve, a fixed spline, a tolerance that is not a number above 0.
- A pattern's spline is freed from its pattern, as Remove Point frees it (a note says so).
- One undo step `Simplify Spline in <sketch>`; none when nothing changed.

The answer has the editing commands' fields (when points went) and `simplify`: `curve`, `status` (`simplified` or `unchanged`), `unchanged` and `reason` (null when points went), `points_before`, `points_after` (a closed control point spline's closing point counted once), `removed_points`, `removed_conditions` and `removed_condition_kinds` (each `{"id", "dimension", "type"}`: what went with the points), `deviation` and `tolerance` (mm), and `original` (`type` and `geometry` of the spline as it was, as the `sketch` query gives a curve's; the panel draws it behind the preview).

The app: **Simplify Spline…** in the sketch's Modify group and in a spline's context menu, with Tolerance, Keep Constrained Points, Keep End Directions and Show Curvature (app/COMMANDS.md).
