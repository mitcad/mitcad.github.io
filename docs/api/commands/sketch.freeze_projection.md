# `sketch.freeze_projection`

Freeze Projection: the linked projections and assembly projections that list any of the entities no longer follow their sources; all their entities stay where they are, reference geometry with the Fix constraint.

A command of [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection). Run as `{"cmd": "sketch.freeze_projection", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entities` | array of string |  |  | yes | Curves and points of the projections (c<n>, p<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.freeze_projection",
  "entities": [
    "c4"
  ],
  "sketch": "F2"
}
```

## Result

frozen, linked, assembly.

the sketch edit's report with `frozen`, `linked` and `assembly` (how many of each went); one undo step `Freeze Projection in <sketch>`, which Undo takes back

## Refusals and errors

- Refused when none of them follows a source (`nothing to freeze: none of the selected entities follows a source`) or an entity does not exist.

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

- **`sketch.freeze_projection`**: every linked projection and assembly projection that lists one of `entities` does not follow its source from then on; all their entities stay where they are, reference geometry with the Fix constraint (`fixed`), so the sketch's shape and what uses it stay. Refused when none of them follows a source (`nothing to freeze: none of the selected entities follows a source`) or an entity does not exist.

## Also described in

- [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection)
