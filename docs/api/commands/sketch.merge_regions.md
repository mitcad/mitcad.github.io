# `sketch.merge_regions`

Merge Regions: closed outlines that cross each other are split where they cross and welded into the outline of the area they cover together; the pieces inside go. Outlines that cross nothing (counters) stay, so counters are kept; outlines that branch or are open are left.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.merge_regions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |

## Example

```json
{
  "cmd": "sketch.merge_regions",
  "sketch": "F1"
}
```

## Result

changed, repair {groups, outlines, removed, pieces, branched}.

What it does: closed outlines that cross each other are welded into the outline of the area they cover together (below)

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.merge_regions`: `groups`, `outlines`, `removed`, `pieces` (the new curves the splits made), `branched`;

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
