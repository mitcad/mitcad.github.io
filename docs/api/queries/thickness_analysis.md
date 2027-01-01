# `thickness_analysis`

Gives the wall thickness behind every face of bodies, as colored pieces for the view, the thinnest and the thickest wall, and the walls under a minimum and over a maximum.

A query of [Thickness analysis](../topics/thickness-analysis.md). Asked as `{"query": "thickness_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (every body at the marker when empty or left out) |
| `minimum` |  |  |  |  |  |
| `maximum` |  |  |  |  |  |
| `rules` |  |  |  |  | `scale` as above |
| `deviation` | value | mm |  |  | (mm, the mesh; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the numbers only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "minimum": 1.5,
  "query": "thickness_analysis",
  "rules": false,
  "triangles": false
}
```

## Result

`minimum`, `minimum_from`, `maximum` (null for none), `maximum_from`, `scale`, `low` and `high` (the colour scale's ends, mm), `thinnest` (mm) with `thinnest_at` (the sample point), `thinnest_to` (the other side), `thinnest_body` and `thinnest_body_name`, `thickest` likewise, `area` (mm²), `thin_area` and `thin_regions` (the walls under the minimum: their area and connected groups), `thick_area` and `thick_regions` (over the maximum; 0 without one), `bodies`: [{`body`, `name`, `area`, `thinnest`, `thinnest_at`, `thinnest_to`, `thickest`, `thickest_at`, `thickest_to`, `thin_area`, `thin_regions`, `thin_pieces`, `thick_area`, `thick_regions`, `thick_pieces`, `pieces` (their count), `mesh`: {`positions`: 9 numbers per piece, `values`: each piece's wall in mm, null where its ray met no other side}, `thin`: the walls under the minimum [[x, y, z, x, y, z, x, y, z], …]}]

## Refusals and errors

- A body that is gone or a mesh the kernel cannot make answers `{"error": ...}`; limits out of range or an unknown field are refused.

## In the reference

The walls under the minimum are Print Analysis' thin walls for that minimum (`print_thickness`' pieces and regions: pieces that touch, and the two sides of one wall); the walls over the maximum are the pieces whose wall is above it, their regions the triangles holding them that share a corner, and the two sides of one wall. A wall equal to a limit is within it. A body is analysed where Print Analysis analyses it (its first shown occurrence, else its first), so places and pieces are in design coordinates. A body that is gone or a mesh the kernel cannot make answers `{"error": ...}`; limits out of range or an unknown field are refused. It runs as a model job; the rays stop when the job is cancelled. The walls are kept by the body's shape, its placement, the mesh tolerance and the minimum, and the answer also by the maximum (the print cache), so a new maximum or scale casts no ray (the walls near a new maximum are measured on the exact faces) and showing an analysis again computes nothing. `model_render`'s `thickness_analysis` overlay (docs/mcp.md, Overlays) draws the same walls.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Thickness analysis](../topics/thickness-analysis.md)
