# Gear Drive

A gear drive is a planetary set, a gear train, a rack and pinion or a bevel pair made as one placed assembly in one undo step from one definition, of the model's own content: a component of its own (the frame the shafts sit in, placed in the active component by `transform`), and in it each moving member a component of its own whose body a [`gear`](../topics/gears.md) feature makes (the carrier's a `cylinder`), each on a joint of the drive's component, and motion links between the joints that keep the teeth in mesh. Driving one joint (`drive_joint`, Animate Joint, a motion study) turns the whole drive. The application's Build › Gear Drive makes and edits them (app/COMMANDS.md).

```json
{"cmd": "add_gear_drive", "drive": {"type": "planetary", "module": 1, "face_width": 8,
 "sun_teeth": 18, "planet_teeth": 30, "planets": 3, "fixed": "ring", "planet_bore": 6}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 15, 45], "compound": true, "bore": 8}, "name": "Reducer"}
{"cmd": "add_gear_drive", "drive": {"type": "rack_pinion", "module": 2, "face_width": 10,
 "pinion_teeth": 20, "rack_teeth": 30}}
{"cmd": "add_gear_drive", "drive": {"type": "bevel_pair", "module": 2, "face_width": 8, "teeth": [20, 30]}}
```

The definition (`drive`): lengths in mm, angles in radians, tooth counts whole numbers.

