# `printable_bearing`

It is a bearing to print, not a bought one (bought bearings are library parts).

A feature definition of type `printable_bearing` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Printable bearings](../topics/printable-bearings.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "printable_bearing", "element": "dumbbell", "size": "608", "plane": "xy", "center": [0, 0],
 "radial_clearance": 0.4, "axial_clearance": 0.4, "element_gap": 0.6, "chamfer": 0.4, "min_wall": 1.2,
 "operation": "new_component"}
{"type": "printable_bearing", "element": "airsoft", "bore": 15, "outside_diameter": 35, "width": 11,
 "flange": {"diameter": 39, "thickness": 1.5}, "plane": "xy", "operation": "new_body"}
{"type": "printable_bearing", "size": "608", "groove": {"body": "F6.b0", "face": "F8:side(c1)"},
 "offset": 2, "operation": "new_body"}
{"type": "printable_bearing", "seat": {"shaft": {"body": "F11.b0", "edge": "E{F11:end(r{c1})|F11:side(c1)}"},
 "offset": 5}, "fit_clearance": 0.5}
```

## In the reference

It is a bearing to print, not a bought one (bought bearings are library parts). The application's Bearing panel makes them (app/COMMANDS.md).

```json
{"type": "printable_bearing", "element": "dumbbell", "size": "608", "plane": "xy", "center": [0, 0],
 "radial_clearance": 0.4, "axial_clearance": 0.4, "element_gap": 0.6, "chamfer": 0.4, "min_wall": 1.2,
 "operation": "new_component"}
{"type": "printable_bearing", "element": "airsoft", "bore": 15, "outside_diameter": 35, "width": 11,
 "flange": {"diameter": 39, "thickness": 1.5}, "plane": "xy", "operation": "new_body"}
{"type": "printable_bearing", "size": "608", "groove": {"body": "F6.b0", "face": "F8:side(c1)"},
 "offset": 2, "operation": "new_body"}
{"type": "printable_bearing", "seat": {"shaft": {"body": "F11.b0", "edge": "E{F11:end(r{c1})|F11:side(c1)}"},
 "offset": 5}, "fit_clearance": 0.5}
