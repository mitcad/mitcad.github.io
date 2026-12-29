# Dimension text kept in the middle on the grid

`edit_drawing` takes `center_dimension_text` (a boolean, false when a drawing has none; the `drawing` query answers it): the drawing's Center Dimension Text. It acts only while `snap_grid` is on too, on `linear` dimensions, whatever their direction, on a view (its view's grid) or of what is drawn on the sheet (the sheet's grid):

- the text stays in the middle between the extension lines (no `text_offset`);
- the middle of the dimension line goes to where the way it moves out along (square to the dimension, through the middle of its picks) crosses the grid's line nearest the click or the drop: a horizontal dimension's line lies on a grid row, a vertical one's on a column, a slanted one's middle on a row when it runs nearer horizontal, else on a column. Dimensions over the same middle, one outside the other, are then evenly spaced. Along its line the middle is the picks' own, so that it is a grid point only where that way passes through one.

What follows it, with the `on_grid` of [`add_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#add_drawing_annotation) and [`edit_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#edit_drawing_annotation):

| With `on_grid` | Fields | Result |
|---|---|---|
| `add_drawing_annotation` | `at`, `on_grid` | placed so, in place of the text's slide along the line; every text of a `series` in the middle, the first line on the grid, the others from it as always |
| `edit_drawing_annotation` | `move` (or `at`), `on_grid` | dragged (placed) so |
| `edit_drawing_annotation` | `picks`, `on_grid` | re-attached: from where its line is with the new picks |

A click or a drag that takes the text clearly beyond an extension line (further from the middle than half the way between the picks) leaves it there, on the grid point nearest, as with the setting off. An edit's `on_grid` changes nothing with either setting off, or on any other type. A dimension stays as it is until it is moved, re-attached or centered. An ASME value drawn past the line's end for want of room has no `text_offset` and stays drawn there.

`drawing_snap` of a placing click answers `at` as the line's middle and `text_at` the same place; of a drag, the `move` that takes the line and the text there, `line_offset`, `text_offset` (null) and the `preview`. The application then runs the command with `on_grid`. With `together` (several items dragged by one snap) the drag snaps as with the setting off, and each linear dimension's own `on_grid` puts it on the grid.

**Center Text.** `edit_drawing_annotation` with `"center_text": true` puts a linear dimension's text back in the middle, and its line's middle on the grid while Snap to Grid and Center Dimension Text are both on; one undo step. Refused on any other type: `only a linear dimension's text goes back to the middle between its extension lines`.

```json
{"cmd": "edit_drawing", "drawing": "D1", "snap_grid": true, "center_dimension_text": true}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3, "center_text": true}
```

Files: the drawing's `center_dimension_text`, left out when false.

The application: center-dimension-text.md.
