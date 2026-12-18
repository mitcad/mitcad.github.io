# `mesh_offset`

Each vertex moves so that the planes of its triangles move by the distance: the least-squares solution of `n · v = 1` over its triangles' normals, each weighted by the triangle's angle at the vertex,…

A feature definition of type `mesh_offset` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Offset and Shell: mesh_offset](../topics/mesh-tools-for-reverse-engineering.md#offset-and-shell-mesh_offset).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `mode` | value | mm |  | no | `offset` (the default): the surface moved by `distance` (mm, more than 0, at most 100000) to `side`: `outward` (the default, along the triangles' normals, out of a closed mesh) or `inward`; `both`:… |
| `mode` |  |  |  |  | `shell`: a closed wall `distance` thick on `side` of the surface (`outward`, `inward`, `both`: half each way); `openings` (only for a shell; picked as Remove Region picks triangles) are taken out… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "mesh_offset", "body": "F2.b0", "distance": 2}
{"type": "mesh_offset", "body": "F2.b0", "mode": "shell", "side": "inward", "distance": 2,
 "openings": {"lassos": [{"normal": [0, 0, 1], "points": [[-5, -5, 20], [25, -5, 20], [25, 25, 20]]}]}}
```

## In the reference

```json
{"type": "mesh_offset", "body": "F2.b0", "distance": 2}
{"type": "mesh_offset", "body": "F2.b0", "mode": "shell", "side": "inward", "distance": 2,
 "openings": {"lassos": [{"normal": [0, 0, 1], "points": [[-5, -5, 20], [25, -5, 20], [25, 25, 20]]}]}}
```

Each vertex moves so that the planes of its triangles move by the distance: the least-squares solution of `n · v = 1` over its triangles' normals, each weighted by the triangle's angle at the vertex, leaving out the directions in which its normals spread less than 2 percent of the most (along a flat or gently curved surface, along a sharp edge), and at most 4 times the distance long. On a flat face a vertex moves along the normal; at a box's edge and corner each face moves by the distance and the corner stays sharp; on a smooth surface about along its normal.

- `mode` `offset` (the default): the surface moved by `distance` (mm, more than 0, at most 100000) to `side`: `outward` (the default, along the triangles' normals, out of a closed mesh) or `inward`; `both`: the closed wall between the surface moved by the distance each way.
- `mode` `shell`: a closed wall `distance` thick on `side` of the surface (`outward`, `inward`, `both`: half each way); `openings` (only for a shell; picked as [Remove Region](../topics/mesh-tools-for-reverse-engineering.md#remove-region-mesh_remove) picks triangles) are taken out first, and every rim (the openings', an open mesh's edges) is joined across the wall by a strip of triangles. The result is closed.
- Trimmed: the vertices move one by one and none are merged, so an offset towards the inside of a sharp edge or corner farther than the triangles beside it are wide turns those triangles over (their normal against the original's, or an edge pointing back), as does one larger than the mesh is round. On a closed mesh (each edge on two triangles running along it opposite ways, facing out) the offset, or the side of the wall that turned, is then built again from the distance to the mesh: the surface where the signed distance (to the surface kept, the openings taken out, for a shell's side, which then ends on the openings) is the distance, contoured on a grid of cubes a quarter of the distance wide (at most 400 across the mesh) by dual contouring, each cube's vertex where the planes through the surface's crossings of its edges meet best, so that planes stay planes and sharp edges and corners stay sharp where the offset moves towards them; one moving away from a sharp edge rounds it, as an offset does. Each rim of a shell's sides is joined to the other side's by a strip of triangles. The information adds a line `The moved surface was trimmed where it turned over`.
- Refused: on a closed mesh, a distance the shape cannot take: the trimmed offset would not keep the mesh's shape (its pieces, holes and rims) because it splits apart, closes or opens a hole or leaves nothing (`Offset by 6 mm is more than the mesh can take: where its sides come closer than that allows (places: 12), the offset surface would split apart, close a hole or vanish; a smaller distance works`, painted at each triangle from whose middle a part of the mesh facing back lies nearer than twice the distance along its normal); on an open mesh, a distance that turns triangles over (`Offset by 6 mm turns 12 triangles over where the mesh curves tighter than that; a smaller distance works`, the turned triangles painted); a result that crosses itself (see [Mesh tools for reverse engineering](../topics/mesh-tools-for-reverse-engineering.md)); a mesh with an edge of more than two triangles for a wall.
- Information, each line a whole message: `Offset 2 mm outward` and a line `The surface lies 2 to 3.4641 mm from the mesh` (the least and the most distance from the mesh, measured at the offset's vertices and its triangles' middles: a box's faces 2 mm out, its sharp corners 2√3 mm), `Offset 1 mm both ways: a closed wall 2 mm thick`, `Shelled 2 mm inward: a closed wall (triangles: 28)` and a line `The wall is open at 1 rim` for its rims. Default name `MeshOffset<n>`.
