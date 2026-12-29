# Surface modelling

Features that make and change surface (sheet) bodies, beside [patch](../topics/feature-definitions.md#patch), [stitch](../topics/feature-definitions.md#stitch) and [thicken](../topics/feature-definitions.md#thicken), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. Their inputs are any surface bodies (and the faces of solids where a family says so); mesh bodies are refused ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)). The application has them in the SURFACE tab (app/COMMANDS.md, "Surface modeling").

## Surface extrusions, revolutions, sweeps and lofts

The solid features with `"surface": true`: walls without caps, new surface bodies, never joined or cut (the operation is `new_body` or `new_component`, without participants: `a surface extrusion is a new body or a new component`).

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
- `curves`: sketch curves (of the profiles' sketch: `the curves must be of the profiles' sketch`; `chain` adds the curves joined to them) in chains of curves that meet end to end, open or closed; each curve's wall is `<feature>:side(<curve>)` (`#k` pieces, e.g. along the curves of a sweep's path). A surface extrusion's and revolution's `curves` may instead be a curve feature's curve ([Curves of a curve feature](../topics/surface-modelling.md#curves-of-a-curve-feature)). An extrusion of curves takes distances (one side, two sides, symmetric, through all), a taper on each side ([Tapers of curves' walls](../topics/surface-modelling.md#tapers-of-curves-walls)) and a start offset, not a start object or an end at an object; a revolution of curves angles, not an object; a sweep of curves a solid sweep's options but `frame` ([Surface sweeps of curves with a sweep's options](../topics/surface-sweeps-of-curves-with-a-sweeps-options.md)) (`revolve_sheet`, `sweep_sheet`). A 3D sketch's curves are taken in its sketch plane; one out of the plane fails the feature, naming the sketch, except in a surface extrusion along a `direction` of its own ([Curves out of a 3D sketch's plane](../topics/surface-modelling.md#curves-out-of-a-3d-sketchs-plane)).
- With both, the profiles' walls are the first new body (`<feature>.b0`), the curves' walls the second. Profiles of another component's sketch (their `link`) take the curves of that sketch with them: both lie where the link shows the sketch.
- A loft's curve sections (sketch curves, chains of a body's edges and free edges, a curve feature's curve), its points, rails and end conditions: [Surface lofts](../topics/feature-definitions.md#surface-lofts).
- Refused: a join, cut or intersect (`a surface extrusion is a new body or a new component`); a surface extrusion's `cut_scope` (`a surface extrusion cuts nothing`); `curves` without `surface` (`only a surface extrusion sweeps sketch curves; a solid one takes profiles`); neither profiles nor curves (`a surface extrusion needs profiles or sketch curves`); a thin surface extrusion (`a surface extrusion has no thin walls`); curves of another sketch than the profiles'; a curve section of a loft beside sections of another kind.

The `.f3d` import brings surface extrusions, revolutions and sweeps (`isSolid` false) in as these; the `.solidcraft` import SolidCraft's SurfaceExtrude, SurfaceRevolve, SurfaceSweep and SurfaceLoft.

### Curves of a curve feature

A curve made without a sketch (a Curve on Face, an Intersection Curve, a Helix Curve, any feature that makes a curve) is the `curves` of a surface `extrude` or a surface `revolve`, named as a path names it, and a surface loft's `feature_curve` section ([Surface lofts](../topics/feature-definitions.md#surface-lofts)):

```json
{"type": "extrude", "surface": true, "curves": {"feature": "F7"},
 "direction": [0, 0, 1], "extent": {"type": "distance", "distance": 5},
 "operation": "new_body"}
{"type": "revolve", "surface": true, "curves": {"feature": "F7"}, "axis": "z",
 "extent": {"type": "full"}, "operation": "new_body"}
```

- The curve feature is a reference of the surface feature: the curve is read on every recompute (in the feature's coordinates), so the surface follows the curve when it changes, and the design file keeps the definition as above. Its pieces, in the curve's order, go to the kernel named `c1`, `c2`, ..., so the walls are `F9:side(c1)`, ... as a sketch curve's are.
- A surface extrusion takes it along its own `direction` only (the curve lies in no sketch plane, as a 3D sketch's curves out of their plane); each piece is swept straight along it where it lies, with the extrusion's distances, sides, tapers ([Tapers of curves' walls](../topics/surface-modelling.md#tapers-of-curves-walls)) and Flip. A surface revolution turns it about its `axis` as the axis is, by the revolution's angles. Profiles of any sketch may stand beside it (their walls a body of their own); sketch curves may not, as `curves` is one or the other.
- Refused in words, the agents' detail naming the feature: a feature that makes no curve (`the picked feature makes no curve: pick sketch curves or a curve feature's curve`); an extrusion without a direction (`a curve feature's curve lies in no sketch plane: give the direction to extrude it along`); a solid extrusion or revolution of it (`a solid extrusion takes sketch profiles: a curve feature's curve is turned into a surface only; make it a surface, or draw the profile in a sketch`; a closed planar curve feature is no solid profile), a solid loft as for every curve section; a `project_axis` without sketch profiles (`a curve feature's curve lies in no sketch plane to project the axis into: turn it about the axis as it is`). A curve feature that has no curve when the surface is made (suppressed, removed or failed) fails the surface: `the picked curve feature has no curve: it was suppressed, removed or failed`.

### Curves out of a 3D sketch's plane

A surface extrusion along a `direction` of its own takes a 3D sketch's curves that leave its sketch plane: each is extruded straight along the direction where it lies, a wall without caps (the prism of the curve); the sketch plane plays no part, so the direction may also lie in it.

```json
{"cmd": "add_feature", "def": {"type": "extrude", "surface": true,
  "curves": {"sketch": "F1", "curves": ["c7"]}, "direction": [0, 0, 1],
  "extent": {"type": "distance", "distance": 3}, "operation": "new_body"}}
```

The distances run along the direction (`flip` and a second side as for other surface extrusions of curves; a taper leans the walls across the direction, [Tapers of curves' walls](../topics/surface-modelling.md#tapers-of-curves-walls); no end at an object). When one or more of the listed curves leave the sketch plane, all of them are taken in space, and `"chain": true` adds the curves joined to them at the 3D sketch's joints (construction curves left out). Curves all in the sketch plane are taken in the planar form (Curves of 3D sketches that grow walls and surfaces). Without a `direction` a curve out of the sketch plane fails the feature, naming the sketch (`3DSketch1's c7 does not lie in its sketch plane: …`), as do the other features that grow from curves in their sketch's plane.

The FreeCAD import uses it for a Part extrusion of a spline in no plane: a 3D sketch holding the spline through control points fixed at its poles (the stored curve exactly) and this extrusion along FreeCAD's direction.

### A 3D sketch's reference curves

A surface extrusion along a `direction` of its own also takes a 3D sketch's listed reference curves: geometry the sketch takes in from outside (an edge, another sketch's curve, the curve of an Intersection Curve or a Helix Curve). Each is extruded straight along the direction where its source's curve lies, as the sketch found it at its last evaluation, wherever it lies (in the sketch plane too).

```json
{"cmd": "add_feature", "def": {"type": "helix_curve",
  "axis": {"origin": [5, 0, 0], "direction": [0, 0, 1]},
  "radius": 10, "pitch": 5, "revolutions": 4}}
{"cmd": "add_feature", "def": {"type": "spatial_sketch", "support": "xy",
  "points": [], "curves": [{"id": "c1", "type": "reference",
  "source": {"feature": "F1"}}], "constraints": []}}
{"cmd": "add_feature", "def": {"type": "extrude", "surface": true,
  "curves": {"sketch": "F2", "curves": ["c1"]}, "direction": [0, 0, 1],
  "extent": {"type": "distance", "distance": 2}, "operation": "new_body"}}
```

A helix stays a helix: the wall is the prism of the exact helix (its curve built on its cylinder as every helix path is). Without a `direction` a reference curve is refused, as it is in every path: it is no path piece (draw a curve on it).

The FreeCAD import uses it for a Part extrusion of a helix (a Part helix from its sizes, or a helix edge alone or among other edges): a Helix Curve about a fixed axis that is the helix exactly, the 3D sketch taking its curve in, and this extrusion along FreeCAD's direction, FreeCAD's prism of the helix. The import's note on such walls counts them in words and leaves out what there is none of (`walls of one helix, a surface extrusion of a 3D sketch's curves along the direction`).

### Curves as drawn

An `extrude` with `surface` and `curves` takes `curves_as_drawn` (default off): each chain of the curves runs the way its first listed curve was drawn, whichever way it bends, so the walls' faces face as the curves run. Off, an open chain runs so that it bends to the left about the sketch normal and a closed one counter-clockwise (as thin walls), a straight one as drawn. Turning a chain round turns its walls' faces over; the walls' shape is the same either way. Refused without `surface` and `curves`: `only a surface extrusion of sketch curves runs them as they were drawn`. The `.FCStd` import sets it on the surface extrusion of a Part Extrusion's splines in no plane and helices: FreeCAD's prism faces face as its edges run (the reference comparison's signed volume of the sheet).

### Tapers of curves' walls

An `extrude` with `surface` and `curves` (also `profile_curves`, `profile_edges` or a curve feature's curve) takes `taper` where the solid extrusion does: in a `distance` or `symmetric` extent and in each side of `two_sides`.

```json
{"cmd": "add_feature", "def": {"type": "extrude", "surface": true,
  "curves": {"sketch": "F1", "curves": ["c1"]},
  "extent": {"type": "distance", "distance": 20, "taper": "3 deg"},
  "operation": "new_body"}}
```

- **The shape**: at the distance `t` along a side the curve lies moved sideways by `t tan(taper)`, parallel to itself. A spline extruded 20 mm at 3 degrees ends as its offset by 1.048 mm.
- **The side**: a positive taper leans an open curve's wall to the curve's left as it was drawn, seen against the sketch normal (an arc runs counter-clockwise, so its left is its centre's side); a negative one to its right. In a chain the first listed curve decides, whichever way the chain runs. A closed chain leans as the profile it bounds: outwards for a positive taper. `flip` and side two do not change the side. A curve that lies in no sketch plane is seen against the extrusion's direction.
- **The faces**: a line gives a plane and an arc a cone, exactly; any other curve the ruled surface between the curve and its offset, within the kernel's tolerance. The names stay `<feature>:side(<curve>)`. Two sides with a taper give each curve two faces, `#0` below the sketch and `#1` above it, unless both go straight on through the sketch plane (tapers of the same size and opposite signs).
- **Corners** of lines and arcs are where their planes and cones meet, a line or a conic. At a corner with another curve the walls are ruled as the solid extrusion's tapered walls are: where the moved curves part each runs on along its tangent, where they cross both end there.
- **A direction of its own** (`direction`) slants the walls along it; `t` is then the distance along the direction, and the curves move in planes parallel to the sketch's.
- **Refused in words**, the agents' detail naming the curve and the place: a wall that folds because its curve bends too tightly for the taper; walls that cross each other before the end; a curve that runs along the direction; curves that turn back on themselves at a corner; curves that rise or fall along the direction and meet at a sharp corner (smooth joints are taken).
- Without a taper, or with one of 0, the walls are made as before.

## Free edges

A surface body's open boundary is made of free edges (edges of one face only), which have no names of their own (`E{a|b}` needs two faces). The features that take free edges take them as `openings` (a surface loft's `edges` section too, see [Surface lofts](../topics/feature-definitions.md#surface-lofts)):

```json
"openings": [{"opening": {"faces": ["F3:side(c1)", "F3:side(c2)"], "index": 1},
              "faces": ["F3:side(c1)"], "at": [[10, 0, 5]]}]
```

- `opening`: a loop of free edges as [patch](../topics/feature-definitions.md#patch)'s `opening` names it: the `index`-th, in the kernel's geometric order, of those whose edges bound exactly `faces`. Left out: every opening of the body.
- `faces`: only the free edges that bound these faces; left out: all of the opening's.
- `at`: of those, only the edge nearest each point (mm, the component's coordinates; with an `opening` only); left out: all. A surface of one face has one loop of free edges, all bounding that face: the points pick some of them, as an import's picks do.

### Free edges as paths

A path of a body's edges ([Paths](../topics/references-to-geometry.md#paths)) also takes free edges of a surface body, picked by their openings as a surface loft's section of edges picks them: `{"body": "F5.b0", "openings": [{"opening": {"faces": [...], "index": k}, "at": [[x, y, z], ...]}]}`, an entry per opening, a point per free edge (the edge nearest it), or without `at` every free edge of the opening. Named `edges` of the same body may stand beside them; the named edges and the free edges are joined end to end into the one path as any path's edges are (the named edges listed first). A free edge's piece is named after the face it bounds, as in a loft's section, so the sweep's faces from it are `side(<face>)`.

- **Where:** every path whose curves are read: a Sweep's path (Surface Sweep's Path), guide rails and auxiliary curve, a Pipe's path, a loft's rails and centre line (Surface Loft's Rail), a path pattern's path of edges, and a construction plane or point along a path ([Free edges as axes and along paths](../topics/surface-modelling.md#free-edges-as-axes-and-along-paths)).
- **Written:** `edges` is left out when there are only free edges, and `openings` when there are none, so paths of named edges are written without `openings`. A turned design (`reorient`) turns the points with the rest.
- **Refused in words:** a path of neither (`the path has no edges`), openings that pick no free edges (`the path's openings pick no free edges of the body`), a solid's opening (`body … has no opening along the faces …`), a point that is not finite or points without an opening (as for the surface features' `openings`).

### Free edges as axes and along paths

A straight free edge of a surface body (the rim an Unstitch or a deleted face leaves, a trimmed surface's cut edge) is an axis, and a construction plane or point runs along free edges.

- **The axis of a revolution or a helix** (`revolve`'s and `helix`'s `axis`: Surface Revolve and Surface Helix, the solid ones too): beside every other reference (a sketch line, an origin or construction axis, a straight or circular edge, a face round about an axis, a fixed axis), one free edge in the form a path's free edges have, without named edges: `{"body": "F1.b0", "openings": [{"opening": {"faces": [...]}, "at": [[x, y, z]]}]}`. The openings must pick exactly one free edge, a straight one; the axis runs along it from its start to its end as the kernel gives the edge (Flip or a negative angle turns the other way, as for a named edge). The edge is found again on every recompute, on the body as the feature reads it (another component's moved into its coordinates). Written back as read; other references keep their forms. A turned design (`reorient`) turns the points with the rest.
- **Refused in words:** openings that pick several free edges (`the axis's openings pick more than one free edge: pick a single straight one`), a curved one (`the free edge picked as the axis is not straight`), none (`the axis's openings pick no free edge of the body`; `the axis picks no free edge` for an empty list), an opening the body does not have (`body … has no opening along the faces …`), named `edges` beside the openings (`an axis of open edges is one free edge, without named edges beside it`), a mesh body.
- **Along a path** (`construction_plane`'s and `construction_point`'s `along_path`, and the plane's `normal_at_point`): a path of a body's edges with `openings` ([Paths](../topics/feature-definitions.md#paths)).

## Chains of edges

Blend Surface, Boundary Surface and Match Surface take chains of a body's edges: `body`, named `edges` and free edges of `openings` ([Free edges](../topics/surface-modelling.md#free-edges)) that join end to end into one chain (open or closed), and `face` (`target_face` for a match), the face beside the chain where an edge lies between two faces (else each edge's one face; needed for G1 and G2 only). The body may be a surface body or a solid; it is not changed unless the feature says so.

## Sketches on general cones and cylinders

A sketch's `{"face", "body", "developed": {…}}` plane also takes a face that is neither a cylinder nor a cone of revolution but unrolls flat, of a solid or a surface body:

- a general cone: straight lines through one apex (a loft from an arc to a point);
- a general cylinder: parallel straight lines (an extruded open curve).

The development itself is the model's: the length along the curve across the lines, kept by the unrolling, and the distance along the lines. Its frame is the face's tangent plane at the middle, `y` along the face's line there (away from the apex, or along the lines counted towards +Z, else +Y, else +X), `x` across it; `developed.angle` is unused. The refusals:

- a flat face: "the sketch's face is flat, neither cylindrical nor conical: sketch on it as on a plane";
- a face that bends in two directions (a sphere, a torus, a free-form face): "the sketch's face bends in two directions, so it cannot be unrolled flat: …";
- straight lines that twist: "the sketch's face is made of straight lines but twists along them, so it cannot be unrolled flat";
- a kernel without `face_rulings`: "the sketch's face is neither cylindrical nor conical".

The `sketch` and `sketch_surface` queries' `surface` has `kind` `general_cone` or `general_cylinder`, `axis` the face's line at the origin, `radius` the face's size and a `lattice`: `{"from": [x, y], "to": [x, y], "count": n, "points": […], "normals": […]}`, `n` by `n` sketch points from `from` to `to`, row by row along `x`, with their points on the face and outward normals, which the view draws between. The rays and the curves' polylines are the model's exact map.

Features on such a sketch:

- Extrude and Emboss raise or sink the profiles along the face's normals (the regions' loops as 3D curves on the face, the top on the face's offset surface, the walls between). A taper and Emboss's offsets work there too ([Emboss on a sketch on a curved face](../topics/feature-definitions.md#emboss-on-a-sketch-on-a-curved-face)).
- Extrude's `taper` (a `distance` extent) tilts the walls from the face's normals as Emboss's `taper_angle` does: positive widens the profiles away from the face. Extrude's taper is taken on a sketch on any curved face with a `distance` extent.
- Extrude's `wrap` wraps onto a cylinder or a cone only and has no projection, so it takes one face (Emboss's `more_faces` has no Extrude counterpart).
- Split Face cuts the face with bands built from the curves moved along the face's normals to both sides.
- Sweep and Pipe take the curves as 3D curves on the face, as on a cylinder.
- A decal's face may be a general cone or cylinder: the `decals` query's `surface` is `general_cone` or `general_cylinder`, its `center` and `angle` in the face's development as a sketch on it has it (the origin at the face's middle), the grid laid through the development (in pieces of at most 6 degrees of the face's tightest bend under the decal), once round a closed face at most. A face that does not unroll flat is refused in words (`a decal goes on a face that unrolls flat; this face bends in two directions`, `… twists along its straight lines`).
