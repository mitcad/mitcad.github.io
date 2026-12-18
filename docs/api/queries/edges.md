# `edges`

Lists the edges of a body with their topological names; on request also their geometry (curve type, length, radius and the faces they lie between), filtered and in pages.

A query of [Queries](../topics/queries.md). Asked as `{"query": "edges", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `geometry` |  |  |  |  | filters `curve` |
| `min_length` |  |  |  |  |  |
| `max_length` |  |  |  |  |  |
| `radius` |  |  |  |  |  |
| `between` |  |  |  |  | and `offset` |
| `limit` |  |  |  |  | ([Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "curve": "circle",
  "geometry": true,
  "min_length": 30,
  "query": "edges"
}
```

## Result

per edge: `name`, `curve` (`line`, `circle`, …), `length`; with `"geometry": true` also its curve's geometry and `bbox`; with a filter, `offset` or `limit` an object: `total`, `offset`, `edges` (each also with `index`)

## Also described in

- [References to geometry › Paths](../topics/references-to-geometry.md#paths)
- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Feature definitions › extrude](../topics/feature-definitions.md#extrude)
- [Feature definitions › fillet](../topics/feature-definitions.md#fillet)
- [Feature definitions › chamfer](../topics/feature-definitions.md#chamfer)
- [Feature definitions › loft](../topics/feature-definitions.md#loft)
- [Feature definitions › construction_plane, construction_axis, construction_point](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)
- [Queries › Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Physical Properties' extent](../topics/queries.md#physical-properties-extent)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [A linked design's shaded view without its edges in DXF and DWG](../topics/a-linked-designs-shaded-view-without-its-edges-in-dxf-and-dwg.md)
- [Support Regions](../topics/support-regions.md)
- [Auto Bottom of a contour on picked edges](../topics/auto-bottom-of-a-contour-on-picked-edges.md)
- [Surface Loft of curves through rails](../topics/surface-loft-of-curves-through-rails.md)
- [Check geometry](../topics/check-geometry.md)
- [Corner Seam and Rip](../topics/corner-seam-and-rip.md)
- [Drawing picks on edges and faces stored as splines](../topics/drawing-picks-on-edges-and-faces-stored-as-splines.md)
- [Reference Geometry collections](../topics/reference-geometry-collections.md)
- [Router Edge and router bits](../topics/router-edge-and-router-bits.md)
