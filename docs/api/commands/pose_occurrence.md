# `pose_occurrence`

Moves an occurrence that no joint, constraint or rigid group holds from where it is shown, for this session only: its pose. Its Assembly Pose turns on. Not saved, no undo step, no timeline feature; refused for a joined, grounded, patterned or linked occurrence.

A command of [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose). Run as `{"cmd": "pose_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `by` | array of array of number or object | mm or rad |  | yes | The motion in the design's coordinates: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |
| `occurrence` | string |  |  | yes | The occurrence: a path from the root ("O1/O3", "Hinge:1/Arm:1") or a uid or name |

## Example

```json
{
  "by": {
    "translation": [
      0,
      40,
      0
    ]
  },
  "cmd": "pose_occurrence",
  "occurrence": "Arm:1"
}
```

## Result

occurrence, assembly_pose {on, posed, joined}.

`occurrence`, `assembly_pose`; an unjoined occurrence moved by `by` from where it is shown: its pose, its Assembly Pose on

## Refusals and errors

- **Refusals.** `pose_occurrence` and `pose_by_move` refuse a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one (`a grounded component is not posed: unground it to pose it`), one of a linked design, and a `by` that is not a rotation and a translation (`a pose is a rotation and a translation`).
- Every command of this section refuses an occurrence a pattern places (`a component that a pattern places moves only with its pattern`).
- `pose_by_move` refuses a definition that is not a `move_occurrence` (`Pose Component moves components: pick a component, not a body`).
- Not saved, no undo step, no timeline feature; refused for a joined, grounded, patterned or linked occurrence.

## In the reference

```json
{"cmd": "pose_occurrence", "occurrence": "Arm:1", "by": {"translation": [0, 40, 0]}}
{"cmd": "set_assembly_pose", "occurrence": "Arm:1", "on": true}
{"cmd": "reset_assembly_pose", "occurrence": "Arm:1"}
{"cmd": "pose_by_move", "def": {"type": "move_occurrence", "occurrences": ["O1"], "transform": {"type": "translate_xyz", "x": 0, "y": 40, "z": 0}}}
```

- **Refusals.** `pose_occurrence` and `pose_by_move` refuse a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one (`a grounded component is not posed: unground it to pose it`), one of a linked design, and a `by` that is not a rotation and a translation (`a pose is a rotation and a translation`). Every command of this section refuses an occurrence a pattern places (`a component that a pattern places moves only with its pattern`). `pose_by_move` refuses a definition that is not a `move_occurrence` (`Pose Component moves components: pick a component, not a body`).

## Also described in

- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
