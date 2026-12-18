# Gear Drive

A gear drive is a planetary set, a gear train, a rack and pinion, a bevel pair, a worm drive or a crown drive made as one placed assembly in one undo step from one definition, of the model's own content: a component of its own (the frame the shafts sit in, placed in the active component by `transform`), and in it each moving member a component of its own whose body a [`gear`](../topics/gears.md#gear) feature makes (the carrier's a `cylinder`), each on a joint of the drive's component, and motion links between the joints that keep the teeth in mesh; with `housing`, a closed casing round them. Driving one joint (`drive_joint`, Animate Joint, a motion study) turns the whole drive. The application's Build › Gear Drive makes and edits them (app/COMMANDS.md).

```json
{"cmd": "add_gear_drive", "drive": {"type": "planetary", "module": 1, "face_width": 8,
 "sun_teeth": 18, "planet_teeth": 30, "planets": 3, "fixed": "ring", "planet_bore": 6}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 15, 45], "compound": true, "bore": 8}, "name": "Reducer"}
{"cmd": "add_gear_drive", "drive": {"type": "rack_pinion", "module": 2, "face_width": 10,
 "pinion_teeth": 20, "rack_teeth": 30}}
{"cmd": "add_gear_drive", "drive": {"type": "bevel_pair", "module": 2, "face_width": 8, "teeth": [20, 30]}}
{"cmd": "add_gear_drive", "drive": {"type": "worm_drive", "module": 2, "face_width": 10,
 "wheel_teeth": 30, "housing": true}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 30], "housing": true, "housing_wall": 5, "housing_clearance": 2}}
{"cmd": "add_gear_drive", "drive": {"type": "crown_drive", "module": 2, "face_width": 4,
 "pinion_teeth": 20, "crown_teeth": 40, "housing": true}}
```

The definition (`drive`): lengths in mm, angles in radians, tooth counts whole numbers.

