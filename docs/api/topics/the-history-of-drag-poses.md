# The history of drag poses

`pose_occurrences` poses several components by one motion, a drag's release, and records it: `undo_pose` and `redo_pose` take such drags back and make them again one by one, as many as there were. The application's Undo and Redo run them in the order the drags were made in among the design's steps. It is no step of the design's undo: `undo`, `redo`, `undo_depth`, `modified` and the timeline do not see it, no file keeps it, and each document has its own.

```json
{"cmd": "pose_occurrences", "occurrences": ["Arm:1", "Cover:1"], "by": {"translation": [0, 40, 0]}}
{"cmd": "undo_pose"}
{"cmd": "redo_pose"}
```

| Command | Fields | Result |
|---|---|---|
| `pose_occurrences` | `occurrences` (at least one, each as `pose_occurrence`'s), `by` (as `pose_occurrence`'s) (both required) | `step` (the step's number), `occurrences` (each with `occurrence` and `assembly_pose`); each posed as `pose_occurrence` poses it, one recompute, all or none (its refusals). One inside another of them moves with that one. A `by` that moves nothing (under 0.1 µm, 1e-7 in the rotation) poses nothing: `step` null |
| `undo_pose` | optional `step` (a step's number) | `label` (`Pose Arm:1, Cover:1`), `step`, `occurrences` (uids): each posed as it was before the drag, or not posed and its Assembly Pose off; all null and empty when there is nothing to take back. With `step` that one, also out of turn: it is then not kept for `redo_pose` |
| `redo_pose` | none | as `undo_pose`: the drag taken back last made again |

- **Which comes next.** The `document` query has `pose_undo`, the number of the drag that comes before the step `undo` would take, only while there is one, and `pose_redo` for Redo. While it has it, `undo_pose` is next, else `undo`; `undo_pose` does nothing while a step of the design is newer.
- **New steps.** A drag drops the drags `redo_pose` would make again and leaves the design's Redo; a step of the design drops both.
- **Only drags.** `pose_occurrence`, `pose_by_move`, `set_assembly_pose` and `reset_assembly_pose` record nothing. What they posed otherwise since, and what a joint, a grounding or a pattern holds now, a step leaves as it is; a step with nothing left to move is passed over.
- **Edit in Place:** while a design is edited in place only the drags made in the mode are taken back, as its steps.
- `drag_occurrence` released where it started (under 0.1 µm) makes no undo step.
