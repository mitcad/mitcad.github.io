# `sketch.join_open_ends`

Join Open Ends: loose ends of the sketch's own profile curves (not construction, projected, offset, pattern or block geometry) at most tolerance apart become one point, nearest pairs first; a line's or spline's end moves onto an arc's, two of one kind meet halfway. A fitted spline's own two ends, one with its own tangent, stay two points held by a coincident (gone null, held its id). Wider gaps up to bridge are closed with lines only when bridge is given. No change: changed false, no undo step.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.join_open_ends", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `bridge` | number | mm |  | no | Wider gaps up to this are closed with lines, mm; none when left out |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |
| `tolerance` | number | mm |  | no | Ends at most this far apart are joined, mm; default 0.05 |

## Example

```json
{
  "cmd": "sketch.join_open_ends",
  "sketch": "F1"
}
```

```json
{
  "bridge": 1.0,
  "cmd": "sketch.join_open_ends",
  "sketch": "F1",
  "tolerance": 0.1
}
```

## Result

changed, repair {before, after ({open, closed, loose_ends}), joined [{point, gone, held, gap, at, place}], bridged (lines), wider (gaps still open up to the larger of 1 mm and 20 tolerances, [{width, at, place, ends}]), tolerance, bridge}.

What it does: loose ends of different curves at most `tolerance` apart become one point, nearest pairs first, each end once (a spline's two ends may join; a line's or an arc's may not). A line's or a spline's end moves onto an arc's or an elliptical arc's end, which stays; two ends of one kind meet halfway, the point a constraint or dimension names (else the older) kept; a fixed end (a fixed or projected point, an end of a fixed curve) stays where it is and the other moves onto it; a Bézier's next control point moves with its end. A `fitted_spline`'s own two ends, one or both with a tangent of their own, meet halfway and a `coincident` holds them together (below). With `bridge`, the gaps wider than `tolerance` up to `bridge` are then closed with lines, nearest first. Refused in words: a `tolerance` not above 0, a `bridge` not above `tolerance`

## Refusals and errors

- Refused in words: a `tolerance` not above 0, a `bridge` not above `tolerance`

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.join_open_ends`: `joined` (`[{"point", "gone", "held", "gap", "at", "place"}]`; `gone` is the point that became `point`, or null when `held` names the `coincident` that holds a Fit Point Spline's own two ends together), `bridged` (the lines), `wider` (the gaps still open between `tolerance` and the larger of 1 mm, 20 tolerances and `bridge`, mutual nearest, `[{"width", "at", "place", "ends"}]`: what a person may bridge), `tolerance`, `bridge`;

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
