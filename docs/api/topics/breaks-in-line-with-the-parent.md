# Breaks in line with the parent

GitHub mitcad/. A projected view in line with its parent beside, above or below it (`aligned`, not turned on its own, not from a corner) shares with it, along the sheet axis both keep, the coordinate of its plane: both measure it from the component's origin, in first and third angle alike (one beside its parent shares the parent's y, one above or below its x). Such a view can take its parent's breaks across that axis.

They are derived, not copied: adding, editing or removing the parent's breaks changes the view's. `view_map` closes these bands, so the sheet, the print and every export (PDF, SVG, DXF, DWG) draw the same view. In line, its anchor goes where the parent draws the anchor's coordinate (`aligned_place`), so that both close the same bands from the same place.

- `add_drawing_view` takes `inherit_breaks` (on when left out for a view that can take them; `true` for another view is refused: *only a projected view in line with its parent beside, above or below it takes its parent's breaks*). The setting is made before the view is placed, so it is placed as short as its parent.
- `edit_drawing_view` takes `inherit_breaks`: `true` drops the view's own breaks across the shared axis (the parent's take their place); `false` keeps the parent's bands it took as its own, so that the view looks as it did until they are edited or removed. An `add_break` or `breaks` across the shared axis of a view that inherits turns it off the same way (the parent's bands it took kept as its own, unless `breaks` gives them all again), so that the Break tool works on it as on any view; asked together with `inherit_breaks: true`, it is refused (*a view with Inherit Break on takes its breaks across this direction from its parent, not breaks of its own*). A view of a design file written before has it off and keeps its full length. It does nothing while the view is out of line (`aligned: false`, turned on its own); its own breaks then are all it has.
- The `drawing` query's views give `can_inherit_breaks`, `inherit_breaks` and `inherited_breaks` (the parent's bands it draws, in its coordinates); `breaks` stays its own.

**A break's sides by number.** `edit_drawing_view` takes `edit_break`: `{"index": n, "from": mm, "to": mm, "gap": mm}`, the view's own break at that index (in `breaks`) with what is given changed: `from` and `to` in view millimetres along its direction (the model's millimetres from the component's origin as the view sees it, the same numbers in views in line with each other), `gap` paper millimetres. Refused: an index it does not have (*the view has no such break*), `from` not before `to` (*a break's start lies before its end*), a negative gap, and, by the drawing's check, a band that overlaps another (*its breaks overlap*).

**Where a Break's clicks snap.** The `drawing_pick` query takes `break` (`"horizontal"` or `"vertical"`, the Break's direction) with `want: "snap"`:

1. On a view in line with its parent along that axis, a side of a band the parent takes out within `PICK_REACH` (3 mm of paper) of where this view shows that coordinate, or of the parent's break line for it (the line is drawn where the band closes, not where it lies): the nearest one. The answer's `at` is where this view shows the band's own side; `seen` is `"break_side"`, `pick` `{"break_side": {"view", "at", "side": "start" | "end"}}`.
1. Else the view's points, as any line's click.
1. Else, while the drawing's Snap to Grid is on, the click's coordinate along the direction on the sheet's grid (as `drawing_snap`'s `along` puts a break's side): `seen` `"grid"`, `pick` `{"grid": true}`.

The application's Break tool snaps its clicks to the grid before the view's points; it asks `drawing_pick` first, and a band side of the parent (`seen` `"break_side"`) wins over the grid.

A break added (`add_break` or `breaks`) without a `gap` whose two sides are those of a band of its parent's (within 1e-6 mm) takes that band's gap, so the two views keep the same length. Without `break` the query answers as before. The application's Break tool asks with its Direction; Shift or Alt asks nothing (the click stays where it is).

The view panel: *Inherit Break* for a view that can take them, and each own break's *Break Start (mm)* and *Break End (mm)* (*Break N Start (mm)* with several), which run `edit_break`.