| Field | Value |
|---|---|
| `type` | `planetary`, `gear_train`, `rack_pinion`, `bevel_pair`, `worm_drive` ([Worm drive](../topics/gear-drive.md#worm-drive): its fields), `crown_drive` ([Crown drive](../topics/gear-drive.md#crown-drive): its fields) |
| `module`, `face_width` | the gears' normal module and face width (needed) |
| `pressure_angle` | 20 degrees without it (10 to 35) |
| `helix_angle` | helical teeth (up to 45 degrees; not a bevel pair's, a worm drive's or a crown drive's), the hands set so that every mesh works: a planetary set's sun right-handed, its planets and ring left-handed; a train's gears alternating, a compound stage's driving gear right-handed and its driven gear left-handed; a rack and its pinion right-handed. Spur teeth without it |
| `backlash` | as a gear's, on every gear |
| `contact_set` | true: a contact set of the drive's members ([Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)), so that a motion stops where teeth would pass through each other |
| `sun_teeth`, `planet_teeth`, `planets` | a planetary set's (needed); the ring's teeth are `sun_teeth + 2 planet_teeth` |
| `fixed` | the member a planetary set holds still: `ring` (default), `sun` or `carrier` |
| `sun_bore`, `planet_bore` | plain bores; a planet bore also puts pins of its diameter on the carrier, through the planets |
| `rim` | the ring's rim outside its roots, 3 modules without it; a crown drive's crown gear's disc below its roots |
| `carrier_thickness` | twice the module, at least 3 mm, without it |
| `teeth` | a gear train's gears in order (2 to 24), a bevel pair's two |
| `compound` | a gear train's teeth in pairs, one stage each: the driven gear of a stage and the driving gear of the next on one shaft |
| `stage_gap` | between a compound train's stages along the shafts, the module without it |
| `bore` | a plain bore through a train's gears, or the pinion (a rack and pinion's, a crown drive's), or a worm drive's wheel |
| `pinion_teeth`, `rack_teeth`, `rack_height` | a rack and pinion's: the rack's teeth the pinion's without them, its height from its back to its tips 4 modules |
| `shaft_angle` | a bevel pair's, 90 degrees without it |
| `housing`, `housing_wall`, `housing_clearance` | every type: a closed casing ([Housing](../topics/gear-drive.md#housing)) |

A field another type takes is refused (`the drive's type takes no sun_teeth`).

**What it makes.** In the drive's component, in its coordinates:

- **Planetary:** the sun on its xy plane about the z axis; the planets evenly round it meshing with it (planet k at k turns / n from the x axis), their phases those of their meshes; the carrier, a disc below the gears (a quarter module, at least 0.5 mm, below; reaching a quarter of a planet's root diameter past their axes); the ring meshing with the first planet, its teeth then in mesh with every planet. Each member turns on a revolute joint about its axis: the sun, the carrier and the ring on the drive's own geometry, each planet on the carrier; the fixed member's joint is rigid. The links follow the carrier: ring fixed, the sun at `1 + zr/zs` times the carrier (`ratio`) and each planet at `-(zr/zp)` on the carrier (`gear`, `internal`, `reverse`: the ring turns back against the carrier); sun fixed, the ring at `1 + zs/zr` times the carrier and each planet at `zs/zp` (`gear`, `reverse`); carrier fixed, each planet at `-(zs/zp)` times the sun and the ring at `zp/zr` times the first planet (`gear`, `internal`).
- **Gear train:** the gears along the x axis, each meshing with the one before, each on a revolute joint of its own shaft; a compound train's stage s stands `s (face_width + stage_gap)` along z, its driving gear on the shaft of the stage before's driven gear, held to it by a rigid joint. A `gear` link per mesh.
- **Rack and pinion:** the pinion about the z axis on a revolute joint (on the axis a placement picked); the rack meshing with it below it (towards -y), along the x axis, its teeth towards the pinion and centred on it, on a slider along its length; a `rack_pinion` link of the pinion's pitch radius (the rack slides that far per radian).
- **Bevel pair:** one `gear` feature with `pair` (its back on the xy plane, its apex along z), its two gears each moved into a component of its own (`components_from_bodies`); each turns on a revolute joint whose axis points towards the apex, the second at `-(z1/z2)` times the first (`gear`).
- **Worm drive** and **crown drive**: below.

The joints' origins are fixed planes on the members' axes as built (`{"origin", "normal", "x_axis"}`), the same on both sides, so every joint and link is at 0 where the drive is made, the teeth in mesh. Members are named `Sun`, `Planet 1`, …, `Carrier`, `Ring`, `Gear 1`, …, `Pinion`, `Rack`, `Bevel Gear 1`, `Bevel Gear 2`, `Worm`, `Wheel`, `Crown`, `Housing` (with ` (2)` when the name is taken), their joints `Sun Joint`, `Shaft 1 Joint`, …, their links `Planet 1 Mesh`, `Stage 1 Mesh`, `Rack Mesh`, `Worm Mesh`, `Crown Mesh`, ….

**Refused in words** (the command, and `error` of `gear_drive_values`): a planetary set whose planets cannot be spaced evenly (`the planets cannot be spaced evenly: the sun's and the ring's teeth together must divide by the number of planets`), whose planets touch each other (the distance of neighbouring planets' axes not more than a planet's tip diameter), a bore reaching its gear's tooth roots, tooth counts that are not whole numbers of at least 5 (a rack's 1), a compound train of an odd number of gears, a bevel pair's face width of half its cone distance or more, and the worm and crown drives' refusals below. A gear, joint or link that fails refuses the drive with its failure; nothing of the drive stays then, and the undo and redo steps are as they were.

**Kept with the drive.** The drive's first gear (the sun, the first gear of a train, the pinion, the bevel pair, the worm drive's and the crown drive's first gear) keeps the definition, the features made, their roles and the contact set's name as its `drive`. `gear_drive` gives them back for a component of the drive or of one of its members; `edit_gear_drive` changes the drive in place from the new definition, one undo step, keeping the ids of what it still makes ([Edit in place](../topics/gear-drive.md#edit-in-place)). A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.

| Command | Fields | Result |
|---|---|---|
| `add_gear_drive` | `drive` (above), `name` (the drive's component; after its type without it, `Planetary Drive`, `Gear Train`, `Rack and Pinion`, `Bevel Pair`, `Worm Drive`, `Crown Drive`), `transform` (its placement in the active component, as `create_component`'s) | `component`, `occurrence`, `name`, `feature` (the first gear), `members` (`name`, `component`, `occurrence`, `feature`), `joints` and `links` (`name`, `uid`), `input` (the joint to drive: the sun's with the ring fixed or the carrier fixed, the ring's with the sun fixed, the first shaft's, the pinion's, the first bevel gear's, the worm's, a crown drive's pinion's), `contact_set`, `made`, `values` (as `gear_drive_values`), `housing` with a housing ([Housing](../topics/gear-drive.md#housing)); one undo step `Add Gear Drive` |
| `edit_gear_drive` | `component` (the drive's component or one of its members, uid or name), `drive` | as `add_gear_drive`; one undo step `Edit Gear Drive` ([Edit in place](../topics/gear-drive.md#edit-in-place)) |

| Query | Fields | Result |
|---|---|---|
| `gear_drive_values` | `drive` | `type`; a planetary set's `ring_teeth`, `centre_distance`, `ratios` (`ring_fixed`: sun turns per carrier turn `1 + zr/zs`; `sun_fixed`: ring turns per carrier turn `1 + zs/zr`; `carrier_fixed`: sun turns per ring turn `-zr/zs`, negative as they turn opposite ways), `fixed`, `input`, `output`, `ratio` (the fixed member's), `pitch_diameters` (`sun`, `planet`, `ring`), `outside_diameter` (the ring's); a gear train's `ratio` (input turns per output turn, negative when the output turns the other way), `centre_distances`, `shafts`, `pitch_diameters`; a rack and pinion's `pitch_diameter`, `travel_per_turn`, `rack_teeth`, `rack_length`; a bevel pair's `ratio`, `pitch_angles`, `shaft_angle`, `cone_distance`, `pitch_diameters`; a worm drive's `ratio` (`z2/z1`, worm turns per wheel turn), `centre_distance`, `lead_angle`, `pitch_diameters` (`worm`, `wheel`), `worm_outside_diameter` and `worm_length`; a crown drive's `ratio` (`z2/z1`, pinion turns per crown gear turn), `pitch_diameters` (`pinion`, `crown`), `crown_inside_diameter` and `crown_outside_diameter` (where its teeth begin and end), `max_face_width`, `pinion_axis_height` (above the crown gear's back: rim, dedendum and the pinion's pitch radius) and `pinion_face_width`; with a housing `housing` (`wall`, `clearance`); or `error` with the refusal in words |
| `gear_drive` | `component` (the drive's or a member's, uid or name) | `component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive |

## Worm drive

`"type": "worm_drive"`: a worm and its wheel at 90 degrees, both [`gear`](../topics/gears.md#gear) features (`worm` and `worm_wheel`) made as components of their own. Its fields:

| Field | Value |
|---|---|
| `module` | the worm's axial module, the wheel's transverse one |
| `face_width` | the wheel's; less than the worm's outside diameter |
| `starts` | the worm's, a whole number from 1 to 8; 1 without it |
| `wheel_teeth` | the wheel's (needed), a whole number of at least 5 |
| `lead_angle` | 1 to 45 degrees; a worm 10 modules across without it (`atan(starts / 10)`) |
| `worm_length` | along its axis, `(11 + 0.06 wheel_teeth)` modules without it |
| `left_handed` | true: the worm and the wheel left-handed |
| `bore`, `worm_bore` | the wheel's and the worm's plain bores |

`pressure_angle` and `backlash` as for the other types; a `helix_angle` is refused (`a worm drive takes no helix angle: …`). The worm's and the wheel's own checks as gears refuse too (their threads, their bores), before anything is made. In the drive's component: the wheel (`Wheel`) on the xy plane about the z axis, the worm (`Worm`) meshing with it towards -y at the centre distance (`mesh_with`, angle -90 degrees), its axis along x through the wheel's middle plane, the middle of its length across the wheel's axis; each on a revolute joint (`Wheel Joint`, `Worm Joint`), and a `ratio` link `Worm Mesh` from the wheel's joint to the worm's of `-z2/z1` (`z2/z1` left-handed): a right-handed worm turning forward about its axis turns the wheel back about its own. The input is the worm's joint.

**Worm turn direction.** A right-handed worm's thread is a right-handed helix about the worm's axis (the twist its sweep gives the kernel is `+2 pi` per lead): turned forward by an angle, the thread at any fixed place round the worm moves back along the axis by the angle over that twist, and pushes the wheel's teeth at the mesh with it. The `Worm Mesh` link's `-z2/z1` (`z2/z1` left-handed) turns the wheel exactly so: the wheel's pitch point at the mesh moves along the worm's axis as far as the thread, right- and left-handed.

## Crown drive

`"type": "crown_drive"`: a straight spur pinion and a crown gear whose axes cross at 90 degrees, both [`gear`](../topics/gears.md#gear) features (`spur` and `crown`) made as components of their own. Its fields:

| Field | Value |
|---|---|
| `module`, `pressure_angle`, `backlash` | as for the other types |
| `face_width` | the crown gear's teeth's length along its radius; the crown gear's own check refuses one longer than its teeth can be before they come to a point (`… make the face width at most … mm`) |
| `pinion_teeth` | the pinion's (needed), a whole number of at least 5 |
| `crown_teeth` | the crown gear's (needed), a whole number of at least 5, more than the pinion's |
| `rim` | the crown gear's disc below its roots, three modules without it |
| `bore`, `crown_bore` | the pinion's and the crown gear's plain bores |

A `helix_angle` is refused (`a crown drive has straight teeth: …`); the crown gear's and the pinion's own checks as gears refuse too (too few pinion teeth for the crown gear's teeth, a bore reaching the teeth), before anything is made. In the drive's component: the crown gear (`Crown`) on the xy plane about the z axis, its back on the plane and its teeth up; the pinion (`Pinion`, two modules longer than the crown gear's teeth, a module past each of their ends) meshing with it towards -y (`mesh_with`, angle -90 degrees), its axis along the crown gear's radius at its pitch radius above the crown gear's pitch plane, its own axis pointing out along the radius. Each is on a revolute joint (`Crown Joint`, `Pinion Joint`), and a `ratio` link `Crown Mesh` from the crown gear's joint to the pinion's of `z2/z1` (the crown gear's teeth over the pinion's): the pinion's pitch circle rolls on the crown gear's, so the crown gear turning forward about its axis turns the pinion forward about its own. The input is the pinion's joint.

## Housing

`housing: true` (every type) makes a closed casing in the drive's component, a component of its own (`Housing`, its body a `box`) held by a rigid joint (`Housing Joint`) on the drive's own geometry:

- its inside (a `box` cut, `Housing Inside`) is the axis-aligned box, in the drive's coordinates, round the room every member takes, grown by `housing_clearance` (the module, at least 1 mm, without it): each gear a cylinder along its axis over its face width out to its tips (a ring to its rim, a worm wheel to its pitch radius and a module, a worm to its threads along its length), the carrier a disc, a rack a box from its back to its tips a module past each end, a bevel gear a cylinder from its back to its apex out to where its teeth reach on its back (its virtual gear's tip circle carried along the cone onto the plane the teeth are cut from), at least three modules past its pitch circle, a crown gear from its back to its tips and a module round its teeth's outer ends, a crown drive's pinion along its face out to its tips;
- its walls are `housing_wall` thick (twice the module, at least 3 mm, without it); a rack's casing is open at both ends of its travel;
- a bore (`Housing Bore 1`, …, a `cylinder` cut) along each shaft: the sun's and the carrier's, each shaft of a train (a compound train's shared shafts once), the pinion's, the wheel's and the worm's through both walls they meet; a bevel gear's from the apex out through the wall behind its back only; a crown drive's behind the crown gear's back and out along the pinion's axis, each through that one wall. Its diameter is the shaft's gear's bore, or a third of its root diameter (of the smaller root on a compound train's shared shaft) without one.

The result's `housing`: `name`, `component`, `occurrence`, `feature`, `inside` and `outside` (`min`, `max`, in the drive's coordinates) and `bores` (`point`, `axis`, `diameter`, `through`); `gear_drive_values` gives `housing` (`wall`, `clearance`). `housing_wall` or `housing_clearance` without `housing` is refused.

## The lists

Each component placed in a drive's component (its gears, the carrier, the rack, the housing) has `gear_drive` (`component`, `name`: the drive's) in the `parts_list` query's rows, in every view, and so in the Cut List's `other` rows (`build_cut_list`); the structured view lists them under the drive's component. The drive's own row has none.

## Edit in place

The first gear's `drive` record keeps each made feature's role (`roles`: `Sun`, `Planet 2`, `Pin 1`, `Sun Joint`, `Planet 1 Mesh`, `Housing Bore 2`, …; a record without roles has its features' names, a bevel pair's two moves `Bevel Gear 1` and `Bevel Gear 2` by their order). `edit_gear_drive` builds the drive again from the new definition, but each step whose role the drive made before (a feature of the same type in the same component) edits that feature (`edit_feature`) instead of adding one: the gears, the carrier, the pins, the housing's features, the joints (their kind and origins; their driven values are kept, below) and the links (their couplings) keep their ids, the members their components, occurrences and names, so features built on a member (a hole in a gear, a sketch on its face, a joint to it) follow the change. A bevel pair keeps its two moves. Steps of new roles (a fourth planet, a housing turned on) are added; the features of roles the new definition does not make (the fourth planet again, a housing turned off, another type's members) are deleted afterwards, the latest first, and the edit is refused in words when another feature uses one (`the changed drive leaves out a part that other features use: …`). The contact set is made again. One undo step, `Edit Gear Drive`.

**Driven values kept.** `edit_gear_drive` keeps where the drive was driven to (`drive_joint`, its joints' positions). After the drive is built again (the joints edited and added at their rest, a link added by the edit without an offset, as the members are made in mesh), each joint of a role the edit keeps is driven again to its values, for the motions it still has: a number as the value it had, an expression naming parameters as that expression (driven by `sun_angle` it still follows `sun_angle`); the joints linked to it follow by the new ratios. When none of the driven values fits a kept joint (the driven member is held still now, such as the sun of a planetary set changed from the ring fixed to the sun fixed, or gone, such as the last shaft of a train made shorter), the drive's output stays where it was: its joint (the carrier's, the ring's with the carrier fixed, the last shaft's, the rack's, the second bevel gear's, the wheel's, the crown gear's) is driven to the value the output had, and the input's joint is driven to where that puts it, the old value scaled by the new ratio. The driven joints are set before the contact set is made again, so they are not stopped at a contact. A joint the edit holds still (a planetary set's sun when the sun becomes the fixed member) loses the links of the drive that moved it and that the new definition no longer makes (the sun's link to the carrier) just before it is changed, instead of at the end with the other features the edit leaves out: a joint is not made rigid while a link still turns it.
