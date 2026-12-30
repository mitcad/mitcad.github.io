# `changes_since_saved`

Lists the changes made since the document was last saved, as the labels of their undo steps, or tells that they are not known.

A query of [Queries](../topics/queries.md). Asked as `{"query": "changes_since_saved", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "changes_since_saved"
}
```

## Result

`known` (the state last marked saved is on the undo or redo stack, or is this one), `steps`: oldest first, the labels of the undo steps made since (`Change d3`), or `Undo <label>` for those undone since, leaving out those that changed only what is isolated; empty when nothing else changed or not known (never saved, a step dropped by a new command after undo)

## Also described in

- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
