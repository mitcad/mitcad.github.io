# Mesh tools: Smooth, Combine, Offset and Shell, Align, Plane Cut

They work as the [mesh edits for reverse engineering](../topics/mesh-tools-for-reverse-engineering.md) do: features in the timeline that make **new mesh bodies** and leave the mesh bodies they start from as they were, hidden in the same undo step (Combine hides its target and its tools, Align the mesh it moves, not the target); a feature that fails is refused with its reason; the corners an STL file stores apart are joined first; a body that is no mesh body is refused in words (`Smooth works on mesh bodies …`). A new mesh body's one face is `<feature>:import(<n>)`.

**A mesh a tool cannot work on** is refused in words, with the places in the error's `places` (painted while the pointer is over the message):

- *open*: Combine's booleans need closed meshes (`Combine needs closed meshes, and the target mesh is open (holes: 2, open edges: 24, edges of more than two triangles: 0). Repair Mesh fills holes and makes a mesh manifold`; the counts after a colon, as in Smooth's, Plane Cut's and Combine's other messages about openings; with several tools a tool is named by its number, `tool mesh 2`); a box (`{"kind": "box", "min", "max"}`) about each hole, a point at each edge of more than two triangles;
- *crossing itself*: Combine's inputs and the results of Offset and Shell may not cross themselves (`… and the tool mesh does: 12 pairs of its triangles cut through each other`); a point where triangles cross (at most 24, a tenth of the mesh's size apart). Two triangles cross when an edge of one, its ends on either side of the other's plane by more than a billionth of the mesh's size, passes through the other (on its edges too: meshes that cross along their triangles' edges cross; for neighbours at a corner strictly inside); touching, lying on each other and neighbours along an edge do not count.

## Smooth

```json
{"type": "mesh_smooth", "body": "F2.b0", "amount": 0.5, "passes": 5, "sharp_angle": "30 deg",
 "keep_volume": true, "region": {"brush": [[5, 5, 12]], "radius": "2 mm"}}
```

Taubin's two-step smoothing, `passes` times (a whole number, 1 to 1000): each vertex that may move goes `amount` (more than 0, at most 1) of the way to the middle of its neighbours, then back away from it by a little more (`mu = 1 / (0.1 - 1 / amount)`), which takes out a scan's noise without shrinking the shape.

- `sharp_angle` (radians, at most 180 degrees; left out: none): an edge whose triangles meet at more than it is sharp; a vertex on two sharp edges moves only along them (the middle of its two neighbours on them), one on one or on three or more stays (a box stays a box).
- A vertex on the rim of an open mesh or on an edge of more than two triangles stays; with `region` (`lassos`, `brush` with `radius`, `triangles`, `through`, as Remove Region picks them) only the vertices of picked triangles that lie on no other triangle move.
- `keep_volume` (default true, written only when false): on a closed mesh the free vertices then move along their normals, all by one distance, until the mesh encloses the volume it had (to a billionth; within a millionth is stated as kept). An open mesh has no volume: a warning with its holes painted.
- Refused: nothing free to move (`no vertex of the mesh is free to move: each lies on a rim, a sharp corner or outside the region`), a region that picks nothing.
- Information, a line for each (each a whole message for one and for several): `Smoothed 1200 vertices (passes: 5); moved up to 0.08 mm`, `24 vertices were smoothed along sharp edges`, `The volume was kept at 4188.79 mm³` (or `The volume went from … to … mm³`). Default name `Smooth<n>`.

## Combine

```json
{"type": "mesh_combine", "target": "F2.b0", "tools": ["F4.b0"], "operation": "join"}
```

`operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they overlap they still do). `tools`: one or more mesh bodies, not the target, each once.

Refused: a solid that does not build, nothing left (`nothing is left: the target mesh and the tool mesh share no volume`). Information: `Joined 2 meshes: a closed mesh enclosing 14000 mm³ (triangles: 44)` (`Cut …`, `Intersected …`; a result that is not closed warns, its holes painted), `Merged 2 meshes into one body (triangles: 24)`. Default name `MeshCombine<n>`.

## Offset and Shell

```json
{"type": "mesh_offset", "body": "F2.b0", "distance": 2}
{"type": "mesh_offset", "body": "F2.b0", "mode": "shell", "side": "inward", "distance": 2,
 "openings": {"lassos": [{"normal": [0, 0, 1], "points": [[-5, -5, 20], [25, -5, 20], [25, 25, 20]]}]}}
```

Each vertex moves so that the planes of its triangles move by the distance: the least-squares solution of `n · v = 1` over its triangles' normals, each weighted by the triangle's angle at the vertex, leaving out the directions in which its normals spread less than 2 percent of the most (along a flat or gently curved surface, along a sharp edge), and at most 4 times the distance long. On a flat face a vertex moves along the normal; at a box's edge and corner each face moves by the distance and the corner stays sharp; on a smooth surface about along its normal.

- `mode` `offset` (the default): the surface moved by `distance` (mm, more than 0, at most 100000) to `side`: `outward` (the default, along the triangles' normals, out of a closed mesh) or `inward`; `both`: the closed wall between the surface moved by the distance each way.
- `mode` `shell`: a closed wall `distance` thick on `side` of the surface (`outward`, `inward`, `both`: half each way); `openings` (only for a shell; picked as Remove Region picks triangles) are taken out first, and every rim (the openings', an open mesh's edges) is joined across the wall by a strip of triangles. The result is closed.
- Trimmed: the vertices move one by one and none are merged, so an offset towards the inside of a sharp edge or corner farther than the triangles beside it are wide turns those triangles over (their normal against the original's, or an edge pointing back), as does one larger than the mesh is round. On a closed mesh (each edge on two triangles running along it opposite ways, facing out) the offset, or the side of the wall that turned, is then built again from the distance to the mesh: the surface where the signed distance (to the surface kept, the openings taken out, for a shell's side, which then ends on the openings) is the distance, contoured on a grid of cubes a quarter of the distance wide (at most 400 across the mesh) by dual contouring, each cube's vertex where the planes through the surface's crossings of its edges meet best, so that planes stay planes and sharp edges and corners stay sharp where the offset moves towards them; one moving away from a sharp edge rounds it, as an offset does. Each rim of a shell's sides is joined to the other side's by a strip of triangles. The information adds a line `The moved surface was trimmed where it turned over`.
- Refused: on a closed mesh, a distance the shape cannot take: the trimmed offset would not keep the mesh's shape (its pieces, holes and rims) because it splits apart, closes or opens a hole or leaves nothing (`Offset by 6 mm is more than the mesh can take: where its sides come closer than that allows (places: 12), the offset surface would split apart, close a hole or vanish; a smaller distance works`, painted at each triangle from whose middle a part of the mesh facing back lies nearer than twice the distance along its normal); on an open mesh, a distance that turns triangles over (`Offset by 6 mm turns 12 triangles over where the mesh curves tighter than that; a smaller distance works`, the turned triangles painted); a result that crosses itself (see above); a mesh with an edge of more than two triangles for a wall.
- Information: `Offset 2 mm outward` and a line `The surface lies 2 to 3.4641 mm from the mesh` (each a whole message, the least and the most distance from the mesh, measured at the offset's vertices and its triangles' middles: a box's faces 2 mm out, its sharp corners 2√3 mm), `Offset 1 mm both ways: a closed wall 2 mm thick`, `Shelled 2 mm inward: a closed wall (triangles: 28)` and a line `The wall is open at 1 rim` for its rims. Default name `MeshOffset<n>`.

## Align

```json
{"type": "mesh_align", "body": "F4.b0", "target": "F2.b0", "best_fit": true,
 "pairs": [{"from": [10, 10, 0], "to": [0, 0, 0]}, {"from": [30, 10, 0], "to": [20, 0, 0]},
           {"from": [10, 30, 0], "to": [0, 20, 0]}]}
```

The mesh `body` moved by a rigid move onto `target` (another body: a mesh body, or a solid or surface body by its faces' triangles within 0.01 mm), as a new mesh body:

1. `pairs` (none, or three or more not all on one line): `from` a point on the mesh, `to` where it belongs on the target, both in the coordinates of the feature's component (the bodies are its own; not the design's where an occurrence places the component); the rotation and shift that bring the `from` points nearest to the `to` points (least squares, Horn's unit quaternion method).
1. `best_fit` (default true, written only when false): iterative closest points, point to plane: an even sample of the mesh's vertices (at most 8000), each paired with the target's nearest point (a tree of boxes over its triangles), pairs farther apart than three times the median left out, the small rotation and shift that most reduce the distances along the target's normals applied; until the move is below a billionth of the size (at most 200 iterations; stopping there warns).

Point pairs, best fit or both; refused: fewer than three pairs, pairs on one line, the target the mesh itself, too few points near the target for a best fit. The deviation left is measured over all the vertices: the largest distance to the target and the root mean square. Information: `Moved 14.1421 mm and turned 0°; the mesh lies within 0 mm of the target, 0 mm on average (root mean square)`. Default name `MeshAlign<n>`.

## Plane Cut

```json
{"type": "mesh_plane_cut", "body": "F2.b0", "plane": "F8", "keep": "both", "cap": true}
```

The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece below (`.b1`, `import(1)`); `keep`: `both` (the default), `above` or `below` (that piece only, `.b0`).

- A vertex within a billionth of the mesh's size of the plane lies in it and belongs to both pieces; a triangle across the plane is clipped, the point where an edge crosses the plane shared by the triangles of that edge; a triangle in the plane belongs to neither.
- `cap` (default true, written only when false): each piece's rims in the plane are closed by triangles in the plane, the rims nested as the section is (an outline with holes, islands in holes): each hole joined to its outline by a bridge from its rightmost corner, then ears clipped. A closed mesh gives closed pieces whose volumes add up to its own. A cut that runs across an opening of an open mesh cannot be capped and is refused with the holes painted (`… or cut without a cap`).
- Refused: a plane that does not cut the mesh (`the plane does not cut the mesh: the whole mesh lies above it`), a piece wanted with no triangle.
- Information: `Cut the mesh, the cut capped: kept the pieces above (6000 mm³) and below (2000 mm³)`, `Cut the mesh, the cut left open: kept the piece below` (a whole message for each side). Default name `PlaneCut<n>`.
