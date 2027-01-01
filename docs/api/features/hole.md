# `hole`

A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as…

A feature definition of type `hole` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › hole](../topics/feature-definitions.md#hole).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `placement` |  |  |  |  | one of |
| `kind` |  |  |  | no | `{"type": "simple"}` (default), `{"type": "counterbore", "diameter": D, "depth": d}`, `{"type": "countersink", "diameter": D, "angle": a}` (the cone's full angle), `{"type": "counterdrill",`… |
| `taper` |  |  |  | no | (optional): the wall's angle to the axis, positive narrowing the hole from its diameter at the start as it goes deeper (a counterbore's floor and a countersink's or counterdrill's cone meet the… |
| `tip_angle` | value | ° |  |  | the drill point's full angle, 118° when left out; `flat: true` for a flat bottom. |
| `extent` |  |  |  |  | `{"type": "distance", "depth": d}` (to the shoulder, from the start; the point is extra), `{"type": "through_all"}` (past every participant, flat), `{"type": "to_next"}` (through the first wall,… |
| `thread` | boolean |  | `true` | no | (a tapped hole): `standard` (`iso_metric` default, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `iso_parallel`, `custom`), `designation`, `class`,… |
| `clearance` |  |  |  | no | (optional): a clearance hole's screw size and fit, `{"size": "M6", "fit": "normal"}` (`fine`, `normal`, `coarse`; `normal` when left out), a size of the hole_sizes query, metric or inch (`{"size":`… |
| `insert` |  |  |  | no | (optional): a heat-set insert's hole for printed parts, `{"size": "M3"}` or with its fit `{"size": "3/8", "fit": "coarse"}`, a size of the hole_sizes query's insert series, metric or inch (`1/4`,… |
| `rivet_nut` |  |  |  | no | (optional): a blind rivet nut's mounting hole, `{"size": "M5"}`, a size of the `hole_sizes` query's rivet nuts (M4 to M10), whose `rivet_nut.hole` gives the hole's `diameter` (M5: 7). |
| `press_fit` |  |  |  | no | (optional): a press-fit hole for printed parts, `{"shape": "hex", "interference": "press_fit_interference"}`. |
| `diameter_tolerance` | value | mm |  | no | (optional): the diameter's tolerance, one of an annotation's ([Annotations](../topics/annotations.md)), in mm: `{"type": "fit", "code": "H7"}`. |
| `print_shape` | value | ° |  | no | (optional): how a hole printed lying is shaped, for FDM printing: `round` (the default), `teardrop` or `flat_roof`. |
| `print_bridging` | value | mm |  | no | (optional): how a counterbore, or a nut pocket at the hole's start without a slot, that opens toward the print bed is bridged for printing: `none` (the default), `sacrificial` or `stepped`. |
| `participants` |  |  |  |  | the bodies to cut, all when left out. |
| `sheet_walls` |  |  |  |  | (a hole cutting sheet metal): `square` or `cutter`, as an Extrude cut's; see "Sheet Walls of Hole and Revolve cuts" in sheet-metal.md. |
| `cut_scope` |  |  |  |  | an assembly cut's scope, as an Extrude cut's; a hole with a scope cuts no modelled or taper thread; see "Assembly cuts" in assemblies.md. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "diameter": 10,
    "extent": {
      "depth": 10,
      "type": "distance"
    },
    "kind": {
      "depth": 5,
      "diameter": 16,
      "type": "counterbore"
    },
    "placement": {
      "body": "F2.b0",
      "face": "F2:end(r{…})",
      "points": [
        [
          30,
          20,
          20
        ]
      ],
      "type": "face"
    },
    "thread": {
      "class": "6H",
      "designation": "M10x1.5",
      "modeled": false
    },
    "tip_angle": 2.0595,
    "type": "hole"
  }
}
```

## In the reference

```json
{"type": "hole",
 "placement": {"type": "face", "body": "F2.b0", "face": "F2:end(r{…})", "points": [[30, 20, 20]]},
 "diameter": 10,
 "kind": {"type": "counterbore", "diameter": 16, "depth": 5},
 "tip_angle": 2.0595,
 "extent": {"type": "distance", "depth": 10},
 "thread": {"designation": "M10x1.5", "class": "6H", "modeled": false}}
```

- `placement`: one of
  - `{"type": "face", "body": b, "face": f, "points": [[x, y, z], …]}`: points put onto a planar face's plane, one hole each; on a cylindrical face each point moved across its axis onto the cylinder, the hole along the radius into the material;
  - `{"type": "face_offsets", "body": b, "face": f, "edge1": e1, "offset1": o1, "edge2": e2, "offset2": o2}`: one hole at those distances from the lines of two edges, on the face's side of both;
  - `{"type": "sketch_points", "sketch": uid, "points": [[u, v], "c5", "p3", …]}`: sketch coordinates, the centres of the sketch's circles, arcs and ellipses, or its points (`setPositionBySketchPoints` in .f3d designs); with `"all": true` instead of `points`, a hole on every point of the sketch ([A hole's placement sketch](../topics/feature-definitions.md#a-holes-placement-sketch)); with `"start": g`, a planar face or a plane, the holes start on it instead of the sketch's plane ([Sketch holes started on a face](../topics/sketch-holes-started-on-a-face.md));
  - `{"type": "plane", "plane": g, "points": [[x, y, z], …]}`: points put onto an origin plane, a construction plane or a planar face's plane: the holes start on it, also inside a body, and cut the participants they reach (`setPositionByPoint` on a plane in .f3d designs);
  - `{"type": "cylinder_offset", "body": b, "face": f, "plane": g, "offset": o, "toward": [x, y, z]}`: one hole on a cylindrical face, at the point of its axis `o` from the plane `g` the axis crosses, measured along the plane's normal on the face's side of it (along the axis for a plane square to it), on the side of the axis where the point lies, along the radius into the material (`setPositionByPlaneAndOffsets` on a shaft's side in .f3d designs);
  - `{"type": "at", "at": {…}}`: one hole placed by picked geometry ([The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)). Holes go against the face, plane or sketch normal, into the material; `flip` turns them round (`isDefaultDirection` false). The Hole panel edits `face_offsets`, `plane` and `cylinder_offset` placements as they are (Placement From Two Edges, On a Plane, Along a Shaft), the distances as Edge Offset 1 and 2 or Offset. The `feature` query of a hole gives the number of holes it makes ([A hole's number of holes](../topics/feature-definitions.md#a-holes-number-of-holes)).
- `kind`: `{"type": "simple"}` (default), `{"type": "counterbore", "diameter": D, "depth": d}`, `{"type": "countersink", "diameter": D, "angle": a}` (the cone's full angle), `{"type": "counterdrill", "diameter": D, "depth": d, "angle": a}` (a counterbore whose floor is a cone of the full angle narrowing to the hole), `{"type": "nut_pocket", "across_flats": s, "depth": d}` (below).
- A nut pocket (`kind` `nut_pocket`) is a hex pocket for a nut about the round hole, for printed parts: a regular hexagon `across_flats` wide, `depth` deep. The [hole_sizes](../topics/clearance-holes-by-screw-size.md) query's `nut_pocket` gives both for a screw size: ISO 4032's nut with a clearance (M3: 5.5 + 0.3 across the flats, 2.4 + 0.3 deep), and `thin_nut_pocket` ISO 4035's thin nut's; the hole stores them as plain values. Place the hole on the face where the screw comes out: the pocket lies at the hole's start. Optional:
  - `offset`: the pocket's top that far below the hole's start (0 when left out); a pocket below the start with no slot is a closed cavity, for a nut put in at a print pause;
  - `angle`: the hexagon turned about the axis from where its first flat's normal lies along the x axis projected onto the start plane (the y axis for a hole along x), counterclockwise about the hole's direction, as a press fit's section;
  - `slot`: a side slot to slide the nut in, the pocket run out sideways to that distance from the axis (more than the corners' `across_flats / √3`, usually out of the body), along the first flat (a quarter turn on from its normal), as wide as across the flats and as deep;
  - `slot_end`: the slot run out to a flat face or an unbounded plane instead of a distance, in the same form as a To Object extent (`{"type": "face", "body": "F3.b0", "face": "F3:side(c1)"}`). The slot aims sideways at that exit from the pocket's own position and uses the distance at both the roof and the floor to meet an oblique plane; the exit must lie past the pocket. It gives the slot's direction in place of `angle` and is exclusive with `slot`;
  - `existing: true`: a pocket for a bore that is there already, with a `placement` of type `at` whose `at.axis` is a circular rim at the end of the bore (refused otherwise: `pick a circular edge at the end of the existing hole`). The pocket's `offset` is measured from the picked end of the cylindrical bore, the bore gives the diameter at each evaluation, and the cutter holds only the pocket and its slot;
  - `source`: the nut the values were chosen from, for the panel: `{"nut": "thin", "size": "M3", "clearance": "0.3 mm", "fit": "normal"}`, `nut` `hex` or `thin`, `fit` one of the clearance fits (`normal` when left out). It only records the choice: the pocket takes its width and depth from its own `across_flats` and `depth`. The pocket must be wider than the hole and, with a `distance` extent, end before the hole's depth. A nut pocket's hole has no `thread` (the nut has it), `taper`, `print_shape` or `press_fit`; a `clearance` names the screw size as for a counterbore. Faces besides the round hole's: `hole<i>.pocket<k>` (the flats, k from 0 counterclockwise about the hole's direction; a slot takes the second and the third away and carries the first and the fourth on as its sides), `hole<i>.pocket_floor`, `hole<i>.pocket_roof` (a pocket below the start: its top and its slot's) and `hole<i>.slot_end`; the wall of a hole through a pocket below the start is in two pieces. The hole's callout gives the bore.
- `taper` (optional): the wall's angle to the axis, positive narrowing the hole from its diameter at the start as it goes deeper (a counterbore's floor and a countersink's or counterdrill's cone meet the leaning wall; the drill point starts from the wall's end). Not with a `thread`.
- `tip_angle`: the drill point's full angle, 118° when left out; `flat: true` for a flat bottom.
- `extent`: `{"type": "distance", "depth": d}` (to the shoulder, from the start; the point is extra), `{"type": "through_all"}` (past every participant, flat), `{"type": "to_next"}` (through the first wall, flat: [Holes to the next space](../topics/holes-to-the-next-space.md)) or `{"type": "to_object", "object": <object>, "offset": o}` (the cylinder ends where each axis first meets the object, the point beyond; a `point` or `line` object is the plane through it at right angles to the axis).
  - With `"follow": true` the hole ends on the object, a plane or a planar face continued past its edges, instead of flat where its axis meets it: it runs past the object and is cut off by it, its end face (`hole<i>.tip`) lying on the object even where the object is not square to the hole (a drafted wall), so no wedge is left under it. There is no drill point. Only round, straight holes (simple, counterbore, countersink, counterdrill) end so: "a hole that ends on its object is round and straight: no press fit, taper, print shape, nut pocket or print bridging", and "a hole ends on its target only where the target is a plane or a planar face". The `.ipt` import gives a flat hole up to a planar face so.

```json
{"type": "hole", "…": "…", "flat": true,
 "extent": {"type": "to_object", "object": {"type": "face", "body": "F2.b0",
            "face": "F7:side(…)"}, "follow": true}}
```

- `thread` (a tapped hole): `standard` (`iso_metric` default, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `iso_parallel`, `custom`), `designation`, `class`, `right_handed` (default true), `modeled` (ISO metric, Unified, tyre valve, forming screw, trapezoidal, custom and NPT only), and `length`, `offset` from where the hole's wall starts: the hole's start, or the bottom of its counterbore, countersink or counterdrill (the whole wall when left out; the drill keeps its `extent`; [Thread depth and fade](../topics/feature-definitions.md#thread-depth-and-fade)), a modelled thread's `fade` and an `undercut` ([Thread undercuts from public tables](../topics/feature-definitions.md#thread-undercuts-from-public-tables)), and for a modelled thread `radial_clearance` and `flank_clearance`; a custom thread's `custom` size and a modelled thread's `starts` ([Custom and multi-start threads](../topics/feature-definitions.md#custom-and-multi-start-threads-modelled-trapezoidal-threads)); as for the [thread](../topics/feature-definitions.md#thread) feature.
  - A modelled thread's `ends` as the thread feature's: `run_out` runs the grooves out into a countersink's or counterdrill's cone that opens away from the thread, `flat` stops them flat with a lip at the cone's root. An `add_feature` or `edit_feature` without it gives `run_out`, and the design file stores it with every modelled thread; a hole's modelled thread stored without `ends` in a design file is read as `flat`, so that the hole keeps its shape and the names at its thread's ends (saving writes `flat`). Ignored on a cosmetic thread.
  - The bore is the size's basic minor diameter (a custom thread's basis's, D − 5H/4 on the ISO metric basis; a trapezoidal thread's D1 = d − P); `diameter` is then ignored.
  - A taper pipe thread (`npt`, `iso_taper` `Rc …`) with `"taper": true` keeps `diameter`, the tap drill (the `thread_sizes` query's `tap_drill`, the Hole panel's default), and tapers the bore from the hole's start: 1:16 on the diameter from its minor diameter at the opening, down to where it meets the drilled bore, cosmetic or modelled (see [thread](../topics/feature-definitions.md#thread)); `diameter` must then be greater than zero. Without `taper` its bore is the size's minor diameter, nothing tapers, and NPT cannot be modelled.
  - Patterns and mirrors of a tapering hole (or of one with a modelled thread) copy the hole feature, not only its tool.
- `clearance` (optional): a clearance hole's screw size and fit, `{"size": "M6", "fit": "normal"}` (`fine`, `normal`, `coarse`; `normal` when left out), a size of the [hole_sizes](../topics/clearance-holes-by-screw-size.md) query, metric or inch (`{"size": "1/4", "fit": "normal"}`; [Inch sizes](../topics/clearance-holes-by-screw-size.md#inch-sizes)); not with a `thread`. It only names where the hole's values came from: the hole is cut at its own `diameter` and `kind`, plain values as any hole's, so its saved values never change with the table. A hole keeps the size as written (`1/4-20`).
- `insert` (optional): a heat-set insert's hole for printed parts, `{"size": "M3"}` or with its fit `{"size": "3/8", "fit": "coarse"}`, a size of the [hole_sizes](../topics/clearance-holes-by-screw-size.md) query's insert series, metric or inch (`1/4`, `3/8`), whose `insert` gives the hole's `diameter` and depth (M3: 4.0, 6.7 deep). `fit`: `fine`, `normal` or `coarse` (`close` and `loose` read as `fine` and `coarse`), the Fit whose hole the `diameter` came from; `normal` when left out, and not written then. As `clearance`, it only names where the values came from: the hole is cut at its own `diameter` and `extent`. A simple hole with no `thread`, `clearance` or `press_fit` ([Heat-set insert holes](../topics/feature-definitions.md#heat-set-insert-holes-and-hole-presets)).
- `rivet_nut` (optional): a blind rivet nut's mounting hole, `{"size": "M5"}`, a size of the `hole_sizes` query's rivet nuts (M4 to M10), whose `rivet_nut.hole` gives the hole's `diameter` (M5: 7). As `insert`, it only names where the value came from ([Rivet nut holes](../topics/feature-definitions.md#rivet-nut-holes)).
- `press_fit` (optional): a press-fit hole for printed parts, `{"shape": "hex", "interference": "press_fit_interference"}`. `diameter` is then the nominal diameter of the pin or bearing that goes in, and the hole's section runs along the whole hole, which has a flat bottom (`tip_angle` and `flat` are not used):
  - `shape`: `hex` or `square` (a regular hexagon or square whose flats touch a circle of `diameter − interference`: flats that grip a pin), or `crush_ribs` (a round bore with small triangular ribs evenly spaced round it, their tips on a circle of `diameter − interference`, each rib's base on the bore twice its height wide; the pin or bearing crushes them as it goes in, for parts assembled once);
  - `interference`: on the diameter, usually the [printed fit parameter](../topics/printed-fit-parameters.md) `press_fit_interference` (0.1 mm, created when a field names it); a negative one leaves a clearance;
  - `ribs` (crush ribs only, 3 to 64, 3 when left out) and `rib_height` (crush ribs only, 0.3 mm when left out): how far each rib stands out of the bore, more than half the interference so that the pin touches only the ribs; the bore is `diameter − interference + 2 rib_height`;
  - `angle` (optional): the section turned about the hole's axis, from where the first flat's normal or the first rib lies along the x axis projected onto the start plane (the y axis for a hole along x), counterclockwise about the hole's direction. A press-fit hole is a simple hole: no `kind` other than `simple`, no `taper`, `thread` or `clearance`. Its faces are `hole<i>.flat<k>` (a hex's or square's flats, k from 0 counterclockwise), or per rib k `hole<i>.rib<k>.side0` and `hole<i>.rib<k>.side1` (its flanks before and after its tip) and `hole<i>.wall<k>` (the bore after it), with `hole<i>.tip` (the flat bottom) and `hole<i>.top`. It is not round, so it has no hole callout.
- `diameter_tolerance` (optional): the diameter's tolerance, one of an annotation's ([Annotations](../topics/annotations.md)), in mm: `{"type": "fit", "code": "H7"}`. The hole is cut at its `diameter`; the model's and the drawings' hole callouts write it after the drill's diameter ([Hole callouts](../topics/hole-callouts-and-the-reference-look.md)). Not with a `thread` or a `press_fit`, nor on a nut pocket for a bore that is there already (`existing`): their callouts write no drill's diameter of the hole's own.
- `print_shape` (optional): how a hole printed lying is shaped, for FDM printing: `round` (the default), `teardrop` or `flat_roof`. A round hole whose axis lies parallel to the print bed prints with an unsupported roof that sags, out-of-round and undersized. Over the hole's cylindrical part (and a counterbore's or counterdrill's wider one) its upper arc then gives way to two sides at 45° to the bed's normal, tangent to the circle: a `teardrop` meets them at a point the radius × √2 above the axis; a `flat_roof` cuts them short with a flat roof that bridges, `roof_sag` above the circle so that the bridge sags onto it (a roof above the point leaves the point). The lower arc keeps the diameter.
  - The bed is the participant bodies' [print bed faces](../topics/print-bed-faces.md) (`set_print_bed_face`): the first participant that has one, as it is found before the hole, its outward normal down; the design's −Z is down when none has one (as the 3D print export and Print Analysis take it). Each hole whose axis lies parallel to the bed gets its roof pointing away from it; a hole whose axis does not stays round (all of them round: an information on the feature). A bed face the participants have that is not found before the hole leaves the holes round, with a warning. Setting or clearing a print bed face evaluates print-shaped holes again.
  - `roof_sag` (`flat_roof` only, greater than zero, 0.4 mm when left out): usually the [printed fit parameter](../topics/printed-fit-parameters.md) `hole_roof_sag` (0.4 mm, created when a field names it).
  - Only the solid is shaped: the hole keeps its `diameter`, its callout and the drawing's size (`hole_callouts`). Not with a `press_fit`, a `taper`, or a modelled or tapering thread (a cosmetic thread is fine: its bore takes the roof).
  - Faces besides the round hole's: `hole<i>.roof0` and `hole<i>.roof1` (the sides, counterclockwise about the hole's direction after the wall), `hole<i>.roof` (the flat roof), `hole<i>.roof_end` (the roof's end where the cylindrical part ends; on a flat bottom the bottom, also `hole<i>.tip`), and a counterbore's `hole<i>.cbore_roof0`, `cbore_roof1`, `cbore_roof` and `cbore_roof_end`.
- `print_bridging` (optional): how a counterbore, or a nut pocket at the hole's start without a slot, that opens toward the print bed is bridged for printing: `none` (the default), `sacrificial` or `stepped`. A hole going up from the bed leaves the bore's ring over the recess's floor in the air, so the layers above the floor bridge it, each as thick as the design's layer height: its own Print Process `layer_height`, else that of the process profile it uses, else 0.2 mm (the standard printer's).
  - `sacrificial`: one layer closes the bore over the floor, a membrane drilled out after printing; the bore starts again a layer above the floor.
  - `stepped`: the first layer above the floor leaves open only a strip as wide as the hole across the recess, so that bridges span the recess on both sides of it; the second leaves open only the square of the hole's diameter on the strip, bridged across it; the round hole goes on above. The strip runs along the x axis projected onto the start plane (the y axis for a hole along x), along a nut pocket's first flat's normal.
  - It applies to the holes whose axis points straight away from the print bed, as `print_shape` finds the bed: the participants' [print bed face](../topics/print-bed-faces.md), else the design's −Z down. A hole whose recess opens away from the bed is cut as it is (an information on the feature when none is bridged); a bed face that is not found before the hole leaves them all unbridged, with a warning. Setting or clearing a print bed face, or a change of the design's layer height, evaluates bridged holes again.
  - Not with another `kind`, a nut pocket's `offset` or `slot`, a `taper`, a `print_shape` or a modelled or tapering thread (a cosmetic one is fine). The bridge layers must end before the hole's depth.
  - Faces besides the hole's: `hole<i>.bridge0` (the first layer's top: a sacrificial membrane's, where the bore starts again; the stepped bridges' tops, two pieces beside the square: `bridge0#0` and `bridge0#1`), `hole<i>.bridge0.side0` and `.side1` (the strip's sides), `hole<i>.bridge0.end` (where the strip ends against the recess's wall), `hole<i>.bridge1` (the square's top: four corners round the bore, `bridge1#0` to `#3`) and `hole<i>.bridge1.side0` to `.side3` (the square's sides, counterclockwise about the hole's direction from the strip's first side).
- `participants`: the bodies to cut, all when left out.
- `sheet_walls` (a hole cutting sheet metal): `square` or `cutter`, as an Extrude cut's; see "Sheet Walls of Hole and Revolve cuts" in sheet-metal.md.
- `cut_scope`: an assembly cut's scope, as an Extrude cut's; a hole with a scope cuts no modelled or taper thread; see "Assembly cuts" in assemblies.md.

A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as deep as the sheet, cuts the sheet's material domain as `sheet_cut` does: the body stays a valid sheet for later sheet features, and the walls are named as a cut's (`<sheet>:sheet_side…(<hole>:sheet_curve(<i>))`). The hole's tool is the same, so patterns and mirrors of it repeat it. A hole deeper than the sheet goes on through the panels parallel to that one whose whole thickness its axes pass within its depth (holes drilled from one side wall through the opposite one), their walls' curves numbered after the first panel's. A hole the domains cannot take (one reaching a bend, a panel at a slant or a panel it ends inside: a deeper hole whose domain cuts remove less than its tool takes) is an ordinary cut.

Faces: `hole<i>.wall`, `hole<i>.tip` (point or flat bottom), `hole<i>.cbore_wall` (a counterbore's or counterdrill's), `hole<i>.cbore_floor`, `hole<i>.csink`, `hole<i>.cdrill` (a counterdrill's cone), `hole<i>.top` (at the start, gone after the cut); i numbers the positions from 0.

#### A hole's placement sketch

Several holes clicked on one face in one Hole are kept as a sketch that moves them later.

**Holes on every point of a sketch.** A hole's `sketch_points` placement takes `"all": true`: `{"type": "sketch_points", "sketch": "F3", "all": true}`, without `points` (`points` listed with `all` are refused: `a hole on every point of its sketch lists no points of its own`). Its holes are at every point of the sketch that no curve uses, neither construction nor projected points, an axis's end or the sketch's origin point, in the order of their ids, as the sketch's definition has them at each evaluation: a point added to the sketch adds a hole, one deleted takes its hole away, a dimension changed moves its hole. The lines and points drawn to place the points (projected edges, construction lines and their ends) add none. A sketch without such points fails the hole: `the hole's sketch has no points for the holes`. A placement without `all` is read and saved without it; `points` is written only when it lists any. A thread's walls and the hole callout count the sketch's points.

**`add_feature` with `placement_sketch`.** A hole's `add_feature` takes the places of its holes, each as a hole's [`at` placement](../topics/placement-by-picked-geometry.md#the-at-placement) takes one on a face, all on the same planar face of a body:

```json
{"cmd": "add_feature",
 "def": {"type": "hole", "diameter": 5, "extent": {"type": "through_all"},
         "placement": {"type": "face", "body": "F2.b0", "face": "F2:end(r{…})",
                       "points": [[12, 10, 20], [40, 25, 20]]}},
 "placement_sketch": [
   {"face": {"body": "F2.b0", "face": "F2:end(r{…})"},
    "edge1": {"body": "F2.b0", "edge": "E{…}"}, "offset1": 10,
    "edge2": {"body": "F2.b0", "edge": "E{…}"}, "offset2": 12},
   {"face": {"body": "F2.b0", "face": "F2:end(r{…})"},
    "edge1": {"body": "F2.b0", "edge": "E{…}"}, "offset1": "25 mm",
    "edge2": {"body": "F2.b0", "edge": "E{…}"}, "offset2": 40}]}
```

In one undo step, named as the hole's add, the model adds a sketch on that face (`plane: {"face", "body"}`, in the command's `component`) with a point where each place puts its hole (the `place_frame` origin), each place's lines projected into it once, linked (a body's edge by its name, a sketch line as it is, an origin or construction axis as a datum), and each point's two distances as driving `point_line_distance` dimensions to them (a number's size, an expression as it is); then the hole with its placement replaced by `{"type": "sketch_points", "sketch": <the sketch>, "all": true}`. The reply is `add_feature`'s with `sketch`, the sketch's uid. All or nothing: a place that does not resolve, a projection or dimension refused, or the hole refused leaves the design and its undo history as they were. Refused before anything is added: an empty list (`placement_sketch lists the places of the holes: one at least`), a place off a face of a body (`the holes of a placement sketch are placed on a face of a body`), places on two faces (`... are placed on one face`), another feature than a hole (`a placement sketch is a hole's: placement_sketch goes with a hole only`), and `uid`, `after`, `index` or `fit_faces` with it (both are added at the marker). The preview takes the field too and shows the definition as it is: the application gives the holes at the clicked points as a `face` placement, so the preview makes no sketch and Cancel leaves none.

The application's side: app/COMMANDS.md "Several holes by clicks on one face".

#### A hole's number of holes

The `feature` query of a hole gives `"holes"`: the number of holes it makes. A hole on every point of its sketch (`sketch_points` with `all`) counts the points of that sketch it takes (`placement_points`: its points no curve uses, without construction, projected and axis points), so that a point added in Edit Sketch counts at once; listed points count themselves; a hole at one place counts one. Other features have no `holes`. The Hole panel's describe line gives it for such a hole (app/COMMANDS.md).

```json
{"query": "feature", "uid": "F4"}
→ {"uid": "F4", "type": "hole", …, "holes": 4}
```

#### Heat-set insert holes and Hole presets

The insert series of the `hole_sizes` query has the sizes printed parts ask for, each with three Fit holes, and a hole's `insert` names its fit, so that the Hole panel can offer Hole Tap Type Heat-Set Insert (app/COMMANDS.md, "Hole: user presets and heat-set inserts"). The panel's user presets are the application's (its settings), not the model's: no command or definition stores them.

- **Sizes** (`heat_set_insert`): M2, M2.5, M3, M4, M5, M6, M8 and M10 (`rows`) and the inch 1/4 and 3/8 (`inch_rows`, in millimetres, by inch screw size), the hole diameters and insert lengths the insert maker publishes (the sources are in the section's `about` and in [Clearance holes by screw size](../topics/clearance-holes-by-screw-size.md)). M3 is 4 mm, 6.7 deep; M8 9.6 mm, 13.7 deep; M10 12 mm, 13.7 deep; 1/4 8 mm and 3/8 11.9 mm, both 13.7 deep.
- **Fits** (`heat_set_insert.fits`): Normal is the published hole, Fine (an inch size's Close) 0.1 mm smaller on the diameter and Coarse (Loose) 0.1 mm larger, MitCad's own allowances (`fine`, `coarse`).
- **The query**: a size's `insert` also has `fits` (`fine`, `normal`, `coarse`, mm); an inch entry has its `insert` (1/4, 3/8). M12 and the other sizes have none.
- A size the series lacks is refused: `no heat-set insert for the screw size M12: the sizes are M2, M2.5, M3, M4, M5, M6, M8, M10, 1/4, 3/8`.

#### Rivet nut holes

Blind rivet nuts for a thread in sheet metal and in tube walls: one table in the model, read by the Hole, by the component library's generator and by the size choice for a wall (the library parts and Mount Component's Rivet nut holes: linked-designs.md, "Rivet nuts: library parts and the Hole's Rivet Nut" and "Mount Component: Rivet nut holes").

- No standard tabulates rivet nuts: the values are MitCad's own tabulation of what makers' catalogues commonly publish (the section's `about`). A size the table lacks is refused: `no rivet nut for the screw size M3: the sizes are M4, M5, M6, M8, M10`.
- **The `hole_sizes` query**: a metric size with a rivet nut has `rivet_nut` `{"hole", "body", "flat_head": {"diameter", "height"}, "reduced_head": {…}, "grips": [{"name": "0.5-3", "min", "max", "length"}]}`; `standards.rivet_nut` names the table.
- **A hole's `rivet_nut`** `{"size": "M5"}` (the Hole's definition): names the rivet nut size its `diameter` came from; the hole is cut at its own `diameter` and `extent`. A simple hole with no `thread`, `clearance`, `press_fit` or `insert`: `a rivet nut's hole has no thread, clearance size, press fit or insert: leave out `rivet_nut` or those`, `a rivet nut's hole is a simple hole: no counterbore, countersink, counterdrill or nut pocket`. Holes without it write none.
- **The grip for a wall**: the shortest grip whose range holds the wall, within 0.01 mm (`RIVET_NUT_GRIP_TOLERANCE`), so a 40x40x2 tube's 2 mm wall takes M5's 0.5-3 grip; a wall outside every grip is refused in words: `the wall is too thick for a rivet nut M5: it is 8 mm thick, and the rivet nut grips walls 0.5 to 5.5 mm thick; choose another size or a drilled or tapped hole`.

#### A hole of a linked design that moved

A joint on the rim of a hole of a linked design (a board widened in its own design, the hole dimensioned from the side that moved) keeps its hole. Faces of a linked design are followed when it is read again by their surfaces; a round face (a cylinder or a cone) that no face of its surface matches is followed to the face that took its place in the new body, before it is marked as gone:

- of its size: the same kind and radius (a cone's half angle too) on a parallel axis, wherever the axis is;
- not another face's: a face that another round face of the same size is found on by its surface (a neighbouring hole that stayed) is not taken;
- between the same faces: every face it met that is found in the new body (the board's top and bottom) meets it there too, and at least one does;
- the same face moved: where points inside the faces can be measured, its points moved with its axis lie on the face, and the face's moved back on it (each half of a hole cut in two halves finds its own half); of several, the one on which more than twice as many points agree as on any other.

Only one such face is taken, renamed as a face found by its surface is. This comes after the faces found by their names in the source design, so it serves a link without those names. With none (the hole deleted, its size changed) or several (two holes of the same size both moved, where no names tell), the face is gone and marked, so a reference never jumps to a neighbouring hole. A hole of a board in the design itself keeps its names through the same edit (its faces are named by the features that make them).

#### A hole's rim chamfer repeated on a copy across a rib

A hole cut through a plate and the chamfer of its rim on the plate's underside, repeated by a Circular Pattern of features (Adjust), where a copy lands where a rib under the plate runs across the hole: there the rib's foot is the hole's ceiling between the rib's two walls, and the copy's rim on the underside is two short arcs, one beyond each wall, each ending at both its ends against its wall. The rib also cuts the underside into pieces: the original's edge names the piece it lies on (`E{F144:end(…)#0#0|F158:side(c47)}`), and the copy's two arcs lie on two pieces of it (`#0#0` and `#0#2`). Both arcs are bevelled, each bevel ending on the planes of the rib's walls, which grow down over the bevels' ends.

- **The copy's edges** ([Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features)): where a face of the edge is one the pattern keeps (no copied feature made it) and is a piece of a split face, the copy is also looked for on the other pieces of that face: the copy's edges between the copied face and any piece of the kept face that run along the original moved by the element's transform (the same test as for a rim's piece: within 0.01 mm, running the same way). Where the copy's name finds an edge, the arcs found on other pieces join it; where it finds none, they stand for it.
- **Ending on the walls**: the geometry kernel's chamfer of the two arcs finds no face to end the bevels on (the walls stand on the other side of the underside, the bevels cut into the plate). The fillet's and chamfer's route that ends a dressup on the plane of a wall at a chain's end (the material past the wall near the end taken off, the dressup built, the material put back) keeps a planar wall end where its region, cut back to the side past each wall facing it on which other chain ends lie, touches the chamfered edges only at chain ends on its own wall or on those facing walls: the band between the rib's walls. Taken off, it leaves each arc ending on a wall's plane at both ends; the bevels end there, and the walls grow over their ends when the band is put back. The result is checked: one valid closed solid, every face named, the material put back within 1e-6 of what was taken off.

#### A cross hole's cut lines and round face on drawings

A cross hole's round face whose ends are no circles, its cut lines in a section along its axis, and a dimension on them: [Picks on drawing views](../topics/annotations-on-drawing-views.md#picks-on-drawing-views) and [Dimensions chosen by their picks](../topics/annotations-on-drawing-views.md#dimensions-chosen-by-their-picks).
