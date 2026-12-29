# Views moved to another sheet

| Command | Fields | Result |
|---|---|---|
| `move_drawing_views` | `drawing`, `views` (their ids, on whichever sheets), `sheet` (the sheet they go on, from 0) | `drawing`, `sheet`, `views` (those moved), `links_removed` (how many leaders and offsets were removed); undo step `Move view 3 to Sheet2 of Drawing1` or `Move 3 views to Sheet2 of Drawing1` |

```json
{"cmd": "move_drawing_views", "drawing": "D1", "views": [3], "sheet": 1}
→ {"drawing": "D1", "sheet": 1, "views": [3], "links_removed": 0}
```

The view that moves is the same view, not a copy: it keeps its id and its letter, its annotations with their inspection balloons, the fiducials on it, its view sketches, drawn lines, breaks, local sections, label, line styles and hidden marks, and the frame of a model space view its layer and its lock. A linked drawing view moves too. Views on the sheet already stay as they are; when none moves there is no undo step.

**Its place.** Each view keeps its place on the sheet when the views moved fit there: inside the frame, off the title block and clear of the other views. Otherwise they go together, as they stand to each other, to the nearest place in the sheet's area for views, moved on clear of the others.

**What does not go along.** The views made from a moved view stay on their sheet unless they are among `views`, and keep it as their parent. A revolved cross-section lies on its parent: it goes with it, and is refused alone. A leader or an offset between two of the sheet's views goes along when both move; one to a view left behind is removed (`links_removed`). The sheet's own choices are the new sheet's: a section takes its hatching, a projected view keeps the direction it looks in where the two sheets' projection methods differ (its `side` is then the opposite one).

**A parent on another sheet.** A projected, section, detail or auxiliary view keeps its link: it follows its parent's direction, scale, style and bodies and the model, and keeps its letter. Its cutting line, circle or viewing arrow stays drawn on the parent's sheet, with the child's sheet named beside the letter; the view's default label names the parent's sheet. The number is the sheet's place in the drawing, as its title block's:

| Drawing standard | Beside the letter and in the label |
|---|---|
| ISO | `(SHEET 2)` |
| ASME | `SEE SHEET 2` |

**Its scale.** A view keeps its scale, except one at the sheet's scale ([Views at the sheet's scale](../topics/views-at-the-sheets-scale.md)): it takes the scale of the sheet it goes to, and stays at the scale it had when it becomes the view that sheet's scale is taken from. A view whose scale is not its sheet's says it after the parent's sheet: `SECTION A-A (SHEET 1) (1:2)`.

**The zone in its label.** A section's or a detail's label with `show_zone` names the zone its line or circle is in on the parent's sheet too, while that sheet has zones ([A sheet's zones](../topics/a-sheets-zones.md)): `(SHEET 1 A2)` or `SEE SHEET 1 A2` in the place of the sheet alone, `SECTION A-A (SHEET 1 A2) (1:2)`.

A label typed by hand stays as typed, but for that zone after it. While the sheets differ, `aligned` and `inherit_breaks` are kept but do nothing; they hold again when the view is back on its parent's sheet. `delete_drawing_view` deletes the views made from the view on every sheet, and `delete_drawing_sheet` those made from its views. `duplicate_drawing_sheet` copies a view whose parent is on another sheet with the same parent, and `paste_drawing_items` pastes one without its parent; a view beside its parent is still pasted with it only.

In the `drawing` query, and in the `drawings` query's `contents`, such a view has `parent_sheet`, its parent's sheet (from 0). The sheet the parent is on lists the views whose lines and circles it draws in `callouts`: each as the views are listed, with `sheet` (the view's own) and no `box`. A view whose out-of-date base view is on another sheet has `out_of_date_from_sheet` beside `out_of_date_from`, and its sheet's `out_of_date_views` lists it.

The design file keeps the parent's id as it does for a view beside its parent, so a design without such views is written as before. A program version without this section's command refuses a design that has them.

The application: app/command-notes/move-views-to-sheet.md.
