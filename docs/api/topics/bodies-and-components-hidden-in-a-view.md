# Bodies and components hidden in a view

Every view of the model (a base view, a projected, auxiliary, section or detail view) keeps a list of its own of what it alone does not draw: a body where an occurrence places it, or an occurrence with everything it places, bodies added to it later too. The list holds for that view, never for the views made from it. A view of a Flat Pattern, a view of the model space, a linked view and a cut sheet have none. The application's Hide Body, Hide Component and Show Hidden send it.

`edit_drawing_view` takes, beside its other fields:

| Field |  |
|---|---|
| `hide_placements` | what to hide: a list of `{"body": "F2.b0", "occurrence": "O1"}` (a body where that occurrence path places it; a body of the drawing's own component without `occurrence`) and `{"occurrence": "O2"}` (all the occurrence places) |
| `show_placements` | what to show again, named the same way; an occurrence with what is hidden within it |
| `in_views` | the views these two change: `"this"` (the view named; as when left out), `"all"` (every view of the drawing, on all its sheets, that has what is named) or `"others"` (all of them but the view named) |
| `hidden_placements` | instead of the three: all the view hides (`[]` shows everything again: Show All) |

```json
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 2, "hide_placements": [{"occurrence": "O2"}], "in_views": "others"}
→ {"drawing": "D1", "view": 2, "hidden_placements": [], "changed_views": [1, 3]}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1, "show_placements": [{"occurrence": "O2"}]}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 3, "hidden_placements": []}
```

The answer has the list of the view named (`hidden_placements`) and the views changed (`changed_views`). The command is one undo step: `Hide a component in view 2 of Drawing1`, `Hide a body in all views of Drawing1`, `Hide a component in all views but view 2 of Drawing1`, `Show a component in view 2 of Drawing1`, `Show all bodies and components in view 2 of Drawing1`; nothing changed, no step. An occurrence hidden takes the place of what the view hid within it.

The `drawing` query gives each view's `hidden_placements` (`[]` for none) and, for a view that hides something, `hidden_placement_names` in the same order: `name` (the body's, null for an occurrence), `occurrence_name` (`Pin:1`, null for a body of the drawing's own component) and `gone` (the design has it no more). The design file has a view's list only when it is not empty.

- **Drawing.** What a view hides is taken out before the view is projected, so it hides nothing behind it, has no hatching, threads, weld beads or trail lines, and is not picked, printed or exported. The view stays where it is, at its scale. The list is a layer over the subject of the view's base view ([Views](../topics/views.md)), which stays as it is, and works beside the 3D view's visibility and a view's Display State.
- **A view that hides all it would draw** has a `box` 30 mm wide and high about its place, so that its menu can be opened there.
- **Annotations** that hold on to a hidden body in that view (dimensions, balloons, notes, centre marks) are kept and listed with `shown: false`, without a warning and not drawn; they are drawn again when the body is shown. A new annotation on a hidden body is refused ("the view hides the body this is on: show the body in the view first"). A line style or a hatching of a hidden body is kept too.
- **Bill of Materials:** the rows, quantities and item numbers of the view's list count what it hides. A hole table lists the holes the view draws.
- **Out of date:** what a view hides is neither `missing` nor `gone` in it ([Views](../topics/views.md)); Update from Model keeps the list.
- **Refused:**
  - a view of a Flat Pattern or of the model space ("a view of a Flat Pattern or of the model space hides no bodies of its own");
  - what the view does not have ("the view does not show that body", "… that component"; the ids in the detail), or does not hide ("the view does not hide that component");
  - a body to show whose component is hidden ("the component it lies in is hidden in the view: show the component");
  - an entry that names nothing ("what a view hides is a body or an occurrence");
  - `hidden_placements` with `hide_placements` or `show_placements`, and `in_views` without either.

What lies under a point of a view, named as `hide_placements` takes it:

| Query | Fields | Result |
|---|---|---|
| `drawing_body_at` | `drawing`, `view`, `at` (sheet mm); `picked` (optional): bodies picked on the view, a list as `hide_placements`' | `drawing`, `view`, `body`, `occurrence`, `name`, `occurrence_name`, `bodies`, `components`, `other_views` (`bodies` and `components`: counts); `body: null` and nothing more where no body lies |

```json
{"query": "drawing_body_at", "drawing": "D1", "view": 1, "at": [150, 180]}
→ {"drawing": "D1", "view": 1, "body": "F4.b0", "occurrence": "O2",
   "name": "Body1", "occurrence_name": "Pin:1",
   "bodies": [{"body": "F4.b0", "occurrence": "O2"}],
   "components": [{"occurrence": "O2"}],
   "other_views": {"bodies": 2, "components": 2}}
```

The body is the one of the edge a click there picks ([What a click takes](../topics/picks-on-drawing-views.md#what-a-click-takes)), else of the cut face there, else of the face nearest the eye. When it is one of the `picked` bodies, `bodies` lists them all, each once. `components` are the occurrences the `bodies` lie in; `other_views` counts the drawing's other views that draw any of them. `body` is null where no body lies, on a cut sheet and for a view that hides no bodies of its own.

The application: app/COMMANDS.md.
