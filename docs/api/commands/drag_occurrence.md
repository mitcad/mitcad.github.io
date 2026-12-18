# `drag_occurrence`

Drags an occurrence as far as its joints let it.

A command of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Run as `{"cmd": "drag_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |
| `from` | array of number | mm |  | no | Where the contact sets are checked from: the last joint_drag answer's reached of the same drag; the point when left out: [x, y, z] in mm |
| `point` | array of number | mm |  | no | The point dragged, on the occurrence; its origin when left out: [x, y, z] in mm |
| `ray` | object |  |  | no | The pointer's ray instead of target, in the occurrence's parent's coordinates: the point goes where the joints let it lie nearest the ray |
| `target` | array of number | mm |  | no | Where the point is dragged to; give target or ray, not both: [x, y, z] in mm |

## Example

```json
{
  "cmd": "drag_occurrence",
  "occurrence": "Arm:1",
  "point": [
    50,
    0,
    0
  ],
  "target": [
    40,
    30,
    0
  ]
}
```

## Result

what moved and the joints' values.

as `joint_drag`; one undo step `Drag Pin:1`

## Refusals and errors

- An occurrence a `move_occurrence` or `capture_position` before the marker places keeps its own placement: the drag is kept when the joints, with their start values, put it where the drag left it, else refused (`capture the position instead`).

## In the reference

```json
{"cmd": "drive_joint", "joint": "Joint1", "values": {"rz": "crank_angle", "tz": null}}
{"cmd": "drag_occurrence", "occurrence": "Rocker:1", "point": [130, 0, 0], "target": [140, -10, 0]}
```

- `drive_joint` edits the joint's `position`: a parameter (`crank_angle`) makes the mechanism follow the parameter. With contact sets, `drive_joint`, `drag_occurrence` and `joint_drag` stop where bodies of a set touch (Motion studies and contact sets).
- `drag_occurrence` keeps where `joint_drag` puts the occurrences: their own placements become the dragged ones, every driven motion that moved is driven to its new value (its `position` becomes the number), and a joint whose free motions moved keeps their new values as its `start`. The joints before the marker then reproduce the dragged placements. An occurrence a `move_occurrence` or `capture_position` before the marker places keeps its own placement: the drag is kept when the joints, with their start values, put it where the drag left it, else refused (`capture the position instead`). A drag after which a joint, as-built joint, rigid group, constraint set or motion link that held would fail, recomputed in timeline order, moves nothing: `Arm:1 was not moved: where the drag would leave it, AsBuiltJoint1 would no longer hold (AsBuiltJoint1: over-constrained: …)`. (An as-built joint whose motion origin is on another occurrence is one such: the drag cannot know that its axis moves with that occurrence.)
- `joint_drag` pulls `point` toward `target` while every joint in effect at the marker in the occurrence's parent component holds (driven motions follow like free ones, limits hold), moving the other units as little as possible: as near as the joints let it. A grounded occurrence does not drag (`Crank:1 is grounded`). The joints BUILD placed its parts with keep their driven values, and a part BUILD placed does not drag (`Arm:1 stays where it was placed: move it with Placement`), but a carriage on its rail (*BUILD: drags and travel limits*). For a UI's drag preview: call it per pointer position, then `drag_occurrence` on release.

## Also described in

- [Joints › Feature definitions](../topics/joints.md#feature-definitions)
- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Joints › Placements kept rigid](../topics/joints.md#placements-kept-rigid)
- [Assembly constraints](../topics/assembly-constraints.md)
- [Contact-checked drags that stay responsive](../topics/contact-checked-drags-that-stay-responsive.md)
- [Drags start where the components are shown](../topics/drags-start-where-the-components-are-shown.md)
- [The release check covers flexible occurrences](../topics/the-release-check-covers-flexible-occurrences.md)
- [Assembly Pose](../topics/assembly-pose.md)
- [Drags of an occurrence whose sketch lies on another component](../topics/drags-of-an-occurrence-whose-sketch-lies-on-another-component.md)
- [Constraint rows a later Move moves off](../topics/constraint-rows-a-later-move-moves-off.md)
- [Joint drags that follow the pointer](../topics/joint-drags-that-follow-the-pointer.md)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
- [Mount frames](../topics/mount-frames.md)
- [BUILD: drags and travel limits](../topics/build-drags-and-travel-limits.md)
- [Joints: return to the rest value on release](../topics/joints-return-to-the-rest-value-on-release.md)
