# `sketch.clean_up`

Clean Up: Remove Duplicates, Join Open Ends (tolerance, bridge only when given), Merge Regions (merge_regions) and Fit to Lines and Arcs (fit, with fit_tolerance, max_angle, keep_originals), then Check Sketch (v_carve), as one undo step.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.clean_up", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `bridge` | number | mm |  | no | Wider gaps up to this are closed with lines, mm; none when left out |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |
| `fit` | boolean |  | `false` | no | Fit splines and polylines to lines and arcs |
| `fit_tolerance` | number | mm |  | no | Fit to Lines and Arcs' tolerance, mm; default 0.01 |
| `keep_originals` | boolean |  | `false` | no | Keep the fitted curves as construction geometry |
| `max_angle` | number | ° |  | no | Fit to Lines and Arcs' corner angle, degrees; default 30 |
| `merge_regions` | boolean |  | `false` | no | Weld overlapping closed outlines |
| `tolerance` | number | mm |  | no | Join Open Ends' tolerance, mm; default 0.05 |
| `v_carve` | boolean |  | `false` | no | Check as V-Carve takes the outlines |

## Example

```json
{
  "cmd": "sketch.clean_up",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.clean_up",
  "fit": true,
  "merge_regions": true,
  "sketch": "F1"
}
```

## Result

changed, repair {before, after, duplicates, joined, merged, fitted, problems, kinds, unresolved, tolerated, tolerance, bridge}.

What it does: Remove Duplicates, Join Open Ends, Merge Regions (with `merge_regions`), Fit to Lines and Arcs (with `fit`), then Check Sketch, as one undo step

## In the reference

```json
{"cmd": "sketch.clean_up", "sketch": "F1", "tolerance": 0.05, "merge_regions": true}
```

**Merge Regions.** The closed outlines that do not branch (exactly two curves meet at each place) are compared: two overlap where a curve of one passes into the other (its points just before and after the meeting point lie on different sides of the other outline). Outlines that overlap, directly or through others, are one group; an outline that crosses no other (a counter inside a letter) stays as it is, so the counters are kept. Each curve of a group is split where the others cross it with Split at Point's own operation (a closed curve first broken between its first two crossings); a piece stays where the group's area lies on one of its sides and not on the other, so pieces inside another outline and pieces two outlines share back to back go. The kept pieces' ends at each crossing are joined, and pieces two outlines share the same way round become one. Outlines that branch or are open are left out (`branched` counts the branching ones).

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.clean_up`: `before`, `after`, `duplicates`, `joined` (Join Open Ends' `repair`), `merged` and `fitted` (null when not run), and Check Sketch's `problems`, `kinds`, `unresolved`, `tolerated`.

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
