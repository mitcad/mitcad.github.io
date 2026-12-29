# Surface Sweep: exact sides along a path's lines and arcs

A perpendicular surface sweep of sketch curves (`"surface": true` with `curves`) along a smooth path in no plane gets its sides along the path's straight and circular pieces on the surfaces the curves sweep there exactly, as a solid Sweep's (see [Exact sides along a path's lines and arcs](../topics/exact-sides-along-a-paths-lines-and-arcs.md)): a circle centred on the path a cylinder along each line and a torus along each arc, a line a plane along a line and a plane, cylinder or cone about an arc's axis, any other curve its extrusion or revolution surface. The sides along spline pieces (a Blend Curve) keep their B-spline surfaces. The sheet has one side per piece of the path and curve, with the names it had (`<feature>:side(<curve>)#k`). A side whose built surface lies farther than twice the sweep's tolerance (0.2 µm) from the exact one stays as built, and so does every side where the sheet with them would not check valid, a face's area or boundary would move past what the fit explains (the checks that hold a sheet's open edges in place; a sheet has no volume to check); `MITCAD_SWEEP_TRACE` names them. Unchanged: the parallel orientation, paths in one plane and straight paths. (A surface sweep of `profiles` is the solid Sweep's walls and has their exact sides already.)

```json
{"type": "sweep", "surface": true, "operation": "new_body",
 "curves": {"sketch": "F6", "curves": ["c1"]}, "path": {"feature": "F7"}}
```

(F7 a Composite Curve of a line, an arc and a Blend Curve in no plane, c1 a circle about the path's start: a cylinder, a torus and a B-spline.)

## flatten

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

## Leaving a plane at right angles

A [boundary_surface](../topics/feature-definitions.md#boundary_surface) may leave a plane at right angles along curves that lie in it: the half of a symmetric part leaves its mirror plane squarely, so that the half and its mirror image join without a crease. The curve's entry names the plane in `normal_to` and has a `continuity` of `g1` or `g2`:

```json
{"type": "boundary_surface",
 "u": [{"sketch": "F1", "curves": ["c1"], "continuity": "g1", "normal_to": "xz"},
       {"sketch": "F3", "curves": ["c1"]}]}
{"type": "boundary_surface", "boundary": [
   {"sketch": "F7", "curves": ["c4"], "continuity": "g1", "normal_to": "xz"},
   {"sketch": "F8", "curves": ["c4"]}]}
```

- **The plane:** an origin plane, a construction plane (`"F2"`) or a planar face (`{"body", "face"}`), as a mirror's `plane`. The surface refers to it and is made again when it moves.
- **The curve:** in a network, the first or the last of `u`, or of `v`, that is sketch curves or a feature's curve; in a loop, an entry of sketch curves, in place of their sketch's plane. It must lie in the plane within 0.01 mm.
- **`g1` and `g2`:** with either the surface and its mirror image have one tangent plane along the curve and the same curvature across it, as a surface square to a plane bends alike on both sides of it. In a network without `v`, `g2` also evens the pace of the surface's lines across the curve, so that they join their images with their second derivative too; with `v` the crossing curves set that pace. In a loop both make the same surface.
- **Refused when added, in words:** `normal_to` beside `to_face` (`a curve of a boundary surface meets a face along it or a plane at right angles, not both`), on edges or a point (`a plane to leave at right angles is picked for sketch curves or a feature's curve; edges meet the face beside them`), with `g0` (`a plane to leave at right angles goes with G1 or G2: with G0 the surface runs through the curve only`), on an inner curve or a guide (they have no continuity). `to_face` takes no plane.
- **Refused when made, in words**, with the place painted: a curve off its plane; a crossing curve that does not leave the plane at right angles; a surface that cannot leave it so (one that lies in the plane, or goes over to its other side).

How it is made: a network as in [A network meeting faces along its outer curves](../topics/feature-definitions.md#a-network-meeting-faces-along-its-outer-curves), the slope across the side keeping only its part along the plane's normal, and with `g2` without `v` the bending across losing its part along it; checked within 0.001 rad at every station. A loop is filled tangent to the strip swept from the curves along the plane's normal, and checked half way along each curve (0.05 rad: the fill is an approximation).

## rebuild_surface

```json
{"type": "rebuild_surface", "body": "F6.b0", "faces": ["F6:blend"], "tolerance": 0.02,
 "degree": 5, "spans_u": 24, "spans_v": 1, "continuity": "g2"}
```

B-spline faces of a surface body fitted again within a tolerance, with fewer control points or with a chosen degree and spans. A blend, a fill or an import can have a control point net far denser than its shape needs; [fair_surface](../topics/feature-definitions.md#fair_surface) moves control points and keeps their number. The body keeps its id, the faces their names, and the body's faces are sewn again.

| Input | Meaning |
|---|---|
| `body` | A surface body. A solid is refused. |
| `faces` | The faces; every face when left out. Faces of other surface types stay as they are. |
| `tolerance` | The farthest a rebuilt face may lie from the face it was, a parameter (mm, more than 0; no default). |
| `degree`, `spans_u`, `spans_v` | The degree both ways (2 to 7) and the spans along U and V (1 to 200 each): all three, or none of them. Left out: automatic, the fewest control points found that stay within the tolerance. |
| `continuity` | What a face keeps along its edges, so that it meets its neighbours as before: `g0` its edges, `g1` (default) also its tangent plane there, `g2` also its curvature across them. |

- **The fit:** by least squares over the face's own parameters, its corners held, and for `g1` and `g2` the derivatives across its edges. A face that closes on itself keeps its curvature across the seam, whatever `continuity` says. A crease inside a face stays a crease.
- **Automatic** tries one span of degree 1 and 2, and spans of degree 3 and 5 from the fewest up, each way on its own, and takes the pair with the fewest control points that passes the comparison. The spans of a way are equally long (between creases), not placed where the shape bends abruptly, so a blend along sketch splines, whose bend changes abruptly at their points, takes more of them. Often the edges decide the number, not `tolerance`: they are held closer, see the comparison.
- **The comparison** is between the two faces, not at the fitted points alone: between the knots of both, from each to the other. Along the edges the gap may be 0.0005 mm at most (less with a smaller tolerance), so that the body can be sewn, and what `continuity` asks must hold there.
- **Faces that stay:** in the automatic way a face for which no fewer control points will do stays as it is, when another face is rebuilt or when it has the fewest already.
- **Refused in words**, with the face painted: a trimmed face (one not bounded by the four sides of its own surface), as a fit keeps only those sides; no face with fewer control points within the tolerance; a chosen degree and spans that leave the tolerance or do not keep the edges. Refused when added: a tolerance that is not more than 0, only some of `degree`, `spans_u` and `spans_v`, and values out of their ranges.

A preview of a `rebuild_surface` that succeeds reports under `rebuilt_faces` what became of each face, in the body's order:

```json
[{"face": "F6:blend", "outcome": "rebuilt", "before": [81, 6], "after": [21, 6],
  "deviation": 0.0004, "at": [36.0, 26.0, 40.0]}]
```

`outcome` is `rebuilt`, `other_surface` (not a B-spline face), `fewest` (no face has fewer control points) or `none_within` (fewer do not stay within the tolerance or do not keep the edges); `before` and `after` are the control points along U and V, the same for a face that stayed; `deviation` is the largest distance found between the two faces (mm), and `at` where it is.