```

| Field | Value |
|---|---|
| `element` | `dumbbell` (the default): a waisted roller touching each raceway on two flanks, centring itself; `roller`: a cylinder with chamfered ends, line contact; `ball`: a printed ball (with conical caps, see below); `airsoft`: bought airsoft balls in a printed snap-in cage |
| `size` | a standard size: `60x`/`60xx`, `62x`/`62xx`, `63x`/`63xx`, `68x`/`68xx`, `69x`/`69xx`, `160xx`, `MR..` (miniature), `R..` (inch), `F..` and `MF..` (flanged; their flange comes with them). Case and spaces do not matter. Not with `bore`, `outside_diameter` and `width` |
| `bore`, `outside_diameter`, `width` | custom dimensions (mm), without `size` |
| `flange` | `diameter`, `thickness`: a flange on the outer race at the face on the plane (an F size's own without it) |
| `element_diameter` | the elements' largest diameter (an airsoft ball's, 5.95 mm without it); without it the largest that leaves the races made walls of `min_wall`, or of a sixth of the section (a quarter of the room with `groove`) when that is more |
| `element_count` | how many elements, at least 3; the most that fit without it |
| `radial_clearance` | the gap across the cylindrical faces between elements and races (0.4 mm) |
| `axial_clearance` | the gap along the axis at the flanks (0.4 mm); a flank's normal gap is `ca sin(a)`, 0.2828 mm at 45 degrees |
| `element_gap` | the least gap between neighbouring elements (0.6 mm; airsoft balls `2 radial_clearance + min_wall`, room for the cage's fingers) |
| `chamfer` | the races' 45-degree chamfers at the bore and the outside (0.4 mm) |
| `min_wall` | the thinnest wall a race, an element's waist or ends and a cage may have (1.2 mm) |
| `flank_angle` | the flanks' angle from the axis, 10 to 80 degrees (45 degrees): their overhang printed with the axis vertical |
| `plane`, `center`, `angle` | where the axis meets its plane (the plane's normal), in the plane's coordinates, the bearing running along the normal from the plane; `angle` turns the elements (element 1 on the plane's x axis without it). Not with `groove` |
| `groove`, `offset` | a cylindrical face of a body (`{"body": ..., "face": ...}`): the raceway is cut into it, the body becoming one race (a bore's body the outer race, a shaft's the inner race), `offset` from the face's low end along its axis (the middle of the face without it); `new_body` only: the bodies stay in the body's component. The groove runs `axial_clearance` past the bearing's faces (at the raceway's radius there), so the elements' ends keep that gap from its end walls where the body goes on past them. With a bore the inner race's `bore` (or a size's) is used, with a shaft the outer race's `outside_diameter` |
| `seat`, `fit_clearance` | on a shaft or in a hole (below): `{"shaft": {"body": ..., "edge": ...}, "offset": 5, "flip": false, "near": [x, y, z], "link": {...}}` as [Seats on shafts](../topics/seats-on-shafts.md) takes it; `fit_clearance` (0.5 mm) for the size that fits. Not with `plane` or `groove` |
| `at` | the placement by picked geometry ([The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)), instead of `plane` and `center` |
| `operation` | `new_component` (the default: the component named after the size, `Bearing 608 (8x22x7)`, or its dimensions, `Bearing 10x30x9`) or `new_body` |

Values are parameters: numbers in mm (radians for angles; `element_count` unitless) or names and expressions. `element_diameter`, `element_count` and `element_gap` are automatic only when left out: a 0 is refused with the reason (`must be greater than zero`, `at least 3`, `below the 0.2 mm that a printer keeps open`), never taken as automatic; a design could never store one.

- **The section.** `R` the distance from the axis, `z` along it from the face on the plane (the print bed: the bearing prints with its axis vertical) to the far face at the width `W`. The elements turn about axes parallel to the bearing's on the pitch circle (radius `Rp`); each race is bounded by one function `race(z)` of the distance from the pitch circle, the inner race at `Rp - race(z)`, the outer at `Rp + race(z)`, so the two mirror each other. With `t` the flanks' slope (`tan(flank_angle)`), `D` and `r` the elements' largest diameter and radius, `cr` and `ca` the clearances:
  - `dumbbell`: from face to face, a V waist `h = min(D/4, 0.8 t W/2)` deep in the middle; the races' V ridge reaches into the waist, `race(z) = min(r + cr, r - h + t ca + t |z - W/2|)`;
  - `roller`: from face to face, its ends chamfered by `k = min(D/4, t W/4)` at the flank angle; the races' lips over the chamfers, `race(z) = min(r + cr, r - k + t ca + t z, r - k + t ca + t (W - z))`;
  - `ball`: a sphere centred at `W/2` with conical caps tangent to it at the flank angle's latitude, cut by the faces: it stands on the bed and overhangs by the flank angle at most; `race(z) = max(cr, min(r + cr, r / cos(a) + t ca - t |z - W/2|))`: a flat `cr` from the equator and flanks along the caps;
  - `airsoft`: spheres (bought) in the same grooves, the lands `0.55 r` from the pitch circle instead of `cr`; the cage a ring above the balls to the far face with fingers between them down past their equators, its pockets spheres `r + cr` round the balls whose openings at the fingers' tips are 0.2 mm narrower than a ball (they snap in). The races print in place without balls: the balls go in by hand through the crescent with the inner race pushed against the outer one, then they are spread out and the cage, printed on its ring, snaps in from the far face. The races' edges at the bore and the outside have 45-degree chamfers; a flange lies on the outer race at the face on the plane.
- **Count.** The most elements that fit round the pitch circle with `element_gap` between the widest parts of neighbours; airsoft balls at most those that go into the crescent: where the groove bottoms' gap `2 (r + cr) - 2 land cos(phi)` holds a ball, an arc of `2 (pi - acos(cr / land))`, touching (one more than the arc over the angle between touching balls).
- **Checks** (an error, nothing resized): too many elements for the pitch circle (or fewer than 3), a wall of a race, an element or the cage below `min_wall`, a clearance or gap below 0.2 mm, an element not held (it must reach 0.2 mm past the ridge, the lips or the lands), an overhang steeper than 45 degrees printed with the axis vertical (a flank angle above 45 degrees), a printed ball below 3 mm (it sticks or rattles) or one that does not reach the bed (`D >= W sin(a)`), airsoft balls that do not fit the section (the walls, the cage's ring above them, its width, its fingers), a chamfer not smaller than the walls, a flange not larger than the outside or as thick as the width.
- **Faces:** the inner race's `side(c1…)` (its section's lines from the bore's lower chamfer round), the outer race's `side(c101…)`, the first element's `side(c201…)` and the others' `inst<k>(…)` (copies turned about the axis), an airsoft ball's `side0`, the cage's `side(c301…)`, the raceway cut into a body `side(c401…)`.
- **Bodies,** in order: the inner race (not with a groove in a shaft), the outer race (not with a groove in a bore), the elements from element 1 counter-clockwise, the cage.
- **Mount frames:** `bore` (on the axis at the face on the plane, z the axis), `face_a` (that face, z out of the bearing), `face_b` (the far face, z out of it), taken as `{"mount": "F3:mount(bore)"}` as a pulley's ([Mount frames](../topics/mount-frames.md)).
- **Printing:** the 3MF export writes the bodies as the parts of one object in their places, so a slicer prints the bearing in one piece; an STL file holds one body. The airsoft balls are bodies too, to see and check the bearing; leave them out of the print.
- **Parts list:** an airsoft bearing's balls are a purchased row of `parts_list` after the components' rows: `name` and `designation` `Airsoft ball 6 mm` (the bought diameter rounded), `quantity` the balls per bearing times the placements of the component they are in (its row's quantity; the root's once), `component` that component, `purchased` true, `features` the bearings; rows of the same designation in one component add up.
- **On a shaft or in a hole** (`seat`, [Seats on shafts](../topics/seats-on-shafts.md)): a shaft's circular end edge or side face, or a hole's rim or wall, followed through its topological name. The bearing lies on the plane through the seat's origin normal to its axis and runs along the axis into the shaft or the hole: on a shaft `seat.offset` is how far from the shaft's end, in a hole how deep (0: flush with the face); `seat.flip` measures from the other end. Without `size` or custom dimensions the bearing takes the standard size whose bore fits the shaft (in a hole: whose outside diameter fits the hole) within `fit_clearance` (0.5 mm), the nearest, the table's order among sizes as near; none within it is an error (`no standard bearing's bore is within 0.5 mm of the 11 mm shaft: choose a size or give custom dimensions`). A size given is used as it is. Not with `plane`, `center`, `groove` or `offset`. A new component without a size is named `Bearing` (the panel gives the size it fitted, so its component is named after it).
- **Printed fits:** the Bearing panel offers `bearing_radial_clearance`, `bearing_axial_clearance`, `bearing_element_gap` and `bearing_fit_clearance` for the clearances ([Printed fit parameters](../topics/printed-fit-parameters.md)).

