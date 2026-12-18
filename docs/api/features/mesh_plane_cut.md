# `mesh_plane_cut`

The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece…

A feature definition of type `mesh_plane_cut` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools: Smooth, Combine, Offset and Shell, Align, Plane Cut › Plane Cut](../topics/mesh-tools-smooth-combine-offset-and-shell-align-plane-cut.md#plane-cut).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cap` | boolean |  | `true` | no | (default true, written only when false): each piece's rims in the plane are closed by triangles in the plane, the rims nested as the section is (an outline with holes, islands in holes): each hole… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "cap": true,
    "keep": "both",
    "plane": "F8",
    "type": "mesh_plane_cut"
  }
}
```

## In the reference

```json
{"type": "mesh_plane_cut", "body": "F2.b0", "plane": "F8", "keep": "both", "cap": true}
```

The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece below (`.b1`, `import(1)`); `keep`: `both` (the default), `above` or `below` (that piece only, `.b0`).

- A vertex within a billionth of the mesh's size of the plane lies in it and belongs to both pieces; a triangle across the plane is clipped, the point where an edge crosses the plane shared by the triangles of that edge; a triangle in the plane belongs to neither.
- `cap` (default true, written only when false): each piece's rims in the plane are closed by triangles in the plane, the rims nested as the section is (an outline with holes, islands in holes): each hole joined to its outline by a bridge from its rightmost corner, then ears clipped. A closed mesh gives closed pieces whose volumes add up to its own. A cut that runs across an opening of an open mesh cannot be capped and is refused with the holes painted (`… or cut without a cap`).
- Refused: a plane that does not cut the mesh (`the plane does not cut the mesh: the whole mesh lies above it`), a piece wanted with no triangle.
- Information: `Cut the mesh, the cut capped: kept the pieces above (6000 mm³) and below (2000 mm³)`, `Cut the mesh, the cut left open: kept the piece below` (a whole message for each side). Default name `PlaneCut<n>`.
