# `drafting_to_sketch`

Pastes a drafting clip (from the drafting_copy query, the clipboard a drafting_command_line copy gave, or a sketch_fragment's clip) into a 2D sketch through the sketch's own DXF import, as one undo step: lines, polylines, circles, arcs, ellipses, splines, points and texts, block references broken into their blocks' entities, scaled to millimeters; an entity marked MITCAD_SKETCH (as drafting_from_sketch marks a sketch's) as construction geometry or a center line, whatever its layer; hatches, dimensions, leaders and the like left out and counted.

A command of [2D drafting › Sketch interop › `drafting_to_sketch`](../topics/2d-drafting.md#drafting_to_sketch). Run as `{"cmd": "drafting_to_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `clip` | object |  |  | yes | The clip as drafting_copy gives it: version, base, entities and the table entries they need |
| `sketch` | string |  |  | yes | The 2D sketch's feature id (F1) |
| `at` | array of number | mm |  | no | Where the clip's base point goes, in millimeters of the sketch; left out, at the base point itself |

## Example

```json
{
  "at": [
    10,
    0
  ],
  "clip": {
    "base": [
      0,
      0
    ],
    "entities": [],
    "version": 1
  },
  "cmd": "drafting_to_sketch",
  "sketch": "F1"
}
```

## Result

the sketch edit's report with made, curves, points, text_count, construction, center_lines, construction_points, left_out, skipped (what the import skipped) and warnings.

## Refusals and errors

- Refused in words when nothing of the clip is left for a sketch.

## In the reference

A drafting clip into a 2D sketch.

```json
{"cmd": "drafting_to_sketch", "sketch": "F1", "clip": {"version": 1, "base": [0, 0],
 "entities": [{"type": "LINE", "start": [0, 0], "end": [10, 0]}]}, "at": [20, 5]}
```

- `clip`: as `drafting_copy`, the command line's `clipboard` or a `sketch_fragment`'s `clip` gives it.
- `at` (optional): where its base point goes, in millimeters of the sketch; at the base point itself when left out.
- Refused in words when nothing of the clip is left for a sketch.
- One undo step, `Paste into Sketch1`. Answer: the sketch edit's report (`entities`, `texts`, `status`, …) with `made` (its new curves, points and texts, to select), `curves`, `points`, `text_count`, of them `construction` (curves), `center_lines` and `construction_points`, `left_out`, `skipped` (what the import skipped, each with its entity's place) and, when it skipped any, a warning that counts them in words (`warnings`, with `warning_messages` as a sketch command's).

## Also described in

- [Insert Sheet Parts › Insert Sheet Parts: the source sketch](../topics/insert-sheet-parts.md#insert-sheet-parts-the-source-sketch)
