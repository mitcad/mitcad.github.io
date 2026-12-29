# Converting views

A projected view may be made a base view of its own, and a base view a projected view of another view, with everything on it kept:

| Command | Fields | Result |
|---|---|---|
| `convert_drawing_view` | `drawing`, `view`, `to`: `"base"` (a projected view) or `"projected"` (a base view), then with `parent`: the view on the same sheet it is to come from | `drawing`, `view`, `type`; to projected also `parent` and `side` |

```json
{"cmd": "convert_drawing_view", "drawing": "D1", "view": 2, "to": "base"}
→ {"drawing": "D1", "view": 2, "type": "base"}
{"cmd": "convert_drawing_view", "drawing": "D1", "view": 3, "to": "projected", "parent": 1}
→ {"drawing": "D1", "view": 3, "type": "projected", "parent": 1, "side": "right"}
```

One undo step: `Convert view 2 of Drawing1 to a base view`, `Convert view 3 of Drawing1 to a projected view`. The view keeps its id, what it draws, its label, annotations, sketches, local sections, line styles, center marks and settings, and the views projected, sectioned or detailed from it.

**To a base view.** The view looks where it looked (`direction`: the standard view's name where it is one, else `toward_eye` and `x_axis`), at its place and with its `rotation`. What it took from its parent becomes its own: scale with its notation, style, subject, explode view, frame and inherited breaks (`inherit_breaks` off). Its old parent and that view's other views stay as they were; deleting the old parent no longer deletes it.

**To a projected view.** Allowed where a view projected from `parent` to one side, by the sheet's projection method, would look the same way and turned the same on the sheet, and where both show the same: the subject, the explode view and the frame. The view moves onto its parent's line, with the views from it: to the same y on the right or left, to the same x above or below; a view from a corner stays where it is. It stays on the side of its parent where it stands. From then on it moves with its parent (`aligned`). Its scale and style stay its own where they differ from the parent's, else it takes the parent's. Its breaks stay its own: `inherit_breaks` is off. The view and those from it come after `parent` in the sheet's order.

Refused in words, the drawing unchanged:

- a view that is not a projected view (to base) or not a base view (to projected);
- `parent` left out, the view itself, on another sheet, or one of the views that come from the view;
- a view that looks another way than every view projected from `parent`, or the same way but turned otherwise on the sheet: its direction is never changed;
- two views that show different things;
- a view of a Flat Pattern, of the model space or of a linked design's drawing, and a cut sheet's components.

A design file has a view's `given_direction` only where a conversion would otherwise change how dimensions on a view along no axis of the model are measured; the view's next `direction` or `side` drops it.

The application: app/command-notes/convert-drawing-view.md.
