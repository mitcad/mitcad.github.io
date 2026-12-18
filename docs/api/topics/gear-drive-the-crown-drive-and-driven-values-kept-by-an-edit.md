# Gear Drive: the crown drive and driven values kept by an edit

```json
{"cmd": "add_gear_drive", "drive": {"type": "crown_drive", "module": 2, "face_width": 4,
 "pinion_teeth": 20, "crown_teeth": 40, "housing": true}}
```

**Crown drive** (`"type": "crown_drive"`): a straight spur pinion and a crown gear whose axes cross at 90 degrees, both [`gear`](../topics/gears.md) features (`spur` and `crown`) made as components of their own. Its fields:

| Field | Value |
|---|---|
| `module`, `pressure_angle`, `backlash` | as for the other types |
| `face_width` | the crown gear's teeth's length along its radius; the crown gear's own check refuses one longer than its teeth can be before they come to a point (`… make the face width at most … mm`) |
| `pinion_teeth` | the pinion's (needed), a whole number of at least 5 |
| `crown_teeth` | the crown gear's (needed), a whole number of at least 5, more than the pinion's |
| `rim` | the crown gear's disc below its roots, three modules without it |
| `bore`, `crown_bore` | the pinion's and the crown gear's plain bores |

A `helix_angle` is refused (`a crown drive has straight teeth: …`); the crown gear's and the pinion's own checks as gears refuse too (too few pinion teeth for the crown gear's teeth, a bore reaching the teeth), before anything is made. In the drive's component: the crown gear (`Crown`) on the xy plane about the z axis, its back on the plane and its teeth up; the pinion (`Pinion`, two modules longer than the crown gear's teeth, a module past each of their ends) meshing with it towards -y (`mesh_with`, angle -90 degrees), its axis along the crown gear's radius at its pitch radius above the crown gear's pitch plane, its own axis pointing out along the radius. Each is on a revolute joint (`Crown Joint`, `Pinion Joint`), and a `ratio` link `Crown Mesh` from the crown gear's joint to the pinion's of `z2/z1` (the crown gear's teeth over the pinion's): the pinion's pitch circle rolls on the crown gear's, so the crown gear turning forward about its axis turns the pinion forward about its own. The input is the pinion's joint. `gear_drive_values` gives `ratio` (`z2/z1`, pinion turns per crown gear turn), `pitch_diameters` (`pinion`, `crown`), `crown_inside_diameter` and `crown_outside_diameter` (where its teeth begin and end), `max_face_width`, `pinion_axis_height` (above the crown gear's back: rim, dedendum and the pinion's pitch radius) and `pinion_face_width`. A housing's room takes the crown gear from its back to its tips and a module round its teeth's outer ends, the pinion along its face out to its tips; its bores are behind the crown gear's back and out along the pinion's axis, each through that one wall.

**Driven values kept by an edit.** `edit_gear_drive` keeps where the drive was driven to (`drive_joint`, its joints' positions). After the drive is built again (the joints edited and added at their rest, a link added by the edit without an offset, as the members are made in mesh), each joint of a role the edit keeps is driven again to its values, for the motions it still has: a number as the value it had, an expression naming parameters as that expression (driven by `sun_angle` it still follows `sun_angle`); the joints linked to it follow by the new ratios. When none of the driven values fits a kept joint (the driven member is held still now, such as the sun of a planetary set changed from the ring fixed to the sun fixed, or gone, such as the last shaft of a train made shorter), the drive's output stays where it was: its joint (the carrier's, the ring's with the carrier fixed, the last shaft's, the rack's, the second bevel gear's, the wheel's, the crown gear's) is driven to the value the output had, and the input's joint is driven to where that puts it, the old value scaled by the new ratio. The driven joints are set before the contact set is made again, so they are not stopped at a contact. Still one undo step, `Edit Gear Drive`. A joint the edit holds still (a planetary set's sun when the sun becomes the fixed member) loses the links of the drive that moved it and that the new definition no longer makes (the sun's link to the carrier) just before it is changed, instead of at the end with the other features the edit leaves out: a joint is not made rigid while a link still turns it.

**Worm turn direction.** A right-handed worm's thread is a right-handed helix about the worm's axis (the twist its sweep gives the kernel is `+2 pi` per lead): turned forward by an angle, the thread at any fixed place round the worm moves back along the axis by the angle over that twist, and pushes the wheel's teeth at the mesh with it. The `Worm Mesh` link's `-z2/z1` (`z2/z1` left-handed) turns the wheel exactly so: the wheel's pitch point at the mesh moves along the worm's axis as far as the thread, right- and left-handed.

The cycloidal drive waits for Gear's lantern-pin and hypocycloid types.
