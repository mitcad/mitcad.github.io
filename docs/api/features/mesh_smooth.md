# `mesh_smooth`

Taubin's two-step smoothing, `passes` times (a whole number, 1 to 1000): each vertex that may move goes `amount` (more than 0, at most 1) of the way to the middle of its neighbours, then back away…

A feature definition of type `mesh_smooth` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Smooth: mesh_smooth](../topics/mesh-tools-for-reverse-engineering.md#smooth-mesh_smooth).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sharp_angle` | value | rad |  |  | (radians, at most 180 degrees; left out: none): an edge whose triangles meet at more than it is sharp; a vertex on two sharp edges moves only along them (the middle of its two neighbours on them),… |
| `keep_volume` | boolean |  | `true` | no | (default true, written only when false): on a closed mesh the free vertices then move along their normals, all by one distance, until the mesh encloses the volume it had (to a billionth; within a… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "amount": 0.5,
    "body": "F2.b0",
    "keep_volume": true,
    "passes": 5,
    "region": {
      "brush": [
        [
          5,
          5,
          12
        ]
      ],
      "radius": "2 mm"
    },
    "sharp_angle": "30 deg",
    "type": "mesh_smooth"
  }
}
```

## In the reference

```json
{"type": "mesh_smooth", "body": "F2.b0", "amount": 0.5, "passes": 5, "sharp_angle": "30 deg",
 "keep_volume": true, "region": {"brush": [[5, 5, 12]], "radius": "2 mm"}}
```

Taubin's two-step smoothing, `passes` times (a whole number, 1 to 1000): each vertex that may move goes `amount` (more than 0, at most 1) of the way to the middle of its neighbours, then back away from it by a little more (`mu = 1 / (0.1 - 1 / amount)`), which takes out a scan's noise without shrinking the shape.

- `sharp_angle` (radians, at most 180 degrees; left out: none): an edge whose triangles meet at more than it is sharp; a vertex on two sharp edges moves only along them (the middle of its two neighbours on them), one on one or on three or more stays (a box stays a box).
- A vertex on the rim of an open mesh or on an edge of more than two triangles stays; with `region` (`lassos`, `brush` with `radius`, `triangles`, `through`, as [Remove Region](../topics/mesh-tools-for-reverse-engineering.md#remove-region-mesh_remove) picks them) only the vertices of picked triangles that lie on no other triangle move.
- `keep_volume` (default true, written only when false): on a closed mesh the free vertices then move along their normals, all by one distance, until the mesh encloses the volume it had (to a billionth; within a millionth is stated as kept). An open mesh has no volume: a warning with its holes painted.
- Refused: nothing free to move (`no vertex of the mesh is free to move: each lies on a rim, a sharp corner or outside the region`), a region that picks nothing.
- Information, a line for each: `Smoothed 1200 vertices (passes: 5); moved up to 0.08 mm`, `24 vertices were smoothed along sharp edges`, `The volume was kept at 4188.79 mm³` (or `The volume went from … to … mm³`). Default name `Smooth<n>`.
