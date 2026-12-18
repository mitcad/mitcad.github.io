# `form`

A Form is a body whose surface is the Catmull-Clark limit surface of an editable control cage, made an exact B-rep: a solid when the cage is closed, a surface body when it is open.

A feature definition of type `form` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `vertices` | value | mm |  |  | each with an `id` (from 1, each once) and its position `at` in millimetres in the component's coordinates. |
| `faces` |  |  |  |  | each with an `id` and its `vertices` in order, counter-clockwise seen from outside; three or more, each once. |
| `creases` |  |  |  |  | an edge by its two vertices, sharp for good without a `sharpness`, or sharp for that many subdivision steps (a fraction blends the last), which rounds it a little; `corners`: vertices that stay where they are. |
| `symmetry` | value | mm |  | no | (optional): the cage stores the half on the side `normal` points to, its cut on the plane (vertices within 1e-6 mm of it); the other half is its mirror image. |
| `next_vertex`, `next_face` |  |  |  |  | (in the cage, written once an edit gave or took out an id): the ids the next new vertex and face get at least, so that an id that went is never given again and a later feature's reference to a face… |
| `operation` |  |  |  | no | `new_body` (the default, then left out of the file), `join`, `cut`, `intersect` or `new_component`, with `participants` as a primitive's; an open cage makes a surface body and is a new body only. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cage": {
      "corners": [
        5
      ],
      "creases": [
        {
          "edge": [
            1,
            2
          ]
        },
        {
          "edge": [
            2,
            3
          ],
          "sharpness": 2
        }
      ],
      "faces": [
        {
          "id": 1,
          "vertices": [
            1,
            2,
            3,
            4
          ]
        }
      ],
      "symmetry": {
        "normal": [
          1,
          0,
          0
        ],
        "origin": [
          0,
          0,
          0
        ]
      },
      "vertices": [
        {
          "at": [
            -10,
            -10,
            -10
          ],
          "id": 1
        },
        {
          "at": [
            -10,
            10,
            -10
          ],
          "id": 2
        }
      ]
    },
    "operation": "new_body",
    "type": "form"
  }
}
```

## In the reference

A Form is a body whose surface is the Catmull-Clark limit surface of an editable control cage, made an exact B-rep: a solid when the cage is closed, a surface body when it is open. The cage is the feature's stored data; the `form.*` commands edit it, each one undo step, and the features after the Form recompute. Fillets, holes, booleans and exports work on the result as on any body.

**The definition** (`add_feature`, `edit_feature`, the design file):

```json
{"type": "form", "operation": "new_body",
 "cage": {"vertices": [{"id": 1, "at": [-10, -10, -10]}, {"id": 2, "at": [-10, 10, -10]}],
          "faces": [{"id": 1, "vertices": [1, 2, 3, 4]}],
          "creases": [{"edge": [1, 2]}, {"edge": [2, 3], "sharpness": 2}],
          "corners": [5],
          "symmetry": {"origin": [0, 0, 0], "normal": [1, 0, 0]}}}
```

- `vertices`: each with an `id` (from 1, each once) and its position `at` in millimetres in the component's coordinates.
- `faces`: each with an `id` and its `vertices` in order, counter-clockwise seen from outside; three or more, each once. Every edge (two vertices that follow each other in a face) is in one face or two, which run along it opposite ways; every vertex is in a face.
- `creases`: an edge by its two vertices, sharp for good without a `sharpness`, or sharp for that many subdivision steps (a fraction blends the last), which rounds it a little; `corners`: vertices that stay where they are.
- `symmetry` (optional): the cage stores the half on the side `normal` points to, its cut on the plane (vertices within 1e-6 mm of it); the other half is its mirror image. In the commands and queries the mirrored vertices and faces have the negative ids of those they mirror; a vertex on the plane is its own image.
- `next_vertex`, `next_face` (in the cage, written once an edit gave or took out an id): the ids the next new vertex and face get at least, so that an id that went is never given again and a later feature's reference to a face that is gone finds no new one. `form.set_cage` keeps the earlier cage's.
- `operation`: `new_body` (the default, then left out of the file), `join`, `cut`, `intersect` or `new_component`, with `participants` as a primitive's; an open cage makes a surface body and is a new body only.

The cage is checked when the definition is taken; what is wrong is said in words (`a face of the cage has fewer than three corners`, `two faces of the cage run the same way along an edge: ...`, `a vertex of the cage lies on the mirrored side of the symmetry plane`, ...).

**Faces.** The cage is subdivided once, so that a cage face of `n` corners gives `n` quads; each quad is one face of the body, named `<feature>:cage(<face id>)#<corner>` (`F7:cage(3)#2`), on the mirrored half `<feature>:mirror(<face id>)#<corner>`. A reference without the corner (`F7:cage(3)`) finds all of a cage face's faces. The names stay while the cage is edited: a face keeps its id through moves and extrusions, and one half of a face an edge loop splits keeps it (the other half gets a new id). Regular quads (four quads round each corner, no crease or corner there) are bicubic patches that are the limit surface exactly; the others interpolate exact limit points, and every two faces meet without a gap.

