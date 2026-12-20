# `assembly_projection_sources`

Gives, in an assembly, the current curves of the sources that a design's assembly projections were made from, in the design's coordinates, or why each cannot be given; update_assembly_projections takes them.

A query of [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection). Asked as `{"query": "assembly_projection_sources", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `requests` |  |  |  |  | (the `requests` of `assembly_projections`) |
| `check_names` | boolean |  | `false` | no | (default false; a repair: the placements must have the names they had) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "assembly_projection_sources",
  "requests": [
    {
      "body": "F2.b0",
      "component": "C2",
      "design": "/designs/part.mitcad",
      "direction": [
        0,
        0,
        1
      ],
      "edited": "O1",
      "index": 0,
      "occurrence": "O2",
      "sketch": "F3",
      "source": "F2:end_b"
    }
  ]
}
```

## Result

Answer: (query of the assembly's document) `sources`, for each request in its order: `sketch`, `index`, `curves` in the design's coordinates (`{"line": …}`, `{"conic": …}`, `{"point": …}`, as `Curve3` serializes), `transform`, or `problem` in words: the linked component or its placement gone, the design not linked there any more, the placement, body, face or edge gone, a circular reference (below); with `check_names` also placements of other names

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

## Also described in

- [Geometry of other components › Assembly projections and Freeze Projection](../topics/geometry-of-other-components.md#assembly-projections-and-freeze-projection)
- [Geometry of other components › Assembly projections and Freeze Projection › Circular references through other designs](../topics/geometry-of-other-components.md#circular-references-through-other-designs)
