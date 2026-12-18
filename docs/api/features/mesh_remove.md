# `mesh_remove`

The triangles picked are removed; at least one of these picks them:

A feature definition of type `mesh_remove` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Remove Region: mesh_remove](../topics/mesh-tools-for-reverse-engineering.md#remove-region-mesh_remove).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `lassos` | value | ° |  |  | polygons of at least 3 points drawn on a plane square to the view (in the component's coordinates), `normal` towards the viewer: the triangles whose centre, seen along the normal, lies inside… |
| `brush` | value | mm |  |  | with `radius` (mm): the triangles whose centre lies within the radius of a point. |
| `triangles` |  |  |  |  | numbers in the mesh after its corners are joined (the stored order, triangles without three corners left out), as the mesh_triangles query gives them; the Remove Region panel's **Select With**… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "brush": [
      [
        5,
        5,
        12
      ]
    ],
    "fill": true,
    "lassos": [
      {
        "normal": [
          0,
          0,
          1
        ],
        "points": [
          [
            0,
            0,
            20
          ],
          [
            30,
            0,
            20
          ],
          [
            30,
            30,
            20
          ]
        ]
      }
    ],
    "radius": "2 mm",
    "through": false,
    "triangles": [
      17,
      18
    ],
    "type": "mesh_remove"
  }
}
```

## In the reference

```json
{"type": "mesh_remove", "body": "F2.b0",
 "lassos": [{"normal": [0, 0, 1], "points": [[0, 0, 20], [30, 0, 20], [30, 30, 20]]}],
 "brush": [[5, 5, 12]], "radius": "2 mm", "triangles": [17, 18], "through": false, "fill": true}
```

The triangles picked are removed; at least one of these picks them:

- `lassos`: polygons of at least 3 points drawn on a plane square to the view (in the component's coordinates), `normal` towards the viewer: the triangles whose centre, seen along the normal, lies inside (even-odd rule), of those facing the viewer (their normals within 85 degrees of `normal`), or all of them with `through`.
- `brush` with `radius` (mm): the triangles whose centre lies within the radius of a point.
- `triangles`: numbers in the mesh after its corners are joined (the stored order, triangles without three corners left out), as the [mesh_triangles query](../topics/mesh-tools-for-reverse-engineering.md#mesh-queries-mesh_stats-mesh_triangles) gives them; the Remove Region panel's **Select With** **Triangles** picks them.

With `fill` the holes the removed triangles leave are filled (any size; a hole the mesh had before stays). Refused: nothing picked (`the region picks no triangle of the mesh`), everything picked (`… nothing would be left`), a brush without radius, a lasso of fewer than 3 points. Information, a line for each count: `Removed 48 triangles from the mesh`, `Filled 1 hole in the mesh`. Default name `RemoveRegion<n>`.
