# `envelope`

An `envelope` feature makes a new body, a light outer skin of bodies, with `add_feature` and `edit_feature`, preview, Undo and persistence:

A feature definition of type `envelope` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Envelope](../topics/envelope.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "envelope", "occurrence": "O1", "detail": 20}
{"type": "envelope", "bodies": ["F2.b0", "F4.b0"]}
{"type": "envelope"}
```

## In the reference

An `envelope` feature makes a new body, a light outer skin of bodies, with `add_feature` and `edit_feature`, preview, Undo and persistence:

```json
{"type": "envelope", "occurrence": "O1", "detail": 20}
{"type": "envelope", "bodies": ["F2.b0", "F4.b0"]}
{"type": "envelope"}
```

This section is the default shape, `wrap`; the smallest box holding the source (`shape` `box`) is in commands.md, "Envelope: the Box shape".

- **Source.** `occurrence` (an occurrence path from the feature's component, `"O1/O4"`; left out: the feature's own component) names the component whose bodies it wraps, with the bodies of the occurrences placed in it (and in those), each where its occurrences put it, at the feature's point of the timeline; a linked component's too. `bodies` (of that component) wraps only those. Hidden bodies and occurrences count: the source is what the timeline holds.
- **`detail`** (mm, more than 0; left out: 1 % of the diagonal of the source's box, at least 5 mm): gaps, holes and features narrower than it are closed over; openings wider than it stay open; enclosed cavities fill.
- **How.** The bodies are tessellated by the kernel within a quarter of the detail size and wrapped in plain Rust on a grid of cells half the detail size: the cells the triangles pass through are marked (a face on a cell boundary marks the cells inside it), grown by one cell, the outside flood-filled from the grid's border, the rest made solid and shrunk back by one cell (a morphological closing), then made well-composed (cells that touch only at an edge or a corner joined), and the cells' surface is taken in runs of flat faces. Convert Mesh's faceted solid (`faceted_solid`) merges it into planar faces, and the kernel builds them as a solid: faces `<feature>:import(<n>)`, square to the component's axes, outside the source by at most about one cell. No kernel method of its own. The body is `<feature>.b0`, a solid of each piece further apart than the detail size.
- **The new body** is named after the feature (`Envelope1`) unless that name is taken, takes the appearance of the first source body that has one when the feature is added (the listed bodies in order, else the component's own bodies before its occurrences'), and is marked `"envelope": true` in the `bodies` query. The feature's information (`infos`) tells the detail size, the faces and the grid (`detail size 20 mm: 10 faces wrapped on 27 × 27 × 27 cells of 10 mm`).
- **Follows its source**: built again on every recompute from the bodies and placements it read; the bodies are only read.
- **Refused:** a body listed twice, a detail size of 0 or less. **Fails:** no bodies to wrap (`there are no bodies to wrap`), an occurrence path that does not exist, a detail size so small for the source that the grid would have more than 16 777 216 cells (the message names the smallest size that fits) or the surface more than 500 000 triangles.
