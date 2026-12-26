# `section`

Cuts bodies with a plane, without changing them, and gives the section's edges, faces, lengths and areas per body.

A query of [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes). Asked as `{"query": "section", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  |  |
| `bodies` |  |  | `all` | no | (default all) |
| `world` | boolean |  | `false` | no | (default false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "plane": "xz",
  "query": "section"
}
```

## Result

`plane`, per body `edges`, `faces`, `length`, `area`, `holes` (the faces' inner loops: one for each opening or passage the plane passes through, so a ring is 1 face with 1 hole), `clip`, and the totals with `cut`, `kept` and `removed` ([Section Analysis past every body](../topics/section-analysis.md#section-analysis-past-every-body))

## Refusals and errors

- The path must own the body; one that does not is refused with the paths that do ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)).
- A body that mixes mesh faces with faces on surfaces is an error.
- The `clip` shape tries its next way of cutting then, as when a boolean fails, and is an error when none works.

## In the reference

By default the `section` query and the `section`/`clip` shapes work in component-local coordinates. With `world:true`, the `section` query resolves its plane in design coordinates and measures each visible occurrence separately; entries also include `occurrence` (UID path) and `component`. Repeated bodies contribute once per visible occurrence. Resolve an ambiguous plane reference with `section_plane` first and pass its fixed `origin`/`normal` to this query. A section `plane` is a plane reference; a section's `area` is integrated as [How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed) says.

`analysis_shape(request)` returns a shape handle for display, null when there is none:

The `section` and `clip` shape requests accept an optional `occurrence` UID path for the **body**. When supplied, their input plane is in design coordinates and is transformed into that occurrence's local coordinates. The returned shape remains local: display it using the body's original placement. The path must own the body; one that does not is refused with the paths that do ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)). This gives every displayed component the same physical cutting plane without applying placement twice.

Mesh bodies (triangles without surfaces, from STL, OBJ and the meshes of imported models) are sectioned and clipped triangle by triangle: the `section` edges are one straight edge per triangle the plane crosses (an edge of triangles lying in the plane counts once), and it has faces and an area only when the mesh is closed. The `clip` shape keeps the triangles behind the plane, cut along it, with the section faces as planar caps when the mesh is closed; when the plane removes nothing it is the body itself. A body that mixes mesh faces with faces on surfaces is an error.

When the kernel cannot intersect the plane with a face it crosses, the `section` query and shape fail with `the section could not be computed: the plane could not be intersected with one of the faces` instead of giving a section without that face's curve (its faces and area wrong or missing). A failed intersection with a face the plane only touches, or does not reach within the face's own boundary, changes nothing. The `clip` shape tries its next way of cutting then, as when a boolean fails, and is an error when none works. It does the same when a cut reports nothing but leaves material beyond the plane (`the cut left material beyond the plane`): the body is never given back whole as its clip.

## Also described in

- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch-wide behaviour › A sketch's curves in an IGES file](../topics/sketch-wide-behaviour.md#a-sketchs-curves-in-an-iges-file)
- [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files)
- [Sketch commands › A projection's own point stays](../topics/sketch-commands.md#a-projections-own-point-stays)
- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Projections › Section curves in sketches](../topics/projections.md#section-curves-in-sketches)
- [Projections › Projections of a part of an edge](../topics/projections.md#projections-of-a-part-of-an-edge)
- [Projections › Projecting an open edge of a surface body](../topics/projections.md#projecting-an-open-edge-of-a-surface-body)
- [Projections › Projected curves as construction geometry](../topics/projections.md#projected-curves-as-construction-geometry)
- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [Feature definitions › construction_plane, construction_axis, construction_point › Construction planes, axes and points as sketch references](../topics/feature-definitions.md#construction-planes-axes-and-points-as-sketch-references)
- [Measure](../topics/measure.md)
- [Measure › Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Analyses](../topics/analyses.md)
- [Section Analysis](../topics/section-analysis.md)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Section Analysis › Section Analysis of many bodies](../topics/section-analysis.md#section-analysis-of-many-bodies)
- [Section Analysis › Section Analysis off the UI thread](../topics/section-analysis.md#section-analysis-off-the-ui-thread)
- [Section Analysis › Section Analysis past every body](../topics/section-analysis.md#section-analysis-past-every-body)
