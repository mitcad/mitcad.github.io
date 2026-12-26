# `sketch.close_with_line`

Close with a Line: the two loose ends of the open outline a curve is in joined by a new line (ends that meet are only joined). Refused in words: a closed outline, one with more than two loose ends, a single line.

A command of [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md). Run as `{"cmd": "sketch.close_with_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | A curve of the open outline (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |

## Example

```json
{
  "cmd": "sketch.close_with_line",
  "curve": "c4",
  "sketch": "F1"
}
```

## Result

repair {line, gap, before, after}.

What it does: the two loose ends of the open outline `curve` is in joined by a new line; ends that meet already are only joined. Refused in words: a closed outline, an outline with more than two loose ends, a single line

## Refusals and errors

- Refused in words: a closed outline, an outline with more than two loose ends, a single line
- Refused in words: a closed outline, one with more than two loose ends, a single line.

## In the reference

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- `sketch.close_with_line`: `line`, `gap`;

## Also described in

- [Sketch repair for imported outlines](../topics/sketch-repair-for-imported-outlines.md)
