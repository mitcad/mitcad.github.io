# `drive_joint`

Drives a joint's free motions.

A command of [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries). Run as `{"cmd": "drive_joint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` | string |  |  | yes | A joint by its uid or name |
| `values` | object | mm or rad |  | yes | The values, keyed by motion (tx, ty, tz: mm; rx, ry, rz: radians), each a number or an expression ("30 deg"); null takes a motion's value away |
| `occurrence` | string |  |  | no | A flexible occurrence: the joint of its component driven for it alone |

## Example

```json
{
  "cmd": "drive_joint",
  "joint": "Revolute1",
  "values": {
    "rz": "30 deg"
  }
}
```

## Result

uid, parameters, state, values; contact and warnings when a contact set stopped it.

`uid`, `parameters` (created), `state`, `values`; with `occurrence`: `uid`, `occurrence`, `parameters` (empty), `values` (its values there), no `state`; where a contact set stopped it also `contact` (the two bodies, `message` `stopped at contact: …`, `fraction`: how far it went, 0 to 1) and `warnings` (that message); one undo step `Drive Joint1` (`Drive Joint1 in Hinge:1`)

## Refusals and errors

- A value outside the motion's limits is refused (`the position of rz is outside its limits`), and so is a motion that follows a cam (`tz follows the cam of MotionLink1: drive Cam1 instead`).
- A joint of a linked design is refused, as the linked design changes only with its file (`Hinge box is linked from boxes/hinge-box.mitcad; it changes only with that file`); its occurrence made Flexible drives it with `occurrence`.
- A value past the joint's limits is refused as the joint's own drive refuses it (`the position of rz is outside its limits`), for every flexible occurrence.
- Refused for an occurrence that is not flexible (`Hinge:1 is not flexible: make it Flexible to drive Joint1 in it alone`), a joint of another component that does not move inside it (`Joint1 is not a joint of Bracket, which Hinge:1 places`) and a motion the joint does not have (`the joint has no free motion tx`).

## In the reference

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

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Save targets with a shared source](../topics/save-targets-with-a-shared-source.md)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Gear Drive](../topics/gear-drive.md)
- [Gear Drive › Edit in place](../topics/gear-drive.md#edit-in-place)
- [Joints › Joint features › Joint feature: joint](../topics/joints.md#joint-feature-joint)
- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Joints › Joint drags](../topics/joints.md#joint-drags)
- [Joints › Joint drags › Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)
- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Joints › Joints in library designs › Joints of library designs with options](../topics/joints.md#joints-of-library-designs-with-options)
- [Joints › Joints in library designs › Joints between the parts of a library design](../topics/joints.md#joints-between-the-parts-of-a-library-design)
- [Rigid groups › Rigid groups inside flexible placements](../topics/rigid-groups.md#rigid-groups-inside-flexible-placements)
- [Flexible subassemblies › Making an occurrence flexible](../topics/flexible-subassemblies.md#making-an-occurrence-flexible)
- [Flexible subassemblies › Joints of a flexible occurrence in its parent's solve](../topics/flexible-subassemblies.md#joints-of-a-flexible-occurrence-in-its-parents-solve)
- [Flexible subassemblies › Driving, dragging and animating inside a flexible occurrence](../topics/flexible-subassemblies.md#driving-dragging-and-animating-inside-a-flexible-occurrence)
- [Assembly poses and positions › Positions of an assembly](../topics/assembly-poses-and-positions.md#positions-of-an-assembly)
- [Assembly poses and positions › Positions of an assembly › Positions with flexible occurrences](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)
- [Motion studies and contact sets › Motion studies, contact sets and contact](../topics/motion-studies-and-contact-sets.md#motion-studies-contact-sets-and-contact)
