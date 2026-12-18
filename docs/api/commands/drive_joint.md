# `drive_joint`

Drives a joint's free motions.

A command of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Run as `{"cmd": "drive_joint", …}`.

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

`uid`, `parameters` (created), `state`, `values`; one undo step `Drive Joint1`

the joint driven for that occurrence alone: `uid`, `occurrence`, `values` (its values there); with contact sets, `contact` and `warnings` where it stopped; one undo step `Drive Joint1 in Hinge:1`

## Refusals and errors

- Refused for an occurrence whose component has neither components in it nor joints of its own (`Plain:1 cannot be flexible: Plain has no components in it to move`), and `drive_joint` with an occurrence that is not flexible (`Hinge:1 is not flexible: make it Flexible to drive Joint1 in it alone`) or a joint of another component (one that does not move inside it).

## In the reference

```json
{"cmd": "drive_joint", "joint": "Joint1", "values": {"rz": "crank_angle", "tz": null}}
{"cmd": "drag_occurrence", "occurrence": "Rocker:1", "point": [130, 0, 0], "target": [140, -10, 0]}
```

- `drive_joint` edits the joint's `position`: a parameter (`crank_angle`) makes the mechanism follow the parameter. With contact sets, `drive_joint`, `drag_occurrence` and `joint_drag` stop where bodies of a set touch (Motion studies and contact sets).

```json
{"cmd": "set_occurrence_flexible", "occurrence": "Hinge:1"}
{"cmd": "drive_joint", "joint": "Joint1", "occurrence": "Hinge:1", "values": {"rz": "90 deg"}}
{"cmd": "drag_occurrence", "occurrence": "Hinge:1/Arm:1", "point": [50, 0, 0], "target": [0, 50, 0]}
```

- **Its own values.** A flexible occurrence keeps its own values of its component's joints (the design file's occurrence `flexible`: `position` and `start`, per joint uid and motion, mm and radians): a motion driven for it (`drive_joint` with `occurrence`, held within the motion's limits) and where its free motions start (kept by a drag). Without them a joint's motion is as the component has it (its position, rest value or start). Made rigid again, the occurrence drops them. Refused for an occurrence whose component has neither components in it nor joints of its own (`Plain:1 cannot be flexible: Plain has no components in it to move`), and `drive_joint` with an occurrence that is not flexible (`Hinge:1 is not flexible: make it Flexible to drive Joint1 in it alone`) or a joint of another component (one that does not move inside it).
- **Contact sets stop it**. With contact sets, `drive_joint` with `occurrence` moves the joint from where it is for the occurrence toward the values and stops where bodies of a set touch, as the joint's own drive and a drag do: the occurrence's own positions are then where it stopped, and the answer has `contact` and `warnings`.
- **Nested flexible occurrences**. The joints, constraint sets and motion links a flexible occurrence brings into its parent's solve are brought on in the same way into the parent of each flexible occurrence of that parent, through the chain of flexible occurrences (`Frame:1/Hinge:1/Arm:1` moves the Arm inside Hinge:1 inside Frame:1 for Frame:1 alone, when both are flexible), held where they are. A flexible occurrence keeps its own values of these nested joints as of its component's, by joint uid (`drive_joint` with it, a drag), so two flexible placements of one component inside it share them. A rigid occurrence on the way ends the chain: what is inside it is where its component places it.

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Joints › Feature definitions](../topics/joints.md#feature-definitions)
- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
- [Rigid Groups hold in Flexible occurrences](../topics/rigid-groups-hold-in-flexible-occurrences.md)
- [Saving an assembly as a single body](../topics/saving-an-assembly-as-a-single-body.md)
- [Positions of an assembly](../topics/positions-of-an-assembly.md)
- [Positions with flexible occurrences](../topics/positions-with-flexible-occurrences.md)
- [Save targets with a shared source: tests and a bound parameter in Save Component as Design](../topics/save-targets-with-a-shared-source-tests-and-a-bound-parameter-in-save-component-as-design.md)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
- [Motion links](../topics/motion-links.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [BUILD: carriages that move together](../topics/build-carriages-that-move-together.md)
- [Gear Drive](../topics/gear-drive.md)
- [Joints: return to the rest value on release](../topics/joints-return-to-the-rest-value-on-release.md)
- [Gear Drive: the crown drive and driven values kept by an edit](../topics/gear-drive-the-crown-drive-and-driven-values-kept-by-an-edit.md)
- [Joints inside a library design](../topics/joints-inside-a-library-design.md)
