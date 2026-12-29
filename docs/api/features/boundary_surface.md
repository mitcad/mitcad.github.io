# `boundary_surface`

A new surface body of one face `<feature>:boundary`, either a filled loop (`boundary`, Boundary Surface's Type Fill a Loop) or a network (`u` and `v`, Type Network).

A feature definition of type `boundary_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › boundary_surface](../topics/feature-definitions.md#boundary_surface).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `boundary` |  |  |  | no | a closed loop of curves (one closed chain, or chains end to end), filled (`BRepOffsetAPI_MakeFilling`). |
| `guides` |  |  |  |  | (with `boundary` only): curves inside the loop that the face runs through without being bounded or split by them: [Guide curves of a loop](../topics/feature-definitions.md#guide-curves-of-a-loop). |
| `u` |  |  |  |  | (two or more) and `v` (none, or two or more): a network. |
| `to_face` |  |  |  |  | on edges (`a face to meet is picked for sketch curves or a feature's curve; edges meet the face beside them`) or in a loop or on a guide (`a face to meet is for an outer curve of a network; a`… |
| `normal_to` |  |  |  |  | beside `to_face`, on edges or a point, with `g0`, on a guide, or naming anything but a plane (Leaving a plane at right… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1", "c2"], "continuity": "g1"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c1)"]}}], "continuity": "g1"}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"point": [5, 5, 10]}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"sketch": "F1", "curves": ["c3"]}],
 "v": [{"sketch": "F1", "curves": ["c2"]}, {"sketch": "F1", "curves": ["c4"]}]}
```

## In the reference

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1", "c2"], "continuity": "g1"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c1)"]}}], "continuity": "g1"}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"point": [5, 5, 10]}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"sketch": "F1", "curves": ["c3"]}],
 "v": [{"sketch": "F1", "curves": ["c2"]}, {"sketch": "F1", "curves": ["c4"]}]}
```

