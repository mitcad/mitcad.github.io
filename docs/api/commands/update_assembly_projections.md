# `update_assembly_projections`

Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's assembly_projections query), one undo step; with repair, another file takes the place of a moved or missing assembly, refused unless every source is there under the same names.

A command of [Assembly projections and Freeze Projection](../topics/assembly-projections-and-freeze-projection.md). Run as `{"cmd": "update_assembly_projections", …}`.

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

## Refusals and errors

- Without it (an assembly not saved) Link to Assembly is refused.
- With `repair`, `file` takes the place of a moved or missing assembly: the records take its path, in one undo step `Repair Assembly Projections`, refused as a whole (`the chosen file cannot take the place of the assembly: …`) unless every source is there, under the same names.
- Refused when none of them follows a source.
- Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's assembly_projections query), one undo step; with repair, another file takes the place of a moved or missing assembly, refused unless every source is there under the same names.

## In the reference

While a design is edited in place ("Edit in Place"), what a command picks of the assembly around it is fixed where it is now. A projection of an edge or a face of the assembly can instead stay linked to the assembly's **file** (Link to Assembly), so that the design, a file of its own that opens on its own, follows a change of the assembly when it is updated explicitly.

```json
{"cmd": "sketch.project", "sketch": "F4", "source": "F1:import(3)", "body": "F1.b0",
 "occurrence": "O5", "linked": true, "assembly_link": true}
{"cmd": "sketch.freeze_projection", "sketch": "F4", "entities": ["c7"]}
{"query": "assembly_projections", "base": "/designs", "design": "/designs/part.mitcad"}
{"query": "assembly_projection_sources", "requests": […], "check_names": false}
{"cmd": "update_assembly_projections", "assembly": "holder.mitcad",
 "file": "/designs/holder.mitcad", "sources": […], "repair": false}
```

- **`begin_edit_in_place`** takes `path`, the holder's file. Without it (an assembly not saved) Link to Assembly is refused.
- **`sketch.project` with `assembly_link`** (implies `linked`): the projections of the assembly around the design that the command made are kept as the sketch's `assembly_projections` instead of being frozen, in the command's undo step; the answer has `assembly_projections` (how many) and a line in `in_place_notices`. The entities are fixed reference entities: they keep their last geometry at every evaluation; their ids stay through updates, so profiles, constraints and features on them stay. The design policy's Reference Others applies as to any linked projection: a Component design must allow it for the reference. Without `assembly_link` a pick of the assembly is fixed as before.
- **`assembly_projections`** (query of the design): `assemblies`, one per assembly file: `assembly` (the recorded path), `file` (where it is followed to, null when it is not there), `problem` (why not, in words: moved or deleted, outside the project), `sketches`, and `requests`, what each projection needs: `sketch`, `index`, the record's places, `direction` (the sketch's normal in the design) and `design`.
- **`assembly_projection_sources`** (query of the assembly's document): `sources`, for each request in its order `sketch`, `index`, `curves` in the design's coordinates (`{"line": …}`, `{"conic": …}`, `{"point": …}`, as `Curve3` serializes), `transform`, or `problem` in words: the linked component or its placement gone, the design no longer linked there, the placement, body, face or edge gone, a circular reference; with `check_names` (a repair) also placements of other names.
- **`update_assembly_projections`** (command of the design): the entities of every projection recorded with `assembly` follow the curves `sources` give, each the fresh curve of its kind most like it (as a linked projection follows its source); one undo step `Update Assembly Projections`, none when nothing moved. A source with a problem, or curves that find nothing like them, keep their last geometry with a line in `messages` (counted in `kept`). The file must be where `assembly` is followed to. With `repair`, `file` takes the place of a moved or missing assembly: the records take its path, in one undo step `Repair Assembly Projections`, refused as a whole (`the chosen file cannot take the place of the assembly: …`) unless every source is there, under the same names. The answer: `updated` (sketches), `messages`, `label`, `kept`.
- **`sketch.freeze_projection`**: every linked projection and assembly projection that lists one of `entities` no longer follows its source; all their entities stay where they are, reference geometry with the Fix constraint (`fixed`), so the sketch's shape and what uses it stay; one undo step `Freeze Projection in <sketch>`, which Undo takes back. The answer has `frozen`, `linked` and `assembly` (how many of each went). Refused when none of them follows a source.
- Convert to Unlinked Sketch Geometry and Delete leave the entities they take out of their assembly projections, as out of linked projections.
- The `sketch` query lists a sketch's `assembly_projections`.

## Also described in

- [Assembly projections: vertices, names by geometry, cycles through other designs](../topics/assembly-projections-vertices-names-by-geometry-cycles-through-other-designs.md)
