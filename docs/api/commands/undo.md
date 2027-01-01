# `undo`

Undoes the last undo step.

A command of [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state). Run as `{"cmd": "undo", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `keep_redo` | boolean |  | `true` | no | False drops the step undone instead of keeping it for redo (an action taken back as if it had not been made); the redo steps already there stay |

- Runs alone, not in a model_command array.

## Example

```json
{
  "cmd": "undo"
}
```

```json
{
  "cmd": "undo",
  "keep_redo": false
}
```

## Result

label (null when there was none).

`label`: the label of the step taken back, or null when there is none. The state before the step becomes the state again and the step goes on the redo stack. With `keep_redo: false` the step is dropped instead of kept for `redo`, and the redo steps already there stay: an action taken back as if it had not been made (the Browser's eye swipe cancelled with Esc)

## In the reference

- The `document` query ([Queries](../topics/queries.md)) gives the labels of the steps `undo` and `redo` would take (`undo`, `redo`; null for none, and while a design is edited in place for a step made before the mode), `redo_revision` (the revision of the state `redo` brings back, which no other state had: it tells two redo steps with the same label apart) and `undo_depth` (the number of undo steps). `pose_undo` and `pose_redo` tell of a drag's pose that the application's Undo or Redo takes first ([The history of drag poses](../topics/the-history-of-drag-poses.md)).
- Over MCP, `undo` and `redo` run alone, not in a `model_command` array.
- Classes (Classes of commands and queries): `undo`, `redo` and `merge_undo` are model commands; `undo` or `redo` is file IO when the state it restores has a sketch text whose font file is not stored in the design (computing it reads the font). `mark_saved` is file IO; `begin_command`, `restore_command` and `discard_command` are internal (the application's own).

## Also described in

- [Commands](../topics/commands.md)
- [Queries](../topics/queries.md)
- [Scripts](../topics/scripts.md)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
- [Open ends of profile curves](../topics/open-ends-of-profile-curves.md)
- [Ends touching a curve unattached](../topics/ends-touching-a-curve-unattached.md)
- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
- [Remove Component: remove_component](../topics/remove-component-remove_component.md)
- [Simulation: whose results they are](../topics/simulation-whose-results-they-are.md)
- [2D drafting › The command line as a JSON command › `drafting_command_line`](../topics/2d-drafting.md#drafting_command_line)
- [2D drafting › Command line history, Undo and variables](../topics/2d-drafting.md#command-line-history-undo-and-variables)
- [2D drafting: Quick Select and Image Adjust](../topics/2d-drafting-quick-select-and-image-adjust.md)
