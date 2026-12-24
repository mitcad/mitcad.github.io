# `flatten`

Faces of a body laid flat as one net, for paper templates and models: a new surface body whose faces lie in one plane, one flat face `<feature>:flat(<face>)` for each source face, at its own size and…

A feature definition of type `flatten` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface Sweep: exact sides along a path's lines and arcs › flatten](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#flatten).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "cut_edges": [
      "E{F2:side(c1)|F4:side(c5)}"
    ],
    "faces": [
      "F2:side(c1)",
      "F4:side(c2)"
    ],
    "placement": "on_xy_plane",
    "seam_edge": {
      "body": "F2.b0",
      "openings": [
        {
          "at": [
            [
              -30,
              0,
              0
            ]
          ],
          "opening": {
            "faces": [
              "F2:side(c1)"
            ]
          }
        }
      ]
    },
    "seam_position": 0,
    "type": "flatten"
  }
}
```

## In the reference

```json
{"type": "flatten", "body": "F2.b0", "faces": ["F2:side(c1)", "F4:side(c2)"],
 "cut_edges": ["E{F2:side(c1)|F4:side(c5)}"],
 "seam_edge": {"body": "F2.b0", "openings": [{"opening": {"faces": ["F2:side(c1)"]},
                                               "at": [[-30, 0, 0]]}]},
 "seam_position": 0, "placement": "on_xy_plane"}
```

Faces of a body laid flat as one net, for paper templates and models: a new surface body whose faces lie in one plane, one flat face `<feature>:flat(<face>)` for each source face, at its own size and without any allowance (no thickness, no K-factor). The source body is not changed, and the net follows it.

| Input | Meaning |
|---|---|
| `body` | A surface body, or a solid. |
| `faces` | The faces, the first one the one the others are laid beside; every face when left out. |
| `cut_edges` | Edges between the faces where the net is cut open instead of folded. One between no two of the faces changes nothing. |
| `seam` | Where a face that closes round its axis is opened: a point (a vertex, a sketch point, a construction or fixed point) on it, as [References to geometry](../topics/references-to-geometry.md) names it. Not an edge. |
| `seam_edge`, `seam_position` | The same point as a place on one edge instead: a path of a single named edge, or of a single free edge by its `openings` (a cone surface's base edge has no name), and the share of its length from its start, 0 to 1 (0.5 when left out, an expression allowed). |
| `placement` | `keep_in_place` (default): in the plane of the first face, a curved one's the plane that touches it along the straight line its development starts at; `on_xy_plane`: in the XY plane, seen from above as from outside the body, the lower left corner of the net's box at the origin. |

- **Each face:** a flat face as it is; a cylindrical or conical one (an oblique cone too) by the development of [Cylindrical and conical faces laid flat](../topics/import-and-export.md#cylindrical-and-conical-faces-laid-flat), a cone to its tip a sector whose radius is the slant height and whose arc is as long as the base circle.
- **The seam:** without `seam` a face that closes round its axis opens at its own seam. With it the face opens along its straight line through the point, with no gap, and its own seam is gone. The point must lie on such a face within 0.01 mm, and not at a cone's tip.
- **Joined faces:** the faces stay joined across the edges they share. A straight edge is a fold, and a curved one joins only faces that go on smoothly into each other there. The folds are lines of the net's DXF ([The folds of a flattened body](../topics/import-and-export.md#the-folds-of-a-flattened-body)).
- **Refused in words**, with the place painted: a face curved two ways, or curved but on no cylinder or cone; edges along which the faces cannot stay joined (a closed box: name some as `cut_edges`); faces that share no edge that is not cut; faces that would lie over each other, never split without being asked; a seam's point on no closed face, at a cone's tip, or where the cut would take a piece off the face.
