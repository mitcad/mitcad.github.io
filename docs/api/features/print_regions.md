# `print_regions`

A `print_regions` feature paints areas of a solid or mesh body for multicolour 3D printing, or splits the body into closed pieces printed on their own.

A feature definition of type `print_regions` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Print Regions: print_regions](../topics/print-regions-print_regions.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "body": "F3.b0",
      "radius": "2 mm",
      "regions": [
        {
          "color": [
            0.86,
            0.16,
            0.16
          ],
          "picks": [
            {
              "height": {
                "from": 3,
                "to": 7
              }
            },
            {
              "angle": {
                "angle": 0.35,
                "seed": [
                  5,
                  5,
                  10
                ]
              },
              "remove": true
            }
          ]
        },
        {
          "color": [
            0.16,
            0.36,
            0.86
          ],
          "picks": [
            {
              "lasso": {
                "normal": [
                  0,
                  0,
                  1
                ],
                "points": [
                  [
                    0,
                    0,
                    12
                  ],
                  [
                    5,
                    0,
                    12
                  ],
                  [
                    5,
                    10,
                    12
                  ]
                ]
              }
            },
            {
              "brush": [
                [
                  10,
                  5,
                  5
                ],
                [
                  10,
                  6,
                  5
                ]
              ]
            }
          ]
        }
      ],
      "split": false,
      "type": "print_regions"
    }
  }
}
```

## In the reference

A `print_regions` feature paints areas of a solid or mesh body for multicolour 3D printing, or splits the body into closed pieces printed on their own. A feature added with `add_feature`; it makes new mesh bodies of the body and leaves it as it was, hidden in the same undo step, as the mesh edits do ([Mesh tools for reverse engineering](../topics/mesh-tools-for-reverse-engineering.md)).

```json
{"cmd": "add_feature", "def": {"type": "print_regions", "body": "F3.b0",
 "regions": [
   {"color": [0.86, 0.16, 0.16], "picks": [
     {"height": {"from": 3, "to": 7}},
     {"angle": {"seed": [5, 5, 10], "angle": 0.35}, "remove": true}]},
   {"color": [0.16, 0.36, 0.86], "picks": [
     {"lasso": {"normal": [0, 0, 1], "points": [[0, 0, 12], [5, 0, 12], [5, 10, 12]]}},
     {"brush": [[10, 5, 5], [10, 6, 5]]}]}],
 "radius": "2 mm", "split": false}}
```

- Fields: `body` (a solid or mesh body; another kind is refused in words); `regions`, 1 to 100, each a `color` (sRGB, each part 0 to 1) and its `picks` in order; `radius` (a value, mm: the brush strokes' radius, needed when a pick is a brush stroke); `split` (bool, default false).
- The body's triangles: a mesh body's as stored, a solid's as the 3MF export's Medium refinement meshes it (0.03 mm, 15 degrees), their shared corners joined.
- A pick is exactly one of: `height` (`from` below `to`, mm along the component's Z axis: the triangles whose middles lie between them, the mesh first cut at both heights so that the band's borders are flat); `angle` (`seed`, a point on the body in the component's coordinates, and `angle`, radians, above 0 and at most 180 degrees: the triangles reached from the one nearest the seed across edges whose triangles' normals differ by at most the angle); `lasso` (as [`mesh_remove`](../topics/mesh-tools-for-reverse-engineering.md#remove-region-mesh_remove)'s: the triangles facing the viewer whose middles lie inside it); `brush` (points: the triangles whose middles lie within `radius` of one). With `remove: true` its triangles leave the region, else they join it.
- A later region paints over an earlier one where they overlap; the triangles no region takes are the rest. Merging two regions is joining their picks into one list. A region left with no triangles is refused (`Region 2 takes none of the body: pick more of the body for it, or remove it`), as are a seed that does not lie on the body and the checks' failures (`region 1: each pick is one of a height band, an angle growth, a lasso or a brush stroke`, `region 1: a height band's bottom must lie below its top`, `a brush stroke needs the brush's radius`).
- Colours (`split` false): one new mesh body, a face per region named `<feature>:import(<k + 1>)` for region k, and the rest's face `<feature>:import(0)`. Adding or editing the feature gives region k's face the appearance `Print color <r> <g> <b>` (its colour's sRGB bytes; one of the document of that name and colour is used again, else one is made) in the same undo step. The body is made from the body picked (`made_from`), whose look the rest shows. Info: `Colored 2 regions of the body`.
- Split (`split` true): the body's mesh must be closed. Each region, and the rest, is cut along its borders into its connected pieces; each border must lie in one plane (within 0.01 mm) and is closed by a flat cap, the borders in one plane capped together as a section is (an outline with holes), so that neighbouring pieces fit together. Each piece must come out closed, enclose a volume and not cross itself. The pieces are new closed mesh bodies: body k the first piece of region k (with the region's colour's appearance), then the regions' further pieces (made from their region's first piece, so that they show its colour), then the rest's pieces (made from the body picked). At most 1000 pieces. Info: `Split the body into 3 closed pieces; the smallest holds 300 mm³`. The refusals, in words: `The body's mesh is open …; Repair Mesh can close it first`, `A region's border does not lie in one plane, so its piece cannot be closed with a flat cut; …`, `A region is a flat area with nothing inside it, so it makes no piece to print; …`, `A region's border touches itself, …`, `Closing a region's border would make a piece that crosses itself, …`.
- An edit sets the colours again: the appearances of the feature's bodies and its faces `<feature>:import(…)` are replaced (an appearance set on them by hand too), and those of the other mode's bodies taken away.
- Exports: 3MF writes a face's appearance colour on its triangles; a print project of the Bambu Studio family or PrusaSlicer (the body with a material) also paints them, each colour a filament slot of its own ([the slicers' painting](../topics/appearances.md#faces-coloured-on-their-own-as-a-slicers-filament-painting)); OBJ writes the faces with appearances of their own as materials of their own beside the body's, through the kernel and, split to the longest edge or on the print bed, as a mesh body of a face per colour; an OBJ file read gives the triangles of a material other than the body's as faces in their colours (face appearances, as STEP's face colours). A body without faces of their own colour is written with its own material alone.
