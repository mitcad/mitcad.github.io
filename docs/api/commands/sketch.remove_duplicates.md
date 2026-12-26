# `sketch.remove_duplicates`

Remove Duplicates: pieces of no length (their ends joined), curves of any kind the same as another, lines lying on or overlapping a collinear one (joined into one); what referred to a removed curve refers to the kept one.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.remove_duplicates", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |

## Example

```json
{
  "cmd": "sketch.remove_duplicates",
  "sketch": "F1"
}
```

## Result

changed, repair {removed [{curve, kept, how (zero_length, same, on, joined), at, place}]}.

What it does: pieces of no length (at most 1e-7 of the sketch's size) go, their two ends joined into one; curves of any kind the same as another (fit point splines and conics too) go into the older; lines lying on a longer collinear one go, and two collinear lines that overlap become one, as Clean Up Projections does. Constraints, dimensions, other curves' ends, text frames and pattern centres on a removed curve move to the kept one

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.remove_duplicates`: `removed` (`[{"curve", "kept", "how", "at", "place"}]`, `how` `zero_length`, `same`, `on` or `joined`);

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
