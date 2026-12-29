# `redo_pose`

Makes the pose that undo_pose took back last again, unless a step of the design comes first (redo).

A command of [The history of drag poses](../topics/the-history-of-drag-poses.md). Run as `{"cmd": "redo_pose", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "redo_pose"
}
```

## Result

as undo_pose.

as `undo_pose`: the drag taken back last made again

## In the reference

`pose_occurrences` poses several components by one motion, a drag's release, and records it: `undo_pose` and `redo_pose` take such drags back and make them again one by one, as many as there were. The application's Undo and Redo run them in the order the drags were made in among the design's steps. It is no step of the design's undo: `undo`, `redo`, `undo_depth`, `modified` and the timeline do not see it, no file keeps it, and each document has its own.

```json
{"cmd": "pose_occurrences", "occurrences": ["Arm:1", "Cover:1"], "by": {"translation": [0, 40, 0]}}
{"cmd": "undo_pose"}
{"cmd": "redo_pose"}
```

- **New steps.** A drag drops the drags `redo_pose` would make again and leaves the design's Redo; a step of the design drops both.

## Also described in

- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
