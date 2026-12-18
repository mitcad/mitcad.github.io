# Mesh tools for reverse engineering

Every tool first joins the corners its triangles share (an STL file stores each triangle's own three corners): vertices within a billionth of the mesh's size (at least 1e-9 mm) of each other are one, and triangles left without three corners are left out; Repair counts its own welding instead.

The mesh edits are features in the timeline, as [Convert Mesh](../topics/convert-mesh.md)'s Faceted solid is: each makes **new bodies** of the mesh body and leaves it as it was, and `add_feature` (also at a timeline position) hides the mesh body in the same undo step and refuses a feature that fails with its reason, so that nothing changes (a Show When condition on the mesh body stays and is not followed while the edit is in the timeline, as for Convert Mesh). A body that is no mesh body is refused in words ("Decimate works on mesh bodies (triangles from an STL, OBJ or 3MF file); the body picked is not one"; the body's uid only in the error's detail for agents). What a feature did is its information (the `infos` of the feature query), in words. A new mesh body's one face is `<feature>:import(<n>)`.

## Decimate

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

## Repair

```json
{"type": "mesh_repair", "body": "F2.b0", "tolerance": 0.01, "max_hole": 10}
```

A new mesh body repaired, in this order:

1. **Weld:** vertices within `tolerance` (mm, 0 to 1; 0 welds none) of a vertex kept before them are that vertex (the nearest).
1. Triangles left with two corners the same go (without area), and of triangles on the same three vertices all but the first (lying on another).
1. **Manifold:** at an edge of more than two triangles the two largest stay; a vertex where separate fans of triangles touch becomes one vertex per fan.
1. **Orient:** the triangles are turned to agree with their neighbours across every edge, a closed shell outwards, an open surface the way most of its area already faced. A piece that cannot be oriented (a one-sided surface) is oriented from its largest triangle, and across each edge where it then turns over onto its other side the smaller of the two triangles is removed; the rest is oriented again, the holes left are filled in step 5, and every closed shell is then turned outwards. A piece still left one-sided is left as it was, with a warning.
1. **Holes** up to `max_hole` across (mm; the diagonal of the box of the hole's rim) are filled: ears clipped in the rim's plane, or a fan to its centre where no ear is free (at most 4096 edges round). A rim that passes a corner twice is filled as the loops it makes there. No new triangle lies on an edge the mesh has, also not between corners at the same points as that edge's (copies of a corner that step 3 separated, which a later weld joins again; otherwise the mesh became non-manifold after a second Repair or in Convert Mesh). Without `max_hole` no hole is filled.

Information, in words, a line for each kind of repair (each a whole message for one and for several): `Welded 478 vertices to others`, `Removed 1 triangle lying on another`, `Turned 1 triangle to face the same way as its neighbors`, `Removed 3 triangles where the surface turned over onto its other side`, `Filled 1 hole in the mesh`, `1 hole larger than the size to fill was left open`, or `the mesh needed no repair`; the pieces that cannot be oriented are the warning's (`2 pieces of the mesh could not be oriented …`). Default name `Repair<n>`.

## Remove Region

```json
{"type": "mesh_remove", "body": "F2.b0",
 "lassos": [{"normal": [0, 0, 1], "points": [[0, 0, 20], [30, 0, 20], [30, 30, 20]]}],
 "brush": [[5, 5, 12]], "radius": "2 mm", "triangles": [17, 18], "through": false, "fill": true}
```

The triangles picked are removed; at least one of these picks them:

- `lassos`: polygons of at least 3 points drawn on a plane square to the view (in the component's coordinates), `normal` towards the viewer: the triangles whose centre, seen along the normal, lies inside (even-odd rule), of those facing the viewer (their normals within 85 degrees of `normal`), or all of them with `through`.
- `brush` with `radius` (mm): the triangles whose centre lies within the radius of a point.
- `triangles`: numbers in the mesh after its corners are joined (the stored order, triangles without three corners left out).

With `fill` the holes the removed triangles leave are filled (any size; a hole the mesh had before stays). Refused: nothing picked (`the region picks no triangle of the mesh`), everything picked (`… nothing would be left`), a brush without radius, a lasso of fewer than 3 points. Information, a line for each count: `Removed 48 triangles from the mesh`, `Filled 1 hole in the mesh`. Default name `RemoveRegion<n>`.

## Segment

```json
{"type": "mesh_segment", "body": "F2.b0", "angle": "20 deg", "tolerance": 0.05}
```

The mesh split into regions by curvature, **one new mesh body per region** (`<feature>.b0`, `.b1`, …, largest first; faces `<feature>:import(<k>)`):

1. Smooth patches: triangles joined across edges where their normals differ by at most `angle` (radians, more than 0 and at most 90 degrees); edges of one or of more than two triangles end a patch.
1. A patch within `tolerance` (mm) of the plane fitted to it is a plane, else within it of the cylinder fitted to it a cylinder.
1. A patch that is neither is searched for planes inside it (grown from its largest triangles while each new triangle's corners lie within the tolerance of the region's plane, kept with at least a twentieth of the patch's area); what is left, piece by connected piece, is fitted again, and free-form where nothing fits.

At most 500000 triangles and 1000 regions. Information: `Found 3 regions of the mesh; planes: 1, cylinders: 1, free-form: 0`. Default name `Segment<n>`.

## Fit Surface

```json
{"type": "mesh_fit_surface", "body": "F7.b0", "surface": "cylinder", "tolerance": 0.05}
```

`surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.

- Plane: through the points' mean, square to the direction they spread least along; the rectangle of their extent.
- Cylinder: the axis first where the triangles' normals are square to it, then the axis, its place and the radius refined by least squares on the vertices' distances (Levenberg-Marquardt); a cone likewise with its half angle (its tip may not lie inside the region); a sphere by the algebraic fit, refined. Each is bounded by the vertices' extent along its axis and around it; a gap round the axis of less than 45 degrees closes it all the way round. Faces of revolution are split into pieces of at most half a turn that share their edges; a sphere's face reaches at most 89.4 degrees above and below its equator, which runs through the middle of the region.
- B-spline: a bicubic surface (4 to 12 control points each way) over the vertices' mean plane, fitted by least squares to their heights over it with a little smoothing, untrimmed; the region must face one side of that plane (`the region folds over …`).
- The deviation is the largest distance of a vertex from the surface. `auto` takes the first of plane, cylinder, sphere, cone and B-spline within `tolerance` and is refused when none is (`no surface lies within the tolerance 0.05 mm of the region; the closest, cylinder, lies up to 0.3 mm from it`); a chosen kind is built anyway and warns when it lies farther than the tolerance.
- Information: `Fitted a cylinder of radius 10.002 mm; the mesh lies within 0.012 mm of it`. Default name `FitSurface<n>`.

## Mesh sections into sketches

`mesh_section` cuts a mesh body by a sketch's plane and puts the section into the sketch as its own lines, arcs and circles; with `count` it makes a series of parallel sections, a sketch each:

```json
{"cmd": "mesh_section", "body": "F2.b0", "plane": "F4", "tolerance": 0.05, "count": 3, "spacing": 2}
{"cmd": "mesh_section", "body": "F2.b0", "sketch": "F5"}
```

- `sketch`: the first section goes into it (its plane, in its frame); or `plane` (as `sketch.create` names one: `xy`, a construction plane `"F4"`, `{"face": …, "body": …}`): a new sketch on it in the active component. One of the two.
- `tolerance` (mm, more than 0 and at most 10; 0.05 by default): how far a curve may lie from the section's points. `count` (1 to 200; 1 by default) sections in all; `spacing` (mm, not 0) between neighbours along the first sketch's normal. The further sketches lie on XY of the first one's component in a frame of their own moved along the normal (they do not follow the first one's plane); a plane of the series that misses the mesh makes no sketch (`missed`).
- The cut: each triangle the plane crosses gives a segment between the two edges it crosses; segments that share an edge join into polylines, closed ones counter-clockwise. A vertex lying in the plane counts as just above it.
- The fit: a closed polyline of 8 or more points within the tolerance of one circle is that circle. Otherwise it is cut into runs from its sharpest corner on, each as long as a straight line between its ends or an arc through its ends (its centre on their bisector, fitted to the points between) stays within the tolerance of every point; an arc is taken where it runs half as far again as the line and bulges at least half the tolerance from its chord. A closed polyline's last and first curves are one where they are the same line or arc.
- The curves are the sketch's own (not linked to the mesh; they stay when it changes, as an inserted drawing's do), neighbouring curves sharing their end points. One undo step for all (`Mesh Section`, `Mesh Sections`); a failure takes back what was made. Refused: a body that is no mesh body (`Mesh Section cuts mesh bodies …`; a sketch's Intersect cuts solids and surfaces), a mesh body after the sketch or in another component, a first plane that does not cut the mesh.
- Result: `sketches` (uids, the first first), `names`, `curves`, `lines`, `arcs`, `circles`, `missed`.

## The mesh_stats query

```json
{"query": "mesh_stats", "body": "F2.b0"}
```

A mesh body's counts after its corners are joined: `vertices`, `triangles`, `open_edges` (edges of one triangle), `non_manifold_edges` (of more than two), `holes` (loops of open edges), `area` (mm²) and `closed` (no open and no non-manifold edge); for a closed mesh also `volume` (mm³, the volume it encloses). Refused for a body that is no mesh body.
