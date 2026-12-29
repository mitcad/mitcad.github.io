# `undo_pose`

Takes the newest pose_occurrences back, unless a step of the design came after it (undo takes that one): each occurrence posed as it was before, or not posed. An occurrence posed otherwise since, or held by a joint now, is left as it is.

A command of [The history of drag poses](../topics/the-history-of-drag-poses.md). Run as `{"cmd": "undo_pose", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `step` | integer |  |  | no | The step to take back, also when it is not the newest; it is then not kept for redo_pose. The newest when left out |

## Example

```json
{
  "cmd": "undo_pose"
}
```

## Result

label, step, occurrences (uids); label and step null when there was nothing to take back.

`label` (`Pose Arm:1, Cover:1`), `step`, `occurrences` (uids): each posed as it was before the drag, or not posed and its Assembly Pose off; all null and empty when there is nothing to take back. With `step` that one, also out of turn: it is then not kept for `redo_pose`

## In the reference

`pose_occurrences` poses several components by one motion, a drag's release, and records it: `undo_pose` and `redo_pose` take such drags back and make them again one by one, as many as there were. The application's Undo and Redo run them in the order the drags were made in among the design's steps. It is no step of the design's undo: `undo`, `redo`, `undo_depth`, `modified` and the timeline do not see it, no file keeps it, and each document has its own.

```json
{"cmd": "pose_occurrences", "occurrences": ["Arm:1", "Cover:1"], "by": {"translation": [0, 40, 0]}}
{"cmd": "undo_pose"}
{"cmd": "redo_pose"}
```

- **Which comes next.** The `document` query has `pose_undo`, the number of the drag that comes before the step `undo` would take, only while there is one, and `pose_redo` for Redo. While it has it, `undo_pose` is next, else `undo`; `undo_pose` does nothing while a step of the design is newer.

## Also described in

- [Movement levels of components](../topics/movement-levels-of-components.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
