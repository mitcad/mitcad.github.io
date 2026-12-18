# Gear Drive: housing, lists, edit in place and the worm drive

```json
{"cmd": "add_gear_drive", "drive": {"type": "worm_drive", "module": 2, "face_width": 10,
 "wheel_teeth": 30, "housing": true}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 30], "housing": true, "housing_wall": 5, "housing_clearance": 2}}
```

**Worm drive** (`"type": "worm_drive"`): a worm and its wheel at 90 degrees, both [`gear`](../topics/gears.md) features (`worm` and `worm_wheel`) made as components of their own. Its fields:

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

`pressure_angle` and `backlash` as for the other types; a `helix_angle` is refused (`a worm drive takes no helix angle: …`). The worm's and the wheel's own checks as gears refuse too (their threads, their bores), before anything is made. In the drive's component: the wheel (`Wheel`) on the xy plane about the z axis, the worm (`Worm`) meshing with it towards -y at the centre distance (`mesh_with`, angle -90 degrees), its axis along x through the wheel's middle plane, the middle of its length across the wheel's axis; each on a revolute joint (`Wheel Joint`, `Worm Joint`), and a `ratio` link `Worm Mesh` from the wheel's joint to the worm's of `-z2/z1` (`z2/z1` left-handed): a right-handed worm turning forward about its axis turns the wheel back about its own. The input is the worm's joint. `gear_drive_values` gives `ratio` (`z2/z1`, worm turns per wheel turn), `centre_distance`, `lead_angle`, `pitch_diameters` (`worm`, `wheel`), `worm_outside_diameter` and `worm_length`.

**Housing** (every type): `housing: true` makes a closed casing in the drive's component, a component of its own (`Housing`, its body a `box`) held by a rigid joint (`Housing Joint`) on the drive's own geometry:

- its inside (a `box` cut, `Housing Inside`) is the axis-aligned box, in the drive's coordinates, round the room every member takes, grown by `housing_clearance` (the module, at least 1 mm, without it): each gear a cylinder along its axis over its face width out to its tips (a ring to its rim, a worm wheel to its pitch radius and a module, a worm to its threads along its length), the carrier a disc, a rack a box from its back to its tips a module past each end, a bevel gear a cylinder from its back to its apex out to where its teeth reach on its back (its virtual gear's tip circle carried along the cone onto the plane the teeth are cut from), at least three modules past its pitch circle;
- its walls are `housing_wall` thick (twice the module, at least 3 mm, without it); a rack's casing is open at both ends of its travel;
- a bore (`Housing Bore 1`, …, a `cylinder` cut) along each shaft: the sun's and the carrier's, each shaft of a train (a compound train's shared shafts once), the pinion's, the wheel's and the worm's through both walls they meet; a bevel gear's from the apex out through the wall behind its back only. Its diameter is the shaft's gear's bore, or a third of its root diameter (of the smaller root on a compound train's shared shaft) without one.

The result's `housing`: `name`, `component`, `occurrence`, `feature`, `inside` and `outside` (`min`, `max`, in the drive's coordinates) and `bores` (`point`, `axis`, `diameter`, `through`); `gear_drive_values` gives `housing` (`wall`, `clearance`). `housing_wall` or `housing_clearance` without `housing` is refused.

**The lists.** Each component placed in a drive's component (its gears, the carrier, the rack, the housing) has `gear_drive` (`component`, `name`: the drive's) in the `parts_list` query's rows, in every view, and so in the Cut List's `other` rows (`build_cut_list`); the structured view lists them under the drive's component. The drive's own row has none.

**Edit in place.** The first gear's `drive` record keeps each made feature's role (`roles`: `Sun`, `Planet 2`, `Pin 1`, `Sun Joint`, `Planet 1 Mesh`, `Housing Bore 2`, …; a drive recorded before has its features' names, a bevel pair's two moves `Bevel Gear 1` and `Bevel Gear 2` by their order). A bevel pair keeps its two moves. Steps of new roles (a fourth planet, a housing turned on) are added; the features of roles the new definition does not make (the fourth planet again, a housing turned off, another type's members) are deleted afterwards, the latest first, and the edit is refused in words when another feature uses one (`the changed drive leaves out a part that other features use: …`). The contact set is made again. One undo step, `Edit Gear Drive`.
