# `redo`

Redoes the last undone step.

A command of [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state). Run as `{"cmd": "redo", …}`.

## Fields

No fields besides `cmd`.

- Runs alone, not in a model_command array.

## Example

```json
{
  "cmd": "redo"
}
```

## Result

label (null when there was none).

`label`: the label of the step brought back, or null when there is none. The step's state becomes the state again and the state it replaces goes back on the undo stack

## Refusals and errors

- A step whose state cannot be computed (an error, or a cancel: `the computation was canceled`) leaves the design and both stacks as they were, and the command fails with the error (Progress and cancellation).

## In the reference

- A step whose state cannot be computed (an error, or a cancel: `the computation was canceled`) leaves the design and both stacks as they were, and the command fails with the error (Progress and cancellation).
- The `document` query ([Queries](../topics/queries.md)) gives the labels of the steps `undo` and `redo` would take (`undo`, `redo`; null for none, and while a design is edited in place for a step made before the mode), `redo_revision` (the revision of the state `redo` brings back, which no other state had: it tells two redo steps with the same label apart) and `undo_depth` (the number of undo steps). `pose_undo` and `pose_redo` tell of a drag's pose that the application's Undo or Redo takes first ([The history of drag poses](../topics/the-history-of-drag-poses.md)).
- Over MCP, `undo` and `redo` run alone, not in a `model_command` array.
- Classes (Classes of commands and queries): `undo`, `redo` and `merge_undo` are model commands; `undo` or `redo` is file IO when the state it restores has a sketch text whose font file is not stored in the design (computing it reads the font). `mark_saved` is file IO; `begin_command`, `restore_command` and `discard_command` are internal (the application's own).

## Also described in

- [Queries](../topics/queries.md)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
- [Assembly poses and positions › Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
- [Simulation studies: whose results they are](../topics/simulation-studies-whose-results-they-are.md)
- [2D drafting › 2D drafting: the command line's history, Undo and Redo typed, Line Type, Match Properties, Units and variables](../topics/2d-drafting.md#2d-drafting-the-command-lines-history-undo-and-redo-typed-line-type-match-properties-units-and-variables)
