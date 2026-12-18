# `sketch.project_sketch_again`

Project Sketch Again: the linked projection of a whole earlier sketch (one projection per curve, also of another component's sketch through its occurrence) brought up to date with it: curves added to it are projected, curves whose projection stopped following are projected anew (ids, constraints and dimensions kept where they map), projections of curves it no longer has are taken out (entities something still uses stay as construction references). With replacement, another earlier sketch of the same component takes its place: its curves are mapped onto the projections by geometry; a projection that does not map for sure is taken out (unsure) and the curves nothing maps to are added. The occurrence link is kept; a sketch that projects the source through several occurrences needs occurrence. A later sketch, the sketch itself and a sketch that uses it are refused in words. One undo step.

A command of [Project Sketch Again: a whole sketch projected brought up to date](../topics/project-sketch-again-a-whole-sketch-projected-brought-up-to-date.md). Run as `{"cmd": "sketch.project_sketch_again", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `source` | string |  |  | yes | The projected sketch (F<n>) |
| `occurrence` | string |  |  | no | The occurrence path the source is projected through, when the sketch projects it through several |
| `replacement` | string |  |  | no | Another earlier sketch of the same component to follow in its place (F<n>) |

## Example

```json
{
  "cmd": "sketch.project_sketch_again",
  "sketch": "F4",
  "source": "F1"
}
```

## Result

sketch_again {source, added, updated, unchanged, missing, unsure}, notes (counts) and warnings (constraints left on old geometry, curves kept as references, unsure curves, renamed regions later features use).

## Refusals and errors

- Refused in words, nothing changed: a sketch without a linked projection of `source` (with Projection Link off: "turn it on to project the sketch again"), two occurrence links without `occurrence`, a replacement that is the sketch itself, comes after it in the timeline ("edit the earlier sketch, or move one of the two in the timeline where what they use allows it"), uses its geometry (directly or through other sketches), is no sketch, does not evaluate, or is in another component than `source`.
- A later sketch, the sketch itself and a sketch that uses it are refused in words.

## In the reference

A whole sketch projected (`sketch.project` with `source: {"sketch": "F1"}`) is one linked projection per curve. Evaluation already follows a curve that changes (a dimension of the master sketch); a curve added to the source afterwards has no projection, and one taken out of it leaves its last geometry with a warning.

```json
{"cmd": "sketch.project_sketch_again", "sketch": "F4", "source": "F1",
 "replacement": "F2", "occurrence": "O1"}
```

- `sketch`: the sketch with the projection; `source`: the projected sketch. Only its linked projections of curves count (a projection of a point of it stays as it is).
- `occurrence` (an occurrence path, `""` for the sketch's own component): the occurrence it is projected through. Needed when the sketch projects `source` through more than one occurrence (a component placed twice): the command never picks one of them, and the projections through the others stay as they are. New projections take the same link.
- Without `replacement`, each curve of `source` (as evaluated, before the sketch: the only place a source can be) is compared with the projections: one with a projection that follows it is `unchanged`; one whose projection no longer follows it is projected anew (`updated`, as `sketch.project_again` does: ids, constraints and dimensions kept where they map); one without a projection is projected, linked (`added`, construction geometry when all the projected curves are); a projection whose curve is gone is taken out (`missing`): its entities go, and those a constraint, a dimension, a pattern, an offset, a text or a curve of the user's still uses stay as construction references.
- `replacement`: another earlier sketch of the same component as `source` followed in its place. A projection that maps takes that curve as its source and is projected anew from it (its ids kept); one that does not is taken out as `missing` and listed in `unsure`; the replacement's curves nothing maps to are added.
- Refused in words, nothing changed: a sketch without a linked projection of `source` (with Projection Link off: "turn it on to project the sketch again"), two occurrence links without `occurrence`, a replacement that is the sketch itself, comes after it in the timeline ("edit the earlier sketch, or move one of the two in the timeline where what they use allows it"), uses its geometry (directly or through other sketches), is no sketch, does not evaluate, or is in another component than `source`.

The result has the editing commands' fields and `sketch_again`: `source` (the sketch followed now), `added` (`{source, entities}` by the source's curve), `updated` and `missing` (`{source, carried, kept, left}` as `sketch.project_again` lists them), `unchanged` and `unsure` (curve ids). `notes` give the counts ("curves of the projected sketch added: 1"); `warnings` say what to check before keeping it: curves kept as construction references and what holds them, constraints and dimensions left on old geometry, unsure curves, and the regions later features use whose names change. One undo step (`Project Sketch Again in Sketch3`). The `timeline` query gives a sketch that projects whole sketches `sketch_projections` (how many sketches), which offers it in the Timeline's and Browser's menus.
