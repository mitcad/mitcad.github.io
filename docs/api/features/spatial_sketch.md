# `spatial_sketch`

A 3D sketch holds points with three coordinates and lines, arcs, circles, splines, ellipses and texts through them, in a frame that follows its support.

A feature definition of type `spatial_sketch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › spatial_sketch](../topics/feature-definitions.md#spatial_sketch).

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

A 3D sketch holds points with three coordinates and lines, arcs, circles, splines, ellipses and texts through them, in a frame that follows its support. Its own commands (`sketch3d.*`) and query (`sketch3d`) edit and read it: the planar `sketch.*` commands and the `sketch` query refuse a 3D sketch (`3DSketch1 (F2) is a 3D sketch: the sketch3d.* commands edit it`), and the `sketch3d` commands and query refuse a planar one.

The definition (`add_feature`, `edit_feature`, the design file) is written flat, ids with each item; the stored positions, normals and radii are where the last solve left them and where the next one starts:

```json
{"type": "spatial_sketch", "support": "xy",
 "points": [{"id": "p1", "at": [0, 0, 0]}, {"id": "p2", "at": [40, 0, 0]}],
 "curves": [{"id": "c3", "type": "line", "start": "p1", "end": "p2"}],
 "constraints": [{"id": "k1", "type": "attach", "point": "p1", "source": "origin"},
                 {"id": "k2", "type": "align", "line": "c3", "axis": "x", "sense": "positive"}],
 "dimensions": [{"id": "k3", "type": "length", "line": "c3", "value": "d1"}]}
