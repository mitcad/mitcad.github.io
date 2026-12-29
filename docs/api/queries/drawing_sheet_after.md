# `drawing_sheet_after`

Tells, before undo or redo runs, whether that step would take a drawing or one of its sheets away, and otherwise which place the sheet would have among the drawing's sheets; nothing is changed.

A query of [A sheet after Undo or Redo](../topics/a-sheet-after-undo-or-redo.md). Asked as `{"query": "drawing_sheet_after", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  | (from 0) |
| `step` |  |  |  |  | `"undo"` or `"redo"` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "drawing": "D1",
  "query": "drawing_sheet_after",
  "sheet": 3,
  "step": "undo"
}
```

## Result

`drawing`, `drawing_stays` (whether the design still has the drawing), `sheet` (the sheet's place after the step, `null` when it is gone)

## Refusals and errors

- Without a step to take, or with one that would be refused (while the design is edited in place, by the project's design policy), the sheet stays where it is.
- A drawing or a sheet the design does not have is refused.

## In the reference

Undo and Redo may take a sheet or its whole drawing away, or give the sheet another place. An editor with work on the sheet that is not in the design yet asks before the step runs:

```json
{"query": "drawing_sheet_after", "drawing": "D1", "sheet": 3, "step": "undo"}
→ {"drawing": "D1", "drawing_stays": true, "sheet": null}
```

Nothing is changed or computed. Without a step to take, or with one that would be refused (while the design is edited in place, by the project's design policy), the sheet stays where it is. A drawing or a sheet the design does not have is refused. A sheet that differs in nothing between the two states is found wherever it is; one the step itself changes is found at its place, or by its name when the step also changes how many sheets the drawing has. One renamed in a step that also adds or deletes sheets counts as gone. A sheet linked to another by its views (a view on another sheet than its parent) also changes with the order of the sheets, and is found by its name and its views first.

## Also described in

- [A sheet after Undo or Redo](../topics/a-sheet-after-undo-or-redo.md)
