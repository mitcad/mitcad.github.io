# Out-of-date views

GitHub mitcad/. A base view placed with the whole design or component records the bodies the 3D view shows then and keeps them; components added later are not in it until it is edited or updated (Update from Model). Such a view now also records what else the component held (the placements the 3D view did not show) and what was taken out of it on purpose, so that it can say when it is out of date. Nothing changes a view on its own: it keeps what it records until an edit or an update.

**Its scope** (`scope` of a view in a design file and in the `drawing` query): `{"type": "component", "hidden": [...], "excluded": [...], "excluded_occurrences": [...], "warn": false}` for a view of the whole component (`hidden`: the placements not shown then, each `{body, occurrence}`; `excluded`: placements cleared in its Shows; `excluded_occurrences`: occurrences cleared with all they place, bodies added to them later included; `warn` left out when on), `{"type": "chosen"}` for a view of chosen bodies, none for a view of an occurrence or a Flat Pattern and for a view of a design file written before it.

- `add_drawing_view` with the whole design (`subject` left out or `design`) records the component's scope; with a list of bodies, `chosen`. `add_drawing` with a `layout` of the bodies shown records the whole design's; with `bodies` or `per_body`, `chosen`.
- `edit_drawing_view` with `subject` `design` (Update from Model) records the component again as the 3D view shows it, without what was taken out on purpose: that stays out, and its warning setting stays. When that leaves nothing, it is refused: "view 1 leaves out everything the 3D view shows: check what it is to show in its Shows".
- `edit_drawing_view` with a list of bodies (its Shows): a whole component's view takes the placements cleared as taken out on purpose (an occurrence none of whose placements is left in the view, one of them cleared and the rest hidden, as the occurrence) and those checked as back in (one checked in an occurrence taken out whole brings back that one only). A view without a scope takes one now, its bodies reviewed: what is not in it is out on purpose (known, when the 3D view hides it), so nothing omitted is guessed. A view of chosen bodies stays one.
- `edit_drawing_view`'s `warn_out_of_date` (Warn When View Is Out of Date, a whole component's view only; others are refused): `false` keeps the view off the sheet's marks, its panel's warning and its tab's summary; the query still reports it.

**The `drawing` query**: each view of recorded bodies (a base view, or a section without a parent) on every sheet adds `scope` (`component`, `chosen` or null), `warn_out_of_date`, `out_of_date` and

- `missing`: `[{body, occurrence}]`, the placements the 3D view shows that a whole component's view does not, that its component did not hold when it was placed or last updated and that were not taken out of it on purpose: what Update from Model would add. Each placement counts on its own (a component placed twice adds two). Empty bodies are not missing.
- `gone`: `[{body, occurrence, what}]`, its recorded bodies (`what` `body`) and the bodies whose occurrence was deleted (`what` `occurrence`); any view of recorded bodies, its `warnings` saying so as before.

`out_of_date` is true while either list has a row. A view from one that is out of date (projected, section, detail) adds `out_of_date_from`: the id of the view whose subject it shows; its own omissions are that view's and are not counted again. Each sheet adds `out_of_date_views`: the ids of its views out of date whose warning is on and that are not hidden, for its tab. The `drawings` query's sheets add the same `out_of_date_views`, and their `contents` rows the same fields as the views, worked out from the definitions and the design's placements without drawing a sheet. A view of an occurrence follows it and has none of these.

```json
{"id": 1, "type": "base", "scope": "component", "warn_out_of_date": true, "out_of_date": true,
 "missing": [{"body": "F2.b0", "occurrence": "O3"}], "gone": []}
```

**`export_drawing`'s `include_view_warnings`** (Include View Warnings, default false): a review copy. Each view out of date whose warning is on gets a red mark beside its box (a triangle with "!" and *Out of date: 8 bodies not shown*, *1 recorded body gone*), above it at its left where that is clear of the sheet's other items, else above at its right, at the left or the right of its top, or below it; in the PDF, SVG, DXF and DWG as a group of its own (`view-warning`, never one of the drawing's annotations). The answer adds `view_warnings`, how many were drawn. Without it, no file carries a mark.
