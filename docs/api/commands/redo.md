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

`label` of the step, or null

## Also described in

- [Queries](../topics/queries.md)
- [Paste a sketch as a new sketch](../topics/paste-a-sketch-as-a-new-sketch.md)
