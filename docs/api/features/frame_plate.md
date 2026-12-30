# `frame_plate`

Base plates, end plates, splice plates and gussets of a steel frame (the app's Frame Plate).

A feature definition of type `frame_plate` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Frame plates](../topics/frame-plates.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kind` |  |  |  |  |  |
| `at` |  |  |  |  | the places. |
| `thickness` |  |  |  |  | greater than 0. |
| `width`, `depth` |  |  |  |  | (base, end: across the member along its x and y; a splice plate's width across the members, its depth along them), else `overhang`: one value for every side, or four, to −x, +x, −y and +y of the… |
| `corner` |  |  |  |  | (`sharp`, `chamfer`, `round`) with `corner_size`. |
| `holes` |  |  |  |  | 0, 2, 4, 6 or 8, in even rows along the two sides, their middles `edge_distance` from the edges (left out: twice the diameter); `hole_diameter`, left out the clearance hole of `bolt` (`M12`) in `fit`… |
| `direction` |  |  |  |  | of a base plate: `outward` (past the end) or `inward` (the member shortened by the thickness, the plate in its place). |
| `level` | value | ° |  |  | of a base plate: `none`, `up` (square to the design's up direction) or `plane` with `plane` (a `geom_ref` to a plane or a flat face, seen in the occurrence path `plane_at`): the plate is level though… |
| `side` |  |  |  |  | of a splice plate (`x`, `-x`, `y`, `-y` of the member's end frame; left out the side towards `near`, else the one that looks up), `both_sides` a plate on the opposite side too: its bolts then go… |
| `through` |  |  |  |  | an end or splice plate's bolts go through the whole member, not only its first wall. |
| `bolts` | value | mm |  |  | of an end or a splice plate: Mount Component's hardware (`screw`, `washer`, `nut`, `length`, `library`, `screw_part`, `washer_part`, `size`). |
| `standards_region` |  |  |  |  | the region whose standards the bolts are named by, as [a part's own](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by); a plate that has bolts already keeps theirs. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "frame_plate", "kind": "base", "member": "F7", "end": "a",
 "thickness": 10, "overhang": [40], "holes": 4, "hole_diameter": 14, "edge_distance": 20}
{"type": "plate_cut", "member": "F9", "plate": "F12", "holes": true}
```

## In the reference

Base plates, end plates, splice plates and gussets of a steel frame (the app's Frame Plate). `build_frame_plate` puts them on profiles and tubes cut to length. Each plate is a BUILD part of its own: a component named `<member> Base Plate`, `… End Plate`, `… Splice Plate` or `… Gusset` (role `frame_plate`, no library source) whose body is a `frame_plate` feature, joined to its member's end frame by a rigid joint, flipped. It is worked out from its members at every recompute, so it follows when they move, turn, get longer or change size. It has its member's material and look.

```json
{"cmd": "build_frame_plate", "kind": "base",
 "at": [{"component": "C2", "end": "a"}, {"component": "C3", "end": "a"}],
 "thickness": 10, "overhang": [40], "holes": 4, "bolt": "M12", "edge_distance": 20}
{"cmd": "build_frame_plate", "kind": "end", "at": [{"component": "C4", "end": "b"}],
 "thickness": "8 mm", "overhang": [0, 0, 40, 40], "holes": 4, "bolt": "M10",
 "bolts": {"screw": "iso4017", "washer": true, "nut": true}}
{"cmd": "build_frame_plate", "kind": "gusset",
 "at": [{"component": "C2", "other": "C5", "near": [60, 0, 900]}],
 "thickness": "6 mm", "leg1": 80, "leg2": 60, "corner_cut": 10}
```

- `kind`:
  - `base`: a plate across a member's end.
  - `end`: a plate in the place of the member's last thickness, bolted to the member the end stands against. Against that member's side the bolts go through its wall too; against its end (two members in line) both ends get a plate, the second one *mated*. An end that meets no member is refused.
  - `splice`: a flat plate on a side of two members in line, over their joint; without holes it is one to weld.
  - `gusset`: a plate in the corner of two members at any angle.
- `at`: the places. `component` is the member, `end` (`a`, `b`) its end, left out the one that meets the other member; `other` and `other_end` the other member; `near` a point near the corner or the side meant, in the design's coordinates. A gusset without `other` goes in the member's corner nearest to `near` (else to `end`). A member that runs on both ways past a corner has its gusset on the side of `near`. `component` may be a frame plate instead: its own place. **A place that has its plate has it changed**, not doubled (a base plate becomes an end plate and the other way round; the other kinds stay what they are).
- `thickness`: greater than 0.
- `width` and `depth` (base, end: across the member along its x and y; a splice plate's width across the members, its depth along them), else `overhang`: one value for every side, or four, to −x, +x, −y and +y of the member, so an end plate can be taller to one side. A splice plate without them is as wide as the member and twice as long.
- `corner` (`sharp`, `chamfer`, `round`) with `corner_size`.
- `holes`: 0, 2, 4, 6 or 8, in even rows along the two sides, their middles `edge_distance` from the edges (left out: twice the diameter); `hole_diameter`, left out the clearance hole of `bolt` (`M12`) in `fit` (`fine`, `normal`, `coarse`); `slot_length` over all and `slot_direction` (`x`, `y`) for slots.
- `direction` of a base plate: `outward` (past the end) or `inward` (the member shortened by the thickness, the plate in its place).
- `level` of a base plate: `none`, `up` (square to the design's up direction) or `plane` with `plane` (a `geom_ref` to a plane or a flat face, seen in the occurrence path `plane_at`): the plate is level though its member leans, up to 80 degrees, and the member's end is cut to it. Its miter, if it has one, goes.
- `side` of a splice plate (`x`, `-x`, `y`, `-y` of the member's end frame; left out the side towards `near`, else the one that looks up), `both_sides` a plate on the opposite side too: its bolts then go through everything between.
- `through`: an end or splice plate's bolts go through the whole member, not only its first wall.
- A gusset's `leg1` and `leg2` (left out: as `leg1`) along the members from their inner corner, `shape` (`triangle`, `clipped`: its tips cut off square to the legs, `nose` high, left out the thickness), `corner_cut` (its inner corner cut off, room for the members' weld), `position` (`middle`, `side1`, `side2`) with `offset` across the members, and `spacing`: two gussets, that far apart middle to middle.
- `bolts` of an end or a splice plate: Mount Component's hardware (`screw`, `washer`, `nut`, `length`, `library`, `screw_part`, `washer_part`, `size`). Bolts, washers and nuts from the library are put in every hole that has something behind it, each bolt long enough for what it holds together, its washers, its nut and 2 mm. The length is the next one the library has. Left out: no bolts. Changing the plate makes its bolts anew, or takes them away.
- `standards_region`: the region whose standards the bolts are named by, as [a part's own](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by); a plate that has bolts already keeps theirs.

The answer lists the `plates` (`component`, `occurrence`, `kind`, `member`, `end`, `other`, `name`, `designation`, `new`), their `count`, the `bolts` (components) and `warnings`; one undo step, `Base Plate <member>` (`Base Plate x<n>` for several).

**Warnings, in words.** A hole nearer to an edge than 1.2 times its diameter; a bolt's head that does not lie flat on the plate; a hole that meets the member's wall; a hole with nothing behind it; a bolt too short.

**Refusals, in words.** A mitered end without `level`; a plate that would be inside another component of the frame; members that do not meet, or run in line (a gusset); a gusset longer than its member from the corner on; a splice on a round member; an end with an end cap or a cope; holes that do not fit on the plate or run into each other; a part that is no profile cut to length. `build_edit` refuses to miter an end that has a plate which is not level.

**Removing.** A member's record lists its plates among what it `adds`: they go with it (`build_remove`), with their bolts and the holes they made, and a plate goes with either of its members. A plate removed alone gives its member its length back. Both plates of a pair go together; a gusset of two goes alone.

**The features.**

```json
{"type": "frame_plate", "kind": "base", "member": "F7", "end": "a",
 "thickness": 10, "overhang": [40], "holes": 4, "hole_diameter": 14, "edge_distance": 20}
{"type": "plate_cut", "member": "F9", "plate": "F12", "holes": true}
```

`FramePlate<n>` (`frame_plate`) has the fields above, `member` and `other` the members' derived parts, `links` where they are seen (by their bodies: `source` the member's occurrence path, `target` the plate's), `mated` for the second plate of a pair and `bolt` the bolt's size. Its body `<F>.b0` lies flat in its component, the thickness from z = 0 up, with an extrusion's face names; its frames are `<F>:mount(seat)` and, for hole `i`, `<F>:mount(bolt<i>)` (under the bolt's head, z along the shank) and `<F>:mount(nut<i>)` (on the far side of what the bolt holds, z towards it). `PlateCut<n>` (`plate_cut`) is a feature of a member: with `level` its end cut to the level plate, the cut keeping the end's face name, with `holes` the plate's bolt holes through it.

**Queries.** `build_frame_plates` lists the design's `plates`: `component`, `feature`, `lead` (the plate a second one goes with), `kind`, `member`, `end`, `other`, `other_end`, `designation` (`Plate 120 x 120 x 10`), `size`, `area`, `holes_text`, `thickness_mm`, `fields` (the command's fields, lengths as their expressions), `given` (its `bolts`, `fit`, `offset`, `spacing` and `standards_region` as they were given) and `bolts`. With `input` (the fields of `build_frame_plate`) it also previews without changing the design: `preview`, each place with `component`, `name`, `end`, `other`, `existing`, its `plates` (`outline` and `holes` as points in the design's coordinates, `along` the vector across the thickness, `size`, `thickness`, `area`), `warnings`, `hole_problems` (`text` and the point `at`) and `bolts` (`size`, `length`); and `problems`, each refusal with the `component` it is about and its `text`.

`build_parts` gives a plate its `frame_plate` (as the query's entries) and its `designation`, a member its `frame_plates` (`{"a", "b"}`: the base or end plate there). `build_cut_list` lists the plates in `plates` with the end caps, equal ones in one row: `designation`, `width`, `height`, `thickness`, `area`, `holes` (`4 x 14 mm`), `material`, `mass`, `quantity`, `frame` (true for these, false for an end cap's); a member's bolt holes are in its row's machining, and a member cut to a level plate has `level` (`{"a", "b"}`, radians) and the length to saw, its longest side. A plate goes on a cut sheet by its body like any other plate, with its holes.
