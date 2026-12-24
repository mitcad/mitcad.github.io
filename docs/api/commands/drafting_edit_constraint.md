# `drafting_edit_constraint`

Changes a dimensional constraint of a drawing's 2D drafting, one undo step: its expression (its group solved again with the new value, refused when the geometry cannot reach it), its name (the expressions that use it follow), its form, dimension style or label place.

A command of [2D drafting › `drafting_edit_constraint`](../topics/2d-drafting.md#drafting_edit_constraint). Run as `{"cmd": "drafting_edit_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | string |  |  | yes | The constraint, by handle or name (d1) |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `expression` | string |  |  | no | Its new value or expression |
| `form` | one of `dynamic`, `annotational` |  |  | no | Dynamic: shown at a fixed size on the screen, not plotted; annotational: drawn with a dimension style and plotted |
| `name` | string |  |  | no | Its new name |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `style` | string |  |  | no | An annotational constraint's dimension style, by name or handle |
| `text_at` | array of number |  |  | no | Where its value is shown, in the space's coordinates |

## Example

```json
{
  "cmd": "drafting_edit_constraint",
  "constraint": "d1",
  "drawing": "D1",
  "expression": "40"
}
```

## Result

drawing, constraint, groups.

## Refusals and errors

- `expression` (its group solved again; refused when the geometry cannot reach it), `name` (the expressions that use it follow), `form`, `style`, `text_at`: at least one.
- Changes a dimensional constraint of a drawing's 2D drafting, one undo step: its expression (its group solved again with the new value, refused when the geometry cannot reach it), its name (the expressions that use it follow), its form, dimension style or label place.

## In the reference

```json
{"cmd": "drafting_edit_constraint", "drawing": "D1", "constraint": "d1",
 "expression": "40"}
```

- `constraint` by handle or name. `expression` (its group solved again; refused when the geometry cannot reach it), `name` (the expressions that use it follow), `form`, `style`, `text_at`: at least one.

## Also described in

- [2D drafting: Sketch Mode's Dimension on the Model tab](../topics/2d-drafting-sketch-modes-dimension-on-the-model-tab.md)
