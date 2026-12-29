# `pose_occurrences`

Moves occurrences that no joint, constraint or rigid group holds together from where they are shown, for this session only: a drag's release, as pose_occurrence for each, all or none. One step of the poses' history: undo_pose takes it back, and so does the application's Undo while it is the newest change. No step of the design's undo, not saved.

A command of [The history of drag poses](../topics/the-history-of-drag-poses.md). Run as `{"cmd": "pose_occurrences", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `by` | array of array of number or object | mm or rad |  | yes | The motion in the design's coordinates: 3 or 4 rows of 4 numbers (a rotation and a translation in mm), or {"translation": [x, y, z] (mm, default 0), "rotation": {"axis": [x, y, z], "angle": a number in radians or a text with an angle unit ("90 deg"), right-handed}} (the rotation about an axis through the origin, applied first) |
| `occurrences` | array of string |  |  | yes | The occurrences moved together |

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
  "cmd": "pose_occurrences",
  "occurrences": [
    "Arm:1",
    "Cover:1"
  ]
}
```

## Result

step (its number; null when by moves nothing, and nothing is posed then), occurrences (each with occurrence and assembly_pose).

`step` (the step's number), `occurrences` (each with `occurrence` and `assembly_pose`); each posed as `pose_occurrence` poses it, one recompute, all or none (its refusals). One inside another of them moves with that one. A `by` that moves nothing (under 0.1 µm, 1e-7 in the rotation) poses nothing: `step` null

## Refusals and errors

- `step` (the step's number), `occurrences` (each with `occurrence` and `assembly_pose`); each posed as `pose_occurrence` poses it, one recompute, all or none (its refusals).

## In the reference

`pose_occurrences` poses several components by one motion, a drag's release, and records it: `undo_pose` and `redo_pose` take such drags back and make them again one by one, as many as there were. The application's Undo and Redo run them in the order the drags were made in among the design's steps. It is no step of the design's undo: `undo`, `redo`, `undo_depth`, `modified` and the timeline do not see it, no file keeps it, and each document has its own.

```json
{"cmd": "pose_occurrences", "occurrences": ["Arm:1", "Cover:1"], "by": {"translation": [0, 40, 0]}}
{"cmd": "undo_pose"}
{"cmd": "redo_pose"}
```

## Also described in

- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
