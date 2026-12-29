# Views at the sheet's scale

The sheet's scale is its first base view's (on a sheet without one, its first view's that is not a linked drawing's): what the title block's `{scale}` gives. A view can follow it:

```json
{"cmd": "add_drawing_view", "drawing": "D1", "sheet": 0, "type": "base", "direction": "top", "at": [300, 200], "scale": "sheet"}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 2, "scale": "sheet"}
```

- **Following.** The view is drawn at the sheet's scale, in its notation (an architectural scale's too), and changes with it in the same undo step. Views made from it follow it as they follow any parent. Another `scale` (a ratio, a number, `"parent"`, `"fit"`) ends it.
- **Which views.** Base views (a Flat Pattern's too), projected, section, auxiliary and detail views, and model space views (`drafting_add_viewport` and `drafting_edit_viewport` take `"scale": "sheet"`: [2D drafting](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_add_viewport)). Refused in words for the view whose scale is the sheet's, for a revolved cross-section (at its parent's) and for a linked drawing's view.
- **The query.** A view's `sheet_scale` is `true` while it follows; `scale` and `scale_text` are then the sheet's, `own_scale` is `false`. `sheet_scale_text` is the scale it follows or would follow (`"1:2"`), `null` for a view that cannot.
- **Deleting the first base view.** A follower that becomes the view whose scale is the sheet's keeps the scale it had, as its own. When another view becomes it, the followers take that one's.
- **Without `scale`** `add_drawing_view` works as before: a base view fits the sheet. The application's tools send `"sheet"` on a sheet that has a base view.

**The scale in a view's label.** A view whose scale is not the sheet's says it under the view: `SCALE 1:2`, or after the name its kind gives it, `SECTION A-A (1:2)` and `VIEW A (1:2)`. It comes and goes as either scale changes, in every drawing, also one made before; it is written in the view's notation and with the drawing's decimal separator, on the sheet and in the PDF, SVG, DXF and DWG files of `export_drawing`. Two scales written as the same ratio are one. As before, a detail's label always says its scale (`DETAIL B (2:1)`), a label typed for the view stays as typed, and a revolved cross-section and a linked drawing's view get none. Lists of views (the `drawings` query, a linked drawing's views to choose from) name a view without this scale.

In the file a following view has `"sheet_scale": true` beside its `scale` (a model space view: its subject's `scale`), which holds the sheet's scale as it last was.

The application: app/command-notes/sheet-scale.md.