```

#### Support, frame and values of a 3D sketch

- `support`: `xy` (default), `xz`, `yz`, a construction plane (`"F5"`) or a planar face `{"face", "body"}` of the active component. The edit that places the sketch on a face (`sketch3d.create` with a face `support`, an edit of its definition whose `support` is another face, a 3D sketch added or pasted on a face) stores the face's frame in the support, `"support": {"face": …, "body": …, "placed": {…}}`, in the same undo step, and later evaluations carry it onto the face as a planar face sketch's plane is carried ([A face sketch keeps its place when the face tilts](../topics/identities-and-names.md#a-face-sketch-keeps-its-place-when-the-face-tilts)), so its points and curves stay on the same side of a face whose tilt changes side. The frame stored is the support's, before the 3D sketch's own frame and its placement on the support, which apply on the carried frame. A support without `placed` keeps the default rule, opened or edited, so nothing moves in it. Reorient Design turns the placed frame as a planar sketch's. A planar face sketch converted to 3D keeps its plane as the support, with its placed frame or without one, and converted back keeps it the same way.
- `frame` (optional): the sketch's own frame on its support, as a planar sketch's (a converted sketch keeps the planar sketch's; its normal is the 3D sketch's local +Z).
- Points are local coordinates `[x, y, z]` in millimetres: `x` and `y` along the support's axes, `z` along its normal. Lengths, radii and arc lengths are millimetres; values follow [Values](../topics/values.md) (a number, a parameter's name or an expression). The `sketch3d` query gives each point also as `position` in the component's coordinates and the frame as `origin`, `x_axis`, `y_axis` and `normal`.
- Ids: points, curves and texts share one numbering (`p1`, `c3`, `t5`), relations, dimensions and patterns another (`k2`), as in a planar sketch.

#### Curves, relations and dimensions of a 3D sketch

- Curves: `line` (`start`, `end`), `arc` (`center`, `start`, `end`, `normal`, `plane` {`axis`, `sense`} for a plane-bound one), `circle` (`center`, `radius`, `normal`, `plane`), `spline` (`degree`, `control`, `weights`, `knots`), `fitted_spline` (`points`, `closed`, `ends`, `tangents`: the end tangents C'(t) [start, end] the last solve left at a free or tangent end, null at another; the next solve starts from them, so a dragged handle stays), `ellipse` and `elliptical_arc` (plane-bound, [Shapes on a frame plane](../topics/3d-sketch-commands.md#shapes-on-a-frame-plane); `frame` in place of `normal` on a rotated plane) and `reference` (a [reference curve](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)); each with `construction` when it is one.
- Relations as [`sketch3d.add_constraint`](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches) takes them, with `id` (and a Fix's `at`, a tangency's `sense`); the shapes' `in_plane`, `in_frame`, `plane_bound` and `frame_bound` relations; a converted sketch's `in_plane` and `in_plane_fixed`.
- Dimensions as `sketch3d.add_dimension` takes them, with `id` and, when driving, `value` (the parameter's name); a driven one with `reference` (its reference parameter's name).
- `patterns`: the sketch's [mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch) (`{"id": "k9", "type": "rectangular_pattern", "directions": [...], "originals": ["c1"], "copies": [...]}`), left out when there are none.
- `texts`: the sketch's texts ([Shapes on a frame plane](../topics/3d-sketch-commands.md#shapes-on-a-frame-plane)).
- `planar`: what a sketch converted from a planar one keeps in the plane ([Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch)).

#### Parameters, history and files of a 3D sketch

A driving dimension's own parameter belongs to the sketch: it goes with the dimension (or when the dimension becomes driven) and with the sketch; a named parameter it is bound to stays. Changing a parameter solves the sketch again from its stored positions; an upstream change that breaks it (a lost source vertex, a moved support that a dimension disagrees with) fails the feature and keeps its definition, and the query gives the failure without geometry. A fit-point spline's hidden control points are fitted to its fit points before each solve, so a solve moves no fit point that it need not move. Undo and redo restore the definition, the parameters and the ids; a drag's preview and a refused edit leave no step.

The design file keeps the definition as above, under the feature type `spatial_sketch`: a reader without the type refuses the design (`features[1] (3DSketch1): unknown variant spatial_sketch`) rather than dropping the sketch. The results of a 3D sketch are not kept in the result store: opening a design solves it again from its definition. No tool's state (a drawing plane, a pending point, a drag) is stored.

#### A 3D sketch in the timeline and the browser

A 3D sketch is a sketch there: the `timeline` query gives its `dof` (when it solved) and its light bulb (`visible`, `visible_set`), which `set_feature_visible` sets as a planar sketch's (`Hide 3DSketch1`, one undo step); it is shown unless hidden. The `timeline` query's `sketches` of a feature lists the 3D sketches it uses beside the planar ones: the browser lists a Pipe under its route's sketch, and editing the Pipe shows that sketch for the edit. A 3D sketch is not hidden when a feature uses it (planar sketches are): its route stays in view.

#### Profile regions of a 3D sketch

A solved 3D sketch's closed loops in its sketch plane (`|z|` at most 1e-6 mm: its On Sketch Plane geometry and any loop drawn there) bound profile regions as a planar sketch's curves do, with the supporting face's edges, its texts and derived offsets, and under the keys a planar sketch's same curves have (`r{c1[c4,c2],...}`). Extrude, Revolve, Sweep and Loft profiles and every other profile user take them as `{"sketch": "F3", "region": "r{...}"}`; the `profiles` query lists them, and the `sketch3d` query's `regions` names them. Loops out of the plane bound none of these regions; a loop in one other plane is taken as a profile of curves (next), and the `spatial_profiles` query lists those ([Profiles out of the sketch plane](../topics/profiles-out-of-the-sketch-plane.md)).

#### A 3D sketch's loop in a plane of its own

A profile of curves (`profile_curves`) whose first entry is a 3D sketch may lie in one plane other than the sketch plane: a closed loop of lines rising out of the plane, such as the side of a pyramid (a base line, two lines up to the apex and a line between them). Its areas then lie in that plane: its normal is the one nearer the sketch's normal (where it is square to the sketch's normal, the one nearer the sketch's x axis, then its y axis), its x axis the sketch's x axis put into the plane (its y axis where the x axis is square to the plane), its origin the sketch origin's foot on the plane. Extrude goes along that normal (`flip` the other way), Revolve and Sweep take the areas in that plane. The side faces keep their curves' names (`F4:side(c6[c5,c7])`), so a later edit of the sketch that keeps the loop keeps them. Curves that lie in no one plane are refused (`the profile's curves do not lie in one plane`). Where the lines up to the apex are cut by the line between them, `portions` choose the part below the cut, as for any cut curve.

