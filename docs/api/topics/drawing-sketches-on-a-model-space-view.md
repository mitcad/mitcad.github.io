# Drawing sketches on a model space view

A model space view shows the 2D drafting instead of the model (2D drafting), so a drawing sketch on it ([Drawing sketches](../topics/drawing-sketches.md)) projects drafted lines instead of edges. Everything else of the sketch is the same: its commands, its true size and what its own curves draw.

```json
{"cmd": "add_drawing_sketch", "drawing": "Drawing1", "view": 1, "project": true}
{"cmd": "edit_drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1, "edits": [{"op": "project", "at": [180, 130]}]}
{"cmd": "edit_drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1, "edits": [{"op": "project", "drafted": {"entity": "2F", "references": [{"reference": "3A"}]}}]}
```

- **What is projected**: lines, arcs, circles and each segment of a polyline, those a block reference shows too (nested ones, each copy of an arrayed one, what a clipped one leaves). Texts, hatches, dimensions, ellipses, splines and construction lines are not, nor a circle or an arc that a reference scaled unequally shows as an ellipse. What the view does not show is left out: outside its window, on a layer that is off or frozen, or frozen in the view. A line the window cuts is projected whole.
- **`project: true`** of `add_drawing_sketch` takes all of them, at most 400; with more, none is projected and `warnings` say so.
- **`project`** takes the one nearest a click within 3 mm on the paper, or the one `drafted` names. A `pick` is refused there, and `drafted` on a view of the model.
- **`drafted`** names a drafted item: `entity` its handle, `segment` a polyline's segment (from 0), and `references` the block references it is seen through, the model space's own first: each its handle, with `column` and `row` (from 0) for a copy of an arrayed one. The design file keeps a projected curve's link so (`{"curve": "c3", "drafted": {…}}`), and one to an edge as before (`{"curve": "c3", "pick": {…}}`).
- **True size**: the sketch is in millimetres of the drafting, whatever the view's scale: a dimension on a drafted line of 2 inches reads 50.8 mm at 1:10 too.
- **Following**: the projected curves are fixed reference curves, moved each time the sketch is edited or drawn to where the view shows the drafted items: after an edit of the item, a move, turn or scale of a reference, and a change of the view's window, scale or turn. When the window moves over the drafting, a sketch with such curves moves with the drafting, its own curves too, in the window's undo step.
- **Lost**: an item deleted, on a layer no longer shown or outside the window leaves its curve where it was, and `warnings` say so; shown again, the curve follows it again. A view pasted into another drawing keeps the curves without their links, since that drawing has a drafting of its own.
- **`pen`** on such a curve is refused: the drafting draws the line, with its own line type and weight.
- A drawing sketch never changes the drafting.

## `drafting_viewport_curve` query

The drafted line, arc, circle or polyline segment a click on a model space view picks, as `project` takes it, for a pointer over the sheet:

```json
{"query": "drafting_viewport_curve", "drawing": "D1", "view": 1, "at": [175, 170]}
```

Its answer for a line of a block reference:

```json
{"drawing": "D1", "sheet": 0, "view": 1,
 "drafted": {"entity": "2F", "references": [{"reference": "3A"}]},
 "seen": "line", "items": [{"line": [[160, 170], [190, 170]]}]}
```

- `at`: the click, sheet millimetres; `reach`: how far from it a curve is taken, paper millimetres (3 when left out).
- `drafted`: what names it, null with nothing there (then no `seen` and no `items`). `seen`: `line`, `arc` or `circle`. `items`: the curve on the sheet, as `drawing_pick` marks an edge.
- Refused for a view that shows no 2D drafting.

The application: its command note.