A new surface body of one face `<feature>:boundary`, either a filled loop (`boundary`, Boundary Surface's Type Fill a Loop) or a network (`u` and `v`, Type Network). Each curve entry is one of:

- a chain of sketch curves (`sketch`, `curves`, `chain`; a planar or a 3D sketch, projected curves too);
- a chain of edges ([Chains of edges](../topics/surface-modelling.md#chains-of-edges): `body`, `edges`, `openings`, `face`);
- the curve of a feature that makes one (`feature`; a Blend Curve, an Intersection Curve, a Helix Curve, an Isoparametric Curve, a Curve on Face, an Offset Curve, a Composite Curve, ...), named as a path names it, one entry per feature ([Network curves of curve features](../topics/feature-definitions.md#network-curves-of-curve-features), [Fill a Loop through curve features](../topics/feature-definitions.md#fill-a-loop-through-curve-features));
- a `point` (`[x, y, z]`, mm).

Forms:

- `boundary`: a closed loop of curves (one closed chain, or chains end to end), filled (`BRepOffsetAPI_MakeFilling`). Each meets the face beside its edges, or along sketch curves the sketch's plane, with its `continuity` (`g0`, the default, `g1`, `g2`); sketch curves that lie in a plane `normal_to` leave it at right angles instead ([Leaving a plane at right angles](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#leaving-a-plane-at-right-angles)). No points. See [A loop through several sketches](../topics/sketch-wide-behaviour.md#a-loop-through-several-sketches) and [A loop over the edges of several bodies](../topics/feature-definitions.md#a-loop-over-the-edges-of-several-bodies).
- `guides` (with `boundary` only): curves inside the loop that the face runs through without being bounded or split by them: [Guide curves of a loop](../topics/feature-definitions.md#guide-curves-of-a-loop).
- `u` (two or more) and `v` (none, or two or more): a network. Without `v` the surface is lofted through `u` in order, the first or the last of which may be a point (a cone-like patch); with `v` it runs through every curve each way (`GeomFill_Gordon`: a Coons patch of two each way), every `u` crossing every `v` ([Network curves](../topics/feature-definitions.md#network-curves), [A network whose curves run on past their crossings](../topics/feature-definitions.md#a-network-whose-curves-run-on-past-their-crossings), [A network of arcs and straight lines](../topics/feature-definitions.md#a-network-of-arcs-and-straight-lines)). No points with `v`. The outer curves (the first and the last of `u`, and of `v` when given) may meet a face with their `continuity` (`g1`, `g2`): edges the face beside them (`face` where an edge lies between two), sketch curves and a feature's curve the face `to_face` names (`{"body", "face"}`): [A network meeting faces along its outer curves](../topics/feature-definitions.md#a-network-meeting-faces-along-its-outer-curves); or, sketch curves and a feature's curve, leave the plane `normal_to` at right angles ([Leaving a plane at right angles](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#leaving-a-plane-at-right-angles)). An inner curve has no continuity.

Refused when added, in words:

- both forms (`a boundary surface fills a loop or runs through a network, not both`); neither a loop nor two curves one way (`a boundary surface needs a loop of curves, or two curves or more one way`); one crossing curve (`the crossing curves must be two or more`);
- an entry of none or several kinds (`a boundary curve is sketch curves, a body's edges, a feature's curve or a point, one of them`); `curves`, `chain` or `portions` without `sketch` (`sketch curves of a boundary need their sketch`); `edges`, `openings` or `face` without `body` (`edges of a boundary need their body`); a feature that makes no curve;
- a point in a loop (`a boundary loop is made of curves, not points`), a point among the crossing curves (`the crossing curves cannot be points`) or one way other than first or last, or with crossing curves (`a point can only be the first or the last of the curves one way, without crossing curves`); a point that is not finite or has a continuity (`a boundary point has no continuity`);
- `to_face` on edges (`a face to meet is picked for sketch curves or a feature's curve; edges meet the face beside them`) or in a loop or on a guide (`a face to meet is for an outer curve of a network; a boundary loop meets the faces beside its edges or its sketches' planes`);
- `normal_to` beside `to_face`, on edges or a point, with `g0`, on a guide, or naming anything but a plane ([Leaving a plane at right angles](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#leaving-a-plane-at-right-angles));
- in a network: a continuity or a face on an inner curve, a sketch curve or feature's curve with `g1` or `g2` but neither `to_face` nor `normal_to`, a `to_face` with `g0` ([A network meeting faces along its outer curves](../topics/feature-definitions.md#a-network-meeting-faces-along-its-outer-curves)); `portions` (`portions to keep are for the curves of a boundary loop; a network runs through whole curves`);
- in a loop: a feature's curve with a continuity, listed twice, or both a boundary curve and a guide ([Fill a Loop through curve features](../topics/feature-definitions.md#fill-a-loop-through-curve-features)); the guides' refusals ([Guide curves of a loop](../topics/feature-definitions.md#guide-curves-of-a-loop)).

The feature refers to every sketch, feature, body and face it reads: it comes after them and is made again when they change. Patterns and mirrors copy it: [Patterns and mirrors of a Patch or a Boundary Surface](../topics/feature-definitions.md#patterns-and-mirrors-of-a-patch-or-a-boundary-surface).

#### A loop through several sketches

A loop may take sketch curves of several sketches, planar and 3D, listed in any order, one entry per sketch or more:

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1"], "chain": true, "continuity": "g1"},
   {"sketch": "F3", "curves": ["c3"], "chain": true},
   {"sketch": "F2", "curves": ["c1"], "chain": true, "continuity": "g1"}]}
```

Each entry's curves are read as the runs they make: curves joined at their ends (within the paths' join tolerance, by the curves' size) are one chain, and the curves of a sketch the loop passes twice (two runs in one entry) are two chains. The chains are then joined end to end in the loop's order before the kernel fills them, whatever order they are listed in:

- Without a chain of edges, the chains must close into one loop. Refused at evaluation, in words: `the boundary curves do not close into a loop: a curve ends with no curve going on` (agents read the sketch and the point: `… the curves of Sketch1 end at (x, y, z) with no curve going on`), `the boundary curves do not make one loop: more than two of them meet at (x, y, z)` (where no curve cuts another), `… they close into several`.
- With one chain of edges, chains of curves that make one open path run along it from a free end, and the edges close the loop after them.
- Anything else (a closed chain beside others, several chains of edges, chains that make no one path) is passed as listed, for the kernel to join.

Each chain keeps its entry's `continuity`: `g1` against the sketch's plane for a planar sketch's curves.

**Curves cut at their joins.** A loop of sketch curves only (no edges, no point) cuts its curves where an end of one lies on another, not at its end, before joining them into the loop, and its entries may have `portions` to keep ([Portions of sketch curves and profiles assembled across sketches](../topics/profiles.md#portions-of-sketch-curves-and-profiles-assembled-across-sketches), `read_cut_loop`). A loop with a chain of edges is read without cutting. Guides and a network's curves take no `portions` (`a guide curve is taken whole: it keeps no portions`, `portions to keep are for the curves of a boundary loop; a network runs through whole curves`). An arc `c4` of F2 from the end of the line `c3` of F1 to a point inside it fills to that point; the line's tail lies outside the surface:

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c3"]},
   {"sketch": "F2", "curves": ["c4"]}]}
```

The loop fills to one face whose edges are the boundary curves themselves: each edge lies on its curve, along all of it, within 0.000001 mm, with or without `g1` on the planar sketches' entries and whichever way each curve runs. The face's surface follows the edges as closely as the fill approximates it.

**The fill's continuity.** `g2` along edges reaches the filling as its order 2 (`order_of`): the filling hands its continuity on as the plate's order 0, 1 or 2.

In the application (app/COMMANDS.md, "Surface modelling"): Boundary Surface is enabled by any sketch, 3D sketches too; Fill a Loop's Boundary Curves take curves of several sketches, one entry for each sketch in the order its first curve was picked, Tangent to Sketch Plane making the planar sketches' entries `g1` (shown only while a planar sketch's curves are picked), Edge Continuity shown only while Boundary Edges or Open Edges Of hold something; editing such a feature lists all its sketches' curves. Boundary Surface's Portions to Keep sets `portions` (app/COMMANDS.md, "Portions of curves and profiles across sketches").

#### A loop over the edges of several bodies

A loop may take chains of edges of several bodies, surfaces and solids, each an entry of its own with its own `continuity` (surfaces round a hole, trimmed and swept on their own, filled without stitching them first, tangent to some and only touching others):

```json
{"type": "boundary_surface", "boundary": [
   {"body": "F5.b0", "openings": [{"opening": {"faces": ["F5:side(c3)"]}, "at": [[10, 0, 15]]}]},
   {"sketch": "F6", "curves": ["c5", "c6"]},
   {"body": "F2.b0", "openings": [{"opening": {"faces": ["F2:side(c3)"]}, "at": [[10, 0, 5]]}],
    "continuity": "g1"}]}
```

- The model reads each entry as a chain of edges ([Chains of edges](../topics/surface-modelling.md#chains-of-edges)); a loop with two chains of edges or more is joined by the kernel. Each chain's edges are a working copy of its body, so two bodies' chains share no vertex: `join_chains_of_bodies` joins each end of a chain (or of a chain of sketch curves in the same loop) to the nearest end of another chain when they lie within 0.01 mm (Stitch's default tolerance, the import's geometric tolerance), the two copies' vertices' tolerances raised to their distance, so that the filling closes the loop and the face's edges share their corners.
- An end with no other chain's end that near is refused: `boundary surface: the loop does not close: there is a gap between two of its boundary edges`, both ends painted as the failure's places, and for agents `boundary N ends 0.05 mm from boundary M, more than 0.01 mm` (1-based, in the loop's order).
- Separate surfaces round a hole often lie edge on edge: a side of the hole is then a part of a longer free edge that runs on along a neighbouring surface, and another chain ends on that edge, not at its end. As Stitch splits such edges where the others meet them, the fill first cuts them (`cut_at_joins`, as a loop of sketch curves is cut): an end of a chain that lies on another chain within 0.01 mm, not at its end, cuts that chain there, and each chain keeps its part between its two joins (its ends that meet other ends or lie on others, and the places others end on it); the parts beyond are left out. The parts keep their edges' curves on their faces, so G1 and G2 still follow those faces. A chain with fewer than two joins is the gap above; one with more could close the loop more than one way and is refused: `boundary surface: the loop could close more than one way: more than two boundary edges meet one of them`, the places painted, and for agents `boundary N is met at M places; a loop meets each boundary at two`.
- Loops with one chain of edges (with or without sketch curves) and loops of sketch curves alone are joined by the model ([A loop through several sketches](../topics/sketch-wide-behaviour.md#a-loop-through-several-sketches)); a closed chain among others is left to the filling. The bodies are not changed.

The panel (app/COMMANDS.md, "Boundary Surface over the edges of several bodies") makes one entry of each body's picks and opens every loop whose chains of edges are one entry per body.

#### Guide curves of a loop

A loop may have `guides`: curves inside the loop that the filled face runs through, as a bowl's depth curves inside its rim:

```json
{"type": "boundary_surface",
 "boundary": [{"sketch": "F1", "curves": ["c1", "c5", "c9", "c13", "c17", "c21", "c25"]}],
 "guides": [{"sketch": "F2", "curves": ["c3"]}, {"sketch": "F4", "curves": ["c2", "c6"]}]}
```

- The loop alone bounds the face: its edges are the loop's curves, and no guide bounds or splits it (the guides are the filling's free constraints).
- A guide entry is one sketch's curves (planar or 3D), one entry per sketch, each curve a guide of its own, so the curves need not join each other or the loop (they usually end on it; `chain` adds the curves joined to them); or a curve feature's curve, `{"feature": "F8"}`, one continuous guide of all its pieces ([Fill a Loop through curve features](../topics/feature-definitions.md#fill-a-loop-through-curve-features)). A guide has no continuity, no `to_face` and no `portions`; edges and points are no guides.
- The face must lie within 0.01 mm (`kGuideTolerance`) of every guide and of the loop's curves. Refused at evaluation, in words: `the surface does not run through a guide curve (a guide must lie inside the loop)`, its detail naming the guide and its gap (`the face runs 0.0345 mm off guide curve 2 (c6) at its farthest, more than 0.01 mm`), its places the guide painted and the farthest point last; `the surface through the guide curves does not follow the loop closely enough`; `the loop could not be filled through its guide curves`.
- Refused when added: guides of a network (`guide curves are for a boundary loop; a network runs through its curves`), a guide of edges or a point (`a guide curve of a boundary loop is sketch curves or a curve feature's curve`), a guide sketch without curves (`a guide curve of a boundary loop needs its curves`), a guide with a continuity or a face (`a guide curve has no continuity: the surface runs through it`), `portions` on a guide, and a curve that is both one of the loop's and a guide (`c5 is both a boundary curve and a guide curve of the loop`).
- The guides are references of the feature: an edited guide sketch makes the face again.

In the application (app/COMMANDS.md, "Surface modelling"): Fill a Loop has Guide Curves (`guides`, one entry per sketch in the order its first curve was picked); editing the feature restores them. A loop of sketch curves whose sketch has other curves joined to it (a handle beside a bowl's rim) is picked with Chain Selection off.

#### Fill a Loop through curve features

A loop's `boundary` and its `guides` take, beside sketch curves and chains of edges, the curve of a feature that makes one (a Blend Curve, an Intersection Curve, a Composite Curve, a Curve on Face, an Offset Curve, ...), named as a path names it, one entry per feature, as a network's curves do. A bridge between two separate surfaces, their free edges tangent (G1) and two Blend Curves between their corners:

```json
{"type": "boundary_surface", "boundary": [
   {"feature": "F5"}, {"feature": "F6"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c5)"]}, "at": [[0, 5, 5]]}], "continuity": "g1"},
   {"body": "F4.b0", "openings": [{"opening": {"faces": ["F4:side(c5)"]}, "at": [[40, 5, 20]]}], "continuity": "g1"}]}
{"type": "boundary_surface", "boundary": [{"sketch": "F12", "curves": ["c9", "c10", "c11", "c12"]}],
 "guides": [{"feature": "F13"}]}
```

- Each such curve is read as its pieces in order along it (`one_feature_curve`), in space as the feature made them, and given to the kernel as one chain of curves: a boundary curve joined end to end with the loop's other chains (the loop's order and closing as for sketch curves and edges), a guide one continuous guide the face runs through, bounding and splitting nothing. The surface runs through such a curve (G0): it has no face beside it and no plane, so the kernel's fill takes it as a sketch curve at G0, and the faces beside the loop's edges keep their own continuity (`continuity` of each chain of edges).
- The feature refers to each such feature (`references`): it comes after it and is made again when it changes.
- Refused when added, each in words that name the input (a person reads which role, agents which feature): a feature that makes no curve (`a boundary curve of the loop is a feature that makes no curve`, `a guide curve of the loop is …`); a continuity on a feature's boundary curve (`a curve feature's curve in a boundary loop has no continuity: the surface runs through it`) or guide; `chain` or `portions` with it (`sketch curves of a boundary need their sketch`); one feature twice among the boundary curves or among the guides (`a curve feature is a boundary curve of the loop more than once`, `… a guide curve of the loop more than once`) or in both (`a curve feature is both a boundary curve and a guide curve of the loop`).
- Refused when the fill is made: a feature's curve with no pieces (`a boundary curve of the loop has no curve`, `a guide curve of the loop has no curve`) or pieces that do not join end to end, within the join tolerance of their size (`a boundary curve of the loop is not one continuous curve: its pieces do not join end to end`, the same for a guide; the agents' detail names the feature and the two pieces), and a loop that does not close. A feature's guide is held to the face as a sketch guide is (within 0.01 mm, `check_guided`): a guide with a sharp kink inside it (two lines meeting at a peak) is not one a smooth face follows that closely, and the fill is refused in those words; a smooth curve of several pieces (arcs meeting tangent) is followed.
- Sketch curves cut at their joins and their portions apply to loops of sketch curves alone.

#### Network curves

A network's `u` and `v` take sketch curves, edges, a feature's curve and (in `u` without `v`) a point. Edges come as Boundary Surface's Network writes them, one entry per click in click order (app/COMMANDS.md, "Surface Extrude's arrows and Network curves of edges"): a named edge of a solid or a surface body `{"body": "F3.b0", "edges": ["E{…}"]}`, an open edge of a surface body `{"body": "F2.b0", "openings": [{"opening": {"faces": [...]}, "at": [[x, y, z]]}]}` (the opening's free edge nearest the point, as in [Chains of edges](../topics/surface-modelling.md#chains-of-edges)).

#### Network curves of curve features

```json
{"type": "boundary_surface",
 "u": [{"body": "F2.b0", "edges": ["E{F2:side(c18)|F2:side(c1)}"]},
       {"body": "F3.b0", "edges": ["E{F3:side(c18)|F3:side(c1)}"]}],
 "v": [{"feature": "F11"}, {"feature": "F12"}]}
```

- A network's curve may be the curve of a feature that makes one, one entry per curve. The feature refers to each such feature (`references`): it is evaluated after it and made again when it changes. Each is read as its curve's pieces in order along it and given to the kernel as one curve; pieces that do not join end to end (within the join tolerance of their size) are refused in words ("a curve of the network is not one continuous curve"), the agents' detail naming the feature and its pieces. A network runs through its curves (G0), so no plane goes with such a curve.
- Refused: a `feature` beside sketch curves, edges or a point in one entry (`a boundary curve is sketch curves, a body's edges, a feature's curve or a point, one of them`); a feature that makes no curve (a person reads that a curve of the network is a feature that makes no curve, agents which feature). A loop and its guides take features' curves too ([Fill a Loop through curve features](../topics/feature-definitions.md#fill-a-loop-through-curve-features)).
- A failure of the network names a feature's curve in its agents' legend as `the curve of BlendCurve1` ([A network whose curves run on past their crossings](../topics/feature-definitions.md#a-network-whose-curves-run-on-past-their-crossings)).

#### A network whose curves run on past their crossings

A network with crossing curves (`u` and `v`) does not need its curves to end on the outer curves of the other way. Before the surface is fitted, every curve one way is met with every crossing curve (within 1e-3 mm; the curves' extrema, their nearest points, their ends on the other curve and their ends together) and each open curve is cut back to its first and last crossing, an end kept where the crossing lies within 1e-3 mm of it; a closed curve stays whole. The face then runs between the outer crossings, through every curve; the parts of the curves beyond them are left out. Curves of one sketch or of several are the same.

The failures say in words which kind of problem it is:

- `boundary surface: a curve one way does not meet a crossing curve (every curve one way must cross every curve the other way)` (`curves one way do not meet crossing curves` for several pairs): both curves of each pair are painted (points along them and the two nearest points). The detail names each pair by number, 1 the first listed, with the kernel's names of its curves, its gap and its nearest points: `curve one way 2 (c5) and crossing curve 2 (c7) do not meet: 0.5 mm apart at their nearest, (20, 10, 5.5) and (20, 10, 5)`.
- `boundary surface: the curves cross, but no surface runs through them`: every curve meets every other, and the fit fails all the same. The crossings are painted; the detail gives the fit's report (`the surface fit stopped (reparametrization failed at reparametrization, contacts up to 0.0001 mm apart)`), a curve whose crossings are one point, and the pairs that cross more than once.

The model adds after the detail which sketch's curves the numbers are: `(curves one way: 1 Sketch1 c1, 2 Sketch1 c2, 3 Sketch1 c3; crossing curves: 1 Sketch2 c1, 2 Sketch3 c1)` (a chain of edges as `edges … of F2.b0`, `free edges of F2.b0`, a feature's curve as `the curve of BlendCurve1`, a point as `the point (x, y, z)`). The message itself names nothing.

#### A network of arcs and straight lines

A network (`u` and `v`) whose curves of one way mix arcs with straight lines (or other polynomial curves) is built: over a block, one way an arc on the front side, a line across the top and an arc on the back side; crossing them an arc on the left side, a line across the top and an arc on the right side, the arcs meeting at the corners and the lines running between the arcs' tops.

The face is refused, with `boundary surface: the curves cross, but no surface runs through them`, when the fit's own report puts it more than 1e-3 mm off a curve (the detail: `the surface fit leaves the curves by up to … mm`); preview, feature and reopening take the same path (`network_surface`).

#### A network meeting faces along its outer curves

A network (`u`, and `v` when given) may meet faces along its outer curves (a strip of two Blend Curves bridging two solid lugs, tangent to each lug where it leaves it). The first and the last curve of `u`, and of `v` when there are crossing curves, take a `continuity`, `g1` (tangent) or `g2` (tangent, and curved as the face across the curve):

```json
{"type": "boundary_surface",
 "u": [{"feature": "F5"}, {"feature": "F6"}],
 "v": [{"body": "F2.b0", "edges": ["E{F2:top|F2:side(c3)}"], "face": "F2:top", "continuity": "g1"},
       {"body": "F4.b0", "openings": [{"opening": {"faces": ["F4:side(c1)"]}, "at": [[90, 10, 10]]}], "continuity": "g2"}]}
{"type": "boundary_surface",
 "u": [{"sketch": "F1", "curves": ["c1"], "continuity": "g1", "to_face": {"body": "F3.b0", "face": "F3:side(c2)"}},
       {"feature": "F7"}],
 "v": [{"feature": "F8"}, {"feature": "F9"}]}
```

- A chain of edges meets the face beside it: its edges' one face (an open edge of a surface body), or `face` where an edge lies between two (a solid's edge).
- Sketch curves and a curve feature's curve meet the face `to_face` names: `body` (a solid or a surface body, of the feature's component) and `face`, a face that runs along the curve (within 0.01 mm, and within the face's bounds). The feature refers to that body.
- An inner curve has no continuity and no face: the surface runs through it on both sides (`an inner curve of a network has no continuity: the surface runs through it on both sides; only the first and the last curve of each way meet a face`). A point has none either. `g0` (the default, left out) is through the curve only; a sketch curve or feature's curve with `g1` or `g2` needs its face (`… meets a face with its continuity: pick the face it meets`), and a face goes with `g1` or `g2` only (`a face to meet goes with G1 or G2: a curve of a network with G0 runs through the curve only`).
- Instead of `to_face`, `normal_to` names a plane that the surface leaves at right angles: [Leaving a plane at right angles](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#leaving-a-plane-at-right-angles).
- G3 is not offered: continuity in MitCad is G0 to G2 everywhere.

How the surface is made ("A network meeting faces along its outer curves"): the surface through the curves (Coons, Gordon, or the loft without `v`), made polynomial where it is rational (approximated to 1e-5 mm and measured against the surface it came from; one left more than 0.001 mm off is refused, the place painted: `the surface through the curves is not smooth enough to be brought to a face or a plane along an outer curve`), then corrected side by side. Where a curve of such a network is not continuous in its second derivative as the kernel writes it (an arc of 150 degrees or more, a corner, a chain of tangent curves) and any curve is an arc or an ellipse, every arc and ellipse of the network runs by its length instead, as a polynomial within 1e-8 mm, and nothing is approximated afterwards; other networks keep their curves' own parameters. At stations along each side that meets a face (about one a millimetre, 16 to 200), the slope across the side loses its part along the face's normal (G1), and with `g2` the bending across is made the face's normal curvature in that direction. The corrections, interpolated along the side, are carried across the surface by quintic Hermite bases that are 0 with their first two derivatives at the next curve of the side's way and beyond, as an exact B-spline added to the surface: the surface still runs through every curve and is as smooth across the next curve as it was. A network without continuity is not corrected. Refused in words (the place painted, the curve and the numbers in the detail): a face that does not run along its curve; a crossing curve that does not leave the face as the continuity asks where it starts on the side (a G1 side needs the crossing curves tangent to the face there, a G2 side also curved as the face across, as a Blend Curve with Curvature ends leaving a straight edge is), which the correction would move off itself by more than 0.001 mm; a side left more than 0.001 rad off its face's tangent plane, or (G2) curved across otherwise than the face by more than 2 % (as Continuity Analysis's default).

In the application: Boundary Surface's Type Network has an **Own Continuity** list, a row for each outer curve that meets a face ("Boundary Surface: a network meeting faces").
