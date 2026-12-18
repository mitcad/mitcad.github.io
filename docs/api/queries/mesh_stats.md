# `mesh_stats`

Gives the counts of a mesh body (vertices, triangles, open and non-manifold edges and holes), its area and whether it is closed.

A query of [Mesh tools for reverse engineering › The mesh_stats query](../topics/mesh-tools-for-reverse-engineering.md#the-mesh_stats-query). Asked as `{"query": "mesh_stats", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F2.b0",
  "query": "mesh_stats"
}
```

## Refusals and errors

- Refused for a body that is no mesh body.

## In the reference

```json
{"query": "mesh_stats", "body": "F2.b0"}
```

A mesh body's counts after its corners are joined: `vertices`, `triangles`, `open_edges` (edges of one triangle), `non_manifold_edges` (of more than two), `holes` (loops of open edges), `area` (mm²) and `closed` (no open and no non-manifold edge); for a closed mesh also `volume` (mm³, the volume it encloses). Refused for a body that is no mesh body.

## Also described in

- [Mesh tools for reverse engineering › Decimate](../topics/mesh-tools-for-reverse-engineering.md#decimate)
