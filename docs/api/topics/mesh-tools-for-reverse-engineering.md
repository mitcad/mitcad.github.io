# Mesh tools for reverse engineering

Tools that turn a scanned or exported mesh (a mesh body: an STL, OBJ or 3MF file's triangles, [Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)) into geometry to build on, and edits that change a mesh's shape.

Every tool first joins the corners its triangles share (an STL file stores each triangle's own three corners): vertices within a billionth of the mesh's size (at least 1e-9 mm) of each other are one, and triangles left without three corners are left out; Repair counts its own welding instead.

The mesh edits are features in the timeline, as [Convert Mesh](../topics/feature-definitions.md#convert-mesh-mesh_convert)'s Faceted solid is: each makes **new bodies** of the mesh bodies it starts from and leaves them as they were, and `add_feature` (also at a timeline position) hides them in the same undo step (Combine hides its target and its tools, Align the mesh it moves, not the target) and refuses a feature that fails with its reason, so that nothing changes (a Show When condition on the mesh body stays and is not followed while the edit is in the timeline, as for Convert Mesh). A body that is no mesh body is refused in words ("Decimate works on mesh bodies (triangles from an STL, OBJ or 3MF file); the body picked is not one", `Smooth works on mesh bodies …`; the body's uid only in the error's detail for agents). What a feature did is its information (the `infos` of the feature query), in words; where it gives a line for each kind of change, each line is a whole message, for one and for several. A new mesh body's one face is `<feature>:import(<n>)`.

**A mesh a tool cannot work on** is refused in words, with the places in the error's `places` (painted while the pointer is over the message):

- *open*: Combine's booleans need closed meshes (`Combine needs closed meshes, and the target mesh is open (holes: 2, open edges: 24, edges of more than two triangles: 0). Repair Mesh fills holes and makes a mesh manifold`; the counts after a colon, as in Smooth's, Plane Cut's and Combine's other messages about openings; with several tools a tool is named by its number, `tool mesh 2`); a box (`{"kind": "box", "min", "max"}`) about each hole, a point at each edge of more than two triangles;
- *crossing itself*: Combine's inputs and the results of Offset and Shell may not cross themselves (`… and the tool mesh does: 12 pairs of its triangles cut through each other`); a point where triangles cross (at most 24, a tenth of the mesh's size apart). Two triangles cross when an edge of one, its ends on either side of the other's plane by more than a billionth of the mesh's size, passes through the other (on its edges too: meshes that cross along their triangles' edges cross; for neighbours at a corner strictly inside); touching, lying on each other and neighbours along an edge do not count.

## Decimate: mesh_decimate

```json
{"type": "mesh_decimate", "body": "F2.b0", "triangles": 5000, "tolerance": 0.05, "sharp_angle": "30 deg"}
```

```json
{"type": "mesh_decimate", "body": "F2.b0", "keep": 25}
```

Fewer triangles, to `triangles` (a whole number, at least 4) or within `tolerance` (mm, more than 0 and at most 100), whichever comes first; one of them is needed. Instead of `triangles`, `keep` gives the share of the mesh's triangles to keep, in percent (unitless, more than 0 and at most 100): the count is worked out of the mesh as the feature finds it (its triangles with shared corners joined, as `mesh_stats` counts them), rounded, at least 4, so the feature keeps the share as it was entered (Decimate Mesh's Keep (%)). `keep` and `triangles` together are refused ("Decimate takes a triangle count or a share of the triangles to keep, not both"). Edges are collapsed one at a time, the cheapest first: a vertex moves onto a neighbour (every vertex left is one of the mesh's), the triangles on the edge go. The cost is the squared distance of the new place from the planes of the triangles the vertex has carried (the quadric error), so a collapse within the tolerance leaves every merged triangle's plane within it.

- **Outline and sharp edges kept:** edges of one triangle (the outline, the rims of holes), of more than two, and edges whose triangles meet at more than `sharp_angle` (radians; 30 degrees when left out, at most 180) are feature edges. A vertex on none moves freely, one on two only along them (an edge keeps its line with fewer points), one on one or on three or more (a corner) stays.
- No collapse joins two sheets (the two vertices share a neighbour that is not across the edge), turns a triangle over or leaves one without area.
- Information: `Decimated to 600 triangles (from 1200); the surface moved up to 0.012 mm`. Default name `Decimate<n>`.

## Repair: mesh_repair

```json
{"type": "mesh_repair", "body": "F2.b0", "tolerance": 0.01, "max_hole": 10}
```

A new mesh body repaired, in this order:

1. **Weld:** vertices within `tolerance` (mm, 0 to 1; 0 welds none) of a vertex kept before them are that vertex (the nearest). Where that would leave an edge on other than two triangles in a mesh whose every edge is on two as it is (walls thinner than `tolerance`), the mesh keeps its topology instead, as Convert Mesh's Faceted solid welds it: only edges no longer than `tolerance` collapse, so a closed mesh stays closed.
1. Triangles left with two corners the same go (without area), and of triangles on the same three vertices all but the first (lying on another).
1. **Manifold:** at an edge of more than two triangles the two largest stay; a vertex where separate fans of triangles touch becomes one vertex per fan.
1. **Orient:** the triangles are turned to agree with their neighbours across every edge, a closed shell outwards, an open surface the way most of its area already faced. A piece that cannot be oriented (a one-sided surface) is oriented from its largest triangle, and across each edge where it then turns over onto its other side the smaller of the two triangles is removed; the rest is oriented again, the holes left are filled in step 5, and every closed shell is then turned outwards. A piece still left one-sided is left as it was, with a warning.
1. **Holes** up to `max_hole` across (mm; the diagonal of the box of the hole's rim) are filled: ears clipped in the rim's plane, or a fan to its centre where no ear is free (at most 4096 edges round). A rim that passes a corner twice is filled as the loops it makes there. No new triangle lies on an edge the mesh has, also not between corners at the same points as that edge's (copies of a corner that step 3 separated, which a later weld joins again), so the mesh stays manifold after a second Repair and in Convert Mesh. Without `max_hole` no hole is filled. Welded again at `tolerance` (as Convert Mesh's Faceted solid welds it) the result keeps every edge on at most two triangles: the holes are found and filled with step 3's copies of a corner joined again, so a hole that passes a point where surfaces touch is filled as the loops it makes there, and the corners where separate fans still touch are separated again afterwards. A fan's centre within `tolerance` of a vertex (a hole about the weld tolerance across) would be welded into it, so none is made: the fan is one from a corner of the hole whose new edges are all free, and without one the hole is left open and said. A triangle standing alone (none of its edges on another triangle) is removed before the fill (`Removed 1 triangle standing alone (none of its edges on another triangle)`): its rim filled would be the same triangle the other way round, which that weld leaves as the one triangle with its three edges open.
1. **Flat pieces:** a closed piece that encloses no volume and is flat within `tolerance` (two layers of triangles: a thin wall the weld pressed together in a mesh that is open elsewhere, or a flat open piece filled in its own plane) is removed and counted (`Removed 2 flat pieces with nothing inside`). A mesh of nothing else is left as it is.

Information, a line for each kind of repair: `Welded 478 vertices to others`, `Removed 1 triangle lying on another`, `Turned 1 triangle to face the same way as its neighbors`, `Removed 3 triangles where the surface turned over onto its other side`, `Filled 1 hole in the mesh`, `1 hole larger than the size to fill was left open`, or `the mesh needed no repair`; the pieces that cannot be oriented are the warning's (`2 pieces of the mesh could not be oriented …`). Default name `Repair<n>`.

What it left open is said too: with holes larger than `max_hole`, the widest of them, rounded up to a micrometre (`The widest hole left open is 12.346 mm across: a Largest Hole of at least that fills it`); holes of more than 4096 edges (`1 hole with more than 4096 edges was left open`); holes too small to fill at the weld (`2 holes too small to fill at the weld tolerance were left open`); edges of one triangle that make no closed rim (`Edges of one triangle only that make no closed rim, left open: 5`, where the surface's open edges do not join up into a loop); and every edge of one triangle left, corners at one point counted as one (`Edges of one triangle only left in the mesh: 698`): the count Convert Mesh's Faceted solid finds at the same weld.

## Remove Region: mesh_remove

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

## Segment: mesh_segment

```json
{"type": "mesh_segment", "body": "F2.b0", "angle": "20 deg", "tolerance": 0.05}
```

The mesh split into regions by curvature, **one new mesh body per region** (`<feature>.b0`, `.b1`, …, largest first; faces `<feature>:import(<k>)`):

1. Smooth patches: triangles joined across edges where their normals differ by at most `angle` (radians, more than 0 and at most 90 degrees); edges of one or of more than two triangles end a patch.
1. A patch within `tolerance` (mm) of the plane fitted to it is a plane, else within it of the cylinder fitted to it a cylinder.
1. A patch that is neither is searched for planes inside it (grown from its largest triangles while each new triangle's corners lie within the tolerance of the region's plane, kept with at least a twentieth of the patch's area); what is left, piece by connected piece, is fitted again, and free-form where nothing fits.

At most 500000 triangles and 1000 regions. Information: `Found 3 regions of the mesh; planes: 1, cylinders: 1, free-form: 0`. Default name `Segment<n>`.

## Fit Surface: mesh_fit_surface

```json
{"type": "mesh_fit_surface", "body": "F7.b0", "surface": "cylinder", "tolerance": 0.05}
```

`surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.

- Plane: through the points' mean, square to the direction they spread least along; the rectangle of their extent.
- Cylinder: the axis first where the triangles' normals are square to it, then the axis, its place and the radius refined by least squares on the vertices' distances (Levenberg-Marquardt); a cone likewise with its half angle (its tip may not lie inside the region); a sphere by the algebraic fit, refined. Each is bounded by the vertices' extent along its axis and around it; a gap round the axis of less than 45 degrees closes it all the way round. Faces of revolution are split into pieces of at most half a turn that share their edges; a sphere's face reaches at most 89.4 degrees above and below its equator, which runs through the middle of the region.
- B-spline: a bicubic surface (4 to 12 control points each way) over the vertices' mean plane, fitted by least squares to their heights over it with a little smoothing, untrimmed; the region must face one side of that plane (`the region folds over …`).
- The deviation is the largest distance of a vertex from the surface. `auto` takes the first of plane, cylinder, sphere, cone and B-spline within `tolerance` and is refused when none is (`no surface lies within the tolerance 0.05 mm of the region; the closest, cylinder, lies up to 0.3 mm from it`); a chosen kind is built anyway and warns when it lies farther than the tolerance.
- Information: `Fitted a cylinder of radius 10.002 mm; the mesh lies within 0.012 mm of it`. Default name `FitSurface<n>`.

## Smooth: mesh_smooth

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

## Combine: mesh_combine

```json
{"type": "mesh_combine", "target": "F2.b0", "tools": ["F4.b0"], "operation": "join"}
```

`operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they overlap they still do). `tools`: one or more mesh bodies, not the target, each once.

Refused: a solid that does not build, nothing left (`nothing is left: the target mesh and the tool mesh share no volume`). Information: `Joined 2 meshes: a closed mesh enclosing 14000 mm³ (triangles: 44)` (`Cut …`, `Intersected …`; a result that is not closed warns, its holes painted), `Merged 2 meshes into one body (triangles: 24)`. Default name `MeshCombine<n>`.

## Offset and Shell: mesh_offset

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

## Align: mesh_align

```json
{"type": "mesh_align", "body": "F4.b0", "target": "F2.b0", "best_fit": true,
 "pairs": [{"from": [10, 10, 0], "to": [0, 0, 0]}, {"from": [30, 10, 0], "to": [20, 0, 0]},
           {"from": [10, 30, 0], "to": [0, 20, 0]}]}
```

The mesh `body` moved by a rigid move onto `target` (another body: a mesh body, or a solid or surface body by its faces' triangles within 0.01 mm), as a new mesh body:

1. `pairs` (none, or three or more not all on one line): `from` a point on the mesh, `to` where it belongs on the target, both in the coordinates of the feature's component (the bodies are its own; not the design's where an occurrence places the component); the rotation and shift that bring the `from` points nearest to the `to` points (least squares, Horn's unit quaternion method).
1. `best_fit` (default true, written only when false): iterative closest points, point to plane: an even sample of the mesh's vertices (at most 8000), each paired with the target's nearest point (a tree of boxes over its triangles), pairs farther apart than three times the median left out, the small rotation and shift that most reduce the distances along the target's normals applied, or along the way to the nearest point where that lies on an edge or a corner of the target; until the move is below a billionth of the size (at most 200 iterations; stopping there warns).

Point pairs, best fit or both; refused: fewer than three pairs, pairs on one line, the target the mesh itself, too few points near the target for a best fit. The deviation left is measured over all the vertices: the largest distance to the target and the root mean square. Information: `Moved 14.1421 mm and turned 0°; the mesh lies within 0 mm of the target, 0 mm on average (root mean square)`. Default name `MeshAlign<n>`.

## Plane Cut: mesh_plane_cut

```json
{"type": "mesh_plane_cut", "body": "F2.b0", "plane": "F8", "keep": "both", "cap": true}
```

The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece below (`.b1`, `import(1)`); `keep`: `both` (the default), `above` or `below` (that piece only, `.b0`).

- A vertex within a billionth of the mesh's size of the plane lies in it and belongs to both pieces; a triangle across the plane is clipped, the point where an edge crosses the plane shared by the triangles of that edge; a triangle in the plane belongs to neither.
- `cap` (default true, written only when false): each piece's rims in the plane are closed by triangles in the plane, the rims nested as the section is (an outline with holes, islands in holes): each hole joined to its outline by a bridge from its rightmost corner, then ears clipped. A closed mesh gives closed pieces whose volumes add up to its own. A cut that runs across an opening of an open mesh cannot be capped and is refused with the holes painted (`… or cut without a cap`).
- Refused: a plane that does not cut the mesh (`the plane does not cut the mesh: the whole mesh lies above it`), a piece wanted with no triangle.
- Information, a whole message for each side: `Cut the mesh, the cut capped: kept the pieces above (6000 mm³) and below (2000 mm³)`, `Cut the mesh, the cut left open: kept the piece below`. Default name `PlaneCut<n>`.

## Mesh sections into sketches

| Command | Fields | Result |
|---|---|---|
| `mesh_section` | `body` (a mesh body); `sketch` (into this sketch) or `plane` (a new sketch on it), one of the two; `tolerance` (mm, more than 0, at most 10; 0.05); `count` (1 to 200; 1, with `extent` `mesh` 10); `spacing` (mm, not 0 with `count` above 1; not with `extent` `mesh`); `extent` (`plane`, the default: From Plane; `mesh`: Whole Mesh, with `plane` only) | `sketches` (uids, the first first), `names`, `curves`, `lines`, `arcs`, `circles`, `missed` |

`mesh_section` cuts a mesh body by a sketch's plane and puts the section into the sketch as its own lines, arcs and circles; with `count` it makes a series of parallel sections, a sketch each:

```json
{"cmd": "mesh_section", "body": "F2.b0", "plane": "F4", "tolerance": 0.05, "count": 3, "spacing": 2}
{"cmd": "mesh_section", "body": "F2.b0", "sketch": "F5"}
```

- `sketch`: the first section goes into it (its plane, in its frame); or `plane` (as `sketch.create` names one: `xy`, a construction plane `"F4"`, `{"face": …, "body": …}`): a new sketch on it in the active component.
- `tolerance`: how far a curve may lie from the section's points. `count` sections in all; `spacing` between neighbours along the first sketch's normal. The further sketches lie on XY of the first one's component in a frame of their own moved along the normal (they do not follow the first one's plane); a plane of the series that misses the mesh makes no sketch (`missed`).
- The cut: each triangle the plane crosses gives a segment between the two edges it crosses; segments that share an edge join into polylines, closed ones counter-clockwise. A vertex lying in the plane counts as just above it.
- The fit: a closed polyline of 8 or more points within the tolerance of one circle is that circle. Otherwise it is cut into runs from its sharpest corner on, each as long as a straight line between its ends or an arc through its ends (its centre on their bisector, fitted to the points between) stays within the tolerance of every point; an arc is taken where it runs half as far again as the line and bulges at least half the tolerance from its chord. A closed polyline's last and first curves are one where they are the same line or arc.
- The curves are the sketch's own (not linked to the mesh; they stay when it changes, as an inserted drawing's do), neighbouring curves sharing their end points. One undo step for all (`Mesh Section`, `Mesh Sections`); a failure takes back what was made. Refused: a body that is no mesh body (`Mesh Section cuts mesh bodies …`; a sketch's Intersect cuts solids and surfaces), a mesh body after the sketch or in another component, a first plane that does not cut the mesh.
- Whole Mesh, `"extent": "mesh"` (the Mesh Section panel's default Extent): the plane gives only the direction (its normal) and need not cut the mesh. The mesh's extent along the normal is the lowest and highest distance of its triangles' corners from the plane; it is split into `count` equal steps and a section goes through the middle of each (at lowest + (k + 0.5) × height / `count`), so the ends lie half a step inside the mesh (a plane through an extreme would only touch a corner or a flat face). Every section, the first too, is a new sketch on XY of the active component in a frame of its own: the plane's frame moved along its normal. No sketch is made on the plane itself. A plane of the series that gives no curves counts as `missed`. Refused: a `sketch` (`… takes a plane, not a sketch`), a `spacing` (it follows from `count` and the height), a mesh flat across the plane's normal, a curved face's plane.

```json
{"cmd": "mesh_section", "body": "F2.b0", "plane": "xy", "extent": "mesh", "count": 10}
```

## Mesh queries: mesh_stats, mesh_triangles

| Query | Fields | Result |
|---|---|---|
| `mesh_stats` | `body`: a mesh body | its counts after its corners are joined: `vertices`, `triangles`, `open_edges` (edges of one triangle), `non_manifold_edges` (of more than two), `holes` (loops of open edges), `area` (mm²), `closed` (no open and no non-manifold edge); for a closed mesh also `volume` (mm³, the volume it encloses). Refused for a body that is no mesh body |
| `mesh_triangles` | `body`: a mesh body; `point` [x, y, z] (in the coordinates of the body's component, where a click hit the mesh) or `triangles` (numbers), one of the two, not both | `body`, `count` (the mesh's triangles), `triangles`: [{`triangle` (its number), `corners` (its three corners, [x, y, z] each, in the body's coordinates), `distance` (mm from `point`, with `point` only)}]; empty for a mesh without triangles. Refused for a body that is no mesh body |

```json
{"query": "mesh_stats", "body": "F2.b0"}
```

```json
{"query": "mesh_triangles", "body": "F2.b0", "point": [8, 2, 10]}
```

```json
{"query": "mesh_triangles", "body": "F2.b0", "triangles": [17, 18]}
```

`mesh_triangles` numbers a mesh body's triangles as `mesh_remove`'s `triangles` takes them (the mesh after its corners are joined: the stored order, triangles without three corners left out). With `point` it gives the triangle nearest to the point, with its `distance`; with `triangles` those numbers, a number past the mesh's triangles left out. The Remove Region panel's **Select With** **Triangles** asks it for each click on the mesh and sends the triangles picked as `mesh_remove`'s `triangles` (app/COMMANDS.md, "Remove Region's Triangles").
