# `sketch.convert_to_curve`

Convert to Curve: one path of two or more joined pieces (lines, arcs, elliptical arcs, open splines and conics in any mix, in any pick order; an open path or a simple closed loop) replaced by one smooth cubic spline that stays within the tolerance of every piece and joint. An open path keeps its two end points (what attaches to them keeps holding the spline); a closed loop becomes a closed spline, smooth at its join, that still bounds the profile. Constraints and driven dimensions among the pieces go with them. keep_originals keeps the pieces as construction geometry with their constraints and dimensions (a one-time fit). max_control_points (4 to 60) replaces the automatic budget. keep_corners (open paths) splits the path where it turns by more than corner_angle (degrees, default 30): each stretch of two or more pieces becomes its own spline, a single piece stays. endpoint_conditions sets position or tangent at the path's end points; tangent is the default where the end piece is Tangent or Smooth to an outside curve, and such a Tangent moves to the spline. Refused in words, the sketch unchanged, for a fork, pieces that do not join, a circle or closed spline, a fit that misses the tolerance, a projected, fixed, offset, patterned or block piece, and a later feature that uses its curves, points or a profile it bounds; without keep_originals also another curve on a joint, a constraint tying the path to other geometry and a driving dimension on it. One undo step.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.convert_to_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The pieces (c<n>), in any order |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `corner_angle` | number | ° |  | no | Keep Sharp Corners' angle in degrees, 0 to 180; default 30 |
| `endpoint_conditions` | array of object |  |  | no | End conditions at the path's end points |
| `keep_corners` | boolean |  | `false` | no | Keep joins that turn by more than corner_angle sharp (open paths) |
| `keep_originals` | boolean |  | `false` | no | Keep the pieces as construction geometry |
| `linked` | boolean |  | `false` | no | With keep_originals: the splines follow the kept pieces, fitted again after each change of them, as a record (k<n>, the result's fit) that sketch.edit_convert_to_curve changes |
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

```json
{
  "cmd": "sketch.convert_to_curve",
  "curves": [
    "c1",
    "c2",
    "c3"
  ],
  "keep_originals": true,
  "linked": true,
  "sketch": "F1"
}
```

## Result

made (the splines), replaced (the pieces converted, in path order), removed_points, dropped (constraint and dimension ids), moved (Tangent relations now on a spline), closed, kept_originals, tolerance, deviation (mm, both ways, the largest), control_points (the most), end_conditions, stretches (per stretch: pieces, spline, deviation, control_points, or unchanged).

Notes: Convert to Curve: one open path or simple closed loop of lines, arcs, elliptical arcs, open splines and conics replaced by (or, with Keep Originals, drawn beside) smooth cubic splines within the tolerance; refused with nothing changed when the path forks or does not join, a piece is kept or computed by something else, or the fit misses the tolerance; the editing commands' fields, `made`, `replaced`, `removed_points`, `dropped`, `moved`, `closed`, `tolerance`, `deviation`, `control_points`, `kept_originals`, `end_conditions`, `stretches` and `fit` (the linked record, else null); undo step `Convert to Curve in <sketch>`; see [Convert to Curve](../topics/sketch-commands.md#convert-to-curve)

## Refusals and errors

- Convert to Curve: one open path or simple closed loop of lines, arcs, elliptical arcs, open splines and conics replaced by (or, with Keep Originals, drawn beside) smooth cubic splines within the tolerance; refused with nothing changed when the path forks or does not join, a piece is kept or computed by something else, or the fit misses the tolerance; the editing commands' fields, `made`, `replaced`, `removed_points`, `dropped`, `moved`, `closed`, `tolerance`, `deviation`, `control_points`, `kept_originals`, `end_conditions`, `stretches` and `fit` (the linked record, else null); undo step `Convert to Curve in <sketch>`; see [Convert to Curve](../topics/sketch-commands.md#convert-to-curve)
- Refused in words, the sketch unchanged, for a fork, pieces that do not join, a circle or closed spline, a fit that misses the tolerance, a projected, fixed, offset, patterned or block piece, and a later feature that uses its curves, points or a profile it bounds; without keep_originals also another curve on a joint, a constraint tying the path to other geometry and a driving dimension on it.

## Also described in

- [Sketch commands › Convert to Curve](../topics/sketch-commands.md#convert-to-curve)
- [Sketch commands › Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve)
