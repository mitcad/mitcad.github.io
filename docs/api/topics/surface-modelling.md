# Surface modelling

Features that make and change surface (sheet) bodies, beside [Patch, Stitch and Thicken](../topics/patch-stitch-and-thicken.md), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. Their inputs are any surface bodies (and the faces of solids where a family says so); mesh bodies are refused (Mesh bodies in surface operations). The application has them in the SURFACE tab (app/COMMANDS.md, "Surface modeling").

## Surface extrude, revolve, sweep and loft

The solid features with `"surface": true`: walls without caps, new surface bodies, never joined or cut (the operation is `new_body` or `new_component`, without participants).

```json
{"type": "extrude", "surface": true, "operation": "new_body",
 "profiles": [{"sketch": "F1", "region": "r{…}"}],
 "curves": {"sketch": "F1", "curves": ["c5", "c6"]},
 "extent": {"type": "distance", "distance": 15}}
{"type": "revolve", "surface": true, "operation": "new_body",
 "curves": {"sketch": "F3", "curves": ["c1"]}, "axis": "z", "extent": {"type": "full"}}
{"type": "sweep", "surface": true, "operation": "new_body",
 "curves": {"sketch": "F5", "curves": ["c1"]}, "path": {"sketch": "F6", "curves": ["c1"]}}
{"type": "loft", "surface": true, "operation": "new_body", "ruled": true, "sections": [
   {"type": "curves", "sketch": "F8", "curves": ["c1"]},
   {"type": "curves", "sketch": "F9", "curves": ["c1"]}]}
```

