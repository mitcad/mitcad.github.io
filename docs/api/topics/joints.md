# Joints

Joints connect occurrences and say how they may move against each other. They are timeline features of the component they are added in (the active one, or `component`), recomputed in order like `move_occurrence` and `capture_position`, and edited, suppressed, reordered and deleted like other features (`edit_feature` takes the `def` the `feature` query gives). Joint features recompute nothing of the bodies and are never written to the result store. They are saved as features (design file round trip); files without them have none.

Joints are stored, checked, reported and solved (below); the application's Assemble group adds, edits, drives, drags and animates them (app/COMMANDS.md, "Joints"), and the `.f3d` import brings the file's joints in as these features ([.f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline), *From the dump IR*). Rigid groups (`rigid_group`) join occurrences into one unit for the joints after them ([Rigid groups](../topics/rigid-groups.md)); constraint sets hold occurrences by rows ([Assembly constraints](../topics/assembly-constraints.md)); motion links couple joints' motions ([Motion links](../topics/motion-links.md)); a flexible occurrence lets its component's joints move in its parent ([Flexible subassemblies](../topics/flexible-subassemblies.md)).

## Kinds and frames

A joint joins origin `a` to origin `b`. Each origin resolves to a frame (an origin and x, y, z axes) on geometry of an occurrence's component ([Joint origins](../topics/joints.md#joint-origins)), moved into the joint's component by the occurrences' placements. The joint holds when

`frame_a = frame_b · motion(values) · Rz(angle) · T(x_offset, y_offset, offset) · flip`

