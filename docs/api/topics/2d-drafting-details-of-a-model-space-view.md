# 2D drafting: details of a model space view

`add_drawing_view` with `type` `detail` takes a model space viewport, or a detail of one, as its `parent`:

```json
{"cmd": "add_drawing_view", "drawing": "D1", "sheet": 0, "type": "detail",
 "parent": 1, "center": [150, 225], "radius": 10, "at": [300, 150]}
```

- It is a detail view as one of a design's view is: its `center` and `radius` are on the parent (sheet millimetres), its scale twice its parent's unless given, its `letter` the next free, its label `DETAIL A (1:1)`, the circle and the letter drawn on the parent. Moved, scaled, lettered, hidden and deleted by the same commands.
- It shows the drawing's model space inside the circle, cut to the circle, and follows it. It keeps no window and no frozen layers of its own: both come from the viewport it is made from, whose `drafting_viewport_layers` hold in it too. `drafting_edit_viewport` and `drafting_viewport_layers` refuse the detail itself.
- When the viewport's window or scale, or the drawing's unit, changes, the circle moves and grows with what it is round, so the detail goes on enlarging the same place of the model space. When the viewport is turned, the circle turns with it and the detail's drafting too (`rotation` in its `drafting_view` answer); the detail itself takes no `rotation`.
- Moved to another sheet (`move_drawing_views`), it goes on showing and following the same place. The viewport's sheet keeps the circle and the letter with the detail's sheet named beside it, in `drafting_export_dxf`'s layouts too.
- `projected`, `auxiliary` and `section` views of a model space viewport or of its detail are refused, and nothing is added: "A view of the drafting cannot be the parent of this view: use Plot to Sheet for another area or scale."
- The `drawing` query gives such a detail `"model_space": true`, and its `box` is its circle's. `drafting_view` with its `view` answers as for a viewport, `viewport` with a `circle` as well: `center` and `radius` in the drawing's unit, inside `window`.
- PDF and SVG files and prints cut it to the circle, and so does `export_drawing` to DXF or DWG, whose lines end at the circle.
- `drafting_export_dxf` writes it as a paper space `VIEWPORT` clipped by a `CIRCLE` (flag bit 65536, group 340), turned as the viewport it is made from (DXF 51), both on the layer `Defpoints`, which is not plotted (added to the file, not to the drawing), with the parent's circle and letter and the detail's label as a `CIRCLE` and `TEXT`s. The drafting's DWG writer writes the same entities. The drawing itself gets no `VIEWPORT` for it.
- A clipped `VIEWPORT` of a file that is read becomes a model space viewport of its whole window, not a detail: a detail written to a layout and read back shows the square round its circle.
