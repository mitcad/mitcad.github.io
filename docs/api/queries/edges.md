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
- [Feature inputs](../topics/feature-inputs.md)
- [Queries › Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)
- [Queries › Tangent chains](../topics/queries.md#tangent-chains)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Feature definitions › sketch › Texts of a sketch](../topics/feature-definitions.md#texts-of-a-sketch)
- [Sketch commands › Sketch texts and QR codes › Explode Text](../topics/sketch-commands.md#explode-text)
- [Feature definitions › reference_faces, reference_edges › Sources of a reference](../topics/feature-definitions.md#sources-of-a-reference)
- [Feature definitions › construction_plane, construction_axis, construction_point › How the references read edges and faces](../topics/feature-definitions.md#how-the-references-read-edges-and-faces)
- [Physical Properties](../topics/physical-properties.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Continuity analysis](../topics/continuity-analysis.md)
- [Check geometry](../topics/check-geometry.md)
- [Feature definitions › extrude › Extrude's Taper Edges](../topics/feature-definitions.md#extrudes-taper-edges)
- [Feature definitions › extrude › Thin Extrude walls](../topics/feature-definitions.md#thin-extrude-walls)
- [Feature definitions › weld](../topics/feature-definitions.md#weld)
- [Edges a circular pattern's copies leave as they are](../topics/edges-a-circular-patterns-copies-leave-as-they-are.md)
- [Groove welds along a seam and across a gap](../topics/groove-welds-along-a-seam-and-across-a-gap.md)
- [Feature definitions › loft › Loft sections](../topics/feature-definitions.md#loft-sections)
