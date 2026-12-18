# `sketch.project_sketch_again`

Project Sketch Again: the linked projection of a whole earlier sketch (one projection per curve, also of another component's sketch through its occurrence) brought up to date with it: curves added to it are projected, curves whose projection stopped following are projected anew (ids, constraints and dimensions kept where they map), projections of curves it no longer has are taken out (entities something still uses stay as construction references). With replacement, another earlier sketch of the same component takes its place: its curves are mapped onto the projections by geometry; a projection that does not map for sure is taken out (unsure) and the curves nothing maps to are added. The occurrence link is kept; a sketch that projects the source through several occurrences needs occurrence. A later sketch, the sketch itself and a sketch that uses it are refused in words. One undo step.

A command of [Projections › Project Sketch Again](../topics/projections.md#project-sketch-again). Run as `{"cmd": "sketch.project_sketch_again", …}`.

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

the editing commands' fields and `sketch_again`: `source` (the sketch followed now), `added` (`{source, entities}` by the source's curve), `updated` and `missing` (`{source, carried, kept, left}` as `sketch.project_again` lists them), `unchanged` and `unsure` (curve ids); `notes` and `warnings` (below); one undo step (`Project Sketch Again in Sketch3`)

## Refusals and errors

- A later sketch, the sketch itself and a sketch that uses it are refused in words.

## In the reference

```json
{"cmd": "sketch.project_sketch_again", "sketch": "F4", "source": "F1",
 "replacement": "F2", "occurrence": "O1"}
```

## Also described in

- [Projections › Project Sketch Again](../topics/projections.md#project-sketch-again)
