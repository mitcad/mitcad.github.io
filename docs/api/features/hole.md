# `hole`

A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as…

A feature definition of type `hole` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › hole](../topics/feature-definitions.md#hole).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `placement` |  |  |  | no | `{"type": "face", "body": b, "face": f, "points": [[x, y, z], …]}` (points put onto a planar face's plane, one hole each; on a cylindrical face each point moved across its axis onto the cylinder, the… |
| `kind` |  |  |  | no | `{"type": "simple"}` (default), `{"type": "counterbore", "diameter": D, "depth": d}`, `{"type": "countersink", "diameter": D, "angle": a}` (the cone's full angle), `{"type": "counterdrill",`… |
| `taper` |  |  |  | no | (optional): the wall's angle to the axis, positive narrowing the hole from its diameter at the start as it goes deeper (a counterbore's floor and a countersink's or counterdrill's cone meet the… |
| `tip_angle` | value | ° |  |  | the drill point's full angle, 118° when left out; `flat: true` for a flat bottom. |
| `extent` |  |  |  |  | `{"type": "distance", "depth": d}` (to the shoulder, from the start; the point is extra), `{"type": "through_all"}` (past every participant, flat) or `{"type": "to_object", "object": <object>,`… |
| `thread` | boolean |  | `true` | no | (a tapped hole): `standard` (`iso_metric` default, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `custom`), `designation`, `class`, `right_handed` (default… |
| `clearance` |  |  |  | no | (optional): a clearance hole's screw size and fit, `{"size": "M6", "fit": "normal"}` (`fine`, `normal`, `coarse`; `normal` when left out), a size of the hole_sizes query; not with a `thread`. |
| `insert` |  |  |  | no | (optional): a heat-set insert's hole for printed parts, `{"size": "M3"}`, a size of the hole_sizes query's insert series, whose `insert` gives the hole's `diameter` and depth (M3: 4.0, 6.7 deep). |
| `rivet_nut` |  |  |  | no | (optional): a blind rivet nut's mounting hole, `{"size": "M5"}`, a size of the `hole_sizes` query's rivet nuts (M4 to M10), whose `rivet_nut.hole` gives the hole's `diameter` (M5: 7). |
| `press_fit` |  |  |  | no | (optional): a press-fit hole for printed parts, `{"shape": "hex", "interference": "press_fit_interference"}`. |
| `print_shape` | value | ° |  | no | (optional): how a hole printed lying is shaped, for FDM printing: `round` (the default), `teardrop` or `flat_roof`. |
| `print_bridging` |  |  |  | no | (optional): how a counterbore, or a nut pocket at the hole's start without a slot, that opens toward the print bed is bridged for printing: `none` (the default), `sacrificial` or `stepped`. |
| `participants` |  |  |  |  | the bodies to cut, all when left out. |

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

- `placement`: `{"type": "face", "body": b, "face": f, "points": [[x, y, z], …]}` (points put onto a planar face's plane, one hole each; on a cylindrical face each point moved across its axis onto the cylinder, the hole along the radius into the material), `{"type": "face_offsets", "body": b, "face": f, "edge1": e1, "offset1": o1, "edge2": e2, "offset2": o2}` (one hole at those distances from the lines of two edges, on the face's side of both) or `{"type": "sketch_points", "sketch": uid, "points": [[u, v], "c5", "p3", …]}` (sketch coordinates, the centres of the sketch's circles, arcs and ellipses, or its points; `setPositionBySketchPoints` in .f3d designs) or `{"type": "plane", "plane": g, "points": [[x, y, z], …]}` (points put onto an origin plane, a construction plane or a planar face's plane: the holes start on it, also inside a body, and cut the participants they reach; `setPositionByPoint` on a plane in .f3d designs) or `{"type": "cylinder_offset", "body": b, "face": f, "plane": g, "offset": o, "toward": [x, y, z]}` (one hole on a cylindrical face, at the point of its axis `o` from the plane `g` the axis crosses, measured along the plane's normal on the face's side of it (along the axis for a plane square to it), on the side of the axis where the point lies, along the radius into the material; `setPositionByPlaneAndOffsets` on a shaft's side in .f3d designs). Holes go against the face, plane or sketch normal, into the material; `flip` turns them round (`isDefaultDirection` false). The Hole panel edits `face_offsets`, `plane` and `cylinder_offset` placements as they are (Placement From Two Edges, On a Plane, Along a Shaft), the distances as Edge Offset 1 and 2 or Offset.
- `kind`: `{"type": "simple"}` (default), `{"type": "counterbore", "diameter": D, "depth": d}`, `{"type": "countersink", "diameter": D, "angle": a}` (the cone's full angle), `{"type": "counterdrill", "diameter": D, "depth": d, "angle": a}` (a counterbore whose floor is a cone of the full angle narrowing to the hole), `{"type": "nut_pocket", "across_flats": s, "depth": d}` (below).
- A nut pocket (`kind` `nut_pocket`) is a hex pocket for a nut about the round hole, for printed parts: a regular hexagon `across_flats` wide, `depth` deep. The hole_sizes query's `nut_pocket` gives both for a screw size: ISO 4032's nut with a clearance (M3: 5.5 + 0.3 across the flats, 2.4 + 0.3 deep); the hole stores them as plain values. Place the hole on the face where the screw comes out: the pocket lies at the hole's start. Optional:
  - `offset`: the pocket's top that far below the hole's start (0 when left out); a pocket below the start with no slot is a closed cavity, for a nut put in at a print pause;
  - `angle`: the hexagon turned about the axis from where its first flat's normal lies along the x axis projected onto the start plane (the y axis for a hole along x), counterclockwise about the hole's direction, as a press fit's section;
  - `slot`: a side slot to slide the nut in, the pocket run out sideways to that distance from the axis (more than the corners' `across_flats / √3`, usually out of the body), along the first flat (a quarter turn on from its normal), as wide as across the flats and as deep. The pocket must be wider than the hole and, with a `distance` extent, end before the hole's depth. A nut pocket's hole has no `thread` (the nut has it), `taper`, `print_shape` or `press_fit`; a `clearance` names the screw size as for a counterbore. Faces besides the round hole's: `hole<i>.pocket<k>` (the flats, k from 0 counterclockwise about the hole's direction; a slot takes the second and the third away and carries the first and the fourth on as its sides), `hole<i>.pocket_floor`, `hole<i>.pocket_roof` (a pocket below the start: its top and its slot's) and `hole<i>.slot_end`; the wall of a hole through a pocket below the start is in two pieces. The hole's callout gives the bore.
- `taper` (optional): the wall's angle to the axis, positive narrowing the hole from its diameter at the start as it goes deeper (a counterbore's floor and a countersink's or counterdrill's cone meet the leaning wall; the drill point starts from the wall's end). Not with a `thread`.
- `tip_angle`: the drill point's full angle, 118° when left out; `flat: true` for a flat bottom.
- `extent`: `{"type": "distance", "depth": d}` (to the shoulder, from the start; the point is extra), `{"type": "through_all"}` (past every participant, flat) or `{"type": "to_object", "object": <object>, "offset": o}` (the cylinder ends where each axis first meets the object, the point beyond; a `point` or `line` object is the plane through it at right angles to the axis).
- `thread` (a tapped hole): `standard` (`iso_metric` default, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `custom`), `designation`, `class`, `right_handed` (default true), `modeled` (ISO metric, Unified, tyre valve, forming screw, trapezoidal, custom and NPT only), and `length`, `offset` from where the hole's wall starts: the hole's start, or the bottom of its counterbore, countersink or counterdrill (the whole wall when left out; the drill keeps its `extent`), a modelled thread's `fade` (Thread depth and fade), and for a modelled thread `radial_clearance` and `flank_clearance`; a custom thread's `custom` size and a modelled thread's `starts` ([Custom and multi-start threads](../topics/feature-definitions.md#custom-and-multi-start-threads-modelled-trapezoidal-threads)); as for the [thread](../topics/feature-definitions.md#thread) feature. A modelled thread's `ends` as the thread feature's: `run_out` runs the grooves out into a countersink's or counterdrill's cone that opens away from the thread, `flat` stops them flat with a lip at the cone's root. An `add_feature` or `edit_feature` without it gives `run_out`, and the design file stores it with every modelled thread; a hole's modelled thread in a design file written before it existed is read as `flat`, so that the hole keeps its shape and the names at its thread's ends (saving writes `flat`). Ignored on a cosmetic thread. The bore is the size's basic minor diameter (a custom thread's D − 5H/4, a trapezoidal thread's D1 = d − P); `diameter` is then ignored. A taper pipe thread (`npt`, `iso_taper` `Rc …`) with `"taper": true` keeps `diameter`, the tap drill (the `thread_sizes` query's `tap_drill`, the Hole panel's default), and tapers the bore from the hole's start: 1:16 on the diameter from its minor diameter at the opening, down to where it meets the drilled bore, cosmetic or modelled (see [thread](../topics/feature-definitions.md#thread)); `diameter` must then be greater than zero. Without `taper` (holes saved before) its bore is the size's minor diameter and nothing tapers, as it was, and NPT cannot be modelled. Patterns and mirrors of a tapering hole (or of one with a modelled thread) copy the hole feature, not only its tool.
- `clearance` (optional): a clearance hole's screw size and fit, `{"size": "M6", "fit": "normal"}` (`fine`, `normal`, `coarse`; `normal` when left out), a size of the hole_sizes query; not with a `thread`. It only names where the hole's values came from: the hole is cut at its own `diameter` and `kind`, plain values as any hole's. Holes saved before have none.
- `insert` (optional): a heat-set insert's hole for printed parts, `{"size": "M3"}`, a size of the hole_sizes query's insert series, whose `insert` gives the hole's `diameter` and depth (M3: 4.0, 6.7 deep). As `clearance`, it only names where the values came from: the hole is cut at its own `diameter` and `extent`. A simple hole with no `thread`, `clearance` or `press_fit`.
- `rivet_nut` (optional): a blind rivet nut's mounting hole, `{"size": "M5"}`, a size of the `hole_sizes` query's rivet nuts (M4 to M10), whose `rivet_nut.hole` gives the hole's `diameter` (M5: 7). As `insert`, it only names where the value came from; a simple hole with no `thread`, `clearance`, `press_fit` or `insert` (Rivet nuts: library parts and the Hole's Rivet Nut).
- `press_fit` (optional): a press-fit hole for printed parts, `{"shape": "hex", "interference": "press_fit_interference"}`. `diameter` is then the nominal diameter of the pin or bearing that goes in, and the hole's section runs along the whole hole, which has a flat bottom (`tip_angle` and `flat` are not used):
  - `shape`: `hex` or `square` (a regular hexagon or square whose flats touch a circle of `diameter − interference`: flats that grip a pin), or `crush_ribs` (a round bore with small triangular ribs evenly spaced round it, their tips on a circle of `diameter − interference`, each rib's base on the bore twice its height wide; the pin or bearing crushes them as it goes in, for parts assembled once);
  - `interference`: on the diameter, usually the printed fit parameter `press_fit_interference` (0.1 mm, created when a field names it); a negative one leaves a clearance;
  - `ribs` (crush ribs only, 3 to 64, 3 when left out) and `rib_height` (crush ribs only, 0.3 mm when left out): how far each rib stands out of the bore, more than half the interference so that the pin touches only the ribs; the bore is `diameter − interference + 2 rib_height`;
  - `angle` (optional): the section turned about the hole's axis, from where the first flat's normal or the first rib lies along the x axis projected onto the start plane (the y axis for a hole along x), counterclockwise about the hole's direction. A press-fit hole is a simple hole: no `kind` other than `simple`, no `taper`, `thread` or `clearance`. Its faces are `hole<i>.flat<k>` (a hex's or square's flats, k from 0 counterclockwise), or per rib k `hole<i>.rib<k>.side0` and `hole<i>.rib<k>.side1` (its flanks before and after its tip) and `hole<i>.wall<k>` (the bore after it), with `hole<i>.tip` (the flat bottom) and `hole<i>.top`. It is not round, so it has no hole callout.
- `print_shape` (optional): how a hole printed lying is shaped, for FDM printing: `round` (the default), `teardrop` or `flat_roof`. A round hole whose axis lies parallel to the print bed prints with an unsupported roof that sags, out-of-round and undersized. Over the hole's cylindrical part (and a counterbore's or counterdrill's wider one) its upper arc then gives way to two sides at 45° to the bed's normal, tangent to the circle: a `teardrop` meets them at a point the radius × √2 above the axis; a `flat_roof` cuts them short with a flat roof that bridges, `roof_sag` above the circle so that the bridge sags onto it (a roof above the point leaves the point). The lower arc keeps the diameter.
  - The bed is the participant bodies' print bed faces (`set_print_bed_face`): the first participant that has one, as it is found before the hole, its outward normal down; the design's −Z is down when none has one (as the 3D print export and Print Analysis take it). Each hole whose axis lies parallel to the bed gets its roof pointing away from it; a hole whose axis does not stays round (all of them round: an information on the feature). A bed face the participants have that is not found before the hole leaves the holes round, with a warning. Setting or clearing a print bed face evaluates print-shaped holes again.
  - `roof_sag` (`flat_roof` only, greater than zero, 0.4 mm when left out): usually the printed fit parameter `hole_roof_sag` (0.4 mm, created when a field names it).
  - Only the solid is shaped: the hole keeps its `diameter`, its callout and the drawing's size (`hole_callouts`). Not with a `press_fit`, a `taper`, or a modelled or tapering thread (a cosmetic thread is fine: its bore takes the roof).
  - Faces besides the round hole's: `hole<i>.roof0` and `hole<i>.roof1` (the sides, counterclockwise about the hole's direction after the wall), `hole<i>.roof` (the flat roof), `hole<i>.roof_end` (the roof's end where the cylindrical part ends; on a flat bottom the bottom, also `hole<i>.tip`), and a counterbore's `hole<i>.cbore_roof0`, `cbore_roof1`, `cbore_roof` and `cbore_roof_end`.
- `print_bridging` (optional): how a counterbore, or a nut pocket at the hole's start without a slot, that opens toward the print bed is bridged for printing: `none` (the default), `sacrificial` or `stepped`.
  - `sacrificial`: one layer closes the bore over the floor, a membrane drilled out after printing; the bore starts again a layer above the floor.
  - `stepped`: the first layer above the floor leaves open only a strip as wide as the hole across the recess, so that bridges span the recess on both sides of it; the second leaves open only the square of the hole's diameter on the strip, bridged across it; the round hole goes on above. The strip runs along the x axis projected onto the start plane (the y axis for a hole along x), along a nut pocket's first flat's normal.
  - It applies to the holes whose axis points straight away from the print bed, as `print_shape` finds the bed: the participants' print bed face, else the design's −Z down. A hole whose recess opens away from the bed is cut as it is (an information on the feature when none is bridged); a bed face that is not found before the hole leaves them all unbridged, with a warning. Setting or clearing a print bed face, or a change of the design's layer height, evaluates bridged holes again.
  - Not with another `kind`, a nut pocket's `offset` or `slot`, a `taper`, a `print_shape` or a modelled or tapering thread (a cosmetic one is fine). The bridge layers must end before the hole's depth.
  - Faces besides the hole's: `hole<i>.bridge0` (the first layer's top: a sacrificial membrane's, where the bore starts again; the stepped bridges' tops, two pieces beside the square: `bridge0#0` and `bridge0#1`), `hole<i>.bridge0.side0` and `.side1` (the strip's sides), `hole<i>.bridge0.end` (where the strip ends against the recess's wall), `hole<i>.bridge1` (the square's top: four corners round the bore, `bridge1#0` to `#3`) and `hole<i>.bridge1.side0` to `.side3` (the square's sides, counterclockwise about the hole's direction from the strip's first side).
- `participants`: the bodies to cut, all when left out.

A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as deep as the sheet, cuts the sheet's material domain as `sheet_cut` does: the body stays a valid sheet for later sheet features, and the walls are named as a cut's (`<sheet>:sheet_side…(<hole>:sheet_curve(<i>))`). The hole's tool is the same, so patterns and mirrors of it repeat it. A hole the domains cannot take (one reaching a bend) is an ordinary cut.

Faces: `hole<i>.wall`, `hole<i>.tip` (point or flat bottom), `hole<i>.cbore_wall` (a counterbore's or counterdrill's), `hole<i>.cbore_floor`, `hole<i>.csink`, `hole<i>.cdrill` (a counterdrill's cone), `hole<i>.top` (at the start, gone after the cut); i numbers the positions from 0.