`motion` is the kind's free motions at some values, along and about frame `b`'s axes, composed in the order listed. `T(x_offset, y_offset, offset)` moves along the joint's x, y and z axes as `angle` turned them, before the flip and after the free motions, for every kind: the three offsets place the joint's frame, and the free motions, their limits, `position` and `start` do not depend on them. `flip` turns frame `a` over (half a turn about its x axis). Without `flip` the two z axes point the same way: to put a face on a face (both outward normals), flip. An as-built joint holds by its recorded relation instead ([As-built joint feature: as_built_joint](../topics/joints.md#as-built-joint-feature-as_built_joint)).

| Kind | Free motions | Values |
|---|---|---|
| `rigid` | none |  |
| `revolute` | turns about z | `rz` |
| `slider` | slides along `slide_axis` (`x`, `y` or `z`, default `z`) | `tx`, `ty` or `tz` |
| `cylindrical` | slides along z, turns about it | `tz`, `rz` |
| `pin_slot` | slides along x, turns about z | `tx`, `rz` |
| `planar` | slides along x and y, turns about z | `tx`, `ty`, `rz` |
| `ball` | turns about z, y and x | `rz`, `ry`, `rx` |

Slides are millimetres, turns radians (right-handed).

## Joint origins

An origin is `{"occurrence": "O1/O4", "geometry": <reference>, "direction": {...}, "frame_override": {...}}`. `occurrence` is a path of occurrences from the joint's component (uids in definitions; `add_joint` also takes names, `Arm:1/Pin:2`), empty or left out for the component's own geometry (which never moves). `geometry` is a [reference](../topics/references-to-geometry.md) to geometry of the component the path ends in, resolved there:

| Geometry | Origin | z axis |
|---|---|---|
| planar face | its middle | the outward normal |
| cylindrical or conical face | the axis point nearest to the face's middle | the axis (along its largest component) |
| toroidal face | the centre | the axis |
| spherical face | the centre | the component's z |
| circular edge | the centre | the axis (along its largest component) |
| straight edge | the middle | along the edge |
| vertex, sketch point, construction point, the origin, a fixed point | the point | the component's z |
| sketch circle or arc | the centre | the sketch's normal |
| sketch line, construction or origin axis, fixed axis | the start or the axis's origin | along it |
| origin plane, construction plane, joint origin, fixed plane | its origin | its normal (its x axis kept) |

Other x axes are the model X projected across z (Y when z is along X).

- **`frame_override`** replaces parts of the frame, in the component's coordinates: `origin` [x, y, z], `z_axis`, `x_axis` (projected across z); `shift` [x, y, z] then moves the origin along the frame's own axes as they are after the override, so that it follows geometry that moves (BUILD's corners on a profile's end).
- **`relative`** (inside `frame_override`) gives the origin and the axes in the resolved frame's own axes instead: `{"origin", "z_axis", "x_axis", "nearest"}`, each part taking the place of the absolute one, so that they move and turn with the plane or face the frame is on. With `nearest: true` they are measured from the point of the frame's x-y plane nearest to the component's origin (with the frame's axes), which stays where it is when a planar face, whose frame is at its middle, grows in its plane. BUILD writes it for parts placed on a plane or a face (*BUILD: profile assemblies*).
- **`thread_end`** (inside `frame_override`, default false): the hole or the round end this origin is on takes the joint's threaded end as another threaded end would ([Gap: a threaded end in an ordinary body](../topics/gap-a-threaded-end-in-an-ordinary-body.md)). A placement writes it; without it the joint stands at the origin, as in a design saved before.
- **`direction`** aims an origin on a point or on an edge along an axis or a plane's normal ([Origins on a point aimed along a direction](../topics/joints.md#origins-on-a-point-aimed-along-a-direction)).
- **Refused or failing.** A body is no origin (`F2.b0 gives no frame for a joint (a face, an edge, a point, a plane or an axis)`). A sketch or construction geometry of another component than the path's is refused when the joint is added (``a: Sketch1 is in Plate, not in Pin``); a body of another component fails the joint at recompute (`body F2.b0 is not in Pin at this point of the timeline`). A path to an occurrence that does not exist: `a: occurrence O9 does not exist`. A side whose path leads through an occurrence that does not place the component of the next occurrence on it fails with the side's name in the panel: `Origin A cannot be found: an occurrence on its path is placed in another component than the path leads through` (`Origin B`, and `Component A` or `Component B` for an as-built joint). A joint whose origins cannot be resolved (an occurrence that is gone, a face that is gone, a body of another component) fails like any feature and moves nothing.

### Origins on a point aimed along a direction

A joint's origin on a point (a vertex, a sketch point, a construction point, the origin point or a fixed point) resolves to the point with its component's axes. Its `direction` turns that frame, so that a corner is aimed along one of its edges without a joint origin feature in the part:

```json
{"occurrence": "O2",
 "geometry": {"body": "F4.b0", "vertex": "V{…}"},
 "direction": {"geometry": {"body": "F4.b0", "edge": "E{…}"}, "reverse": true}}
```

- `direction.geometry` is a [reference](../topics/references-to-geometry.md) with an axis or a plane, of the component the origin's path ends in: a straight edge (from its start to its end), a circular edge, a sketch line, an origin, construction or fixed axis, or a cylindrical, conical or toroidal face (their axes as `resolve_axis` gives them); or a planar face, an origin or construction plane, a joint origin or a fixed plane, whose outward normal the z axis then takes. A point or a body is refused, and so is geometry of another component. A fixed point takes only a fixed or an origin plane (another plane would stay behind with the component of a link that comes back whole), a part's mount frame, and a joint origin of a component of the design itself; a joint made along a joint origin of a linked design is refused.
- An origin on an edge (a straight edge's middle, a circular edge's centre) takes a direction too: the Joint panel's click on a face's corner or on the middle of one of its edges picks the vertex or the edge with the face as its direction, so that the origin sits on the point and points out of the face (Corner, Edge midpoint).
- The frame stays at the point; its z axis points along the direction (`reverse`: the other way) and its x axis is the default for that z (the model X projected across z, Y when z is along X), as any frame along an axis has it. `frame_override` then applies to the turned frame, and `offset`, `angle` and `flip` as for any origin.
- The direction is a reference, not a vector: when the point moves or the geometry turns, the next recompute moves or turns the frame with it. While a linked design is shown by its envelope, the direction's frame is kept with the origin's and its z axis used.
- A direction on another origin (a face, an axis, a plane) is refused (`a direction is only for an origin on a point or on an edge: a face, an axis or a plane gives its own Z axis`), and so is one in a constraint row's or a motion link's reference (`only a joint's origin on a point takes a direction`). Joints' and as-built joints' origins take it; origins without one resolve without it. An origin that Replace Component marked as gone while it has a direction is not refused by the check: it fails on evaluation like any marked origin ([Joint references through copies](../topics/joints.md#joint-references-through-copies)).
- `add_joint` and `add_as_built_joint` take `direction` in an origin; the `joint_frame` query takes `direction` beside `geometry`, so that a panel shows the turned frame before the joint exists; the `joints` query lists each side's `direction`.

## Joint features

Three feature types make and serve joints: `joint` (two origins joined), `as_built_joint` (two occurrences joined where they are) and `joint_origin` (a frame of a component's own that joints use). Their commands are in [Joint commands and queries](../topics/joints.md#joint-commands-and-queries).

### Joint feature: joint

```json
{"type": "joint", "kind": "revolute",
 "a": {"occurrence": "O2", "geometry": {"body": "F4.b0", "face": "F4:start(r{…})"}},
 "b": {"occurrence": "O1", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"}},
 "offset": 0, "angle": 0, "flip": true,
 "limits": {"rz": {"min": "-90 deg", "max": "90 deg", "rest": "30 deg"}},
 "position": {"rz": "45 deg"}}
{"type": "joint", "kind": "cylindrical", "a": {…}, "b": {…}, "offset": 300,
 "start": {"tz": 0, "rz": 0}}
```

- **Fields.** Named `Joint<n>`: `kind`, `slide_axis` (sliders only), `a`, `b` ([origins](../topics/joints.md#joint-origins)), `x_offset` and `y_offset` (across z), `offset` (along z), `angle` (about z), `flip`, `limits`, `position`, `start`, `offset_from`, `place`. `x_offset`, `y_offset`, `offset` and `angle` default to 0, `flip` to false.
- **`place`.** Where origin `b` lies on the flat face it names, written by Mount Component ([Mount Component on a flat face](../topics/mount-component-on-a-flat-face.md#where-it-lies)): two straight edges (`edge1`, `edge2`) or a round edge's center (`center`), `distance1` and `distance2` from them (the face's middle without either), `align` (the edge x runs along) or `toward` (the round edge x points to). Each edge is an origin of `b`'s occurrence. Left out, origin `b` is the face's own.
- **`offset_from`.** Per offset (`x_offset`, `y_offset`, `offset`), the two references it is measured between, so that 0 mm keeps two faces flush whatever the components' sizes ([Offsets measured from faces](../topics/offsets-measured-from-faces.md)). Left out, every offset is the plain value along the joint's axis, as before.
- **`x_offset`, `y_offset`.** Lengths, [values](../topics/values.md) (numbers, parameters or expressions; slots `x_offset` and `y_offset`, parameters in the parameters table like `offset`'s). Each is written to the design file only when given, and `edit_feature` changes them as any value; a joint without them has both at 0. They move origin `a` across the joint's z, so that two rails joined at their edges, each origin at its edge's middle, lie flush across the edge as well as along it. The joints the `.f3d` and other imports and BUILD make have offsets 0; `as_built_joint` and `joint_origin` have no X or Y offset.
- **Two occurrences.** The two origins must be on different occurrences (`a and b are on the same occurrence (O2)`), and at most one may be the component's own geometry (`a joint connects occurrences: a and b are both the component's own geometry`).
- **`limits`.** Per free motion of the kind, `{"min", "max", "rest", "return_on_release"}`, each optional; `min`, `max` and `rest` are [values](../topics/values.md) (parameters and expressions: a turn's slots are angles, `limits.rz.min_angle`, a slide's lengths, `limits.tz.min`). min ≤ rest ≤ max is checked when the joint is added or edited (`limits of rz: the minimum is greater than the maximum`, `limits of rz: the rest value is outside the limits`), and a parameter change that breaks it fails the joint. `return_on_release` (true or false, default false) sends the motion back to its rest value when a drag lets go; it needs a `rest` value (`limits of tz: returning on release needs a rest value`), and a constraint set's row limits do not take it ([Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)).
- **`position`.** Per free motion of the kind, the value it is driven to (a [value](../topics/values.md): `position.rz.position_angle`, `position.tz.position`), within its limits (checked like `rest`: `the position of rz is outside its limits`). `drive_joint` and `drag_occurrence` set it.
- **Driven and free.** A free motion is **driven** (held at a value) by its `position`, else by its `rest` value; without either it is **free**: it moves as the joints need, stays within its limits, and otherwise stays where it is. Driven values say where a motion is, not whether it can move: degrees of freedom leave them out.
- **`start`.** Per free motion of the kind, a number (mm, radians): where the motion is when the joint places its moving side, instead of the value nearest to where that side is. The application's Joint command writes 0 for every free motion of a new joint, so that the moving side goes where its origin meets the other at the offset and angle (a cylindrical joint's offset then moves it), and `drag_occurrence` writes the values a drag leaves its free motions at. Unused for a driven motion (its `position` or `rest`), for a joint that closes a loop (the solver iterates those from where the occurrences are) and when a later joint's solve places the joint again where it holds (it starts at the values it is at there); kept within the motion's limits. A joint without it (designs saved without it, imports, `add_joint` without it) keeps its free motions nearest to where the moving side is, so that its offset along a free slide only shifts the slide's value.

### As-built joint feature: as_built_joint

```json
{"type": "as_built_joint", "kind": "revolute", "a": "O2", "b": "O1",
 "origin": {"occurrence": "O2", "geometry": "F9"},
 "relative": [[1, 0, 0, 100], [0, 1, 0, 0], [0, 0, 1, 0]], "limits": {}}
```

- **Fields.** Named `AsBuiltJoint<n>`: `kind`, `slide_axis`, two occurrence paths `a` and `b` joined where they are, `relative`, `origin`, `limits`, `position`, `slide_direction`, `slide_reverse`. Kinds, `limits` and `position` are a joint's ([Joint feature: joint](../topics/joints.md#joint-feature-joint)); it has no `start` and no offsets.
- **`relative`.** `a`'s placement in `b`'s coordinates when it was made (rows of a rotation and a translation). `add_as_built_joint` records it from the placements at the marker; without it the joint takes the placements as they are at its point of the timeline.
- **`origin`** (optional, an [origin](../topics/joints.md#joint-origins)) is the frame of the free motions, `b`'s coordinates without it; an origin on `a`'s side is taken where the recorded relation puts it. The joint holds when `a`'s displacement from where the recorded relation puts it is the kind's motions in that frame (values 0 at the recorded relation).
- `slide_reverse` (default false) turns it the other way. Sliders only (`slide_direction is for slider joints`); `slide_reverse` needs a `slide_direction` (`slide_reverse needs a slide_direction`); the line takes no `direction` (`slide_direction: only a joint's origin on a point takes a direction`) and no `frame_override` (`slide_direction: a line takes no frame override`) of its own.
- **The slide along the line.** At recompute the line's frame (z along it, a straight edge's from its start to its end) is taken into `b`'s coordinates as the motion origin is (with `a` where the recorded relation puts it when the line moves with `a`), and the motion frame is turned about its origin by the least turn that brings its `slide_axis` along it (half a turn about the frame's next axis when it is exactly the other way). The motion stays `t<slide_axis>`: its limits, rest, `position`, Drive Joint and drags keep their form, and the motion origin stays where the motion is measured from. Without `slide_direction` the slide is along `slide_axis` of the motion frame.
- **A line that is no straight line.** Only evaluation tells whether an edge is straight, so the joint is added (or edited) and fails at recompute, as other features whose edge must be straight do, and nothing moves: an edge that is not straight (a circle, an arc, another curve) gives `the slider's direction is a curved edge: a slider slides along a straight edge, a sketch line or an axis; pick one of these as Slide Direction in the joint's panel`; a line that does not resolve gives `the line the slider slides along cannot be found or is not straight: pick another direction in the joint's panel`; one Replace Component or Update Link marked as gone (on a face no face is) gives `the line the slider slides along is gone: its component was replaced or changed, and nothing there matches it; pick a new direction in the joint's panel`. The same straightness holds where the line is resolved for a linked design's envelope frames and its link tree (a curved edge gives no fixed axis there). The panel's side: app/COMMANDS.md, "As-Built Joint's Slide Direction: a straight line only".
- The line goes along with the joint's other references: `references()`, the occurrences it uses, renamed and copied occurrences, a copied component's geometry (`follow`), Reparent, Move to Component, Reorient, Replace Component (slot `slide direction`), a linked design's envelope frames and its link tree (a design linked with its components takes it as a fixed axis).

### Joint origin feature: joint_origin

```json
{"type": "joint_origin", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"},
 "frame_override": {"origin": [5, 5, 10]}, "offset": 0, "angle": 0, "flip": false}
```

- Named `JointOrigin<n>`: construction geometry of its component, a frame on `geometry` (as an [origin](../topics/joints.md#joint-origins)'s) with `frame_override`, then moved by `angle` about and `offset` along its z axis and turned over by `flip`. `offset` and `angle` are its only offsets.
- Its datum is a plane with that frame (the `datums` query; a sketch can be placed on it); joints use it as `"F9"`. Where a feature wants a line or a point (a construction axis or point, a pattern's axis, a Flex item's node, a Curve on Face's end), `"F9"` is its z axis through its origin, or its origin, as a derived part's mount frame is. It has a light bulb like construction geometry (`set_feature_visible`), not a joint's eye.
- With `mount` it is a mount frame of the part ([Mount frames](../topics/mount-frames.md)); its `pitch`, `cells` and `footprint` are numbers or values of the parameters.

## What recompute does

A **unit** is a top-level occurrence of the joint's component (the one its path starts with) with those its rigid groups join to it ([Rigid groups](../topics/rigid-groups.md)); it moves as one rigid body. A unit is fixed when a member is grounded; the component's own geometry (an empty path) is fixed too.

At its point of the timeline, a joint resolves its frames (in the components its paths end in, with that point's bodies, sketches and construction geometry) and the joint solver solves it together with the joints in effect before it in the same component that share moving units with it, directly or through each other, from where the occurrences are at that point:

- **Open chains.** What needs no iteration is placed first, in timeline order: a joint between a side that is fixed (or joined to something fixed by the joints before it) and one that is not moves the free side, with every unit joined to it so far, so that the joint holds at its driven values and, for free motions, at its `start` values, else at the values nearest to where it is; between two free sides side `a` moves onto side `b`. An open chain needs nothing else.
- **Loops.** Joints that close a loop are iterated: the units move as little as possible (turns weighed by the size of the joints' layout) until every joint holds, driven motions at their values and free motions within their limits.
- **A joint moves only what it needs to hold.** The joints before it that hold where the occurrences are (driven motions at their values, free ones within their limits) are placed again at the values they are at, not at their `start` values. Units that hang on the rest only by such joints (one joint cuts them off from everything fixed, from the joint's own sides and from joints that motion links couple) are left out of the solve and move as the unit they hang on moves: a component an earlier joint holds on a body keeps its place on that body, also when a loop the new joint closes turns the body. Only top-level units that are not flexible occurrences hang so. Driven values still apply: an earlier joint whose driven motion is not at its value is solved with the new one.
- **A unit held to something fixed stops the solve** as a grounded one does: a top-level unit that rigid joints before the new one (that no motion link couples) join to the component's own geometry, to a grounded unit or to a unit held so, and that hold where the occurrences are, is fixed in the solve. A new joint on it moves only its other side, and the joints beyond it do not come into the solve: a later joint does not pull back a part that an earlier joint held on an occurrence held so (rigidly to the origin, not grounded) and that a move or captured position placed elsewhere afterwards. A joint that does not hold where the occurrences are holds nothing so, and neither does a joint whose motions are all driven (its values can change, and a later joint that contradicts them fails naming it): they are solved with the new joint.
- **Pattern copies stay.** A copy that a Rectangular, Circular or Path Pattern, a Mirror of components or Pattern at Points places stays in the joint solves of the component it is placed in as a grounded occurrence does, as a pattern of bodies' copies (the component's own geometry) do, so that it stays in line with the others: a joint on a copy moves its other side, the occurrences a rigid group joins to a copy stay with it, and a copy inside a flexible occurrence stays with that occurrence. The pattern's source is an occurrence like any other, and a Move of occurrences moves a copy.
- **Ground.** Ground (`ground_occurrence`) keeps an occurrence where it is from then on: grounded before a joint, it stays and the joint moves its other side, also when it is the first pick. Grounding after a joint moved it keeps it where the joint put it while the joint is there; it does not put it back. Deleting the joint, undo or a Move with the occurrence's own placement do.
- **Placements.** The units that moved get placement changes of the joint feature (each occurrence's placement set), applied as `move_occurrence`'s are; the occurrences' own placements stay the starting ones (`state` `placed`, `moved`; `satisfied` when nothing had to move). Placements set by joints are not cached: grounding, ungrounding and moving an occurrence recompute them.
- **Placed again later.** A joint whose moving occurrence a `move_occurrence` or `capture_position` later in the timeline places again warns, the occurrence its place: `Pin:1 is placed again by a move later in the timeline, so it does not stay where this joint puts it` (… by a captured position …; the detail names the feature).
- **At the marker** each joint reports its frames and values where the occurrences are; a later feature that moved a side (a `move_occurrence`) leaves `values` null and `solved` false.

### Joints that cannot hold

- **Sides that cannot move.** Joints whose sides cannot move only hold or fail, saying in words, with the components' names, what holds each side: `neither side can move (Pin:1 is grounded, and Plate:1 is in a rigid group with Base:1, which is grounded) and the joint does not hold`, `both sides move as one (a rigid group joins Pin:1 and Pin:2) and the joint does not hold`, or `… is not at its position`. A side cannot move when it is the component's own geometry (`an origin on Box's own geometry does not move`), when its unit has a grounded member (`Pin:1 is grounded`, `… is in a rigid group with Base:1, which is grounded`), when it is a pattern's copy (`neither side can move (Seed:3 is a copy that its pattern places, and Shell:1 is grounded) and the joint does not hold`; one in a rigid group with copies: `Pin:1 is in a rigid group with Seed:3, a copy that its pattern places`), or when joints before it that let nothing move (rigid ones, or those whose motions are all driven and in no motion link) join it to such a unit (`Plate:1 is joined rigidly to Base:1, which cannot move`; through a joint whose motions are driven, a slider at its position, in words that name that joint: `Plate:1 is held at its driven position by Joint1 on Base:1, which cannot move`). A carriage BUILD placed that a Rigid joint or a Rigid Group joins to another carriage is not held so: it follows the other (*BUILD: carriages that move together*). The error's places are the occurrences that hold them (`{"kind": "occurrence", "path": "O1/O4"}`, the path of uids from the root; the application paints every body the occurrence places).
- **Both sides in one rigid placement.** A joint or constraint row whose two sides lie on different parts of one rigid placement in the feature's component (both sides move as one), where this design can make that placement Flexible and Flexible would let the parts move apart (no rigid group of its component joins them, not both grounded there), says so and points to Flexible: `both sides move as one (both are in Switch:1, which is rigid; select Flexible on its row in the Browser so that its parts move apart)` (`one_unit`, `flexible_would_free`).
- **Joints that work against each other** fail the joint feature, which moves nothing. The message says in words which joints work against each other, by the names the timeline shows, and what to do: `Joint1, Joint2 and Joint3 work against each other and cannot all hold: free a motion of one of them, or remove one of them`; with driven positions among them `Joint1 and Joint4 cannot all hold at their positions: free a motion of one of them, remove one of them, or drive only one of them`. A loop that cannot close from where the occurrences are (lengths or limits keep it apart): `Joint1, Joint2, Joint3 and Joint4 cannot all hold from where the occurrences are, as limits or sizes keep them apart: change a limit or a size, …`. The error's places are the joints (`{"kind": "joint", "feature": "F7"}`), painted as the pointer over a joint's Browser row draws it. The detail (the queries' `error`) keeps the solver's analysis: `over-constrained: Joint1 (at its rz position), Joint2 and Joint4 cannot all hold` (the rank analysis of the joints' equations, newest last; `at its … position` names driven values in the contradiction), or `the joints cannot all hold (Joint1, Joint2, Joint3 and Joint4) from where the occurrences are: …`. The joints after it are solved without it.
- **Working against each other through a rigid placement.** When the joints and constraint rows of a solve work against each other (the solver finds them conflicting, `solve_error`) and their sides lie on different parts of one rigid placement in the feature's component that Flexible would free (`flexible_would_free`, taken across the sides of all of them as it is for one joint's two: this design can make the placement Flexible, no rigid group of its component joins the parts, and they are not all grounded there), the failed feature's notice names those parts and the placement and points to Flexible on its row: `Joint1 and Joint2 work against each other: Component2:1 and Component2:2 both move with Subroot:1, which is rigid; select Flexible on its row in the Browser so that its parts move apart` (`… all move with …` for three or more parts; `rigid_placement_between`). Its places are the relations and the placement. The detail for agents (`error`: `over-constrained: … cannot all hold`) stays the solver's analysis. The same words come for Joint, As-Built Joint and Constraint Set rows, which share the message; a Rigid Group's own hold never gives them, as a member picked inside a rigid placement joins nothing. Other conflicts keep their own words, and the Joint command asks nothing for a local rigid subassembly (message only).

### What a joint moves in a sub-assembly

A joint, an as-built joint, a rigid group or a constraint set moves, joins or holds only the units of its own component ([The component that holds the picks](../topics/joints.md#the-component-that-holds-the-picks)).

- A path below a top-level occurrence only locates geometry: the joint moves the top-level occurrence (the whole sub-assembly) with every occurrence inside it at its own placement there, never an occurrence inside it; joints inside a sub-assembly are the sub-component's own features, solved in its coordinates. A Rigid Joint made in the root between a half of a shell (`Shell:1/Upper:1`) and a part beside it moves the part when the part is the free first side (`a`), and the whole shell, both halves with it, when the half is (or when the part cannot move). Nothing else moves: other occurrences, the root's own bodies (a Circular Pattern of bodies included) and the joint's own component's origin stay. The preview's `placements` list exactly what the commit moves; undo, the joint's deletion and a reopen leave every placement as it was before the joint.
- A flexible occurrence is the exception ([Flexible subassemblies](../topics/flexible-subassemblies.md)): a path through it to an occurrence its component's joints move, or to a free part of it, moves that occurrence, for the flexible occurrence alone.

## Joint commands and queries

| Command | Fields | Result |
|---|---|---|
| `add_joint` | `kind`, `slide_axis`, `a`, `b` ([origins](../topics/joints.md#joint-origins): `occurrence` by uids or names from the component, `geometry`, `direction`, `frame_override`), `x_offset`, `y_offset`, `offset`, `angle`, `flip`, `limits`, `position`, `start` (numbers: where the free motions start, as the definition's; `{"tz": 0, "rz": 0}` puts a cylindrical joint's origins together as the Joint command does), `offset_from` (per offset `{"a", "b"}`, origins as `a` and `b` take them: [Offsets measured from faces](../topics/offsets-measured-from-faces.md)), `gap` (between two threaded ends: [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)), `name` (default the next `Joint<n>`), `component` (uid or name; the active one when left out) | `uid`, `name`, `parameters` (created), `state`, `solved` |
| `add_as_built_joint` | `kind`, `slide_axis`, `a`, `b` (occurrence paths from the component, uids or names), `origin` (an origin, with `direction` when on a point), `limits`, `position`, `slide_direction` (occurrence by uids or names), `slide_reverse` (default false), `name`, `component` | the same; `relative` recorded from the placements at the marker |
| `drive_joint` | `joint` (uid or name; of a shared name the only joint, [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)), `values` (per motion a [value](../topics/values.md), or null to take the position away), `occurrence` (optional: a flexible occurrence of the joint's component, or one the joint moves inside through flexible occurrences nested in it; [Flexible subassemblies](../topics/flexible-subassemblies.md)) | `uid`, `parameters` (created), `state`, `values`; with `occurrence`: `uid`, `occurrence`, `parameters` (empty), `values` (its values there), no `state`; where a contact set stopped it also `contact` (the two bodies, `message` `stopped at contact: …`, `fraction`: how far it went, 0 to 1) and `warnings` (that message); one undo step `Drive Joint1` (`Drive Joint1 in Hinge:1`) |

```json
{"cmd": "drive_joint", "joint": "Joint1", "values": {"rz": "crank_angle", "tz": null}}
{"cmd": "drive_joint", "joint": "Joint1", "occurrence": "Hinge:1", "values": {"rz": "90 deg"}}
{"cmd": "add_joint", "kind": "rigid",
 "a": {"occurrence": "Rail:1", "geometry": {"body": "F4.b0", "edge": "E{…|…}"}},
 "b": {"occurrence": "Base:1", "geometry": {"body": "F2.b0", "edge": "E{…|…}"}},
 "x_offset": 6, "y_offset": "4 mm", "offset": -30}
```

- **`drive_joint`** edits the joint's `position`: a parameter (`crank_angle`) makes the mechanism follow the parameter (one worked out from a driven dimension of an earlier sketch too, in the undo step that changes what the dimension measures). A value outside the motion's limits is refused (`the position of rz is outside its limits`), and so is a motion that follows a cam (`tz follows the cam of MotionLink1: drive Cam1 instead`). The motions that motion links couple to a driven one let their own positions go and follow it. A joint of a linked design is refused, as the linked design changes only with its file (`Hinge box is linked from boxes/hinge-box.mitcad; it changes only with that file`); its occurrence made Flexible drives it with `occurrence`.
- **`drive_joint` with `occurrence`** drives the joint for that flexible occurrence alone: the values are the occurrence's own (the design file's occurrence `flexible` `position`), the joint's own definition and the other occurrences stay. A value past the joint's limits is refused as the joint's own drive refuses it (`the position of rz is outside its limits`), for every flexible occurrence. Refused for an occurrence that is not flexible (`Hinge:1 is not flexible: make it Flexible to drive Joint1 in it alone`), a joint of another component that does not move inside it (`Joint1 is not a joint of Bracket, which Hinge:1 places`) and a motion the joint does not have (`the joint has no free motion tx`).
- **Contact sets.** With contact sets, `drive_joint` (with or without `occurrence`), `drag_occurrence` and `joint_drag` move from where the joint is toward the values and stop where bodies of a set touch: the positions are then where it stopped (numbers) ([Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)).
- **Deleted and copied.** `delete_occurrence` deletes the joints, as-built joints and rigid groups that name an occurrence that is gone, with what depends on them; they are in its `deleted`. Copies of components (`paste_new`, an inserted copy) take their joints along, naming the copies' occurrences.

| Query | Fields | Result |
|---|---|---|
| `joints` | `dof` (default true; false leaves the degrees of freedom out, for a caller that only wants the joints and their motions) | `joints`: every joint and as-built joint in timeline order: `uid`, `name`, `type`, `kind`, `slide_axis` (sliders), `component`, `a` and `b` (`occurrence` (path name), `path` (uids) and what the side is on: [What each side of a joint is on](../topics/joints.md#what-each-side-of-a-joint-is-on)), an as-built joint's `origin`, `slide_direction` (as `origin` is given) and `slide_reverse`, `motions`, `limits` (per motion `min`, `max`, `rest` as values, `"return_on_release": true` for such a motion), `position` (per driven motion its value), `status` and `error` (the feature's), `level` and `notices`, `state` (`placed`, `satisfied`, or the status: `failed`, `suppressed`, `rolled_back`), `solved` (it holds at the marker), `message` (when it does not: `the joint does not hold at the marker: a later feature moved a side`), `moved` (occurrences placed), `values` (per free motion, at the marker; null when the joint does not hold there), `within_limits`, `beyond_limits` (the motions past their limits), `frames` {`a`, `b`: `origin`, `x_axis`, `y_axis`, `z_axis` in the joint's component, at the marker; an as-built joint's motion frame as each side carries it, turned along its `slide_direction`}, `offset_from` (per offset measured from faces, `a` and `b` as the sides are listed) and `offsets` (`x_offset`, `y_offset`, `offset`: the plain offsets along the joint's axes the joint is placed with, what its offsets and their references give; [Offsets measured from faces](../topics/offsets-measured-from-faces.md)), `threads` (of two threaded ends; [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)); `rigid_groups`: `uid`, `name`, `component`, `occurrences` (each member's occurrence, the last of its path), `paths` (the members' paths from the component), `names`, `active`, `status`, `error`, `level`, `notices` ([Rigid groups](../topics/rigid-groups.md)); `constraints`: every constraint set in timeline order: `uid`, `name`, `type`, `component`, `rows` (`row` from 1, `type`, `a` and `b` (and `a2`, `b2` when given) as a joint's sides, `holds` at the marker, `value` of a row with limits, `moved_off_by`: the uid of the later feature that moved a row that held off it, [Constraint rows a later Move moves off](../topics/assembly-constraints.md#constraint-rows-moved-off-later)), `status`, `error`, `state` (`placed`, `satisfied`, or the status), `moved`, `solved` (every row holds) ([Assembly constraints](../topics/assembly-constraints.md)); `links`: per motion link `uid`, `name`, `type`, `component`, `coupling`, `a` and `b` (`joint`, `name`, `motion`; `occurrence` and `occurrence_name` for a joint inside a flexible occurrence), `reverse`, `status`, `error`, `state` (`placed`, `satisfied`, `failed`, `suppressed`), `solved` (b follows a at the marker), `ratio` (a linear coupling's b per a), `offset`, `values` (`a`, `b` at the marker), `moved` ([Motion links](../topics/motion-links.md)); `dof` (left out with `"dof": false`): per component with joint features (and each parent of a flexible occurrence), `component`, `total`, `overconstrained`, `redundant` and `conflicting` (joint uids), `units` (`occurrences` moving as one, `names`, `grounded`, `dof`, `mobile`, `joints`, `held` (why a part BUILD placed does not drag, in words), `under` (the flexible occurrence it lies in) and `within` (nested: the chain of flexible occurrences' uids, outermost first)); `flexible`: per flexible occurrence `occurrence`, `name`, `component`, `parent`, `values` (its own values of its component's joints at the marker, per joint uid) ([Flexible subassemblies](../topics/flexible-subassemblies.md)) |
| `joint_dof` | `occurrence` (uid, name or path) | in its parent component: `occurrence`, `name`, `component`, `grounded`, `group` (the occurrences moving with it), `dof`, `mobile`, `motions` (none when grounded, all six without joints, its joint's with one, null with more), `joints` (`uid`, `name`, `kind`, `other` (the other side's path name, the component's name for its own geometry), `motions`), `held` (why a part BUILD placed does not drag, in words; null otherwise). Refused in words where the timeline marker is before the pattern that places the occurrence, or that pattern has no result, and where the component's joints cannot be analysed |
| `joint_frame` | `occurrence` (a path from `component`, uids or names; empty: its own geometry), `geometry`, `direction`, `frame_override`, `component` (the root when left out) | the frame the origin gives at the marker, placed by the path into `component`'s coordinates: `origin`, `x_axis`, `y_axis`, `z_axis`; `component` (the one the path ends in) and `local` (the frame in its coordinates); refused for geometry of another component than the path's |

- **Degrees of freedom are exact**: the rank of the joints' equations where the occurrences are (the joint solver's analysis; driven values left out). `total` is what all units can do together (6 per unit that is not grounded less the rank); a unit's `dof` is what it can do with the other units held where they are, 0 when grounded. A four-bar linkage has `total` 1 while each link alone has 0. A unit is `mobile` when it moves in some motion of all units together (the others free too): each link of the four-bar linkage is; a unit rigidly joined to the component's own geometry or to a grounded one is not (nor is a grounded one), and a drag of it moves nothing. `redundant` lists joints whose equations repeat earlier ones (they hold: two hinges on one axis, the closing joint of a planar loop), `conflicting` those that contradict earlier ones where the occurrences are; `overconstrained` when either is not empty. Only joints that recomputed count. Inside a flexible occurrence, units are listed with `under` ([Flexible subassemblies](../topics/flexible-subassemblies.md)). Their analysis takes seconds in a large assembly. A component's answer is kept until its joints, constraints, motion links, rigid groups, grounding, flexible occurrences or placements change; a caller that does not need it leaves it out with `{"query": "joints", "dof": false}`.

### What each side of a joint is on

The `joints` query says what each side of a joint is built on, so that the application can highlight it (app/COMMANDS.md, "Joints", *Joint highlight*) without reading the definitions:

- A `joint`'s `a` and `b`, and each constraint row's `a`, `b` (and `a2`, `b2` when given), have besides `occurrence` and `path`: `geometry`, the reference as the definition stores it (`{"body", "face"}`, `"F9"`, `"xy"`, `{"point": [x, y, z]}`, `{"mount": "F7:mount(end_a)"}`, …); `on`, what it is: `face`, `edge`, `vertex`, `body`, `sketch_curve`, `sketch_point`, `origin` (an origin plane, axis or the origin), `construction` (a construction plane, axis or point), `joint_origin`, `fixed` (a fixed plane, axis or point: in no geometry) or `mount` (a derived part's mount frame, BUILD); `direction` and `frame_override` when the side has them, as the definition has them; and `component`, the component the path ends in (the feature's own for an empty path; left out when the path leads nowhere).
- An `as_built_joint`'s `a` and `b` have `on` `occurrence` and their `component`; its motion origin, when it has one, is `origin`, and its slider's line `slide_direction`, each a side as above.

```json
{"name": "Joint1", "kind": "revolute", "component": "C0",
 "a": {"occurrence": "Pin:1", "path": ["O2"], "component": "C2", "on": "face",
       "geometry": {"body": "F4.b0", "face": "F4:start(r{…})"}},
 "b": {"occurrence": "Plate:1", "path": ["O1"], "component": "C1", "on": "face",
       "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"},
       "frame_override": {"origin": [5, 5, 10]}},
 "frames": {"a": {"origin": [20, 20, 10], …}, "b": {…}}}
```

## The component that holds the picks

A joint, an as-built joint, a rigid group or a constraint set moves, joins or holds only the units of its own component. Made in a sub-assembly, it cannot place that sub-assembly in its parent; made in the parent (`add_feature`'s or `add_joint`'s `component`), the same joint moves the sub-assembly's occurrence whole, its own joints and rigid groups kept ([What a joint moves in a sub-assembly](../topics/joints.md#what-a-joint-moves-in-a-sub-assembly)). The `joint_holder` query finds the lowest component that holds every pick, so that the application can offer it (app/COMMANDS.md and app/COMMANDS-2.md, "The component that holds the picks"):

| Query | Fields | Result |
|---|---|---|
| `joint_holder` | `occurrences` (two or more: each pick's occurrence path from the root, uids or names; `""` for the root's own geometry), `component` (the one compared with it; the active one when left out) | `component` (the holder's uid) and `name`, `path` (the occurrence path from the root that places it, uids; `""` for the root), `active` and `active_name` (the component compared), `relation`, `picks` (per pick, in order: `path` from the holder, `top` the holder's top-level occurrence it lies in, null for the holder's own geometry, `occurrence` its name, `name` its component's name, the holder's for its own geometry), with `inside` also `whole` (a component name) and `whole_occurrence`; `error` when no joint joins the picks even there; `editable`, `linked`, `linked_name` and `flexible` ([The holder in a linked design](../topics/joints.md#the-holder-in-a-linked-design)) |

- `relation`: `same` (the compared component is the holder), `inside` (it is placed under the pick of `whole_occurrence`: a joint made in it moves only its own parts, one made in the holder moves `whole` as a whole), `above` (it holds the holder: every pick lies in one of its top-level occurrences, which a joint made in it moves only whole) or `apart`.
- `error`, in words: every pick on one occurrence (`both picks are on Pin:1: a joint joins two different components`). A rigid group that joins both sides in the holder is not found here: the joint's recompute says so (`both sides move as one (a rigid group joins …)`).
- Refused: fewer than two picks, a path that does not lead from the root (`no occurrence Frame:1/X`).

```json
{"query": "joint_holder", "occurrences": ["Roller:1/Shaft:1", "Frame:1"]}
{"component": "C0", "name": "Root", "path": "", "active": "C1", "active_name": "Roller",
 "relation": "inside", "whole": "Roller", "whole_occurrence": "O1",
 "picks": [{"path": "O1/O2", "top": "O1", "occurrence": "Roller:1", "name": "Roller"},
           {"path": "O5", "top": "O5", "occurrence": "Frame:1", "name": "Frame"}]}
```

### The holder in a linked design

The `joint_holder` query also says what the holder allows, so that a joint or constraint of the root between two parts of a design linked whole and rigid is not offered in the linked design, which would refuse it as read only:

| Field | Meaning |
|---|---|
| `editable` | Whether a feature can be made in the holder from this design: false for a linked design, a component inside one and the assembly around a design edited in place. |
| `linked`, `linked_name` | The linked design the holder is or is part of (uid, name); left out for a component of this design. |
| `flexible` | With `relation` `above` (the compared component holds the holder further up) and no `error`: `occurrences` and `names` (the placements from the compared component down to the holder, outermost first), `make` and `make_names` (those not Flexible yet), `free` (true when none is to be made and nothing holds the picks: a feature of the compared component moves them as they are) and `held` (why, with them all Flexible, it still could not, in words with component names only). |

`held` says, for instance, `Cap:1 is rigid in Switch, which changes only in its own design` (a placement inside a linked design is Flexible as the design has it), `a rigid group or a rigid joint of Switch holds Base:1 and Cap:1 together` (the holder's own rigid groups and rigid joints, through each other, hold every pick in one set), or, when no pick moves, why each does not (`Base:1 is grounded in Switch`, `a pattern of Switch places …`, `Switch's own geometry moves only with Switch:1`, a placement made Flexible by MitCad 0.63.0 or earlier).

```json
{"query": "joint_holder", "occurrences": ["O1/O3", "O1/O4/O6"]}
→ {"component": "C1", "name": "Switch", "path": "O1", "relation": "above", …,
   "editable": false, "linked": "C1", "linked_name": "Switch",
   "flexible": {"occurrences": ["O1"], "names": ["Switch:1"], "make": ["O1"],
                "make_names": ["Switch:1"], "free": false}}
```

Two messages point to Flexible: a joint or constraint row with both sides in one rigid placement ([Joints that cannot hold](../topics/joints.md#joints-that-cannot-hold)), and Pose Component and Pose by Move on a part of a linked design, refused (`check_posable`: `Cap is part of Switch, which is linked from …; it changes only with that file`), which add a sentence when the linked design is placed once in a component this design changes: `To move its parts in this design, select Flexible on Switch:1's row in the Browser and place them with joints and constraints`, or, Flexible already, `Switch:1 is Flexible: drag its free parts, or place them with joints and constraints of this design`. The app's linked notice shows it after its own words, beside Edit in Place. A Rigid Group of the root reaches the free parts of a Flexible placement too ([Rigid groups on the parts of Flexible placements](../topics/rigid-groups.md#rigid-groups-inside-flexible-placements)), and its question offers Flexible as a joint's does.

## Joint references through copies

What re-points a joint's references keeps its origins, their directions and an as-built slider's line together.

- The joints, as-built joints, assembly constraints, bound lengths, edge frames, motion links' frames, Envelopes, wood joints, Mortises and Tenons, Pocket Inserts, and patterns and mirrors of components of the outer components whose occurrence paths lead through that occurrence then name the copy's occurrences after it, and the geometry at the end of such a path the copy's features; so do their links to geometry ([Links between components](../topics/component-links-in-copies-and-moves.md)). Paths through the other occurrences of the original component keep its occurrences. What is copied from before such a feature goes right before it in the timeline (a feature names earlier features only), the rest at the marker. One undo step takes all of it back. A side whose path still leads through an occurrence that places another component fails with the side's name (`Origin A cannot be found: …`, [Joint origins](../topics/joints.md#joint-origins)).
- **`replace_component`** matches an origin's `direction` as it matches the origin's geometry (by name, else by place, faces, edges and vertices shared with the other references; construction geometry, sketch curves and mount frames by the feature map, a frame by its own name ([How mount frames are paired](../topics/how-mount-frames-are-paired.md)); an origin axis or a fixed axis of the occurrence stays) and reports it as a row of `references` of its own, `slot` `a: direction` (`b: direction`, `origin: direction`), with `matched` and a `message` in words: `its direction is along the replacement's edge of the same name`, or, unmatched, `the replacement has no edge that matches its direction by name or by place; the direction is lost, and the joint fails until it is given a new one`. An unmatched direction is marked as the origin's geometry is (on a face of the replacement no face is), so the joint stays and keeps its direction field; it then fails with `the geometry its direction was along is gone: its component was replaced or its file changed, and nothing there matches it; pick a new direction in Edit Joint` (also for a face a linked design read again does not have). An as-built slider's line is matched as slot `slide direction`.

## Joint drags

| Query | Fields | Result |
|---|---|---|
| `joint_drag` | `occurrence` (uid, name or path from the root; a path through a flexible occurrence, `Hinge:1/Arm:1`, drags in its parent, for the flexible occurrence alone, [Flexible subassemblies](../topics/flexible-subassemblies.md)), `point` (the grabbed point, in the parent component's coordinates, moving with the occurrence; its origin when left out), `from` (where the contact sets are checked from: the last answer's `reached` of the same drag; `point` when left out), and one of `target` (a point) and `ray` (`origin`, `direction`: the pointer's ray, [Drags that follow the pointer](../topics/joints.md#drags-that-follow-the-pointer)) | `placements` (the occurrences that would move: `occurrence`, `name`, `transform` rows in the parent component), `values` (per joint uid of the parent component, its motions' values), `design` (each moved path from the root and its 4 x 4 `transform` in the design), `reached` (where the grabbed point was pulled to), `contact` (where a contact set stopped it, as `drive_joint`'s without `fraction`); inside a flexible occurrence also `flexed` (per occurrence moved there: `flexible` (the flexible occurrence), `occurrence`, `name`, `transform`; `within`, the chain of flexible occurrences, outermost first, when nested) and `flexible_values` (per flexible occurrence, per joint uid, its motions' values); changes nothing |

| Command | Fields | Result |
|---|---|---|
| `drag_occurrence` | as `joint_drag` | as `joint_drag`; one undo step `Drag Pin:1`, none when nothing changes |

```json
{"cmd": "drag_occurrence", "occurrence": "Rocker:1", "point": [130, 0, 0], "target": [140, -10, 0]}
{"cmd": "drag_occurrence", "occurrence": "Hinge:1/Arm:1", "point": [50, 0, 0], "target": [0, 50, 0]}
```

- **`joint_drag`** pulls `point` toward `target` while every joint in effect at the marker in the occurrence's parent component holds (driven motions follow like free ones, limits hold), moving the other units as little as possible: as near as the joints let it. For a UI's drag preview: call it per pointer position, then `drag_occurrence` on release. The application's drag previews are `joint_drag` queries run off the UI thread ("Contact-checked drags").
- **What does not drag.** A grounded occurrence (`Crank:1 is grounded`); a pattern's copy (`Seed:3 is placed by its pattern; edit the pattern to move it`); a unit that is not `mobile` moves nothing. The joints BUILD placed its parts with keep their driven values, and a part BUILD placed does not drag (`Arm:1 stays where it was placed: move it with Placement`), but a carriage on its rail (*BUILD: drags and travel limits*). A part of a linked design moves only inside a flexible occurrence of it, for that occurrence alone. Points that are not finite are refused (`the points must be finite`), and so is a drag without `target` or `ray` (`give target or ray`) or with both (`give target or ray, not both`).
- **Inside a flexible occurrence** the drag moves the occurrences its component's joints move, and its free parts, for the flexible occurrence alone ([Flexible subassemblies](../topics/flexible-subassemblies.md)); the release check covers them ([The release check covers flexible occurrences](../topics/flexible-subassemblies.md#the-drag-release-check-in-flexible-ones)).

### What a drag keeps

`drag_occurrence` keeps where `joint_drag` puts the occurrences:

- Their own placements become the dragged ones, each made a rotation and a translation (a placement with no rotation near it moves nothing); every driven motion that moved is driven to its new value (its `position` becomes the number), and a joint whose free motions moved keeps their new values as its `start`. The joints before the marker then reproduce the dragged placements. A drag of a joined occurrence takes its Assembly Pose away ([Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)).
- **Placed by a feature.** An occurrence a `move_occurrence` or `capture_position` before the marker places keeps its own placement: the drag is kept when the joints, with their start values, put it where the drag left it, else refused (`Pin:1 is placed by Move1 in the timeline; capture the position instead`).
- **Placement read by linked geometry.** An occurrence whose own placement a feature before its first joint reads through linked geometry keeps its own placement too: a sketch on a face of another component (its `plane_link`), a linked projection, or another link whose source or target path goes through the occurrence (past the part both paths share). That placement places the linked geometry in the occurrence's component (`T = placement(target)⁻¹ · placement(source)`), so writing it would move the sketch, and the body made from it, the other way in the component. The joint keeps the drag's free motions as its `start` values and places the occurrence where the drag left it, and the release check refuses the drag, naming the joints that would not hold, when the recompute in timeline order puts it elsewhere. This applies when that first joint is a Joint (an as-built joint or a constraint set takes where the occurrence is from its own placement, which the drag writes). The linked sketch stays where it is in its component, the saved design keeps the joint's start values, and undo and redo bring the poses back.
- **Relations that would fail.** A drag after which a joint, as-built joint, rigid group, constraint set or motion link that held would fail, recomputed in timeline order, moves nothing: `Arm:1 was not moved: where the drag would leave it, AsBuiltJoint1 would no longer hold (AsBuiltJoint1: over-constrained: …)`. (An as-built joint whose motion origin is on another occurrence is one such: the drag cannot know that its axis moves with that occurrence.)
- **The release keeps what the preview showed.** After the recompute in timeline order, every occurrence the drag moved (also one no `move_occurrence` or `capture_position` places, and one inside a flexible occurrence) must be where the drag left it, within the model's geometric tolerance (0.01 mm, 1e-5 in its rotation's entries), else the drag is refused atomically (no undo step, every placement and feature as it was), naming the joints and rows on the moved occurrences that do not hold: `Cap:1 was not moved: recomputed in timeline order, Joint1 would not hold, and Cap:1 would not stay where the drag leaves it` (several: `… Joint1 and Joint2 would not hold together, and …`; none found: `… the joints would not keep Cap:1 where the drag leaves it`). Motions that return on release are exempt: they put what they move at their rest values instead. Joint limits and contact stops hold, a cancel changes nothing, and a kept drag is a single undo step.

### Drags start where the components are shown

`joint_drag` and `drag_occurrence` start from the placements at the marker, the pose the design shows. When a joint or constraint row the drag holds (those in effect in the component the drag is solved in) does not hold there, for example a slider whose side a later alignment moved off it, or alignments that contradict each other, the drag solver would jump to another pose of the joints at the first move, before any travel. Such a drag is refused before it moves anything, naming the joints and rows that do not hold:

```json
{"query": "joint_drag", "occurrence": "Cap:1", "point": [1, 0, 7.584], "target": [1, 0, 7.584]}
```

refused with `Cap:1 cannot be dragged: Joint1, Constraint1 row 1 (align) and Constraint3 row 1 (align) do not hold together where the components are, so the drag would make them jump; edit or suppress one of them` (one name: `… Joint1 does not hold where the components are, so the drag would make them jump; edit or suppress what conflicts with it`). The check asks the solver for a drag without travel (the grabbed point pulled to itself) only when a relation does not hold, and refuses when that drag would move an occurrence by more than 0.01 mm or 1e-5 in its rotation's entries (the model's geometric tolerance): rounding of a joint that holds to a few micrometres does not refuse. `drag_occurrence` refuses with the same text, with no undo step and nothing moved. The app's drag preview shows the refusal in the status bar, as other refused drags (app/COMMANDS.md, "Drags start where the components are shown").

Command scripts (`mitcad-cli run`) can expect such refusals: `{"expect": {"query": {...}, "error_contains": "…"}}` (without `"feature"`) expects the query refused with that text, and `{"expect": {"command": {...}, "error_contains": "…"}}` the command refused with it, no undo step made and every occurrence where it was.

### Drags that follow the pointer

`joint_drag` and `drag_occurrence` take the pointer's ray instead of a `target` point: `ray` {`origin`, `direction`}, in the dragged occurrence's parent component's coordinates (as `point`), `direction` any length but not zero. One of `target` and `ray` is given; a ray without a direction or with a number that is not finite is refused (`the ray must be finite and have a direction`).

```json
{"query": "joint_drag", "occurrence": "Component2:1", "point": [100, 75, 40],
 "ray": {"origin": [400, -200, 380], "direction": [-0.577, 0.577, -0.577]}}
```

- The grabbed point goes where the joints let it lie nearest the ray, so that it stays under the pointer where they let it: a planar joint takes it to where the ray crosses the plane it moves in (seen at any angle); a slider to the point of its line nearest the ray; a turn to the angle whose point lies nearest the ray; combinations (a cylindrical joint, a pin-slot, a ball, constraint rows, rigid groups, a part inside a flexible occurrence) to the place they allow nearest the ray. A ray along the plane the point moves in moves it across the ray only, not along it. The answer's `reached` is where the grabbed point went.
- Limits and contact sets stop it as they stop a drag toward a point: with contact sets the way from `from` (the last preview's `reached`) to that place is checked, and the drag stops where the bodies touch. Return on Release, the undo step and the refusals are those of a drag toward a point.
- A `target` point (scripts, MCP) pulls the grabbed point toward it as near as the joints let it. A point on the plane through the grabbed point that faces the viewer is under the pointer only when the joint's motion lies in that plane; the ray is under the pointer wherever the joints let the point go.
- The view's component drag passes the ray at each mouse move and at the release; a free Assembly Pose drag moves by the pointer's motion on the plane facing the viewer.

### Contact-checked drags

A drag checked against active contact sets ([Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)) stops where bodies of a set touch, and goes on from where its last preview ended rather than sampling the whole way from the grabbed point at every mouse move and at the release:

- `from` (in the parent component's coordinates, as `point` and `target`) is the point the grabbed point was last pulled to without a contact. The motion is sampled from `from` to `target` (every 2 mm, at most 16 samples, the step before a contact bisected), so a mouse move or a release that comes soon after a preview checks one or two samples. Left out, it is `point` (the whole way). Pairs that pass through each other where the drag starts (the placements at the marker) are left out; the start is asked only of the pairs that pass through each other at a sample, so a clear way costs one overlap check per sample and pair whose boxes meet.
- The answers have `reached`: where the grabbed point was pulled to, the `target`, or the point short of it where a contact stopped the drag; the application gives it as the next preview's and the release's `from`.
- A cancel of the job (the progress dialog's Cancel, or a preview given up for the release) stops the check between its samples and inside the kernel's overlap boolean (it runs in a progress range whose user break is the job's cancel); the command is then rejected as cancelled and changes nothing.
- The kernel keeps the oriented solids and boxes of the bodies it checked last (16) rather than making them again per call.

```json
{"query": "joint_drag", "occurrence": "Pinion:1", "point": [30, 30, 15], "from": [28.7, 35, 15], "target": [26, 39, 15]}
{"cmd": "drag_occurrence", "occurrence": "Pinion:1", "point": [30, 30, 15], "from": [26, 39, 15], "target": [25, 40, 15]}
```

### Return to the rest value on release

A motion whose limit has `return_on_release` ([Joint feature: joint](../topics/joints.md#joint-feature-joint)) follows a drag within its limits, and when the drag lets go (`drag_occurrence`) it goes back to its `rest` value instead of keeping where the drag left it, like a spring-loaded slide.

```json
{"cmd": "add_joint", "kind": "slider", "a": {"occurrence": "Plunger:1", "geometry": {"point": [0, 0, 0]}},
 "b": {"geometry": {"point": [0, 0, 0]}},
 "limits": {"tz": {"min": 0, "max": "40 mm", "rest": 0, "return_on_release": true}}}
```

- `joint_drag` (the preview while the pointer moves): the motion follows the drag within its limits. The `joints` query's `limits` give `"return_on_release": true` for such a motion.
- `drag_occurrence` keeps no `position` for a motion that returns and the drag moved off its driven value (by more than 1e-6), and takes away a `position` the joint had for it (one left by an earlier drag or `drive_joint`), so the motion is at its `rest` value; a flexible occurrence's own position for it is taken away the same way. A motion the drag did not move keeps its position. The answer's `values` give the rest value for it.
- A drag that moved nothing but such motions leaves every occurrence's own placement as it was, and its answer's `placements` are empty; when no position had to be taken away it changes nothing and makes no undo step. A drag that also moved other joints keeps their values, their starts and the placements, and an occurrence a feature before the marker places may then stay where it was as well as go where the drag left it.
- `drive_joint` and Animate Joint treat such a motion as any other: a position given to it holds it there until a drag moves it.
- Without `return_on_release` a drag keeps where it leaves the motion.

## Animate Joint's frames

| Query | Fields | Result |
|---|---|---|
| `joint_poses` | `joint` (uid or name), `motion` (one of its free motions), `values` (numbers: mm for a slide, radians for a turn), `occurrence` (optional: a flexible occurrence the joint moves inside, its component's joint or one of a flexible occurrence nested in it; [Flexible subassemblies](../topics/flexible-subassemblies.md)) | `frames`, one per value: `placements` (the occurrences placed elsewhere in the design than the document places them: `path` of uids from the root, `transform` 4 x 4 in the design, as a preview's `placements`), `values` (per joint uid of the joint's component, its motions' values; with `occurrence`, the occurrence's joints' values there); changes nothing |

```json
{"query": "joint_poses", "joint": "Joint1", "motion": "rz", "values": [0.1745, 0.3491, 0.5236]}
```

- Each frame is the joint solver's alone, as `joint_drag` solves a drag: the joints in effect at the marker in the joint's component, with `motion` driven to the value (held within its limits) and the motions that motion links couple to it following (their own positions let go, as `drive_joint` lets them go), solved from the frame before (the first from the placements at the marker). Nothing is recomputed: the shapes, and the joints of other components, stay as they are, so a frame costs a solve, not a recompute and new meshes. Animate Joint asks for all its frames at once and moves the bodies it shows.
- With `occurrence`, the joint moves inside that flexible occurrence, for it alone, as `drive_joint` with that occurrence drives it: solved in the occurrence's parent with the occurrence held. Refused for an occurrence that is not flexible (`Hinge:1 is not flexible: make it Flexible to animate Joint1 in it alone`) and a joint that does not move inside it (`Joint1 does not move inside Hinge:1`).
- Refused where only a recompute shows the motion, and the application then previews each frame (`drive_joint` with `from`, [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)): while a contact set applies (`contact sets apply: only a recompute checks where the bodies touch`), and when a joint of another component holds an occurrence inside one that moves (`joints of other components hold occurrences that move: only a recompute solves them`). Also refused: a joint that is not in effect at the marker (`the joint is not in effect at the marker`), a motion it does not have, values that are not finite, and values at which the joints do not hold (`the joints do not hold with rz at 95.000 deg`).

## Joints drawn in the view

A joint's or an as-built joint's row has an eye, and so has each component's Joints folder: display state the design keeps, each change one undo step that recomputes nothing (as the folders' eyes). The application draws a drawn joint's frames at the marker.

| Command | Fields | Result |
|---|---|---|
| `set_joint_shown` | `joint` (the joint's or as-built joint's uid), `shown` (true or false) | `{}`; one undo step `Show Joint1` (`Hide Joint1`), none when it is so already |

```json
{"cmd": "set_joint_shown", "joint": "F7", "shown": true}
{"cmd": "set_folder_visible", "component": "C1", "folder": "joints", "visible": true}
```

- `set_joint_shown` turns a joint's own eye on or off. Any other feature is refused (`Sketch1 is not a joint whose frames can be shown`): a constraint set, a rigid group and a motion link have no frame of their own, and a joint origin has its light bulb (`set_feature_visible`). A uid that is not in the design: `F9 does not exist`.
- `set_folder_visible` takes `joints`: the component's Joints folder, `Show Joints`, `Hide Joints`. Unlike the other folders it is hidden until its eye shows it, so a design file without the folder's state draws no joint.
- A joint is drawn while its own eye is on or its component's Joints folder is shown. Its occurrences' visibility, Isolate and the rest decide in the view as for other items.
- The `document` query: `display.joints`, the uids of the joints whose own eyes are on (left out when none; a deleted joint's is dropped), and in `display.folders` a component's entry `"joints": true` while its Joints folder is shown (left out when hidden). Saved in the design file under `display.shown_joints` and `display.folders.<component>.joints_shown`.

## Joints in library designs

A library design whose parts are components joined by joints (a box whose lid turns on a revolute hinge with limits, a folding stand, a clamp) keeps its components and joints when it is inserted, so that its hinge opens and closes in the design with Drive Joint and Animate Joint and its limits hold. It is the mechanism of [A design linked with its components](../topics/a-design-linked-with-its-components.md), for library parts:

- **Linked** (`insert_component` with `library`, the default): a library design that has components placed in its root and at least one joint or as-built joint that is not suppressed comes in as a linked file with components does: the linked component (named after the designation, with its `library` record) holds the root's own bodies (often none: `linked_tree`), each component of the design becomes a read-only component of its own placed as the design places it and grounded as there, and the design's joints, as-built joints, rigid groups and supported constraint sets and motion links are features of the components they belong to, on fixed frames, with their limits. The design is read at rest, in its row. Its mount frames work as for any library part. A design of one component in an empty root comes in as that component ([A design linked with its components](../topics/a-design-linked-with-its-components.md)).
- **Read only, flexible.** Nothing of it is edited here: `drive_joint` of its joints without `occurrence` is refused (`Hinge box is linked from boxes/hinge-box.mitcad; it changes only with that file`). Its occurrence made Flexible (`set_occurrence_flexible`) drives the joints for it alone: `drive_joint` with `occurrence`, drags, Animate Joint; a value past the joint's limits is refused (`the position of rz is outside its limits`).
- **Versions and rows.** `update_library_parts` (another version or row) and `update_links` (opening the design: the part read again at its recorded commit when that design differs from what was saved) update it in place, as Update Link updates a linked file: the joints keep their uids, a flexible occurrence keeps its own values within the new limits, new components and joints come in, and those gone go, with a line for each part kept for this design or own value dropped (in `update_library_parts`' lines, and the load warnings).
- **A copy** (`"link": false`) is the design with its history, its components and joints included: the joints are the copy's own (with the design's names, as a copy's features have) and are driven as an assembled component's are, within their limits.
- **Flat designs.** A library design without joints, also one with components, comes in flat (its bodies in one base feature). A part linked flat stays flat when a later version has joints; insert it again to take them.
- **Script-built designs.** A library's generator makes such a design with commands alone, in a script (`run_script`, `mitcad-cli run`): `create_component` for each part (with its `transform`), the part's features while it is active, `activate_component` of `C0`, `ground_occurrence`, and `add_joint` with its `kind`, origins on the parts (`{"occurrence": "Lid:1", "geometry": {"point": [0, 0, 0]}}`) and `limits`; an `expect` of the `joints` query checks that it holds.

### Joints of library designs with options

```json
{"cmd": "insert_component", "library": {"id": "test-hinges", "url": "https://example.org/hinges.git",
 "rev": "v1.0.0", "component": "hinge-box"}, "parameters": {"Open": "60 deg"}}
```

- **Inserted.** A linked `insert_component` with `library` and `parameters` of a design whose components are joined (components in its root and a joint or as-built joint that is not suppressed) comes in as a design file with components linked with options does ([A design linked with its components](../topics/a-design-linked-with-its-components.md)): the library's component is kept as a library source of the design, configured in the row (`library.config`) and the values, and read with its components, joints, as-built joints, rigid groups, constraint sets and motion links, read only, at rest. A limit given by a parameter (`"limits": {"rz": {"max": "Open"}}`) is the options' value. No derived part makes it: its base feature holds the root's own bodies (often none). Its component is named and recorded as a library part with options is (its designation and row in those options; the record's `rev` the version read). Each insert makes a component of its own.
- **Read only, flexible, within the limits.** Its joints are driven in its occurrence made Flexible (`drive_joint` with `occurrence`), and a value past the limits the options give is refused (`the position of rz is outside its limits`).
- **Its options change in place.** `set_component_parameters` (Edit Options..., undo `Change Options of Hinge box`), a change of this design's parameters its values are bound to, and `update_library_parts` with another version or row read it again in place, as Update Link reads a linked file: its joints keep their uids, a flexible occurrence keeps its own values within the new limits, parts and joints the design read again does not have go with a line. Another version becomes the source the design keeps, configured in the same values; a value its rules do not allow is refused for that part. `update_library_parts` takes such parts alone: change the others apart. `component_options` and `configure` show its options as a linked file's.
- **Opening** does not read it from the library: its source is the one the design keeps, as for a part with options made by a derived part.

### Joints between the parts of a library design

A library design with `parts` ([Library designs of several parts](../topics/component-libraries.md#library-designs-of-several-parts)) inserted linked (with options or without) makes a component per part. A joint of the design that holds, each of whose origins lies on the bodies of one part (the visible bodies placed in the occurrence its origin is on, or the root's body it is on) and the two on two different parts that are both inserted, becomes a joint of the component they are inserted into, between the two parts' occurrences, in the same undo step:

- It keeps the design's name (made unique), kind, offset, angle, flip, limits and position as numbers. Its origins are frames of the parts' derived parts at the joint's origins (`F7:mount(joint.F12.a)`: a part's derived part gives one for each origin of each joint of its design), so they follow the parts' options, rows and versions.
- It is a joint of this design: `drive_joint` drives it within its limits; with neither part grounded, the part of its origin `a` moves. A part inserted alone (`library.part`) is joined to nothing.
- **Limits.** The limits of a joint between parts are the numbers at the insert, so a later options change that changes a limit does not reach it; a joint whose frames a later version does not have fails with the frame's name.