- A full revolution is a closed surface without caps.
- `curves`: sketch curves (of the profiles' sketch; `chain` adds the curves joined to them) in chains of curves that meet end to end, open or closed; each curve's wall is `<feature>:side(<curve>)` (`#k` pieces, e.g. along the curves of a sweep's path). An extrusion of curves takes distances (one side, two sides, symmetric, through all) and a start offset, not a taper, a start object or an end at an object; a revolution of curves angles, not an object; a sweep of curves its path, extent, orientation and flip, not a twist, taper, end scale, guide rail or guide surfaces (`revolve_sheet`, `sweep_sheet`).
- With both, the profiles' walls are the first new body (`<feature>.b0`), the curves' walls the second.
- A loft's `curves` sections: every section a chain of one sketch's curves, all open or all closed, through which the surface runs in order, ruled or smooth, `closed` back to the first; no centre line or rails. Its faces are `<feature>:side(<curve>)` after the first section's curves either way. A surface loft of profiles and faces is the loft's own `surface`, with its rails or centre line. A 3D sketch's curves are curve sections anywhere in space (the sketch-curves form), its closed loops in its sketch plane profile sections, and its curves in any plane rails or a centre line in the typed path form ("Pipe and Sweep along 3D sketch curves").
- Refused: a join, cut or intersect; `curves` without `surface` (`only a surface extrusion sweeps sketch curves`); neither profiles nor curves; a thin surface extrusion; curves of another sketch than the profiles'; a curve section beside sections of another kind.

The `.f3d` import brings surface extrusions, revolutions and sweeps (`isSolid` false) in as these; the `.solidcraft` import SolidCraft's SurfaceExtrude, SurfaceRevolve, SurfaceSweep and SurfaceLoft.

## Free edges

A surface body's open boundary is made of free edges (edges of one face only), which have no names of their own (`E{a|b}` needs two faces). The features that take free edges take them as `openings` (a surface loft's `edges` section too, see loft):

```json
"openings": [{"opening": {"faces": ["F3:side(c1)", "F3:side(c2)"], "index": 1},
              "faces": ["F3:side(c1)"], "at": [[10, 0, 5]]}]
```

- `opening`: a loop of free edges as [patch](../topics/patch-stitch-and-thicken.md#patch)'s `opening` names it: the `index`-th, in the kernel's geometric order, of those whose edges bound exactly `faces`. Left out: every opening of the body.
- `faces`: only the free edges that bound these faces; left out: all of the opening's.
- `at`: of those, only the edge nearest each point (mm, the component's coordinates; with an `opening` only); left out: all. A surface of one face has one loop of free edges, all bounding that face: the points pick some of them, as an import's picks do.

## offset_surface

```json
{"type": "offset_surface", "body": "F2.b0", "faces": ["F2:end(r{…})"], "distance": 2, "chain": false}
```

A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces' orientations applied; against them when negative; 0 copies them). Faces `<feature>:offset(<face>)`. The body is not changed.

## ruled_surface

```json
{"type": "ruled_surface", "body": "F2.b0", "edges": ["E{…|…}"], "openings": [],
 "face": "F2:end(r{…})", "distance": 3, "mode": "tangent", "angle": 0.5,
 "direction": [0, 0, 1], "flip": false, "corners": "mitre"}
```

A new surface body: strips `distance` wide (more than 0) off chains of the body's edges (`edges` and the free edges of `openings` together, each run of them joined end to end a chain, open or closed; none branches). Each edge leaves the face beside it (`face` where an edge lies between two faces), and the strip goes

- `normal` (the default): along that face's normal;
- `tangent`: continuing the face, square to the edge, away from it;
- `angle`: at `angle` (radians) from the face's normal (or from `direction` when given), turned towards the tangent mode's direction;
- `direction`: along the fixed `direction`;

and the other way with `flip`. At a sharp corner of the chain the neighbouring strips are `mitre`d (their ends lean to meet along the corner's bisector) or joined by a `round` sector turned about the corner. Faces `<feature>:ruled(<edge>)`, for a free edge `<feature>:ruled(<face>)` after the face it leaves (`#k` pieces), and `<feature>:corner(<vertex>)`; the strips are sewn into one body. Refused: no edges, a distance of 0 or less, the direction mode without `direction`, the angle mode without `angle`, a direction of no length; the kernel fails edges that branch (three at a vertex) and an edge between two faces without `face`.

## extend_surface

```json
{"type": "extend_surface", "body": "F3.b0", "openings": [{"faces": ["F3:side(c1)"]}],
 "distance": 2, "mode": "natural"}
```

The body keeps its id and its faces their names: each extended face stays one face; the faces are sewn again where they meet. A face is extended where it is bounded by its surface's parameter range only (four sides, no holes), and each edge must run along a side of that range (`unsupported: …` otherwise, except Natural past trimmed boundaries, below); a solid is refused. Extending a whole periodic surface onto itself fails. A planar face trimmed inside its plane (any outline, e.g. a wall cut at a slant) is extended past straight edges of any direction instead: the plane continued away from the face up to the line `distance` from each edge and parallel to it, joined to the face as one face (every mode alike); past a curved edge of such a face it takes the path past trimmed boundaries (below). A side is square to its edge where the neighbour cannot be continued: it turns back into the face (a reflex corner) or meets the end line at less than 15 degrees, or the strip's two sides would cross before the end line.

Past trimmed boundaries (GitHub mitcad/the rounded corners of an offset shell's outer rim): with `natural`, a curved face trimmed inside its surface's parameter range, or an edge that does not run along a side of that range, is no longer refused. The surface is continued as it runs (an analytic surface is itself, a B-spline or Bezier its end spans' polynomials carried on exactly, an offset surface the offset of its basis continued; a sphere stops at its poles, `unsupported: extend past where the face's surface ends`), and from each point of a picked edge a geodesic of the surface runs square to the edge for `distance`: the new end edge goes through their ends. The face keeps its other edges, so its trims elsewhere stay; the sides of a run of picked edges continue the face's neighbouring edges along the surface (square to the edge where the planar path's sides are square), and picked edges of one face that meet at a corner meet in a mitre (an inner corner, or one of less than 30 degrees, is `unsupported`). A planar face trimmed inside its plane takes this path past a curved edge, in every mode (the plane continues as itself). `tangent` and `curvature` keep the refusal for curved faces. Faces extended along their sides as before and faces extended this way are sewn together; where the far corners of two neighbouring faces' extensions lie apart by up to 0.01 mm (two surfaces tangent along their shared edge, each continued its own way), the sewing takes that gap.

## trim_surface

```json
{"type": "trim_surface", "body": "F3.b0", "tool": "F4", "offset": 2, "extend": true,
 "keep": [[50, -1, 4]]}
{"type": "trim_surface", "body": "F3.b0", "tool": {"sketch": "F5", "curves": ["c1", "c4"]},
 "direction": [0, 0, 1], "keep": [[10, 5, 0]]}
```

A surface body cut by `tool` and only the pieces kept that the `keep` points (mm, the component's coordinates; at least one) pick, the piece nearest each. The tool is `split_face`'s (Face features): a plane (moved `offset` along its normal), a face of any body (continued along its surface with `extend`, the default), a body, or sketch curves, open or closed, swept both ways along `direction` (the sketch's normal when left out; with `extend`, open chains that do not reach across the body are lengthened first, as `split_body`'s). Pieces are the faces cut apart and joined again where their edges meet away from the tool. The body keeps its id and its faces their names (`#k` for the pieces of one face). Refused: a solid (`Split Body divides solids`), the body as its own tool, no keep point; the kernel fails a tool that does not cut the surface apart.

## untrim_surface

```json
{"type": "untrim_surface", "body": "F8.b0", "face": "F8:end(r{…})", "holes": true,
 "outer": false, "in_place": false}
```

A face restored towards its surface: `holes` (the default) takes its holes away, `outer` puts its outer boundary back at the surface's own bounds (a surface without bounds, such as a plane or a cylinder, at the face's span); at least one of them. The face may be of a solid or a surface body; the result is a new surface body of one face, `<feature>:untrim(<face>)`. With `in_place` the face of a surface body is untrimmed where it is: the body and the face keep their names (a solid is refused).

## unstitch

```json
{"type": "unstitch", "body": "F1.b0", "faces": ["F1:end(r{…})"]}
```

A body taken apart into surface bodies: each face in `faces` its own new body (`<feature>.b0`, `.b1`, … in the order named) and the faces left one surface body that keeps the body's id. Without `faces` every face comes apart: the first stays the body, each other one a new body. A solid comes apart into surfaces; the faces keep their names.

## reverse_normal

```json
{"type": "reverse_normal", "body": "F3.b0", "faces": []}
```

The surface body's faces in `faces` (every face when left out) turned over: their normals point the other way, which decides the side [thicken](../topics/patch-stitch-and-thicken.md#thicken), [offset_surface](../topics/surface-modelling.md#offset_surface) and the ruled surface's normal mode go to. The body and the faces keep their names. A solid is refused (its normals point out of its material).

## Chains of edges

Blend Surface, Boundary Surface and Match Surface take chains of a body's edges: `body`, named `edges` and free edges of `openings` ([Free edges](../topics/surface-modelling.md#free-edges)) that join end to end into one chain (open or closed), and `face` (`target_face` for a match), the face beside the chain where an edge lies between two faces (else each edge's one face; needed for G1 and G2 only). The body may be a surface body or a solid; it is not changed unless the feature says so.

## blend_surface

```json
{"type": "blend_surface",
 "from": {"body": "F2.b0", "openings": [{"opening": {"faces": ["F2:side(c1)"]}, "at": [[10, 0, 5]]}],
          "continuity": "g1", "bulge": 0},
 "to": {"body": "F4.b0", "edges": ["E{F4:bottom|F4:side0}"], "face": "F4:side0", "continuity": "g2"},
 "stitch": false, "reverse_pairing": false}
```

A new surface body of one face `<feature>:blend` bridging the chains `from` and `to` (both open or both closed; a closed pair starts the second where it is nearest the first's start). Each end leaves its chain through the edges (`g0`: straight towards the other end), tangent to the face beside it (`g1`, the default) or also curved as it (`g2`), with a speed of the chord between the chains times `1 + bulge` (`bulge` 0 the plain bridge, more fuller, down to -0.9 flatter). The chains are sampled by length (about a station a millimetre, 16 to 200) and the surface, cubic across (quintic with a `g2` end), is fitted through the stations: its edges lie within a few micrometres of the chains. With `stitch` the blend is sewn onto both bodies within 0.01 mm, into `from`'s body, which keeps its id; `to`'s body (when another) is consumed and no new body is made. With `reverse_pairing` (default false) two open chains meet at the other corners than the automatic pairing gives (the pair of ends whose distances add up to less); each end keeps its own face and continuity. Closed chains keep their seam matching.

## boundary_surface

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1", "c2"], "continuity": "g1"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c1)"]}}], "continuity": "g1"}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"point": [5, 5, 10]}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"sketch": "F1", "curves": ["c3"]}],
 "v": [{"sketch": "F1", "curves": ["c2"]}, {"sketch": "F1", "curves": ["c4"]}]}
