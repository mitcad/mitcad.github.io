# `sketch.fit_lines_and_arcs`

Fit to Lines and Arcs: stretches of curves joined smoothly (turning by at most max_angle where two meet) that have a spline, a conic, an ellipse or an elliptical arc, or three lines or more, become lines, arcs and circles within tolerance; the new curves end at the stretch's old end points. With keep_originals the fitted curves stay as construction geometry.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.fit_lines_and_arcs", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |
| `keep_originals` | boolean |  | `false` | no | Keep the fitted curves as construction geometry |
| `max_angle` | number | ° |  | no | A join turning by more is a corner kept, degrees; default 30 |
| `tolerance` | number | mm |  | no | The largest distance of the new curves from the old, mm; default 0.01 |

## Example

```json
{
  "cmd": "sketch.fit_lines_and_arcs",
  "keep_originals": true,
  "sketch": "F1",
  "tolerance": 0.02
}
```

## Result

changed, repair {replaced, made, lines, arcs, circles, deviation, tolerance, max_angle, keep_originals}.

What it does: splines, Bézier curves, conics, ellipses, elliptical arcs and polylines become lines, arcs and circles within `tolerance` (below)

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.fit_lines_and_arcs`: `replaced`, `made`, `lines`, `arcs`, `circles`, `deviation` (mm), `tolerance`, `max_angle`, `keep_originals`;

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
