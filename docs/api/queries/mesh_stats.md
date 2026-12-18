# `mesh_stats`

Gives the counts of a mesh body (vertices, triangles, open and non-manifold edges and holes), its area and whether it is closed.

A query of [Mesh tools for reverse engineering › Mesh queries: mesh_stats, mesh_triangles](../topics/mesh-tools-for-reverse-engineering.md#mesh-queries-mesh_stats-mesh_triangles). Asked as `{"query": "mesh_stats", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | a mesh body |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "query": "mesh_stats"
}
```

## Result

its counts after its corners are joined: `vertices`, `triangles`, `open_edges` (edges of one triangle), `non_manifold_edges` (of more than two), `holes` (loops of open edges), `area` (mm²), `closed` (no open and no non-manifold edge); for a closed mesh also `volume` (mm³, the volume it encloses). Refused for a body that is no mesh body

## Refusals and errors

- Refused for a body that is no mesh body

## In the reference

```json
{"query": "mesh_stats", "body": "F2.b0"}
```

## Also described in

- [Mesh tools for reverse engineering › Decimate: mesh_decimate](../topics/mesh-tools-for-reverse-engineering.md#decimate-mesh_decimate)
- [Mesh tools for reverse engineering › Mesh queries: mesh_stats, mesh_triangles](../topics/mesh-tools-for-reverse-engineering.md#mesh-queries-mesh_stats-mesh_triangles)
