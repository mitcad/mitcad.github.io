# `faces`

Lists the faces of a body with their topological names; on request also their geometry (surface type, area, normal and more), filtered and in pages.

A query of [Queries](../topics/queries.md). Asked as `{"query": "faces", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `geometry` |  |  |  |  | filters `surface` |
| `min_area` |  |  |  |  |  |
| `max_area` |  |  |  |  |  |
| `normal` |  |  |  |  |  |
| `normal_tolerance` |  |  |  |  | and `offset` |
| `limit` |  |  |  |  | ([Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "normal": [
    0,
    0,
    1
  ],
  "normal_tolerance": 0.001,
  "query": "faces"
}
```

```json
{
  "body": "F2.b0",
  "geometry": true,
  "normal": [
    0,
    0,
    1
  ],
  "query": "faces"
}
```

## Result

per face: `names`, `surface` (`plane`, `cylinder`, …), `area`; with `"geometry": true` also its surface's geometry and `bbox`; with a filter, `offset` or `limit` an object: `total`, `offset`, `faces` (each also with `index`)

## Also described in

- [Queries › Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)
- [Queries › Tangent chains](../topics/queries.md#tangent-chains)
- [References within a command array](../topics/references-within-a-command-array.md)
- [Dependencies of a design object](../topics/dependencies-of-a-design-object.md)
- [Feature definitions › blend_curve › Blend Curve from open edges of surface bodies](../topics/feature-definitions.md#blend-curve-from-open-edges-of-surface-bodies)
- [Feature definitions › reference_faces, reference_edges › Sources of a reference](../topics/feature-definitions.md#sources-of-a-reference)
- [Projections › Projecting an open edge of a surface body](../topics/projections.md#projecting-an-open-edge-of-a-surface-body)
- [Feature definitions › curve_on_face](../topics/feature-definitions.md#curve_on_face)
- [Feature definitions › curve_on_face › Curve on Face across several faces](../topics/feature-definitions.md#curve-on-face-across-several-faces)
- [Feature definitions › curve_on_face › Curve on Face carried through copies, moves, saves and replacements](../topics/feature-definitions.md#curve-on-face-carried-through-copies-moves-saves-and-replacements)
- [Editing curves in a 3D sketch › silhouette_curve](../topics/editing-curves-in-a-3d-sketch.md#silhouette_curve)
- [Feature definitions › construction_plane, construction_axis, construction_point › How the references read edges and faces](../topics/feature-definitions.md#how-the-references-read-edges-and-faces)
- [Measure › Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)
- [Physical Properties](../topics/physical-properties.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
- [Accessibility analysis](../topics/accessibility-analysis.md)
- [Symmetry Check](../topics/symmetry-check.md)