```

A new surface body of one face `<feature>:boundary`. Each curve is a chain of sketch curves (`sketch`, `curves`, `chain`), a chain of edges ([Chains of edges](../topics/surface-modelling.md#chains-of-edges)), the curve of a curve feature (`feature`: in `u` and `v`, Network curves of curve features; in a loop and among its guides too, whole at G0: Fill a Loop through curve features) or a `point`, one of them.

- `boundary`: a closed loop of curves in order (one closed chain, or chains end to end), filled (`BRepOffsetAPI_MakeFilling`). Each meets the face beside its edges, or along sketch curves the sketch's plane, with its `continuity` (`g0`, the default, `g1`, `g2`). No points. See [A loop through several sketches](../topics/a-loop-through-several-sketches.md); chains of edges of several bodies, each with its own continuity, close the loop where their ends lie within 0.01 mm: see A loop over the edges of several bodies.
- `guides` (with `boundary` only): sketch curves, or curve features' curves, inside the loop that the face runs through without being bounded or split by them; see [Guide curves of a loop](../topics/guide-curves-of-a-loop.md).
- `u` (two or more) and `v` (none, or two or more): a network. Without `v` the surface is lofted through `u` in order, the first or the last of which may be a point (a cone-like patch); with `v` it runs through every curve each way (`GeomFill_Gordon`: a Coons patch of two each way), every `u` crossing every `v`; curves that run on past the outer crossing curves are cut back to their crossings first, and a pair that does not meet is named in the failure's detail (see [A network whose curves run on past their crossings](../topics/a-network-whose-curves-run-on-past-their-crossings.md)). No points with `v`. The outer curves (the first and the last of `u`, and of `v` when given) may meet a face with their `continuity` (`g1`, `g2`): edges the face beside them (`face` where an edge lies between two), sketch curves and a feature's curve the face `to_face` names (`{"body", "face"}`, a face of a solid or a surface body along the curve); see A network meeting faces along its outer curves. An inner curve has no continuity.
- Refused: both forms, a curve of none or several kinds, a point in a loop or among crossing curves, one crossing curve, a feature that makes no curve, a continuity on an inner curve of a network, a network's sketch curve or feature's curve with `g1` or `g2` but no `to_face`, a `to_face` with `g0`, on edges, in a loop or on a guide; in a loop, a feature's curve with a continuity, listed twice, or both a boundary curve and a guide.

## match_surface

```json
{"type": "match_surface", "body": "F5.b0", "face": "F5:side(c1)", "target": "F7.b0",
 "edges": ["E{F7:bottom|F7:side2}"], "target_face": "F7:side2", "continuity": "g2"}
