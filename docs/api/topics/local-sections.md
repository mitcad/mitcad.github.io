# Local sections

A **local section** (a broken-out section) is an in-place cut of a base, projected or auxiliary view: a closed boundary drawn on the view and a depth. What lies inside the boundary, seen along the view, and less than the depth behind the front of what the view shows (the nearest point of all its bodies to the eye) goes; the faces where the plane at that depth cuts the bodies within the boundary are the view's cut faces, hatched as a section's (one pattern per body for the sheet, the bodies a section leaves whole left whole too, [Section hatching per body](../topics/section-hatching-per-body.md)). Outside the boundary the view is drawn as its style says, its outline and hidden edges too. A view keeps any number of them; their boundaries do not overlap.

## Adding and editing local sections

`edit_drawing_view` takes:

- `add_local_section: {"boundary": [[x, y], …], "depth": d}`: the boundary's corners as sheet points (at least three, the last not repeated, its sides not crossing, enclosing an area), `depth` model mm above 0. Kept in the view's own coordinates, so it moves, scales and turns with the view (a turn on the sheet turns it), and follows the model. Its other fields: `shape`, `sketch_at` or `sketch` ([Boundaries](../topics/local-sections.md#boundaries)) and `depth_from` ([A local section's depth picked on a view across it](../topics/local-sections.md#a-local-sections-depth-picked-on-a-view-across-it)).
- `local_sections: [ … ]`: all of them, in the same form (an empty list removes them).
- `local_section_depth: {"index": k, "depth": d}`: the `k`-th one's depth; a depth pick it had is given up.
- `remove_local_section: k`: the `k`-th one taken out.
- `edit_local_section: {"index": k, …}`: the `k`-th local section changed in place, what is left out kept:
  - `boundary` with `shape`, or `sketch_at`, or `sketch` (as `add_local_section` takes them): its boundary drawn again; its depth value and its depth's pick kept. `shape` alone: the same corners run another way (not to or from `sketched`).
  - `depth`: its depth value.
  - `depth_from`: a new pick; `null` gives the pick up (the depth value cuts again).

Each is one undo step, `Edit view <id> of <drawing>`.

Refused in words: a section, detail or cut sheet view (`a local section is cut in a base, projected or auxiliary view`), fewer than three corners, a boundary that crosses itself or encloses no area, a depth not above 0, one overlapping another of the view, an index the view does not have, a `shape` alone to or from `sketched` in `edit_local_section`.

The view's details show its local sections (cut by their circles as the rest); the views projected from it, its section views and the views of an export's own sections do not. A depth deeper than the bodies cuts through them: nothing is left inside the boundary and no face is hatched. A body of mesh faces alone is not cut. A shaded view's color ends along the boundary, and where a face passes the plane of the cut, also in the middle of a flat face; a body left whole or not cut keeps all of its color. Picks, the `drawing_hatch` query, print and every export (PDF, SVG, DXF, DWG) use the same projection, so they agree with the view.

The `drawing` query lists each view's `local_sections` (`boundary` in the view's coordinates, `depth`, and `shape`, `sides`, `sketch` and `depth_from` as below). In files a view stores them as `local_sections` (left out when it has none).

The panel: app/COMMANDS.md.

## Boundaries

A local section's boundary is drawn on its view as a **thin continuous line** along it (ISO 128's continuous narrow line for a local section's limit), over the view and never hidden, with the view's other lines: on the sheet, in its details (cut by their circles), in print and in every export. It runs exactly where the cut runs, so the hatching meets it.

`add_local_section` (and each entry of `local_sections`) also takes:

- `shape`: how the boundary runs between its corners. `straight` (the default; a local section without `shape` in a file is straight): from corner to corner. `freehand`: a thin freehand line through the corners, each side in half waves of about a twenty-fourth of the boundary's length, to either side of the straight side in turn, their heights a tenth of their length in an uneven rhythm, leaving and reaching each corner along the straight side; it scales and turns with the view. `spline`: a smooth closed curve through the corners (the centripetal Catmull-Rom spline, one cubic Bézier curve from each corner to the next).
- `sketch_at: [x, y]`: a sheet point on a line or arc drawn in the view (`add_drawing_annotation` `type` `line` or `arc` with `view`), within 3 mm of paper: the boundary is the closed loop of the view's drawn lines and arcs through the nearest one whose ends lie within 0.5 mm of paper of each other (drawn lines' ends meet only as near as they were clicked), made to meet exactly by moving a line's end to the other's (two arcs must meet within 0.00001 mm), or a whole circle alone. Its shape is `sketched`; the loop is kept in the local section (`sides`) and linked to the lines and arcs (`sketch`, [Linked sketched boundaries](../topics/local-sections.md#linked-sketched-boundaries)). The lines stay drawn as they are. No `boundary` with it.
- `sketch: [id, …]`: the ids of lines and arcs drawn in the view, in place of `sketch_at` ([Linked sketched boundaries](../topics/local-sections.md#linked-sketched-boundaries)).

Refused in words: `sketch_at` where no drawn line or arc is (`no line or arc drawn in the view is there`), lines and arcs that do not close a loop or that branch, `shape` `sketched` without `sketch_at`, `sketch_at` with another shape or with corners, and the refusals of every boundary (at least three corners; a boundary that crosses itself, which a freehand or spline boundary is tested for along its curve, or encloses no area).

Shading, picks and the overlap test use the points along them.

The `drawing` query and files list a local section's `shape` (left out when straight) and a sketched one's `sides` (each `{"line": {"from", "to"}}`, `{"arc": {"center", "radius", "start", "sweep"}}` with a signed sweep, or `{"bezier": [p0, p1, p2, p3]}`) in place of its `boundary`. Turning the view on the sheet turns its sides with it.

The panel: app/COMMANDS.md.

## Linked sketched boundaries

A sketched boundary is linked to the lines and arcs drawn in the view that it runs along: the local section keeps their ids as `sketch` (in the loop's order, the line clicked on first, run the way it is drawn) beside its `sides`, in the `drawing` query and in files.

- **Edits follow:** every drawing change (`set_drawing`) makes a linked boundary's `sides` again of its lines and arcs when one of them changed (`edit_drawing_annotation` `points`, a move, a turn of the view): the loop of those lines and arcs only, from the first, their ends joining within 0.5 mm of paper as when picked. Lines drawn after it do not change it, even where they branch from it. While the lines and arcs do not close it (a corner moved by editing one line after the other) the local section keeps the sides it had, and follows again once they close. A change of anything else (a view's scale) leaves it as it is.
- **Delete refused:** deleting a line or arc a local section runs along is refused while the local section is there (`a line or arc drawn in the view bounds a local section: remove the local section first`).
- **Given again:** `add_local_section` and each entry of `local_sections` take `sketch: [id, …]`, the ids of lines and arcs drawn in the view (as the query lists a linked one's `sketch`), in place of `sketch_at`: the closed loop of those, from the first, linked. So `local_sections` can give an existing sketched boundary again (with another depth, beside the others). Refused in words: an id that is no line or arc drawn in the view, one given twice, lines and arcs that do not close a boundary, branch or close before the last one, `sketch` with `sketch_at`, corners or another `shape`.
- A sketched boundary without `sketch` in a file is a copy, which edits of the lines do not move.

## A local section's depth picked on a view across it

A local section's depth is its value, measured from the front of what the view shows, or **picked on a view across it**: an edge, an axis or a hole's centre that another view shows. Its plane then lies through what was picked, square to the view's direction, and follows the model.

`add_local_section`, each entry of `local_sections` and `edit_local_section` take `depth_from: {"view": v, "pick": {…}}` or `depth_from: {"view": v, "at": [x, y]}`: the view `v` it is picked on, and the pick there as the `drawing_pick` query lists one (`body`, `occurrence`, `edge` or `face`, `point`), or a sheet point on `v` where the nearest pick is found as a dimension's click finds it (`want` `any`). `depth` is still given: the value kept for when the reference is given up, and cut while it is lost. `local_section_depth` and `edit_local_section`'s `depth_from: null` give a pick up.

What gives a depth (the level of a point along the local section's view direction, in the coordinates the view shows its bodies in):

- an edge's `point` (`start`, `end`; `center`: a straight edge's middle, a circle's or an arc's centre);
- a straight edge picked whole whose two ends lie at one depth (within 0.0001 mm): an edge lying across the view's direction, as a step's edge seen in a side view;
- a circle or an arc picked whole: its centre (a hole seen end on in the side view);
- a cylinder's or a cone's face (an axis seen from the side): its axis, which must lie square to the view's direction.

`v` is another view of the same sheet that comes from the same base view (a view projected from it, or from one of its views, or their sections and details; so it shows the same bodies, placed alike), or from another base view that shows the same (as after [Converting views](../topics/converting-views.md)), and looks square across the local section's view (its direction at right angles to the view's, within 1e-6).

Refused in words (the drawing unchanged): a pick on the local section's own view (`… picked on another view, one that looks across it`), on a view not on the sheet, on a view that shows something else, on one that does not look across it (`… as a view projected to its side does`), a body the view does not show, an edge or face not on its body, a straight edge whose ends lie at different depths (`the edge picked for the depth runs toward the eye of the local section's view: pick an edge that lies across it, an axis or a hole's center`), an axis that is not square to the view's direction, anything else (a silhouette, a centre line drawn by an annotation, a point on a face: `a local section's depth is picked on an edge, an axis or a hole's center`), a click where nothing is (`nothing to pick there for a local section's depth: …`), a view that cannot be drawn, both `pick` and `at` or neither. A pick on the local section's own view is refused in files too.

Every time the views are worked out (the sheet, its details, picks, print, every export) the pick is found again by its topological names on the bodies the view shows, and the kernel is given the plane's level (in the coordinates the bodies are given in, along `toward_eye` from the plane through the origin square to it), which it cuts at in place of `depth` behind the front (the projection cache keys it). So a model change moves the cut with the edge, axis or centre. A level in front of the bodies cuts nothing; one behind them cuts through. When the pick cannot be found again (its view deleted, or not looking across the view, its body not shown, its edge or face gone, the edge not across the view) the view says so in its `warnings` (`the view a local section's depth was picked on is gone: it cuts at its depth value`, and the like) and cuts at its depth value; nothing is changed in the drawing, so the pick comes back when the model does.

The `drawing` query and files list a local section's `depth_from` (`view`, `pick`; left out without one). Pasting a view with the view its depth was picked on gives the copy the copied view.

The panel: app/COMMANDS.md.

## Draft past features in its way: notes on the kernel

These two notes describe the Draft feature, not drawings; they sit here because the reference's move placed them with the local-section boundaries.

Past the time that way counts as one whose feature cannot be taken away, and the draft refuses in words (`… a feature standing at their edge cannot be taken away to draft the body without it: the faces around it cannot be grown to close the body where it stood in reasonable time`); a cancel request still cancels. `MITCAD_DRAFT_TRACE` prints `taking the N faces of the features away ran out of time (20 s)`.

So on a drafted prism whose rim and a notch's top edges are rounded after the draft, where the notch's walls end on the top shorter than the radius and the rim's rounding ends at them at a slant, the edge across the band keeps its own rounding and the result is valid. Rounding the rim alone with a radius larger than the notch's walls are long fails, drafted or not (the rim's rounding's end cut by a wall that does not cover it).
