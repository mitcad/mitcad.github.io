# `pose_by_move`

Poses the occurrences a move_occurrence definition moves where it would put them, for this session, without adding the Move (Pose Component). Its preview is the Move's.

A command of [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose). Run as `{"cmd": "pose_by_move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | object |  |  | yes | A move_occurrence feature definition: occurrences and transform |
| `component` | string |  |  | no | The component the Move would be in (uid or name); the active one when left out |

## Example

```json
{
  "cmd": "pose_by_move",
  "def": {
    "occurrences": [
      "O1"
    ],
    "transform": {
      "type": "translate_xyz",
      "x": 0,
      "y": 40,
      "z": 0
    },
    "type": "move_occurrence"
  }
}
```

## Result

posed (uids), names.

`posed` (uids), `names`; Pose Component: the occurrences the definition moves, each posed where its preview puts them (as `pose_occurrence` poses it), without adding the Move; an occurrence the definition does not move is not posed. Its preview (`preview` with this command) is the Move's `add_feature` preview

## Refusals and errors

- **Refusals.** `pose_occurrence` and `pose_by_move` refuse a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one (`a grounded component is not posed: unground it to pose it`), one of a linked design, and a `by` that is not a rotation and a translation (`a pose is a rotation and a translation`).
- Every command of this section refuses an occurrence a pattern places (`a component that a pattern places moves only with its pattern`).
- `pose_by_move` refuses a definition that is not a `move_occurrence` (`Pose Component moves components: pick a component, not a body`).

## In the reference

```json
{"cmd": "pose_occurrence", "occurrence": "Arm:1", "by": {"translation": [0, 40, 0]}}
{"cmd": "set_assembly_pose", "occurrence": "Arm:1", "on": true}
{"cmd": "reset_assembly_pose", "occurrence": "Arm:1"}
{"cmd": "pose_by_move", "def": {"type": "move_occurrence", "occurrences": ["O1"], "transform": {"type": "translate_xyz", "x": 0, "y": 40, "z": 0}}}
```

- **Refusals.** `pose_occurrence` and `pose_by_move` refuse a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one (`a grounded component is not posed: unground it to pose it`), one of a linked design, and a `by` that is not a rotation and a translation (`a pose is a rotation and a translation`). Every command of this section refuses an occurrence a pattern places (`a component that a pattern places moves only with its pattern`). `pose_by_move` refuses a definition that is not a `move_occurrence` (`Pose Component moves components: pick a component, not a body`).

## Also described in

- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
