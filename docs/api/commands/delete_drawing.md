# `delete_drawing`

Deletes a drawing (or a cut sheet).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "delete_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "cmd": "delete_drawing",
  "drawing": "D1"
}
```

## Result

drawing.

`drawing`; undo step `Delete Drawing1`

## Refusals and errors

- On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused.

## In the reference

On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

## Also described in

- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Cut sheets › Cut sheet parts](../topics/cut-sheets.md#cut-sheet-parts)
