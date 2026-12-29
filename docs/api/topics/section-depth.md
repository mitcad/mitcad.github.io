# Section Depth

How far behind its cut a section view shows, so that a rib or a wall farther back does not clutter it. Without one it shows everything behind the cut, as before.

| `depth` | Set by | What it does |
|---|---|---|
| model millimetres | `add_drawing_view` (`section`) | the new section view shows what lies within it behind the cut |
| model millimetres | `edit_drawing_view` | sets it; one undo step, `Edit view 3 of Drawing1` |
| `{"leg": k, "to": [x, y]}` | `edit_drawing_view` | as far as the sheet point on the parent lies behind the plane of the cutting line's leg `k` (0 the first, and a straight line's only one): the depth line dragged |
| `null` | `edit_drawing_view` | removes it |

```json
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 2, "depth": 20}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 2, "depth": {"leg": 0, "to": [231.5, 150]}}
```

Refused: a depth not above 0 (`a section's depth is more than zero`, also of a point on the cut or in front of it), one for a cross-section (`a cross-section shows nothing behind its plane: only a section view has a depth`), for a view that is no section (`view 1 has no section depth`), and a leg the line does not have. A section view with a depth made a cross-section keeps it unused, and shows it again as a section view.

**What is left out.** What lies farther behind the cutting plane than the depth, along its normal; the cut faces and their hatching stay as they are.

- A section limited to its line (Only Along the Line, a half section): only within its stretch; beside it the part stays whole.
- An offset section: behind each leg's own plane, within its stretch.
- An angled section: behind each leg's own plane, of what the leg shows.
- A body left whole in the section (not sectioned) ends at the depth too.

The same everywhere the section is drawn: the projection, whose cache keys on the depth, details of the section, a shaded view, cosmetic threads and weld beads, the sheet and the PDF, SVG, DXF and DWG. A pick beyond it is none, and an annotation on one is broken (`the edge lies beyond the section's depth`, `the point lies beyond the section's depth`) until the depth reaches it again; an edge that runs on beyond it ends there.

The color of a shaded section ends exactly where its lines do: at the depth, at the cutting plane and at the ends of a line it is limited to, also in the middle of an inclined flat face or a cone.

**In the design and the queries.** The view's `kind` has `"depth": 20`, left out without one: a file from before opens as it was. The `drawing` query gives a section's `depth` (null without one) and, in its `cut_line`, `depth_lines`: for each leg its index `leg`, the `line` on the sheet where the depth ends behind it, parallel to the leg (an angled section's meet on the planes halving its bends, and a leg whose line closes up there has none), and `behind`, the way the depth grows. They are for the application's handles; no group of the sheet draws them, and no export has them.

**The application.** Section Depth (mm) is a field of Section View's panel and of a placed section view's, and the depth line of a selected section is dragged on its parent; a section line's corners also turn along a straight edge or square to it (app/command-notes/section-depth.md).
