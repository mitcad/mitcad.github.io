# `drag_occurrence`

Drags an occurrence as far as its joints let it.

A command of [Joints › Joint drags](../topics/joints.md#joint-drags). Run as `{"cmd": "drag_occurrence", …}`.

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

as `joint_drag`; one undo step `Drag Pin:1`, none when nothing changes

## In the reference

```json
{"cmd": "drag_occurrence", "occurrence": "Rocker:1", "point": [130, 0, 0], "target": [140, -10, 0]}
{"cmd": "drag_occurrence", "occurrence": "Hinge:1/Arm:1", "point": [50, 0, 0], "target": [0, 50, 0]}
```

- **`joint_drag`** pulls `point` toward `target` while every joint in effect at the marker in the occurrence's parent component holds (driven motions follow like free ones, limits hold), moving the other units as little as possible: as near as the joints let it. For a UI's drag preview: call it per pointer position, then `drag_occurrence` on release. The application's drag previews are `joint_drag` queries run off the UI thread ("Contact-checked drags").

## Also described in

- [Joints › Joint features › Joint feature: joint](../topics/joints.md#joint-feature-joint)
- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Joints › Joint drags](../topics/joints.md#joint-drags)
- [Joints › Joint drags › What a drag keeps](../topics/joints.md#what-a-drag-keeps)
- [Joints › Joint drags › Drags start where the components are shown](../topics/joints.md#drags-start-where-the-components-are-shown)
- [Joints › Joint drags › Drags that follow the pointer](../topics/joints.md#drags-that-follow-the-pointer)
- [Joints › Joint drags › Contact-checked drags](../topics/joints.md#contact-checked-drags)
- [Joints › Joint drags › Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)
- [Assembly constraints › How constraint sets recompute](../topics/assembly-constraints.md#how-constraint-sets-recompute)
- [Assembly constraints › Constraint rows a later feature moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off)
- [Flexible subassemblies › Making an occurrence flexible](../topics/flexible-subassemblies.md#making-an-occurrence-flexible)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [Flexible subassemblies › Driving, dragging and animating inside a flexible occurrence](../topics/flexible-subassemblies.md#driving-dragging-and-animating-inside-a-flexible-occurrence)
- [Flexible subassemblies › The drag release check inside flexible occurrences](../topics/flexible-subassemblies.md#the-drag-release-check-inside-flexible-occurrences)
- [Flexible subassemblies › Placements kept rigid](../topics/flexible-subassemblies.md#placements-kept-rigid)
- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [Motion studies and contact sets › Motion studies, contact sets and contact](../topics/motion-studies-and-contact-sets.md#motion-studies-contact-sets-and-contact)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [Mount frames](../topics/mount-frames.md)
- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
