# `section`

Cuts bodies with a plane, without changing them, and gives the section's edges, faces, lengths and areas per body.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "section", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  |  |
| `bodies` |  |  | `all` | no | (default all) |
| `world` | boolean |  | `false` | no | (default false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`plane`, per body `edges`, `faces`, `length`, `area`, `clip`, and the totals with `cut`, `kept` and `removed` ([Section Analysis past every body](../topics/queries.md#section-analysis-past-every-body))

## Refusals and errors

- A body that mixes mesh faces with faces on surfaces is an error.

## In the reference

`analysis_shape(request)` returns a shape handle for display, null when there is none:

Mesh bodies (triangles without surfaces, from STL, OBJ and the meshes of imported models) are sectioned and clipped triangle by triangle: the `section` edges are one straight edge per triangle the plane crosses (an edge of triangles lying in the plane counts once), and it has faces and an area only when the mesh is closed. The `clip` shape keeps the triangles behind the plane, cut along it, with the section faces as planar caps when the mesh is closed; when the plane removes nothing it is the body itself. A body that mixes mesh faces with faces on surfaces is an error.

By default, `section` queries and the `section`/`clip` shapes operate in component-local coordinates, preserving the original API. With `world:true`, the `section` query resolves its plane in design coordinates and measures each visible occurrence separately; entries also include `occurrence` (UID path) and `component`. Repeated bodies contribute once per visible occurrence. Resolve an ambiguous plane reference with `section_plane` first and pass its fixed `origin`/`normal` to this query.

The `section` and `clip` shape requests accept an optional `occurrence` UID path for the **body**. When supplied, their input plane is in design coordinates and is transformed into that occurrence's local coordinates. The returned shape remains local: display it using the body's original placement. The path must own the body. This gives every displayed component the same physical cutting plane without applying placement twice.

## Also described in

- [Feature definitions › fillet](../topics/feature-definitions.md#fillet)
- [Feature definitions › pipe](../topics/feature-definitions.md#pipe)
- [Feature definitions › coil](../topics/feature-definitions.md#coil)
- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Commands › Analyses](../topics/commands.md#analyses)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Section Analysis of many bodies](../topics/queries.md#section-analysis-of-many-bodies)
- [Queries › Section Analysis off the UI thread](../topics/queries.md#section-analysis-off-the-ui-thread)
- [Queries › Section Analysis past every body](../topics/queries.md#section-analysis-past-every-body)
- [Sketch commands](../topics/sketch-commands.md)
- [Import and export › .f3d import with the timeline › From the dump IR](../topics/import-and-export.md#from-the-dump-ir)
- [Projections of a part of an edge](../topics/projections-of-a-part-of-an-edge.md)
- [Construction planes, axes and points as sketch references](../topics/construction-planes-axes-and-points-as-sketch-references.md)
- [Positions of an assembly](../topics/positions-of-an-assembly.md)
- [A sketch's curves in an IGES file](../topics/a-sketchs-curves-in-an-iges-file.md)
- [G2 fillet cross-section of two quartic spans](../topics/g2-fillet-cross-section-of-two-quartic-spans.md)
- [Project and Blend Curve take open edges of surface bodies](../topics/project-and-blend-curve-take-open-edges-of-surface-bodies.md)
- [A projection's own point stays](../topics/a-projections-own-point-stays.md)
- [BUILD: timber construction › Library metadata the model reads](../topics/build-timber-construction.md#library-metadata-the-model-reads)
- [BUILD: timber construction › edge_frame](../topics/build-timber-construction.md#edge_frame)
