# `mesh_decimate`

Fewer triangles, to `triangles` (a whole number, at least 4) or within `tolerance` (mm, more than 0 and at most 100), whichever comes first; one of them is needed.

A feature definition of type `mesh_decimate` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Decimate: mesh_decimate](../topics/mesh-tools-for-reverse-engineering.md#decimate-mesh_decimate).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "sharp_angle": "30 deg",
    "tolerance": 0.05,
    "triangles": 5000,
    "type": "mesh_decimate"
  }
}
```

## In the reference

```json
{"type": "mesh_decimate", "body": "F2.b0", "triangles": 5000, "tolerance": 0.05, "sharp_angle": "30 deg"}
```

```json
{"type": "mesh_decimate", "body": "F2.b0", "keep": 25}
```

Fewer triangles, to `triangles` (a whole number, at least 4) or within `tolerance` (mm, more than 0 and at most 100), whichever comes first; one of them is needed. Instead of `triangles`, `keep` gives the share of the mesh's triangles to keep, in percent (unitless, more than 0 and at most 100): the count is worked out of the mesh as the feature finds it (its triangles with shared corners joined, as `mesh_stats` counts them), rounded, at least 4, so the feature keeps the share as it was entered (Decimate Mesh's Keep (%)). `keep` and `triangles` together are refused ("Decimate takes a triangle count or a share of the triangles to keep, not both"). Edges are collapsed one at a time, the cheapest first: a vertex moves onto a neighbour (every vertex left is one of the mesh's), the triangles on the edge go. The cost is the squared distance of the new place from the planes of the triangles the vertex has carried (the quadric error), so a collapse within the tolerance leaves every merged triangle's plane within it.

- **Outline and sharp edges kept:** edges of one triangle (the outline, the rims of holes), of more than two, and edges whose triangles meet at more than `sharp_angle` (radians; 30 degrees when left out, at most 180) are feature edges. A vertex on none moves freely, one on two only along them (an edge keeps its line with fewer points), one on one or on three or more (a corner) stays.
- No collapse joins two sheets (the two vertices share a neighbour that is not across the edge), turns a triangle over or leaves one without area.
- Information: `Decimated to 600 triangles (from 1200); the surface moved up to 0.012 mm`. Default name `Decimate<n>`.