```

A face of a surface body (`face`; left out: the body's only face) rebuilt against a chain of `target`'s edges (another body): the side of the face nearest the chain moves onto it, meeting the face beside the chain through it (`g0`), tangent (`g1`) or also curved as it (`g2`, the default), while the opposite side stays where it was. The face is resampled with the changes fading across it (quintic blends, no change at the opposite side) and fitted again, its slopes across held at both sides. The face must be bounded by its surface's parameter range alone (four sides, no holes; `unsupported: …` otherwise); a closed chain is not supported. The body keeps its id and the face its name; its faces are sewn again within 0.001 mm (neighbours along the moved sides come apart). A solid is refused.

## fair_surface

```json
{"type": "fair_surface", "body": "F6.b0", "faces": ["F6:boundary"], "strength": 1, "iterations": 1,
 "keep_edges": true, "tolerance": 0.1}
```

The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1) of a damped bi-Laplacian step towards a net of less bending, for `iterations` steps (1 to 1000), none farther than `tolerance` (a parameter, mm, more than 0) from where it was. The boundary row of control points stays, so the faces keep meeting their neighbours; with `keep_edges` (the default) the row next to it stays too, so they keep their tangents there. Faces of other surface types are fair already and stay as they are; a faired face must be bounded by its surface's parameter range alone. The body keeps its id and the faces their names. A solid is refused.

The `.solidcraft` import maps SolidCraft's surface blend, boundary patch, network, match and fair to these (core/import-solidcraft/docs/solidcraft.md).