An imported design's sketch whose own lines leave its plane comes in as such a 3D sketch, and an extrusion of a loop of them as such a profile of curves ("Sketches whose own lines leave their plane").

#### Curves of a 3D sketch that grow walls and surfaces

What grows from curves in their sketch's plane takes a 3D sketch's curves in its sketch plane, in the planar form, as its profiles are taken: a rib's or web's `curves`, thin walls along curves (`thin.curves` of an extrusion), and the `curves` a surface extrusion, revolution or sweep sweeps:

```json
{"cmd": "add_feature", "def": {"type": "rib",
  "curves": {"sketch": "F1", "curves": ["c3", "c5"]}, "thickness": 2,
  "extent": {"type": "depth", "depth": 10}}}
```

The curves are those of the sketch plane's planar form (`|z|` at most 1e-6 mm), with the ids the 3D sketch has; the feature grows in and along the sketch plane as from a 2D sketch on the same plane (the rib's thickness across it, a web's and a surface extrusion's along its normal), and follows the 3D sketch's edits. Chain selection (`"chain": true`) adds the curves joined end to end to the picked ones in the sketch plane (construction curves left out), as in a 2D sketch. The `sketch3d` query's `plane_curves` lists the curves that lie in the sketch plane now.

- **Refused** before the evaluation, as a path's selection is: an id the sketch does not have, one listed twice, a reference curve (draw a curve on it). At the evaluation, a curve out of the sketch plane fails the feature, naming the sketch and the curves (`3DSketch1's c7 does not lie in its sketch plane: walls and surfaces grow from a 3D sketch's curves in its sketch plane`); no other plane is taken in its stead.
- A planar sketch whose curves a rib, a web, thin walls or a surface sweep use turns into a 3D sketch and back with them (`sketch3d.convert`, `sketch3d.convert_to_2d`).
- The app's Rib, Web, Extrude (Thin Extrude) and Surface Extrude, Surface Revolve and Surface Sweep panels take a 3D sketch's curves in its sketch plane and refuse a click on one out of it, saying why; Surface Sweep's Path takes a 3D sketch's curves as a Pipe's does.

#### 3D sketch curves as paths