| Query | Fields | Result |
|---|---|---|
| `bearing_values` | `uid` (a bearing feature) or `def` (a definition as `add_feature` takes it, without `type`; a [printed fit](../topics/printed-fit-parameters.md) name the design does not have yet is read as its default) | `element`, `designation`, `bore`, `outside_diameter`, `width`, `flange`, `element_diameter`, `element_count`, `max_elements`, `pitch_diameter`, `radial_clearance`, `axial_clearance`, `element_gap`, `chamfer`, `min_wall`, `flank_angle`, `min_gap` (the least normal gap between an element and a race), `inner_wall`, `outer_wall` (null for a body's own race), `element_wall` (an element's thinnest), `hold` (how far an element reaches past its ridge, lips or lands), `max_overhang`, `raceway_depth`; a dumbbell's `waist_diameter`; airsoft `cage` (`ring`, `width`, `pocket_diameter`) and `purchased` (`designation`, `quantity`); with `groove` `groove` (`diameter`, `race`: `outer` or `inner`); with `seat` `seat` (as the `seat_frame` query gives it), `shaft_diameter` (the shaft's or the hole's) and `fits` (the designations within `fit_clearance`, the nearest first); `component_name` with `new_component`; `error` when the values make no printable bearing (then only `element` beside it). It changes nothing in the document |
| `bearing_sizes` | `fit` (`bore` for a shaft, `outside` for a hole) with `diameter` and `clearance` (0.5 mm), or neither; `series` (optional) | `sizes`: `designation`, `series`, `bore`, `outside_diameter`, `width`, `flange` (`diameter`, `thickness`, or null); with `fit` those within `clearance` of `diameter`, the nearest first |

The sizes are our own compilation of the standards' boundary dimensions: ISO 15 for the metric series (the dimension series 18, 19, 00, 10, 02 and 03 of the deep groove type, and the miniature sizes under their common MR designations), ISO 8443 for the flanges of the F and MF sizes, ANSI/ABMA 12.2 for the inch R series (converted at 25.4 mm to the inch); the widths are the open bearings'.
