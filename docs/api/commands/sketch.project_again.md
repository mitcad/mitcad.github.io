# `sketch.project_again`

Projects anew a linked projection that stopped following its source.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.project_again", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `projection` | integer or string |  |  | no | Its index, an entity of it (c4) or its source's name; all that do not follow when left out |
| `successor` | string |  |  | no | For one whose source edge is gone: one of its candidates |

## Example

```json
{
  "cmd": "sketch.project_again",
  "sketch": "F2"
}
```

## Result

Notes: as other edits, and `again` (one per projection: `{"source", "carried": [{"from", "to"}], "kept": [{"entity", "held_by"}], "left": [constraints and dimensions]}`: the old entities and the new ones that took their place, the old ones kept as construction references with the constraints, dimensions, patterns, offsets, texts and curves that hold them, and the constraints and dimensions that stay on them) and `warnings` (what was kept and why, curves the same as another projection's, regions later features use that change their names); undo step `Project Again in Sketch1`; refused for a projection that follows its source and for one whose source is gone (one with `candidates` asks for a `successor`); see [Project Again](../topics/sketch-commands.md#project-again)

## Refusals and errors

- as other edits, and `again` (one per projection: `{"source", "carried": [{"from", "to"}], "kept": [{"entity", "held_by"}], "left": [constraints and dimensions]}`: the old entities and the new ones that took their place, the old ones kept as construction references with the constraints, dimensions, patterns, offsets, texts and curves that hold them, and the constraints and dimensions that stay on them) and `warnings` (what was kept and why, curves the same as another projection's, regions later features use that change their names); undo step `Project Again in Sketch1`; refused for a projection that follows its source and for one whose source is gone (one with `candidates` asks for a `successor`); see [Project Again](../topics/sketch-commands.md#project-again)

## Also described in

- [Sketch commands › Project Again](../topics/sketch-commands.md#project-again)
- [Sketch commands › A source edge merged or split](../topics/sketch-commands.md#a-source-edge-merged-or-split)
- [Project Sketch Again: a whole sketch projected brought up to date](../topics/project-sketch-again-a-whole-sketch-projected-brought-up-to-date.md)
- [Projected curves as construction geometry](../topics/projected-curves-as-construction-geometry.md)
