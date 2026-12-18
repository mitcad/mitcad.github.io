# `spatial_sketch`

A 3D sketch holds points with three coordinates and lines, arcs, circles and splines through them, in a frame that follows its support (an origin plane, a construction plane or a planar face of the active component).

A feature definition of type `spatial_sketch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "constraints": [
      {
        "id": "k1",
        "point": "p1",
        "source": "origin",
        "type": "attach"
      },
      {
        "axis": "x",
        "id": "k2",
        "line": "c3",
        "sense": "positive",
        "type": "align"
      }
    ],
    "curves": [
      {
        "end": "p2",
        "id": "c3",
        "start": "p1",
        "type": "line"
      }
    ],
    "dimensions": [
      {
        "id": "k3",
        "line": "c3",
        "type": "length",
        "value": "d1"
      }
    ],
    "points": [
      {
        "at": [
          0,
          0,
          0
        ],
        "id": "p1"
      },
      {
        "at": [
          40,
          0,
          0
        ],
        "id": "p2"
      }
    ],
    "support": "xy",
    "type": "spatial_sketch"
  }
}
```

## In the reference

A 3D sketch holds points with three coordinates and lines, arcs, circles and splines through them, in a frame that follows its support (an origin plane, a construction plane or a planar face of the active component). It is a feature type of its own, `spatial_sketch`, with its own commands (`sketch3d.*`) and query (`sketch3d`): the planar `sketch.*` commands and the `sketch` query keep their meaning and refuse a 3D sketch (`3DSketch1 (F2) is a 3D sketch: the sketch3d.* commands edit it`), and the `sketch3d` commands and query refuse a planar one. A 3D sketch's closed loops in its sketch plane bound profile regions as a planar sketch's do ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#profile-regions-of-3d-sketches)).

**Frame and values.** Points are local coordinates `[x, y, z]` in millimetres: `x` and `y` along the support's axes, `z` along its normal. Lengths, radii and arc lengths are millimetres, values follow Values (a number, a parameter's name or an expression). The query gives each point also as `position` in the component's coordinates and the frame as `origin`, `x_axis`, `y_axis` and `normal`.

**Ids.** Points, curves and texts share one numbering (`p1`, `c3`, `t5`), relations and dimensions another (`k2`), as in a planar sketch. A command's result gives the ids it made: `entities` (new points and curves in the order they were made), `points`, `curves`, `constraints`, `dimensions`, `parameters` (created for new driving dimensions), `removed` (when anything was removed), `made` (the main item: the line, arc, circle, spline, point, relation or dimension) and `status`; take ids from there or from the query. A point input is `[x, y, z]` (a new point, fixed by nothing: its coordinates only start the solve) or `"p3"` (an existing point, which joins the new curve to it); `[x, y]` is refused, as is a curve's id where a point is wanted.

**One edit, one undo step.** Every `sketch3d.*` command but `sketch3d.create` names its sketch (`"sketch": "F2"`) and is one edit of the model: a segment or arc with its new points, attachments, axis or normal alignment, tangency and dimensions is solved with the support and the sources where they are now and taken whole, as one undo step (`Add Line in 3DSketch1`); one that does not solve, or whose input is invalid, is refused with nothing changed (definition, parameters, ids, history). Refused input: a coordinate that is not finite, a segment, radius or spacing of an arc's ends or of a spline's successive points at most 1e-6 mm, three Three-Point points on one line, a sense without an axis, a field of another mode, a driving spline length. Consistent redundant relations are kept with one warning (`a relation is redundant: ...`, its detail `k7 is redundant: ...`) and take no freedom; the query marks them `redundant`.

