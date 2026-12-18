# `mesh_triangles`

Gives triangles of a mesh body with their corners: those with the numbers asked for, or the one nearest a point and how far the point lies from it, numbered as Remove Region takes them.

A query of [Mesh tools for reverse engineering › Mesh queries: mesh_stats, mesh_triangles](../topics/mesh-tools-for-reverse-engineering.md#mesh-queries-mesh_stats-mesh_triangles). Asked as `{"query": "mesh_triangles", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | a mesh body, `point` [x, y, z] (in the coordinates of the body's component, where a click hit the mesh) or `triangles` (numbers), one of the two, not both |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "point": [
    8,
    2,
    10
  ],
  "query": "mesh_triangles"
}
```

```json
{
  "body": "F2.b0",
  "query": "mesh_triangles",
  "triangles": [
    17,
    18
  ]
}
```

## Result

`body`, `count` (the mesh's triangles), `triangles`: [{`triangle` (its number), `corners` (its three corners, [x, y, z] each, in the body's coordinates), `distance` (mm from `point`, with `point` only)}]; empty for a mesh without triangles. Refused for a body that is no mesh body

## Refusals and errors

- Refused for a body that is no mesh body

## In the reference

```json
{"query": "mesh_triangles", "body": "F2.b0", "point": [8, 2, 10]}
```

```json
{"query": "mesh_triangles", "body": "F2.b0", "triangles": [17, 18]}
```

`mesh_triangles` numbers a mesh body's triangles as `mesh_remove`'s `triangles` takes them (the mesh after its corners are joined: the stored order, triangles without three corners left out). With `point` it gives the triangle nearest to the point, with its `distance`; with `triangles` those numbers, a number past the mesh's triangles left out. The Remove Region panel's **Select With** **Triangles** asks it for each click on the mesh and sends the triangles picked as `mesh_remove`'s `triangles` (app/COMMANDS.md, "Remove Region's Triangles").

## Also described in

- [Mesh tools for reverse engineering › Mesh queries: mesh_stats, mesh_triangles](../topics/mesh-tools-for-reverse-engineering.md#mesh-queries-mesh_stats-mesh_triangles)
