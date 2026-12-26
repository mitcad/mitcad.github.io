# `sketch.check`

Check Sketch: the places that keep the sketch's own profile curves from being closed regions: loose_end, crossing (two outlines), self_intersection, duplicate, zero_length, each with a message in words, at (sketch coordinates) and place (a notice place in the design). With v_carve, crossings of closed outlines that do not cross themselves are tolerated (V-Carve takes them). Nothing changes unless repair, which removes exact duplicates and pieces of no length only (one undo step).

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.check", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `curves` | array of string |  |  | no | Only these curves (c<n>); all the sketch's own profile curves when left out |
| `repair` | boolean |  | `false` | no | Remove exact duplicates and pieces of no length first |
| `v_carve` | boolean |  | `false` | no | Tolerate crossings of closed outlines, as V-Carve takes them |

## Example

```json
{
  "cmd": "sketch.check",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.check",
  "repair": true,
  "sketch": "F1",
  "v_carve": true
}
```

## Result

changed, repair {problems [{kind, message, at, place, curves, point, tolerated}], kinds (count of each), unresolved, tolerated, counts {open, closed, loose_ends}, repaired, v_carve}.

What it does: lists the places that keep the outlines from being closed regions (below); changes nothing unless `repair`

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.check`: `problems` (`[{"kind", "message", "at", "place", "curves", "point", "tolerated"}]`, by kind and then along x), `kinds` (how many of each are left), `unresolved`, `tolerated`, `counts`, `repaired` (as `removed`), `v_carve`;

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