| Command | Fields | Result |
|---|---|---|
| `sketch3d.create` | `support` (default `xy`; `xz`, `yz`, a construction plane `"F5"` or a planar face `{"face", "body"}`: the face's frame is stored in it as `placed`, see A face sketch keeps its place when the face tilts), `name` (optional) | `uid`, `name` (`3DSketch1`) |
| `sketch3d.add_point` | `at` [x, y, z] (its coordinates may be expressions), `source` (optional: a source point the point is attached to, or a source curve or a face of a body it is put on; see "Linked references" and "Points on faces" below), `fixed` (default false: a Fix where it is) | `made` the point |
| `sketch3d.add_line` | `start`, `end` (point inputs: a new point's coordinates may be expressions, see [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)), `construction`, `axis` (`x`, `y` or `z`: the line stays along that frame axis) and `sense` (`positive`, the default, or `negative`: from start to end), `length` (a driving true length), `offsets` ([dx, dy, dz]: driving signed offsets from start to end, `null` leaves one free), `start_source`, `end_source` (attachments, as `add_point`'s `source`) | `made` the line, `start`, `end`; a new end starts where the axis and length or the offsets put it |
| `sketch3d.add_arc` | `mode`: `three_point` (`through` [x, y, z]: a position the arc passes, not stored), `center` (`center` point input, `normal` [x, y, z], or `normal_axis` alone for an axis's direction; a new end is placed on the arc's circle) or `tangent` (`from`: the line, arc or spline whose end `start` is; the arc continues it tangentially, in the plane of that tangent and `end`, with a `tangent` relation); `start`, `end` (point inputs), `construction`, `normal_axis` and `normal_sense` (`Keep Plane`: the normal along a frame axis), `radius`, `arc_length` (driving), `start_source`, `end_source` | `made` the arc, `center`, `start`, `end`; it runs counter-clockwise about its normal from start to end |
| `sketch3d.add_circle` | `center` (point input), `radius` (value), `normal` [x, y, z] or `normal_axis` (with `normal_sense`: kept along that axis), or `plane` (`xy`, `yz` or `zx`: bound to the plane square to that axis), `through` (existing points held on it), `dimension` (default true: a driving radius dimension; false: the radius is a plain number and only starts the solve), `diameter` (the dimension and `radius` a diameter), `construction` | `made` the circle |
| `sketch3d.add_spline` | `points` (point inputs), `degree` (left out: a cubic through the points, chord-length parameters; given: a B-spline by these control points, clamped uniform knots, weights 1), `closed` (fit points only: periodic through the first point), `ends` ([start, end] of an open fit-point spline: `natural`, the default, or `free`), `construction` | `made` the spline, `spline_points` its points in order; a fit-point spline's hidden control points are the solver's, not addressable |
| `sketch3d.add_constraint` | `constraint`: as in the definition without `id`: `coincident` (`a`, `b`: points), `fix` (`point`; `at` left out: where it is now), `attach` (`point`, `source`), `align` (`line`, `axis`, `sense`), `point_on` (`point`, `curve`: a line between its ends, an arc's full circle, a spline within its range), `midpoint` (`point`, `curve`: a line or an arc), `tangent` (`a`, `b`: curves, `at`: their shared point; `sense` left out: taken from the geometry and then kept), `equal` (two lines' lengths or two arcs' or circles' radii), `normal_align` (`curve`, `axis`, `sense`: an arc's or circle's free normal), `on_sketch_plane` (`points`: their elevation groups join the sketch's one On Sketch Plane relation), and `parallel`, `perpendicular`, `symmetric`, `concentric`, `curvature` and `on_plane` (see "3D relations and dimensions" below) | `made` the relation (the On Sketch Plane relation it joined); in-plane relations are a converted sketch's only and refused |
| `sketch3d.add_dimension` | `dimension`: as in the definition without `id` and `value`: `length` (`line`), `offset` (`a`, `b`: points, `axis`: the signed `b - a`), `radius`, `diameter`, `arc_length` (`curve`), `spline_length` (`curve`: driving or driven), `angle` (`a`, `b`: two lines, or a line and an arc or circle whose normal is the direction, or two normals; radians strictly between 0 and pi, a person's value in degrees; no intersection implied), `tangent_magnitude` (`curve`: an open spline, `end`: `start` or `end`; `abs(C'(t))` in its parameter, the stored tangent's length, mm; a fit-point spline's end must be free or held by a tangency or curvature continuity); `value` (default: what it measures now), `driven` (default false; a driven one takes no `value`; it gets a read-only reference parameter `d<n>` that the features after the sketch and the sketch's own driving dimensions may use) | `made` the dimension; a driving one's value is a parameter owned by the sketch, or the named parameter given |
| `sketch3d.set_dimension` | `dimension` (`k3`), `value` | a number or expression changes its own parameter, a parameter's name binds it to that parameter, `name = expression` renames its parameter and sets it; a value that uses the dimension's own parameter keeps that parameter as a user parameter, and its bare name only moves it there (result `user_parameters` and `notes`, as `sketch.set_dimension`'s; see Values); a driven one becomes driving; undo step `Edit Dimension in 3DSketch1` |
| `sketch3d.set_driven` | `dimension`, `driven` (default true) | driven: it only measures, its parameter goes when nothing else uses it; driving: at its measured value |
| `sketch3d.set_construction` | `curves`, `construction` (default true) |  |
| `sketch3d.fix` | `points`, `fixed` (default true) | Fix where each point is now; `fixed: false` (Unfix) removes the Fix only, an attachment stays (`removed`) |
| `sketch3d.detach` | `points` | removes each point's attachment, or its Point on Curve and Midpoint relations with reference curves (a reference curve nothing uses any more goes with them); the point stays where it is, free as far as the other relations allow (`removed`) |
| `sketch3d.release_from_plane` | `points` | their elevation groups (coincident points, a plane-bound curve's points) leave the On Sketch Plane relation, which goes when it is empty; `released`: the representatives taken out |
| `sketch3d.release_plane` | `curves` (plane-bound arcs and circles, as a converted sketch has them) | `Release Plane`: the normal starts along its axis and is free from then on |
| `sketch3d.remove` | `items` (`p3`, `c4`, `k5`), `dependents` (default false) | relations and dimensions, then curves (with their own relations; their points stay where another curve or relation uses them), then points; a point that a curve or relation not listed uses is refused naming them, unless `dependents`; a relation that only lists a point in a plane (`on_sketch_plane`, `on_plane`, a plane-bound shape's) is no use of it: the point leaves its list and the others stay |
| `sketch3d.drag` | `points` [{`point`, `to` [x, y, z]}], `tangents` [{`curve` (an open fit-point spline), `end` (`start` or `end`), `to` [x, y, z]: the wanted end tangent C'(t), the spline's parameter running from 0 to 1}] (a tangent handle's drag, at an end that is free or held by a tangency; a natural end is refused), at least one of the two; `preview` (default false) | pulls the points and the end tangents toward the targets as far as the relations allow (soft goals: no relation is stored; a tangent reached is kept with the spline as its `tangents`), one undo step `Drag in 3DSketch1`; `preview`: only `points` (every point where it would go), `curves` (each curve's `geometry` as the query gives it, where the drag would take it) and `status`, nothing changes |

| Query | Fields | Result |
|---|---|---|
| `sketch3d` | `uid`; `path` (optional: {`curves`, `chain`, `reversed`}) | `uid`, `name`, `type` (`spatial_sketch`), `support`, `frame` {`origin`, `x_axis`, `y_axis`, `normal`} (null when the support was not found), `points` [{`id`, `at` (local, solved), `position` (component), `determined`, `on_sketch_plane`}], `curves` (as in the definition, with `plane_bound`, `determined` and `geometry`: a line's `start`, `end`, `length`; an arc's or circle's `normal`, `radius` and an arc's `sweep` and `length`; a spline's `degree`, `knots`, `weights`, `control_points`, and an open fit-point spline's `end_tangents` [start, end] (C'(t), where its tangent handles are); a reference curve's, as found from its source before the solve, also when it failed: `kind` `line` (`start`, `end`), `conic` (`center`, `normal`, `x_axis`, `major`, `minor`, `start`, `end`, `closed`), `bspline` (`degree`, `poles`, `weights`, `knots`) or `helix` (`center`, `axis`, `x_axis`, `radius`, `pitch`, `start`, `end`), local coordinates), `constraints` (as in the definition, with `in_plane`, a tangency's solved `sense`, an attachment's `target` as found before the solve, `redundant`), `dimensions` (as in the definition with `value` the parameter's name, `driven`, `expression`, `measured`, `in_plane`, `redundant`), `references` (the linked reference records, see "Linked references" below), `chains` (the chains chain selection finds, see "Pipe and Sweep along 3D sketch curves" below), `evaluated`, `status` {`dof`, `fully_constrained`, `determined` {`points`, `lines`, `curves`}, `redundant`, `measured` {`k3`: value}} (null when it did not solve), `failure` (when it failed), `warnings`, `texts` (a converted sketch's), `plane_curves` (its curves in its sketch plane, when it solved: see "Curves of 3D sketches that grow walls and surfaces" below), `route` (with `path`: see "Routes in the query" below) |

**In the timeline and the browser** a 3D sketch is a sketch: the `timeline` query gives its `dof` (when it solved) and its light bulb (`visible`, `visible_set`), which `set_feature_visible` sets as a planar sketch's (`Hide 3DSketch1`, one undo step); it is shown unless hidden.

**The definition** (`add_feature`, `edit_feature`, the design file) is written flat, ids with each item; the stored positions, normals and radii are where the last solve left them and where the next one starts:

```json
{"type": "spatial_sketch", "support": "xy",
 "points": [{"id": "p1", "at": [0, 0, 0]}, {"id": "p2", "at": [40, 0, 0]}],
 "curves": [{"id": "c3", "type": "line", "start": "p1", "end": "p2"}],
 "constraints": [{"id": "k1", "type": "attach", "point": "p1", "source": "origin"},
                 {"id": "k2", "type": "align", "line": "c3", "axis": "x", "sense": "positive"}],
 "dimensions": [{"id": "k3", "type": "length", "line": "c3", "value": "d1"}]}
```

Curves: `line` (`start`, `end`), `arc` (`center`, `start`, `end`, `normal`, `plane` {`axis`, `sense`} for a plane-bound one), `circle` (`center`, `radius`, `normal`, `plane`), `spline` (`degree`, `control`, `weights`, `knots`), `fitted_spline` (`points`, `closed`, `ends`, `tangents`: the end tangents C'(t) [start, end] the last solve left at a free or tangent end, null at another; the next solve starts from them, so a dragged handle stays), and a converted sketch's `ellipse`, `elliptical_arc` and `reference`; each with `construction` when it is one. Relations as `sketch3d.add_constraint` takes them, with `id` (and a Fix's `at`, a tangency's `sense`); a converted sketch's `in_plane` and `in_plane_fixed`. Dimensions as `sketch3d.add_dimension` takes them, with `id` and, when driving, `value` (the parameter's name); a driven one with `reference` (its reference parameter's name).

**Parameters, history and files.** A driving dimension's own parameter belongs to the sketch: it goes with the dimension (or when the dimension becomes driven) and with the sketch; a named parameter it is bound to stays. Changing a parameter solves the sketch again from its stored positions; an upstream change that breaks it (a lost source vertex, a moved support that a dimension no longer agrees with) fails the feature and keeps its definition, and the query gives the failure without geometry. A fit-point spline's hidden control points are fitted to its fit points before each solve, so a solve moves no fit point that it need not move. Undo and redo restore the definition, the parameters and the ids; a drag's preview and a refused edit leave no step. The design file keeps the definition as above, under the feature type `spatial_sketch`: the file format's version stays (a new feature type adds no field to the file), a planar sketch is read and written as before, and a reader without the type refuses the design (`features[1] (3DSketch1): unknown variant spatial_sketch`) rather than dropping the sketch. The results of a 3D sketch are not kept in the result store: opening a design solves it again from its definition. No tool's state (a drawing plane, a pending point, a drag) is stored.

**The drawing tools** of the application (app/COMMANDS.md "3D sketch drawing tools") send these commands as an API client would: a Line's typed Offsets as `offsets` (a field not typed `null`, a typed 0 kept as a driving 0), Axis and Length as `axis`, `sense` and `length`, Keep Axis as `axis` and `sense`, Keep Plane as `normal_axis` and `normal_sense`, a snap's source as `start_source`, `end_source` or `source`; what a curve's command does not take follows it in the same undo step, merged with `merge_undo` (`Add Line in 3DSketch1`): an attachment of a spline point or an arc's centre (`sketch3d.attach`), a relation of a new point with the sketch's own curve (`point_on`, `midpoint`), an offset typed for an arc's or a spline's point (`sketch3d.add_dimension` of type `offset` from the point before it). No command is only the tools'.

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

3D sketch geometry is copied with `sketch_fragment` and pasted into a 3D sketch with `sketch3d.paste`, which also takes a planar sketch's copy ([below](../topics/copy-and-paste-of-3d-sketch-geometry.md)); `sketch.paste` refuses a 3D sketch's copy. Pipe and Sweep take 3D sketch curves as paths ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#pipe-and-sweep-along-3d-sketch-curves)); a planar sketch turns into a 3D one in place with `sketch3d.convert` ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)).

### 3D relations and dimensions

`sketch3d.add_constraint` takes, besides the relations above:

| Relation | Fields | Rows and freedom |
|---|---|---|
| `parallel` | `a`, `b`: each a line (its direction from start to end) or an arc or circle (its normal) | parallel either way, with no intersection implied: two rows |
| `perpendicular` | `a`, `b` as `parallel` | at right angles, no intersection implied: one row |
| `symmetric` | `a`, `b` (points), `plane` | the points mirrored across the plane: their middle on it and the line between them along its normal (three rows) |
| `concentric` | `a`, `b` (arcs or circles), `normal` (default true) | one centre (three rows; none when they share the centre point) and, with `normal`, parallel planes (two rows); `"normal": false` keeps the centre only |
| `curvature` | `a`, `b` (a spline and a line, an arc or a spline), `at` (the point where the spline ends and they join), `sense` (as a tangency's) | curvature continuity (G2): the tangency's rows and equal curvature vectors across the tangent (two rows); the spline's end then is held as by a tangency (its tangent handle drags, a natural end's curvature rows go); a cubic through fit points takes the rest from its next fit points |
| `on_plane` | `points`, `plane` | each point on the plane (one row each; it slides on it) |

A relation's `plane` is `{"frame": "z"}` (the plane of the sketch's frame square to that axis, through its origin: `z` is the sketch plane, `x` its YZ plane and `y` its ZX plane), `{"construction": "F3"}` (a construction plane of the sketch's component before it), `{"face": {"body": "F2.b0", "face": "F2:top"}}` (a planar face of a body before the sketch, of another component through `occurrence` and `context` as the linked references' sources) or `{"sketch": "F4"}` (another sketch's plane: a planar sketch's, or a 3D sketch's XY plane). A plane outside the sketch is found before each solve where it is now, so the points follow a moved plane; one that is not found fails the sketch with a reference failure, its face painted; a later feature as the plane is refused as a link cycle. `sketch3d` lists the relation with its `plane`.

Dimensions: `angle`, `spline_length` (driving or driven) and `tangent_magnitude`, as `sketch3d.add_dimension` above. The solve measures a spline's length with the formula a driving one holds (Gauss-Legendre quadrature of `abs(C')` on its knot spans), so a driving length measures its value.

**Driven dimensions used by the sketch's own driving dimensions.** Every driven dimension has a read-only reference parameter (`reference` in the definition and the query, commented `3DSketch1 offset (driven)`), set from what it measures by each recompute; the features after the sketch use it as a planar sketch's. A driving dimension of the same sketch may use it in its expression (`d4 / 2`): the sketch is then solved in stages, first with those driving dimensions held as driven so the driven ones measure without them, then whole with the measured values, again until the driven values no longer move (a chain settles in as many solves as it is long). One that moves what it uses never settles and is refused as a circular dependency, naming the dimensions in the agents' detail.

Errors in words: `a parallel relation takes two lines, or a line and an arc or circle (its normal)`, `an angle between two directions must be greater than 0° and less than 180°; make them parallel instead`, `a tangent magnitude needs a spline end that is free or tangent: a natural end has its tangent already`, `the plane of a relation was not found`, `a driving dimension uses a driven dimension of the sketch that it moves itself (a circular dependency)`; ids only in the agents' detail. The refusals of Parallel, Perpendicular, Angle and the segment relations are one whole text per relation (`an angle needs two different curves`, `an equal relation takes a control polygon segment with a line or another segment`), never the relation's word put into a shared text, so each translates as a whole.

### Linked references of 3D sketches

A 3D sketch's points follow geometry from outside it through linked reference records, kept in its definition and found again before every solve: an **attachment** (`attach` relation) holds a point at a source point; a **reference curve** (`reference` curve) is a source curve that points lie on (`point_on`) or at the middle of (`midpoint`), one record per source and occurrence, reused by every point put on it.

**Sources.** Written `"origin"` (the frame's origin) or an object named by its keys:

- `{"body": "F2.b0", "vertex": "V{...}"}`: a point;
- `{"body": "F2.b0", "edge": "E{...}"}`: a curve; with `"at": "start"`, `"end"` or `"middle"` a point (the middle halfway along it by length, the midpoint the planar body-midpoint snap uses: it stays the middle when the edge changes);
- `{"sketch": "F3", "point": "p2"}`: a point of another sketch, planar or 3D;
- `{"sketch": "F3", "curve": "c4"}`: a curve of another sketch, planar or 3D; with `at` a point of it;
- `{"feature": "F5"}`: an Intersection Curve's curve; with `at` a point of it.

A source of the sketch's own component comes before the sketch in the timeline (a later one is refused; one that uses the sketch, directly or through other features, is refused as a link cycle: `F7 (F7) uses this 3D sketch: a reference to it would make a link cycle`). Geometry of another component is seen through its occurrence, as a planar projection's: in a command give `"occurrence": "O1/O3"` (and `"context"`, as `sketch.project` takes them) in the source, and the record keeps the `link` made from them (`{"source": "O1/O3", "target": ...}`, none for the sketch's own component); it follows that component's changes and the occurrences' placements. A vertex or an edge renamed by a sketch change is found again when that is unambiguous (a warning says so); an edge name that matches several edges is refused (name one with `#k`). A lost source (a deleted or suppressed feature, an entity gone from its sketch, a 3D sketch that does not solve) fails the sketch as a `reference` failure, keeping its definition: no point is silently detached and no last geometry is kept.

**Modes.** A record is included in true 3D (`include`, the default: a vertex keeps its elevation), or with `"projected": true` projected along the sketch's normal onto its plane (`project`, as a planar sketch's Project makes it; a curve seen end on, which projects to a point, is refused as a reference curve).

| Command | Fields | Result |
|---|---|---|
| `sketch3d.attach` | `point`, `source`, `projected` (default false) | a source point: an attachment; a source curve: a Point on Curve relation on its reference curve, made or reused (`reference`); `made` the relation. A point attached already is refused (Detach first) |
| `sketch3d.include` | `source` (a curve), `projected` | `made` the reference curve, `reused` (true when the sketch had it); undo step `Include in 3DSketch1` (`Project ...` when projected) |
| `sketch3d.replace_reference` | `item` (an attachment `k3` or a reference curve `c7`), `source` | `Replace Reference`: the record follows another source of the same kind (a point for an attachment, a curve the sketch has no record of yet for a reference curve); what uses it stays; refused with nothing changed when the new source is not eligible or the sketch does not solve with it |

`sketch3d.add_point`'s `source`, `sketch3d.add_line`'s and `sketch3d.add_arc`'s `start_source` and `end_source`, and an `attach` relation of `sketch3d.add_constraint` take every source: a curve source puts the point on the curve. `sketch3d.detach` removes a point's attachment or its relations with reference curves, and a record nothing uses any more goes with its last user (also when its last relation is removed or its last point deleted). The `sketch3d` query lists the records in `references`: [{`id` (`k3` or `c7`), `kind` (`point`, `curve`, or `face` for an On Face relation), `source`, `body`, `occurrence` (the link's source path), `mode` (`include` or `project`), `users` (the attached point, or the relations with the reference curve), `status` (`ok`, `failed` with its `message`, or `unknown` when the last evaluation stopped before it)}].

A 3D sketch's points and curves are sources too: of later 3D sketches, and of a later planar sketch's `sketch.project` (`{"sketch": "F3", "curve": "c4"}`, linked), which follows the 3D sketch's edits. An Intersection Curve takes a 3D sketch's curves too ("Every curve input" below).

### Points on faces of 3D sketches

A point of a 3D sketch (a line's or an arc's end, a spline's fit or control point, a free point) may lie on a face of a body: an **On Face** relation (`on_face`), the face's linked reference record, kept in the definition and found again before every solve like the other records. Its source is written `{"body": "F2.b0", "face": "F2:side(c1[c4,c2])"}` (no `at`; `link`, or `occurrence` and `context` in a command, for a face of another component, as for the other sources). The relation takes one degree of freedom: the point keeps two to slide on the face.

- A face whose surface is a plane, a cylinder, a cone, a sphere or a torus is solved in closed form, on its whole surface (the row is the signed distance to it).
- Any other face (a B-spline surface, a surface of revolution, an offset surface) is solved through the kernel's closest-point projection: the point is put on the plane that touches the face at its nearest point, and the solve is repeated from the projection of the solved point until the point lies on the face itself within 1e-6 mm (a point that does not reach it in 16 rounds fails the sketch as `not_converged`).

The relation counts in the solve's redundancy and conflicts as the others do: a point fixed on the face makes it `redundant` (kept, said), one fixed off it is a `conflict` refusing the edit. When the face moves (its feature's parameter, an earlier feature edited, the occurrence moved), the point follows on the next solve. A lost face (its body's feature deleted or suppressed, the face gone) fails the sketch as a `reference` failure naming the relation, its definition kept and nothing detached.

| Command | Fields | Result |
|---|---|---|
| `sketch3d.attach` | `point`, `source` a face | an On Face relation; `made` the relation. The same face twice is refused, `projected` is refused for a face; a point may lie on several faces (on two it slides along where they meet). A point attached to a source point is refused (Detach first) |
| `sketch3d.replace_reference` | `item` an On Face relation `k4`, `source` a face | the relation follows another face |

`sketch3d.add_point`'s `source`, `sketch3d.add_line`'s and `sketch3d.add_arc`'s `start_source` and `end_source`, and an `on_face` relation of `sketch3d.add_constraint` (`{"type": "on_face", "point": "p3", "source": {...}}`) put a point on a face. `sketch3d.detach` removes a point's On Face relations with its other links. The `sketch3d` query lists each On Face relation in `constraints` and in `references` with `kind` `face`, its `body`, `occurrence`, `users` (the point) and `status`.

### Pipe and Sweep along 3D sketch curves

A Pipe's or a Sweep's `path` (and a sweep's `guide_rail`, `guide_rail2` and auxiliary `frame` curve), a loft's `centerline`, `rails` and auxiliary `frame` curve, a path pattern's `path` and a construction plane's or point's `path` (`along_path`, `normal_at_point`) may be curves of a 3D sketch of the same component before it, named by the typed path form:

| JSON | Meaning |
|---|---|
| `{"spatial_sketch": "F3", "curves": ["c3", "c6", "c9"]}` | the curves, in any order, joined end to end |
| `{"spatial_sketch": "F3", "curves": ["c3"], "chain": true}` | also every curve joined to them end to end (construction curves only when listed) |
| `"reversed": true` (with either) | the path runs the other way |

**Pieces.** Lines, arcs, elliptical arcs and splines (control-point and fit-point ones) in any mix; a construction curve when it is listed. A curve without ends (a circle, an ellipse, a closed fit-point spline) is a closed path by itself, and so is a curve that starts and ends at one point; with other curves it is refused at the recompute (`c7 is a closed curve: it is a closed path by itself, not a piece of a longer one`). A reference curve is refused (`3DSketch1's c12 is a reference curve, geometry from outside the sketch: it is no path piece (draw a curve on it)`). Each piece is the curve's model curve in the component's coordinates (a line, an arc as a circular conic, an ellipse as a conic, a spline as a B-spline, a fit-point spline by its solved control net), mapped once from the sketch's frame and turned round where the path runs against it.

**Closed paths**. Curves that close a loop without branching are a closed path: from the first listed curve's start (its end when `reversed`) round to it again; one chained pick of any of its curves takes the whole loop. A Pipe and a Sweep along a closed path are closed (a Sweep's Distance 2 is none, as along a closed planar path).

**Joints and order.** Curves join where they share a point, or where their ends are points made coincident (a `coincident` relation; in a sketch converted from a planar one also an in-plane coincidence of two points, whose ends must still meet). Ends that only lie near each other do not join, and curves that cross do not meet there. The curves must make one chain, open or closed, without branches; the joints, not the positions, decide the order, so it stays the same whatever a recompute solves. Chain selection adds the curves joined to the listed ones the same way.

**Direction.** The path runs through the first listed curve along its own direction (a line from `start` to `end`, an arc counter-clockwise about its normal, a spline from its first point), against it with `"reversed": true`; first curve and direction are kept across edits and recomputes. Use the existing Pipe `corners` and Sweep orientation options: tangent joins (`tangent` relations) give a smooth path, a sharp corner a mitered or rounded one; no bend is added.

**Associativity and failures.** The path is found from the sketch's current solve on every recompute: a dimension, a parameter or a moved support moves the pipe or sweep. When the feature is added or edited the selection is checked (the sketch is a 3D sketch before the feature, of its component; every listed curve is a curve of it that can be a piece, listed once; `no curves selected`, `3DSketch1 has no curve c99`); a planar path form naming a 3D sketch, or the 3D form naming a planar one, is refused naming the right form. Whether the curves still make one chain is found by the recompute, so an edit of the sketch that breaks it is taken and fails the Pipe or Sweep with the reason (`the path branches at p2 (10, 0, 0): c3, c5 and c8 meet there`, `c9 does not join the others`); deleting a curve a path lists is refused (`Pipe1 would no longer work: ...`). A sketch that fails (a lost support or source, conflicting relations) fails the feature using it, and no last geometry is used. A failure of the pipe's or sweep's own geometry is the consumer's: the sketch stays solved and editable.

**Chains in the query.** The `sketch3d` query's `chains` lists what chain selection finds: [{`curves` (an open chain's in order from the free end of the end curve with the smaller id, a closed one's from its smallest curve, a branched one's in id order), `closed`, `branches` (the points where three or more meet, when any), `path` (the typed path that takes the chain whole, for an open or closed one without branches)}]; a curve without ends (a circle, an ellipse, a closed spline) is a closed chain of its own; construction curves and reference curves are in none.

**Routes in the query**. `{"query": "sketch3d", "uid": "F3", "path": {"curves": ["c6", "c3"], "chain": false, "reversed": false}}` adds `route` to the answer: how a Pipe would run along those curves of the sketch (`chain` and `reversed` as in the typed path, both optional), found from the sketch's joints as the recompute finds it: {`curves` (in order along the path), `forward` (for each, whether the path runs along its own direction), `start`, `end` (the points the path starts and ends at; null for a closed curve), `closed` (it ends where it starts)}, or {`error`, `message`, `places`} with the reason a Pipe along them would fail or be refused: `error` for agents with the ids and points (`the path branches at p2 (40.000000, 0.000000, 0.000000): c3, c5 and c8 meet there`, `c9 does not join the others: ...`, `c7 is a closed curve: ...`, `3DSketch1 has no curve c99`), `message` the same in plain words (`the path branches at a point: 3 curves meet there`) and `places` the points it is about, when it has them. The application lists a picked path's route with it while a path input is open (app/COMMANDS.md, "Pipe and Sweep along 3D sketches").

**Every curve input**. Besides the paths above:

- a path pattern's `path` and a construction plane's or point's `path` take the typed form, measured along the path's exact pieces as along an Intersection Curve (a fraction of the whole length, a length from the start with `physical`, the point nearest to a point); Pattern on Path along a 3D sketch's route moves the copies along it, and turns them with its tangent with `along_path`;
- an axis or a line reference (a construction axis through an edge, a plane at an angle to a line, a plane through two lines or a line and a point, a point where two lines or a line and a plane meet, a helix's or a revolve's or a circular pattern's axis) takes a 3D sketch's line, `{"sketch": "F3", "curve": "c4"}`, from its start to its end, and for an axis also its arc or circle, the line through its centre along its normal;
- a point reference (`{"sketch": "F3", "point": "p2"}`) takes a 3D sketch's point where it is now;
- an Intersection Curve's `first` or `second`, a boundary surface's curves and a surface loft's sections of curves take a 3D sketch's curves in the sketch-curves form (`{"sketch": "F3", "curves": [...], "chain": true}`): curves anywhere in space, as a set, chain selection by the sketch's joints; an Intersection Curve sweeps them along the normal of the 3D sketch's support plane, as its Project takes geometry onto it.

All of these follow the 3D sketch's edits and fail with it, as a Pipe does. What grows from curves in their sketch's plane (a rib's or web's curves, thin walls, the curves a surface extrusion, revolution or sweep sweeps) takes a 3D sketch's curves in its sketch plane in the planar form ("Curves of 3D sketches that grow walls and surfaces" below); a tool of sketch curves takes a planar sketch's alone. A path's planar form naming a 3D sketch says which form to use (`3DSketch1 (F3) is a 3D sketch: as a path its curves are {"spatial_sketch": "F3", "curves": [...]}`).

**The browser and the timeline.** The `timeline` query's `sketches` of a feature lists the 3D sketches it uses beside the planar ones: the browser lists a Pipe under its route's sketch, and editing the Pipe shows that sketch for the edit. A 3D sketch is not hidden when a feature uses it (planar sketches are): its route stays in view.

`rewrite_spatial_paths` does it for every path a feature holds (a Pipe's, a Sweep's, a loft's centre line, rails and auxiliary curve, a path pattern's, a construction plane's or point's) and refuses a surface sweep's curves, which grow from their sketch's plane.

### Fillet of 3D sketches

`sketch3d.fillet` rounds the corner between two lines of a 3D sketch that share an end with a tangent arc of a radius, the bend of a tube route:

| Command | Fields | Result |
|---|---|---|
| `sketch3d.fillet` | `sketch`; `a`, `b` (two lines that share an end: their corner) and/or `points` (corners: points where exactly two ordinary lines end; construction lines are rounded by naming them); `radius` (value: a number, a parameter's name or an expression) | one undo step `Fillet in 3DSketch1` for all the corners; `made` the arcs, `fillets` [{`corner`, `lines` [first, second], `arc`, `center`, `tangent_points` [on the first line, on the second], `corner_lines` (the two construction lines to the corner), `full_lines` (construction lines that took the lines' segment relations)}], `dimension` (the radius dimension), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status` |

**What a corner becomes.** Both lines are trimmed back to the tangent points: they keep their ids, their direction (start and end stay in their order) and their other relations (an alignment, a tangency at the far end). A tangent arc of the radius in the lines' plane joins them, counter-clockwise about its normal from the tangent point on the first line to the one on the second, with two `tangent` relations (the first line and the arc, the arc and the second line) and a driving `radius` dimension. The corner point stays where the lines' extensions meet, with its own relations and dimensions (a Fix, an attachment, offsets typed for it): two construction lines run from the tangent points to it, the first `tangent` to the first line (in line with it) and both `equal`, which together hold it there with nothing redundant. What took a line as a segment to the corner, its `length` dimension, an `equal` of lines, a `point_on` or a `midpoint` relation, moves to a construction line between the line's other end and the corner, so that a typed length keeps measuring to the corner. In-plane relations of a converted sketch stay on the trimmed line. Construction lines make a construction arc.

**Several corners.** Corners are rounded in the order given, `a` and `b` first: the first arc gets the radius dimension, the others are `equal` to it, so one value sets them all. A corner given by its point takes the two ordinary lines that end there when its turn comes, so both ends of a line can be rounded in one command (the second fillet trims what the first left of it).

**Refusals** (the edit then changes nothing: definition, parameters, ids, history): a line named twice, a curve that is no line; lines that do not share an end (`c3 and c7 do not share an end: a fillet rounds the corner where two lines meet`); lines collinear at their corner, straight on or folded back (`c7 and c9 are collinear at p6: there is no corner to round`); a radius whose tangent point would not lie inside either line (`a radius of 35 mm does not fit c5: the arc would touch it 35 mm from the corner p2, and it is 30 mm long`), or that is not above 1e-6 mm; a point where not exactly two ordinary lines end (`p1 is no corner of two lines: ...`, or `p2 is an end of the lines c3, c5, c7: name the two lines to round`); neither `a` and `b` nor `points`, and `a` without `b`.

**Editing it later.** The radius is a dimension like any other: `sketch3d.set_dimension` (or a parameter bound to it) moves the tangent points and the centre, the corner stays. Undo restores the corner whole: the lines end at it again with their own lengths.

**Paths through a fillet.** A Pipe's or a Sweep's path along curves of the 3D sketch ([above](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#pipe-and-sweep-along-3d-sketch-curves)) runs through the arc: a chain selection finds it by itself (the corner's construction lines are in no chain), and a path that lists both lines of a corner takes the arc into its `curves` in the fillet's undo step, so that the pipe still runs through the corner, now bent.

The application's Fillet in a 3D sketch (app/COMMANDS.md "3D sketch Fillet") sends one `sketch3d.fillet` with `points` or `a` and `b` per corner picked.

### Plane-bound shapes of 3D sketches

The SKETCH tab's circle, ellipse, rectangle, polygon and text tools draw in a 3D sketch on a frame plane, `plane` `xy`, `yz` or `zx` (the plane square to Z, X or Y), through the first point given; new points of the shape are put in that plane. Each command is one undo step with all it makes, or refused with nothing changed:

| Command | Fields | Result |
|---|---|---|
| `sketch3d.add_ellipse` | `center`, `major` (point inputs: the end of the major axis, a new one put in the plane through the centre), `minor_radius` (mm, where the solve starts), `plane`, `major_value`, `minor_value` (driving major and minor radius dimensions), `construction` | `made` the ellipse |
| `sketch3d.add_rectangle` | `mode`: `two_point` (`a`, `b`: opposite corners), `center` (`center`, `corner`) or `three_point` (`a`, `b`: the first side, `c` [x, y, z]: a place of the opposite side); `plane`; `width`, `height` (driving lengths of the first and second side); `construction` | `made` the four lines counter-clockwise about the plane's axis from the lower left corner (in the plane's own first and second axis), `corners` the four points, `center` (a centre rectangle's), `construction` (its diagonal), `relations` |
| `sketch3d.add_polygon` | `center`, `vertex` (the first corner of an inscribed polygon, an existing point too; the middle of the first side of a circumscribed one, a place), `sides` (3 to 256), `inscribed` (default true), `plane`, `radius` (driving radius of its circle), `construction` | `made` its sides, `corners`, `center`, `construction` (its circles), `relations` |
| `sketch3d.add_text` | `text`, `at` [x, y, z] (the anchor), `plane`, `height`; `frame` [x, y, z] (the frame's opposite corner: a text in a frame), `angle`, `font`, `bold`, `italic`, `align`, `valign` | `made` [`t5`], `texts` |

`sketch3d.add_circle` with `plane` (and `through`) is the circles' command.

What they store, as the planar tools make them, in the shape's plane:

- A rectangle or a polygon is lines through points with the planar relations as **in-plane** relations of its plane (`in_plane` with `normal`: `x`, `y` or `z`, the axis square to the plane; a converted sketch's are `z` and leave it out): a 2-point or centre rectangle's sides `horizontal` (along the plane's first axis: X of XY, Y of YZ, Z of ZX) and `vertical` (along its second: Y, Z, X), a 3-point one's `perpendicular`, a centre rectangle's construction diagonal with the centre at its `midpoint`; an inscribed polygon's corners `coincident` with its construction circle (bound to the plane) and its sides `equal`, a circumscribed one's sides `tangent` to the inner circle and its corners on the outer one. One `plane_bound` relation (`points`, `normal`) keeps the shape's points in one plane square to that axis: their coordinates along it stay equal, wherever the plane is. So a shape has the planar shape's freedoms and one more, its plane's place; nothing is redundant.
- A circle on a plane is bound to it (`plane` {`axis`, `sense`}). An ellipse (or an elliptical arc) is plane-bound with `normal` (`z` when left out): its major point and an arc's ends stay in the plane through its centre, and its **minor radius is solved**: `minor_radius` is where the last solve left it, a `point_on` relation holds a point on the ellipse, and the dimensions `major_radius` and `minor_radius` (`{"type": "minor_radius", "curve": "c5"}`) drive it. The `sketch3d` query's `geometry` of an ellipse is `major`, `minor` and `normal`.
- A text is the planar text in its plane at `z` along its `normal`, its `at` and frame in that plane's coordinates; a framed text's frame is a construction rectangle of the plane whose corner, x corner and y corner it follows. The query lists each text with `id`, `plane` (`XY`, `YZ`, `ZX`) and its `outline` (polylines of local points, laid out with the kernel's fonts), or `outline_error`. `sketch3d.remove` deletes a text by its id (`t5`); its frame stays.

Deleting a shape's line leaves its corners while other lines use them; a point only a `plane_bound` relation lists goes with the last curve that used it, and the relation goes when fewer than two points are left.

### Shapes and lines on a rotated plane of 3D sketches

The drawing tools' placement plane rotates freely (app/COMMANDS.md "3D sketch drawing tools"); what they draw on it is stored with the rotated plane's **frame** `{"x": [x, y, z], "normal": [x, y, z]}` (local directions: `x` in the plane, `normal` across it, `y = normal × x`; made unit and square, `x` taken across the normal; refused when they have no length or `x` lies along the normal). The frame gives the plane's directions only: the shape's own points place it, and the sketch's frame never changes.

- `sketch3d.add_circle`, `add_ellipse`, `add_rectangle`, `add_polygon` and `add_text` take the frame as their `plane` in place of `xy`, `yz` or `zx`. The shapes are what the frame planes' are (above) with the frame's x and y as the plane's first and second axis: a rectangle's sides `horizontal` along x and `vertical` along y, its points kept in one plane square to the normal. A circle's normal is free, held along the frame's normal by a `normal_along` relation; an ellipse stores `frame` beside `normal`; a text stores `frame`, its `at`, angle and frame in the frame's x and y and `z` along its normal (the query's `plane` says `rotated`).
- `sketch3d.add_line` takes `frame`: its `axis` (with `sense`, Keep Axis and Axis and Length) and `offsets` are then along the frame's x, y and normal, stored as an `align_along` relation and `offset_along` dimensions.

| Relation or dimension | Fields | Rows |
|---|---|---|
| `in_frame` | `relation` (a planar relation, as `in_plane`'s), `frame` | the planar relation on the points' coordinates along the frame's x and y (the solver's rotated planes) |
| `frame_bound` | `points`, `frame` | their coordinates along the frame's normal equal the first's (one each but the first) |
| `align_along` | `line`, `direction` (unit), `sense` | the line along the direction, anywhere (2), its sense validated as `align`'s |
| `normal_along` | `curve` (an arc or circle with a free normal), `direction` (unit) | its normal along the direction, either way (2) |
| `offset_along` (dimension) | `a`, `b`, `direction` (unit) | `(b - a).direction - value` (1), signed |

`in_frame` relations come with the shapes only (`sketch3d.add_constraint` refuses them, as `in_plane`); the others can be added to any sketch. A sketch with them turns back into 2D only where its geometry lies in the sketch plane: they go with it as another frame plane's do, a tilted ellipse, a text on a rotated plane and a circle's normal held across the sketch's normal are named.

### Turning a planar sketch into a 3D sketch

`{"cmd": "sketch3d.convert", "sketch": "F3"}` turns the planar sketch F3 into a 3D sketch in place, as one undo step (`Convert Sketch1 to 3D Sketch`). Undo takes it back, and `sketch3d.convert_to_2d` turns a 3D sketch that all lies in its sketch plane back into a planar one ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-3d-sketch-back-into-2d)); a 3D sketch is refused here (`is a 3D sketch already`).

| Command | Fields | Result |
|---|---|---|
| `sketch3d.convert` | `sketch` (a planar sketch) | the same feature as a 3D sketch with its ids kept: `kept`, `in_plane`, `coincident`, `fixes`, `on_sketch_plane`, `attachments`, `references`, `dropped`, `rewritten`, `midpoints` (when a dimension measured from a midpoint) and `status` (below); refused as a whole, naming the features in the way |

**What is kept.** The feature (its uid, name, place in the timeline, visibility), its support and its own frame (`frame`, the planar sketch's; its normal is the 3D sketch's local +Z), and every point, curve, text, constraint and dimension id, construction flag, driving dimension's parameter (name and expression), driven dimension and text. Points start where the planar sketch last solved them, at `z = 0`.

| Planar | 3D sketch |
|---|---|
| point `(x, y)` | point `(x, y, 0)` |
| line | line; a centre line becomes a construction line |
| arc, circle | arc or circle whose normal is bound to +Z (`plane`; `sketch3d.release_plane` frees it) |
| ellipse, elliptical arc, text | plane-bound ellipse, elliptical arc, text |
| spline (control-point or fit-point, open or closed) | spline of the same kind, degree, weights and knots |
| coincidence of two points | 3D coincidence (`coincident`) |
| a fixed point or curve | in-plane fix (`in_plane_fixed`: its x and y) |
| every other constraint and dimension | in-plane relation or dimension (`in_plane`), evaluated on the x and y of its points, with its id, value, expression and driving state |
| a dimension from a line's or arc's midpoint (`c4:mid`) | the same in-plane dimension from a point held at that midpoint by a `midpoint` relation (`midpoints`) |

One `on_sketch_plane` relation keeps the geometry in the sketch plane: it lists the lowest id of each group of points whose elevations are tied (by coincidences and plane-bound curves), so a fully constrained planar sketch stays fully constrained (`dof` 0) and nothing becomes redundant. A group that something else holds (an attached point, a point on a projected curve) is not listed. `sketch3d.release_from_plane` frees a point's group (DOF +1 per group: its elevation); relations and dimensions added after the conversion are 3D ones (an in-plane length stays in plane until it is removed and dimensioned again).

**Linked projections** keep following their sources (mode Project): a projected point of a vertex or another sketch's point is attached to it (`attach` with `projected`); a projected line stays a construction line whose ends are attached to the source curve's start and end (matched by where they are); any other projected curve becomes a reference curve of its source (`reference` with `projected`), with its ends attached where something uses them, a point on it (a planar coincidence with the curve) a `point_on` of the reference curve and a midpoint of it a `midpoint`. Unlinked projected geometry stays fixed (in-plane fixes), as construction geometry.

**Consumers.** In the same step, later features' planar paths along the sketch's curves (a Pipe's or Sweep's path, guide rails, an auxiliary curve) are rewritten to the typed path with the same curves and direction ([above](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#pipe-and-sweep-along-3d-sketch-curves)), and later sketches' linked projections of its points and curves keep following.

**Profiles**: the features that use the sketch's profile regions (Extrude, Revolve, a Sweep's or Loft's profile, every other region user) keep them: the 3D sketch's closed loops in its sketch plane bound the same regions under the same keys ([below](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#profile-regions-of-3d-sketches)).

**Kept in the plane**: what 3D sketches have no own form for is kept in the 3D sketch's planar records (`planar` in the definition and the `sketch3d` query; `planar` in the result names them) and acts in the sketch plane as it acted in the planar sketch: patterns and offsets (their copies and results bound in the plane; the curves of derived offsets, of ellipses and splines, computed there after every solve), the placement on the plane (an offset, a move, a rotation), a plane of another component (found through its link), texts that follow text parameters, inactive constraints and dimensions (kept in plane, holding nothing), and every linked projection a reference record cannot stand for (a face's edges, section curves, a chain of edges, a source as an earlier feature left it, several curves of one source, a projected curve other than a line whose centre is used or that a relation other than a point on it names): its entities stay geometry held in the plane by in-plane fixes, moved to their sources at every evaluation. The planar flags (projected entities, centre lines, the sketch's axes, where the dimensions' values are shown) are kept too, so the sketch turns back into the same planar sketch.

**Refused**, nothing converted, naming why or the features in the way: a later feature that takes the sketch in a form only a planar sketch has (every path, closed ones too, is rewritten; the curves a rib, a web, thin walls or a surface sweep grow from keep their form, which the 3D sketch's curves in its sketch plane have too), a feature or a parameter that uses a driven dimension's reference parameter (a 3D sketch's driven dimensions have none) and a change that would make an evaluated feature fail.

**Result.** `uid`, `name`, `type` (`spatial_sketch`), `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`} (the planar ids kept), `in_plane` (the constraints and dimensions kept in plane), `coincident` (kept as 3D coincidences), `fixes` (the new in-plane fixes), `on_sketch_plane` {`relation`, `points`}, `attachments` (made for linked projections), `references` (projected curves made reference curves), `dropped` (points of those curves that nothing else used), `rewritten` [{`uid`, `name`}] and `status` (as an edit's). The `sketch3d` query then flags in-plane relations and dimensions (`in_plane`), plane-bound curves (`plane_bound`) and the points kept on the sketch plane (`on_sketch_plane`).

```json
{"cmd": "sketch3d.convert", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "spatial_sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "in_plane": ["k1", "k2", "k3", "k4", "k5", "k6"], "coincident": [], "fixes": ["k7"], "on_sketch_plane": {"relation": "k8", "points": ["p5", "p6", "p7", "p8"]}, "attachments": [], "references": [], "dropped": [], "rewritten": [], "status": {"dof": 0, "fully_constrained": true, ...}}`

The app's Sketch Palette has a `3D Sketch` box for the open sketch, and the Browser's and timeline's menus of a planar sketch `Convert to 3D Sketch`; an agent's `sketch3d.convert` of the sketch it has open switches the editor the same way.

### Profile regions of 3D sketches

A solved 3D sketch's closed loops in its sketch plane (`|z|` at most 1e-6 mm: its On Sketch Plane geometry and any loop drawn there) bound profile regions as a planar sketch's curves do, with the supporting face's edges, its texts and derived offsets, and under the keys a planar sketch's same curves have (`r{c1[c4,c2],...}`). Loops out of the plane bound none (a loop in one other plane is taken as a profile of curves, commands.md "A 3D sketch's loop in a plane of its own"). Extrude, Revolve, Sweep and Loft profiles and every other profile user take them as `{"sketch": "F3", "region": "r{...}"}`; the `profiles` query lists them, and the `sketch3d` query's `regions` names them.

### Turning a 3D sketch back into 2D

`{"cmd": "sketch3d.convert_to_2d", "sketch": "F3"}` turns the 3D sketch F3, whose geometry all lies in its sketch plane, into a planar sketch in place, as one undo step (`Convert 3DSketch1 to 2D Sketch`). The `sketch3d` query's `flat` says whether it can (`off_plane` names what lies out of the plane, with the ids; `off_plane_messages` says the same in plain words).

| Command | Fields | Result |
|---|---|---|
| `sketch3d.convert_to_2d` | `sketch` (a 3D sketch) | the same feature as a planar sketch with its ids kept: `kept` {`points`, `curves`, `texts`, `constraints`, `dimensions`}, `dropped`, `projected`, `notes`, `rewritten` [{`uid`, `name`}] and `dof`; refused naming what lies out of the plane or the features in the way |

**What it becomes.** Every point, curve, text, relation and dimension id; in-plane relations and dimensions back as the planar ones they were, active or not, with their values' places; the planar records back in place (patterns, offsets, placement, plane link, text parameters, linked projections). 3D relations as their planar equivalents: a coincidence as a coincidence, an alignment along X or Y as horizontal or vertical, a point on a curve as a coincidence with it, midpoint, tangency, equal; a fix and an in-plane fix as a fixed entity; a true length as a length, an offset along X or Y as a signed horizontal or vertical distance, radius, diameter and arc length as theirs. An arc about -Z runs counter-clockwise with its ends swapped. What the plane holds by itself is left out (`dropped`): On Sketch Plane, a normal along Z, an offset along Z, a spline's driven length, a point on a planar face in the sketch plane. Attachments become linked projections with the point on them (a vertex or another sketch's point as a projected point, a curve's start, end or middle as the projected curve with the point on its end or middle; the origin as a fixed point), and reference curves linked projections of their sources keeping their ids (`projected`). A fit-point spline's free end becomes a natural one (`notes`).

**Consumers.** In the same step, later features' paths along the sketch's curves (a Pipe's and a Sweep's path, rails and auxiliary curve, a Loft's centre line and rails, a path pattern's, a construction plane's or point's along a path) are rewritten to the planar form with the same curves, and each keeps its direction: where the planar chain of its curves would run the other way (a path against its first curve, an arc about -Z that runs counter-clockwise in 2D with its ends swapped), the planar path gets `"reversed": true` (see Paths); the profile users keep their regions.

**Refused**, nothing changed: geometry out of the sketch plane, named (`p3 is 7 mm off the sketch plane`, a curve whose normal is not the plane's, a line kept along Z), a point on a face that is not a plane in the sketch plane (Detach it first), a later feature in the way, a change that would make an evaluated feature fail.

```json
{"cmd": "sketch3d.convert_to_2d", "sketch": "F1"}
```

→ `{"uid": "F1", "name": "Sketch1", "type": "sketch", "kept": {"points": ["p5", "p6", "p7", "p8"], "curves": ["c1", "c2", "c3", "c4"], "texts": [], "constraints": ["k1", "k2", "k3", "k4"], "dimensions": ["k5", "k6"]}, "dropped": ["k7", "k8"], "projected": [], "notes": [], "rewritten": [], "dof": 0}`

The app's 3D Sketch Palette has the `3D Sketch` box checked: unchecking it turns the open sketch back into 2D, and the Browser's and timeline's menus of a 3D sketch have `Convert to 2D Sketch`.

### Curves of 3D sketches that grow walls and surfaces

What grows from curves in their sketch's plane takes a 3D sketch's curves in its sketch plane, in the planar form, as its profiles are taken ("Profile regions of 3D sketches" above): a rib's or web's `curves`, thin walls along curves (`thin.curves` of an extrusion), and the `curves` a surface extrusion, revolution or sweep sweeps:

```json
{"cmd": "add_feature", "def": {"type": "rib",
  "curves": {"sketch": "F1", "curves": ["c3", "c5"]}, "thickness": 2,
  "extent": {"type": "depth", "depth": 10}}}
```

The curves are those of the sketch plane's planar form (`|z|` at most 1e-6 mm), with the ids the 3D sketch has; the feature grows in and along the sketch plane as from a 2D sketch on the same plane (the rib's thickness across it, a web's and a surface extrusion's along its normal), and follows the 3D sketch's edits. Chain selection (`"chain": true`) adds the curves joined end to end to the picked ones in the sketch plane (construction curves left out), as in a 2D sketch. The `sketch3d` query's `plane_curves` lists the curves that lie in the sketch plane now.

**Refused.** Before the evaluation, as a path's selection is: an id the sketch does not have, one listed twice, a reference curve (draw a curve on it). At the evaluation, a curve out of the sketch plane fails the feature, naming the sketch and the curves (`3DSketch1's c7 does not lie in its sketch plane: walls and surfaces grow from a 3D sketch's curves in its sketch plane`); no other plane is taken in its stead. A planar sketch whose curves a rib, a web, thin walls or a surface sweep use turns into a 3D sketch and back with them (`sketch3d.convert`, `sketch3d.convert_to_2d`).

The app's Rib, Web, Extrude (Thin Extrude) and Surface Extrude, Surface Revolve and Surface Sweep panels take a 3D sketch's curves in its sketch plane and refuse a click on one out of it, saying why; Surface Sweep's Path takes a 3D sketch's curves as a Pipe's does.