| Command | Fields | Result |
|---|---|---|
| `form.create` | `primitive` (one of: `{"type": "box", "size": [x, y, z], "segments": [nx, ny, nz]}` (default 1 each), `{"type": "cylinder", "diameter", "height", "segments"` (round, default 8), `"rows"` (default 1)`}` about z with a cap at each end, `{"type": "sphere", "diameter", "segments"}` (a box cage of that many a side on the sphere, default 2), `{"type": "plane", "size": [x, y], "segments": [nx, ny]}` (facing +z: a surface body), `{"type": "face", "body", "face", "thickness"}` (a planar face's outline: one face, a surface body; with `thickness`, a slab standing on the face), `{"type": "cage", "cage"}` (a cage as the definition has it)); `center` [x, y, z] (default the origin; a face's outline stays where it is); `symmetry` (optional: `"x"`, `"y"` or `"z"`, the plane through `center` square to that axis, the primitive's segments along it made even (a cylinder's round ones a multiple of four) so that vertices lie on it; or `{"origin", "normal"}`); `operation` (default `new_body`), `participants`, `name` | `uid`, `name` (`Form1`), `vertices`, `faces` (the stored half's counts), `closed`, `error` when the Form failed |
| `form.move` | `form`, `vertices`, `edges` ([a, b]), `faces` (ids in the whole cage), `by` [x, y, z], `preview` | `moved`: the stored vertices that moved; undo step `Move in Form1` |
| `form.rotate` | `form`, `vertices`, `edges`, `faces`, `axis` [x, y, z] (its direction), `origin` (default: the selection's centre), `angle` (radians, right-handed), `preview` | `moved` |
| `form.scale` | `form`, `vertices`, `edges`, `faces`, `factor` (every axis) or `factors` [x, y, z] (not zero), `center` (default: the selection's centre), `preview` | `moved` |
| `form.set_positions` | `form`, `positions` [{`vertex`, `at` [x, y, z]}] (a drag: where each vertex goes, in the whole cage), `preview` | undo step `Drag in Form1` |
| `form.extrude` | `form`, `faces`, `distance` (along the faces' normals, each vertex along the mean of its faces'; negative: inwards), `preview` | `vertices`, `faces` (the side faces on the edges round the selection); the faces moved keep their ids |
| `form.insert_loop` | `form`, `edge` [a, b], `at` (0 to 1 from a, default 0.5), `preview` | `vertices`, `faces` (the halves of the quads it split that got new ids), `edges` (the new edges across them); the loop runs across the quads on either side of the edge, from each to the one beyond its opposite edge, until it closes, meets the cage's boundary or a face that is not a quad (which takes the new vertex) |
| `form.delete_loop` | `form`, `edge` [a, b], `preview` | `removed_vertices`, `removed_faces`: the edge loop through the edge (on along the edge across at each vertex of four quads) goes, the faces either side of it become one and its vertices between two edges go |
| `form.delete_faces` | `form`, `faces`, `preview` | `removed_faces`, `removed_vertices` (those no face uses any more); the cage opens there |
| `form.fill_hole` | `form`, `edge` [a, b] (an edge of the opening: `boundary` in `form_cage`), `quads` (default false), `preview` | `faces`, `vertices` (the new ones), `closed` (whether the whole cage is closed now); undo step `Fill Hole in Form1`. The opening the edge lies on (the loop of boundary edges through it) is filled with one face, or with `quads` and an even number `n` of edges round it with a grid of `a` x `b` quads (`a + b = n / 2`, `a` = `n / 4` rounded down; the corners where the opening turns most; the inner vertices on the Coons patch of its sides), as edge loops across one face would leave; an odd number of edges takes one face. The new faces run as the faces round the opening do. On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane (a face beside the plane taken out) is refused (`the opening crosses the symmetry plane: take the symmetry away to fill it`), as is an edge with a face on both sides (`a picked edge is not on an opening of the cage: ...`) and an opening that meets another at a vertex |
| `form.bridge` | `form`, `edges` ([a, b]: boundary edges of both sides), `loops` (default false: each edge stands for the whole opening it lies on, one edge a side is enough), `segments` (rows of quads across, 1 to 100, default 1), `preview` | `faces`, `vertices` (the new ones), `closed`; undo step `Bridge in Form1`. The picked edges make two runs along the boundary (two openings, or two runs of open edges, of as many edges each), joined with a strip of quads: the second side runs the other way along the strip, so that its faces run as the faces beside both sides; two openings are turned to where the joins are shortest; the rows between are straight between the joined vertices. On a symmetric cage the mirror image is bridged too, unless the bridge joins a side with its own mirror image. Refused in words: an edge not on an opening, more or fewer than two runs (`a bridge joins two openings or two runs of open edges: the picked edges make 3 apart`), sides of different lengths or an opening with a run |
| `form.crease` | `form`, `edges`, `vertices` (made corners), `sharpness` (left out or null: sharp for good; a number: that many steps; 0: smooth again, and the vertices no longer corners), `preview` | undo step `Crease in Form1` |
| `form.symmetry` | `form`, `plane` (null: none, the mirrored half becomes the cage's own; `"x"`, `"y"`, `"z"` through `center`, default the middle of the cage's box; or `{"origin", "normal"}`: the half on the side the normal points to is kept, the other becomes its mirror image), `center`, `preview` | refused when a face crosses the plane (`a face of the cage crosses the symmetry plane: insert an edge loop on the plane first`) |
| `form.set_cage` | `form`, `cage` (as the definition has it), `preview` | the cage replaced whole (an editor's own edit, an import), undo step `Edit Cage in Form1` |

Every edit but `form.create` names its Form (`"form": "F3"`) and the vertices, edges and faces by their ids in the whole cage. On a symmetric cage an edit keeps the halves equal: a mirrored vertex moves its stored one by the mirror image of the motion, a vertex on the plane moves along the plane only, and extrusions and edge loops are made on the whole cage with their mirror images and the stored half cut from the result. An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was. With `preview` nothing changes: the answer has `preview`, the edited `cage` (as `form_cage` gives it) and its `limit` mesh (as `form_limit` gives it, 3 steps), for an editor's drag.

| Query | Fields | Result |
|---|---|---|
| `form_cage` | `uid` | `uid`, `name`, `vertices` [{`id`, `at`, `mirror`, `corner`}], `edges` [{`vertices` [a, b], `boundary`, `creased`, `sharpness` (a semi-sharp crease's)}], `faces` [{`id`, `vertices`, `center`, `normal`, `mirror`, `name`: the reference that finds its faces on the body, `F3:cage(2)`}], `closed`, `symmetry`, `stored`: the cage as the definition has it. The whole cage, mirrored half and all: what an editor draws and picks |
| `form_limit` | `uid` (a Form) or `cage` (a cage as the definition has it), `levels` (1 to 5, default 3) | a triangle mesh of the limit surface without the kernel: `positions` and `normals` (flat x, y, z), `triangles` (flat, three indices each, counter-clockwise seen from outside), `faces` (each triangle's cage face id), `closed` |
