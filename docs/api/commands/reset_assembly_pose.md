# `reset_assembly_pose`

Takes an occurrence's pose away: it shows where it is built again; its Assembly Pose stays on.

A command of [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose). Run as `{"cmd": "reset_assembly_pose", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |

## Example

```json
{
  "cmd": "reset_assembly_pose",
  "occurrence": "Arm:1"
}
```

## Result

occurrence, assembly_pose, reset (false when it had no pose).

`occurrence`, `assembly_pose`, `reset` (false when it had no pose); the pose taken away, the occurrence shown where it is built, its Assembly Pose still on

## In the reference

```json
{"cmd": "pose_occurrence", "occurrence": "Arm:1", "by": {"translation": [0, 40, 0]}}
{"cmd": "set_assembly_pose", "occurrence": "Arm:1", "on": true}
{"cmd": "reset_assembly_pose", "occurrence": "Arm:1"}
{"cmd": "pose_by_move", "def": {"type": "move_occurrence", "occurrences": ["O1"], "transform": {"type": "translate_xyz", "x": 0, "y": 40, "z": 0}}}
```

## Also described in

- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
