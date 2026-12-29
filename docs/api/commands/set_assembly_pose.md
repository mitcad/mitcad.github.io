# `set_assembly_pose`

Turns an occurrence's Assembly Pose on or off for this session. On, a posed occurrence shows where it is posed and one that joints or constraints hold where they place it; off, it shows where it is built. Not saved, no undo step, no timeline feature; the design is recomputed. A Joint or Constraint added to an occurrence turns it on.

A command of [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose). Run as `{"cmd": "set_assembly_pose", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |
| `on` | boolean |  |  | yes | Assembly Pose on |

## Example

```json
{
  "cmd": "set_assembly_pose",
  "occurrence": "Arm:1",
  "on": true
}
```

## Result

occurrence, assembly_pose {on, posed, joined}.

`occurrence` (its path of names), `assembly_pose` (`on`, `posed`, `joined`); the occurrence's Assembly Pose turned on or off: off, a posed occurrence shows where it is built (its pose kept for the next on), and a joined one where it was before the first joint, constraint set or rigid group placed it; on, its pose or where the joints place it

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
