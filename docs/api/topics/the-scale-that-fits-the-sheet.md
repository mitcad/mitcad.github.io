# The scale that fits the sheet

`"scale": "fit"` takes one of ISO 5455's scales, 50:1 to 1:1000.

**A base view** (`add_drawing_view`, `edit_drawing_view`): the largest at which the box of what it draws takes at most two fifths of the sheet's area for views each way; when none does, the largest at which it fits in that area. The box is of the bodies the view shows, without those it alone hides, at their places in its explode view and in the frame it is oriented in. A body without a size (empty, or unbounded) counts for nothing. A view that draws nothing keeps the scale it has. The lines of an unbounded body that have no end are not drawn, in any view.

**A layout** (`add_drawing`'s `layout`, `export_drawing`): the largest at which the views fit beside the room of their dimensions, hole callouts and hole table.

What is left beside the title block, the callouts or the hole table chooses no scale when it is less than a tenth of the length it is part of. The scale is then the largest at which the views' own boxes fit: a layout's in the area for views, with the room around the views drawn together; where the title block leaves no such area, on the whole sheet. `1:1000` is taken only for what is that large.

When the views do not fit at the scale taken, `warnings` of the command's result says `at 1:1 the views do not fit on the sheet`. A view's command has `warnings` only then. The application shows it in the message band.

```json
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1, "scale": "fit"}
→ {"drawing": "D1", "view": 1, "warnings": ["at 1:1 the views do not fit on the sheet"]}
```