A Pipe's or a Sweep's `path` (and a sweep's `guide_rail`, `guide_rail2` and auxiliary `frame` curve), a loft's `centerline`, `rails` and auxiliary `frame` curve, a path pattern's `path` and a construction plane's or point's `path` (`along_path`, `normal_at_point`) may be curves of a 3D sketch of the same component before it, named by the typed path form ([Paths](../topics/references-to-geometry.md#paths)):

| JSON | Meaning |
|---|---|
| `{"spatial_sketch": "F3", "curves": ["c3", "c6", "c9"]}` | the curves, in any order, joined end to end |
| `{"spatial_sketch": "F3", "curves": ["c3"], "chain": true}` | also every curve joined to them end to end (construction curves only when listed) |
| `"reversed": true` (with either) | the path runs the other way |

- **Pieces.** Lines, arcs, elliptical arcs and splines (control-point and fit-point ones) in any mix; a construction curve when it is listed. A curve without ends (a circle, an ellipse, a closed fit-point spline) is a closed path by itself, and so is a curve that starts and ends at one point; with other curves it is refused at the recompute (`c7 is a closed curve: it is a closed path by itself, not a piece of a longer one`). A reference curve is refused (`3DSketch1's c12 is a reference curve, geometry from outside the sketch: it is no path piece (draw a curve on it)`). Each piece is the curve's model curve in the component's coordinates (a line, an arc as a circular conic, an ellipse as a conic, a spline as a B-spline, a fit-point spline by its solved control net), mapped once from the sketch's frame and turned round where the path runs against it.
- **Closed paths.** Curves that close a loop without branching are a closed path: from the first listed curve's start (its end when `reversed`) round to it again; one chained pick of any of its curves takes the whole loop. A Pipe and a Sweep along a closed path are closed (a Sweep's Distance 2 is none, as along a closed planar path).
- **Joints and order.** Curves join where they share a point, or where their ends are points made coincident (a `coincident` relation; in a sketch converted from a planar one also an in-plane coincidence of two points, whose ends must still meet). Ends that only lie near each other do not join, and curves that cross do not meet there. The curves must make one chain, open or closed, without branches; the joints, not the positions, decide the order, so it stays the same whatever a recompute solves. Chain selection adds the curves joined to the listed ones the same way. The check that the joined curves still meet uses the paths' join tolerance ([Path features far from the origin](../topics/curve-features.md#path-features-far-from-the-origin)).
- **Direction.** The path runs through the first listed curve along its own direction (a line from `start` to `end`, an arc counter-clockwise about its normal, a spline from its first point), against it with `"reversed": true`; first curve and direction are kept across edits and recomputes. Use the existing Pipe `corners` and Sweep orientation options: tangent joins (`tangent` relations) give a smooth path, a sharp corner a mitered or rounded one; no bend is added. A path that runs through a [fillet](../topics/3d-sketch-commands.md#fillet-of-3d-sketches) takes its arc.
- **Associativity and failures.** The path is found from the sketch's current solve on every recompute: a dimension, a parameter or a moved support moves the pipe or sweep. When the feature is added or edited the selection is checked (the sketch is a 3D sketch before the feature, of its component; every listed curve is a curve of it that can be a piece, listed once; `no curves selected`, `3DSketch1 has no curve c99`); a planar path form naming a 3D sketch, or the 3D form naming a planar one, is refused naming the right form (`3DSketch1 (F3) is a 3D sketch: as a path its curves are {"spatial_sketch": "F3", "curves": [...]}`). Whether the curves still make one chain is found by the recompute, so an edit of the sketch that breaks it is taken and fails the Pipe or Sweep with the reason (`the path branches at p2 (10, 0, 0): c3, c5 and c8 meet there`, `c9 does not join the others`); deleting a curve a path lists is refused (`Pipe1 would no longer work: ...`). A sketch that fails (a lost support or source, conflicting relations) fails the feature using it, and no last geometry is used. A failure of the pipe's or sweep's own geometry is the consumer's: the sketch stays solved and editable.
- **Every other curve input.**
  - A path pattern's `path` and a construction plane's or point's `path` take the typed form, measured along the path's exact pieces as along a curve feature's curve (a fraction of the whole length, a length from the start with `physical`, the point nearest to a point); Pattern on Path along a 3D sketch's route moves the copies along it, and turns them with its tangent with `along_path`.
  - An axis or a line reference (a construction axis through an edge, a plane at an angle to a line, a plane through two lines or a line and a point, a point where two lines or a line and a plane meet, a helix's or a revolve's or a circular pattern's axis) takes a 3D sketch's line, `{"sketch": "F3", "curve": "c4"}`, from its start to its end, and for an axis also its arc or circle, the line through its centre along its normal.
  - A point reference (`{"sketch": "F3", "point": "p2"}`) takes a 3D sketch's point where it is now.
  - An Intersection Curve's `first` or `second`, a boundary surface's curves and a surface loft's sections of curves take a 3D sketch's curves in the sketch-curves form (`{"sketch": "F3", "curves": [...], "chain": true}`): curves anywhere in space, as a set, chain selection by the sketch's joints; an Intersection Curve sweeps them along the normal of the 3D sketch's support plane, as its Project takes geometry onto it.
  - What grows from curves in their sketch's plane takes the planar form ([above](../topics/feature-definitions.md#curves-of-a-3d-sketch-that-grow-walls-and-surfaces)); a tool of sketch curves takes a planar sketch's alone. All of these follow the 3D sketch's edits and fail with it, as a Pipe does.
- `rewrite_spatial_paths` does it for every path a feature holds (a Pipe's, a Sweep's, a loft's centre line, rails and auxiliary curve, a path pattern's, a construction plane's or point's) and refuses a surface sweep's curves, which grow from their sketch's plane.
- The `sketch3d` query's [`chains`](../topics/queries.md#sketch3d) lists what chain selection finds, and its `route` how a Pipe would run along given curves. The application lists a picked path's route with it while a path input is open (app/COMMANDS.md, "Pipe and Sweep along 3D sketches").
