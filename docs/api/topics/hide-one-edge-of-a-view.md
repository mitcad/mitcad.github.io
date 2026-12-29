# Hide one edge of a view

An edge given `shown` alone in `edit_drawing_line` is left out of one view, or drawn there again, and nothing else of its lines is chosen (the application's Hide Edge and Show Edge…):

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "at": [194.6, 82], "shown": false}
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "shown": true,
 "edges": [{"body": "F2.b0", "edge": "E{…}"}]}
```

- **Undo steps.** `Hide edge in view 1 of Drawing1`, `Show edge in view 1 of Drawing1`; for two or more `edges` `Hide edges …` and `Show edges …`.
- **What is kept.** The view's `lines` get a choice with `shown: false` and `plain: true` (written only when true): only whether the lines are drawn is chosen. Shown again its choice goes (`line` null), unless its body's or its component's lines are left out: then it stays, so that the edge is drawn. While a plain choice is shown (after `show_drawing_lines` too) the edge's lines keep the view's own pens, a tangent edge's narrow one. A `width`, a `pattern` or a `color` given makes it a choice of a look, as before; an edge that has one keeps it while it is hidden and shown.
- **Picks.** A click takes no edge where the view leaves its line out, with Hidden Edges and Tangent Edges on too; a held press's `choices` list it, `undrawn` `left_out`. A dimension already on the edge stays.
- **Following the model.** The edge is kept by its body, occurrence and topological name, as every line choice is: it stays hidden when the design changes and through Update from Model, in that view alone. Gone from the design it is no warning of the view, and it is hidden still when it comes back.
- **The list.** The `drawing` query's view gives `hidden_edges` when it leaves out edges one by one, each `body`, `occurrence`, `edge`, `kind` (`line`, `circle`, `arc`, `curve`), `size` (a line's length, `40`; a circle's diameter, `Ø9`; an arc's radius, `R10`, in the sheet's units; null for another curve), `name` (the body's) and `occurrence_name` (its component's, null without one). Edges the design or the view has no more are left out of it, not of `lines_hidden`. `drawing_pick` with `pick` and `"want": "edge"` gives the lines of a hidden one (`items`), to mark it.
- **Lines on one another.** Lines are found by where they lie: where two edges of a body lie on each other in the view, hiding one hides the line they share. In a view projected from a triangulation, straight edges end to end may be drawn as one line, which hiding one of them leaves.

The application: app/command-notes/hide-edge.md.
