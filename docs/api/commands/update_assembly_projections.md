# `update_assembly_projections`

Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's assembly_projections query), one undo step; with repair, another file takes the place of a moved or missing assembly, refused unless every source is there under the same names.

A command of [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection). Run as `{"cmd": "update_assembly_projections", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `assembly` | string |  |  | yes | The assembly's path as the projections record it |
| `file` | string |  |  | yes | The file the assembly's document was read from; with repair, the file that takes its place |
| `sources` | array of object |  |  | yes | The sources array of assembly_projection_sources |
| `base` | string |  |  | no | The design's folder; left out: the design file's |
| `repair` | boolean |  | `false` | no | file takes the place of a moved or missing assembly |

## Example

```json
{
  "assembly": "holder.mitcad",
  "cmd": "update_assembly_projections",
  "file": "/designs/holder.mitcad",
  "sources": []
}
```

## Result

updated, messages, label, kept.

(command of the design) `updated` (sketches), `messages`, `label`, `kept`; one undo step `Update Assembly Projections`, none when nothing moved

## Refusals and errors

- With `repair`, `file` takes the place of a moved or missing assembly: the records take its path, in one undo step `Repair Assembly Projections`, refused as a whole (`the chosen file cannot take the place of the assembly: …`) unless every source is there, under the same names.
- Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's assembly_projections query), one undo step; with repair, another file takes the place of a moved or missing assembly, refused unless every source is there under the same names.

## In the reference

```json
{"cmd": "sketch.project", "sketch": "F4", "source": "F1:import(3)", "body": "F1.b0",
 "occurrence": "O5", "linked": true, "assembly_link": true}
{"cmd": "sketch.freeze_projection", "sketch": "F4", "entities": ["c7"]}
{"query": "assembly_projections", "base": "/designs", "design": "/designs/part.mitcad"}
{"query": "assembly_projection_sources", "requests": […], "check_names": false}
{"cmd": "update_assembly_projections", "assembly": "holder.mitcad",
 "file": "/designs/holder.mitcad", "sources": […], "repair": false}
```

An update goes in three steps: the design's `assembly_projections` query says what each projection needs; the assembly's document answers it with `assembly_projection_sources`; the design takes the answer with `update_assembly_projections`.

- **`update_assembly_projections`**: the entities of every projection recorded with `assembly` follow the curves `sources` give, each the fresh curve of its kind most like it (as a linked projection follows its source); a vertex's point moves to where the vertex is. A source with a problem, or curves that find nothing like them, keep their last geometry with a line in `messages` (counted in `kept`). The file must be where `assembly` is followed to. With `repair`, `file` takes the place of a moved or missing assembly: the records take its path, in one undo step `Repair Assembly Projections`, refused as a whole (`the chosen file cannot take the place of the assembly: …`) unless every source is there, under the same names.

## Also described in

- [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection)
