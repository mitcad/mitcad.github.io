# A local section's depth picked on a view across it

Follow-up of "Local sections of drawing views", "Local section boundaries" and "Linked sketched local-section boundaries". A local section's depth is its value, measured from the front of what the view shows, or, now, **picked on a view across it**: an edge, an axis or a hole's centre that another view shows. Its plane then lies through what was picked, square to the view's direction, and follows the model.

`add_local_section` and each entry of `local_sections` also take `depth_from: {"view": v, "pick": {…}}` or `depth_from: {"view": v, "at": [x, y]}`: the view `v` it is picked on, and the pick there as the `drawing_pick` query lists one (`body`, `occurrence`, `edge` or `face`, `point`), or a sheet point on `v` where the nearest pick is found as a dimension's click finds it (`want` `any`). `depth` is still given: the value kept for when the reference is given up, and cut while it is lost.

What gives a depth (the level of a point along the local section's view direction, in the coordinates the view shows its bodies in):

- an edge's `point` (`start`, `end`; `center`: a straight edge's middle, a circle's or an arc's centre);
- a straight edge picked whole whose two ends lie at one depth (within 0.0001 mm): an edge lying across the view's direction, as a step's edge seen in a side view;
- a circle or an arc picked whole: its centre (a hole seen end on in the side view);
- a cylinder's or a cone's face (an axis seen from the side): its axis, which must lie square to the view's direction.

`v` is another view of the same sheet that comes from the same base view (a view projected from it, or from one of its views, or their sections and details; so it shows the same bodies, placed alike) and looks square across the local section's view (its direction at right angles to the view's, within 1e-6).

`edit_drawing_view` also takes `edit_local_section: {"index": k, …}`: the `k`-th local section changed in place, what is left out kept:

- `boundary` with `shape`, or `sketch_at`, or `sketch` (as `add_local_section` takes them): its boundary drawn again; its depth value and its depth's pick kept. `shape` alone: the same corners run another way (not to or from `sketched`).
- `depth`: its depth value.
- `depth_from`: a new pick, as above; `null` gives the pick up (the depth value cuts again).

`local_section_depth` (the panel's value) now also gives up a pick the local section had. Each is one undo step (`Edit view <id> of <drawing>`).

Refused in words (the drawing unchanged): a pick on the local section's own view ("… picked on another view, one that looks across it"), on a view not on the sheet, on a view of another base view, on one that does not look across it ("… as a view projected to its side does"), a body the view does not show, an edge or face not on its body, a straight edge whose ends lie at different depths ("the edge picked for the depth runs toward the eye of the local section's view: pick an edge that lies across it, an axis or a hole's center"), an axis that is not square to the view's direction, anything else (a silhouette, a centre line drawn by an annotation, a point on a face: "a local section's depth is picked on an edge, an axis or a hole's center"), a click where nothing is ("nothing to pick there for a local section's depth: …"), a view that cannot be drawn, both `pick` and `at` or neither; for `edit_local_section` an index the view does not have, a boundary that crosses itself or overlaps another, a `shape` alone to or from `sketched`. A pick on the local section's own view is refused in files too.

Every time the views are worked out (the sheet, its details, picks, print, every export) the pick is found again by its topological names on the bodies the view shows, and the kernel is given the plane's level (in the coordinates the bodies are given in, along `toward_eye` from the plane through the origin square to it), which it cuts at in place of `depth` behind the front (the projection cache keys it). So a model change moves the cut with the edge, axis or centre. A level in front of the bodies cuts nothing; one behind them cuts through. When the pick cannot be found again (its view deleted, or no longer looking across the view, its body not shown, its edge or face gone, the edge no longer across the view) the view says so in its `warnings` ("the view a local section's depth was picked on is gone: it cuts at its depth value", and the like) and cuts at its depth value; nothing is changed in the drawing, so the pick comes back when the model does.

The `drawing` query and files list a local section's `depth_from` (`view`, `pick`; left out without one). Pasting a view with the view its depth was picked on gives the copy the copied view.

The panel: app/COMMANDS.md.