| Field | Value |
|---|---|
| `type` | `planetary`, `gear_train`, `rack_pinion`, `bevel_pair`, `worm_drive` (below: its fields, `housing`, `housing_wall` and `housing_clearance` for every type) |
| `module`, `face_width` | the gears' normal module and face width (needed) |
| `pressure_angle` | 20 degrees without it (10 to 35) |
| `helix_angle` | helical teeth (up to 45 degrees; not a bevel pair's), the hands set so that every mesh works: a planetary set's sun right-handed, its planets and ring left-handed; a train's gears alternating, a compound stage's driving gear right-handed and its driven gear left-handed; a rack and its pinion right-handed. Spur teeth without it |
| `backlash` | as a gear's, on every gear |
| `contact_set` | true: a contact set of the drive's members ([Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)), so that a motion stops where teeth would pass through each other |
| `sun_teeth`, `planet_teeth`, `planets` | a planetary set's (needed); the ring's teeth are `sun_teeth + 2 planet_teeth` |
| `fixed` | the member a planetary set holds still: `ring` (default), `sun` or `carrier` |
| `sun_bore`, `planet_bore` | plain bores; a planet bore also puts pins of its diameter on the carrier, through the planets |
| `rim` | the ring's rim outside its roots, 3 modules without it |
| `carrier_thickness` | twice the module, at least 3 mm, without it |
| `teeth` | a gear train's gears in order (2 to 24), a bevel pair's two |
| `compound` | a gear train's teeth in pairs, one stage each: the driven gear of a stage and the driving gear of the next on one shaft |
| `stage_gap` | between a compound train's stages along the shafts, the module without it |
| `bore` | a plain bore through a train's gears, or the pinion |
| `pinion_teeth`, `rack_teeth`, `rack_height` | a rack and pinion's: the rack's teeth the pinion's without them, its height from its back to its tips 4 modules |
| `shaft_angle` | a bevel pair's, 90 degrees without it |

A field another type takes is refused (`the drive's type takes no sun_teeth`).

**What it makes.** In the drive's component, in its coordinates:

- **Planetary:** the sun on its xy plane about the z axis; the planets evenly round it meshing with it (planet k at k turns / n from the x axis), their phases those of their meshes; the carrier, a disc below the gears (a quarter module, at least 0.5 mm, below; reaching a quarter of a planet's root diameter past their axes); the ring meshing with the first planet, its teeth then in mesh with every planet. Each member turns on a revolute joint about its axis: the sun, the carrier and the ring on the drive's own geometry, each planet on the carrier; the fixed member's joint is rigid. The links follow the carrier: ring fixed, the sun at `1 + zr/zs` times the carrier (`ratio`) and each planet at `-(zr/zp)` on the carrier (`gear`, `internal`, `reverse`: the ring turns back against the carrier); sun fixed, the ring at `1 + zs/zr` times the carrier and each planet at `zs/zp` (`gear`, `reverse`); carrier fixed, each planet at `-(zs/zp)` times the sun and the ring at `zp/zr` times the first planet (`gear`, `internal`).
- **Gear train:** the gears along the x axis, each meshing with the one before, each on a revolute joint of its own shaft; a compound train's stage s stands `s (face_width + stage_gap)` along z, its driving gear on the shaft of the stage before's driven gear, held to it by a rigid joint. A `gear` link per mesh.
- **Bevel pair:** one `gear` feature with `pair` (its back on the xy plane, its apex along z), its two gears each moved into a component of its own (`components_from_bodies`); each turns on a revolute joint whose axis points towards the apex, the second at `-(z1/z2)` times the first (`gear`).

The joints' origins are fixed planes on the members' axes as built (`{"origin", "normal", "x_axis"}`), the same on both sides, so every joint and link is at 0 where the drive is made, the teeth in mesh. Members are named `Sun`, `Planet 1`, …, `Carrier`, `Ring`, `Gear 1`, …, `Pinion`, `Rack`, `Bevel Gear 1`, `Bevel Gear 2` (with ` (2)` when the name is taken), their joints `Sun Joint`, `Shaft 1 Joint`, …, their links `Planet 1 Mesh`, `Stage 1 Mesh`, `Rack Mesh`, ….

**Refused in words** (the command, and `error` of `gear_drive_values`): a planetary set whose planets cannot be spaced evenly (`the planets cannot be spaced evenly: the sun's and the ring's teeth together must divide by the number of planets`), whose planets touch each other (the distance of neighbouring planets' axes not more than a planet's tip diameter), a bore reaching its gear's tooth roots, tooth counts that are not whole numbers of at least 5 (a rack's 1), a compound train of an odd number of gears, a bevel pair's face width of half its cone distance or more. A gear, joint or link that fails refuses the drive with its failure; nothing of the drive stays then, and the undo and redo steps are as they were.

**Kept with the drive.** The drive's first gear (the sun, the first gear of a train, the pinion, the bevel pair) keeps the definition, the features made and the contact set's name as its `drive`. `gear_drive` gives them back for a component of the drive or of one of its members; `edit_gear_drive` changes the drive in place from the new definition, one undo step, keeping the ids of what it still makes ([Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)). A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.

| Command | Fields | Result |
|---|---|---|
| `add_gear_drive` | `drive` (above), `name` (the drive's component; after its type without it, `Planetary Drive`, `Gear Train`, `Rack and Pinion`, `Bevel Pair`, `Worm Drive`, `Crown Drive`), `transform` (its placement in the active component, as `create_component`'s) | `component`, `occurrence`, `name`, `feature` (the first gear), `members` (`name`, `component`, `occurrence`, `feature`), `joints` and `links` (`name`, `uid`), `input` (the joint to drive: the sun's with the ring fixed or the carrier fixed, the ring's with the sun fixed, the first shaft's, the pinion's, the first bevel gear's, the worm's, a crown drive's pinion's), `contact_set`, `made`, `values` (as `gear_drive_values`); one undo step `Add Gear Drive` |
| `edit_gear_drive` | `component` (the drive's component or one of its members, uid or name), `drive` | as `add_gear_drive`; one undo step `Edit Gear Drive` |

| Query | Fields | Result |
|---|---|---|
| `gear_drive_values` | `drive` | `type`; a planetary set's `ring_teeth`, `centre_distance`, `ratios` (`ring_fixed`: sun turns per carrier turn `1 + zr/zs`; `sun_fixed`: ring turns per carrier turn `1 + zs/zr`; `carrier_fixed`: sun turns per ring turn `-zr/zs`, negative as they turn opposite ways), `fixed`, `input`, `output`, `ratio` (the fixed member's), `pitch_diameters` (`sun`, `planet`, `ring`), `outside_diameter` (the ring's); a gear train's `ratio` (input turns per output turn, negative when the output turns the other way), `centre_distances`, `shafts`, `pitch_diameters`; a rack and pinion's `pitch_diameter`, `travel_per_turn`, `rack_teeth`, `rack_length`; a bevel pair's `ratio`, `pitch_angles`, `shaft_angle`, `cone_distance`, `pitch_diameters`; or `error` with the refusal in words |
| `gear_drive` | `component` (the drive's or a member's, uid or name) | `component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive |
