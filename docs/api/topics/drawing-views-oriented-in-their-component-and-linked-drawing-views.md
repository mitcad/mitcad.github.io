# Drawing views oriented in their component, and linked drawing views

## Orient In: a base view's frame

`add_drawing_view` and `edit_drawing_view` take `frame`: `"component"` or `"assembly"`, a base view's only (another view's is its base view's; "only a base view is oriented in a frame of its own").

- `component`: the view shows its occurrence (`subject` `{"type": "occurrence"}`, a component or a subassembly) in the occurrence's own origin and axes, its children where it places them. The view, its projected, section and detail views, its local sections, its annotations' picks (the original occurrence and topology ids), the model's items it brings in, its hidden edges, shading and explode trails then keep their place on the sheet when the occurrence is moved, turned or joined elsewhere in the assembly.
- `assembly`: the drawing's component's origin and axes (what every view was before): the view follows the occurrence as it moves.

Left out on `add_drawing_view`: `component` for a single occurrence, `assembly` for the whole design or chosen bodies. `component` with another subject is refused: "a view is oriented in its component only when it shows one occurrence: choose the occurrence to show, or orient it in the assembly". `edit_drawing_view` that changes `subject` away from a single occurrence sets the frame back to `assembly`. A view saved without the field (every view of a drawing before this change) opens as `assembly`, as it was, and can be switched; the file keeps the field only when it is `component`. Switching the frame of a base view maps its section views' planes and its detail views' circle centres with it, so that they still cut and enlarge the same place of the model.

A base view's `direction` (a standard view or `{"toward_eye", "x_axis"}` or `{"toward_eye", "up"}`) is read in its frame: `right` of a view in `component` is the occurrence's own right side, however it is turned.

`camera` (`{"toward_eye": [x, y, z], "up": [x, y, z]}`, the design's coordinates, as the 3D view's camera has them) is Current View: the direction the camera looks, turned into the view's frame. Not with `direction`; a base view's only.

The `drawing` query gives each view's effective `frame` (`"component"` or `"assembly"`; a projected, section or detail view its base view's).

```json
{"cmd": "add_drawing_view", "drawing": "D1", "type": "base", "subject": {"type": "occurrence", "occurrence": "O2"}, "direction": "right"}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1, "frame": "assembly"}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1, "camera": {"toward_eye": [1, -1, 1], "up": [0, 0, 1]}}
```

## Linked drawing views

A sheet can show a view of a linked design's own drawing: the view, its dimensions and annotations stay defined in the linked design (its geometry, its picks, its coordinates), drawn from its file as it is now, and placed on this sheet with a place and a scale of their own. What is saved to the linked design shows on the next draw, print and export; no command here changes the linked design.

`add_linked_drawing_view` (file IO: reads the linked design's file):

- `drawing`, `sheet` (default 0): this design's drawing and sheet.
- `source`: the linked design, by its link's path as the `linked_drawing_views` query lists it (or its file's path).
- `source_drawing` (`"D2"`), `source_view` (its id there).
- `at`: where the view's middle goes; in the sheet's middle, clear of its views, when left out.
- `scale`: `"1:2"`, `"2:1"` or a number; its own drawing's when left out or `"parent"`.
- `base`: this design's folder, when it was not read from a file.

Refused when the design is not linked here ("… is not a design linked in this design: insert it as a linked component first"), on a cut sheet, or when its drawing or view is not there. One undo step. Result: `drawing`, `sheet`, `view` (its id among the sheet's views).

The sheet keeps it under `linked` (`{id, component, source, drawing, view, place, scale, name, hidden}`): found by the linked component first (so a relinked or renamed file is followed), else by the link's path; then by the drawing's id and the view's id in that design, so that equal names, renamed drawings and repeated placements of the same view (each with its own id here) stay apart.

`edit_drawing_view` of a linked view takes `place`, `move`, `scale` (`"parent"`: its own drawing's) and `hidden`; any other field is refused ("view N is a view of a linked design's drawing: it is moved, scaled, hidden or deleted here, and edited in its own drawing"). `delete_drawing_view` deletes it alone. Neither touches the linked design.

The `drawing` query lists it among its sheet's views with `type` `"linked"`, `component`, `source`, `file` (the file it is followed to), `source_drawing`, `source_view`, `label`, `place`, `own_scale`, `hidden`, and on the drawn sheet `scale`, `scale_text`, `source_name` (its drawing's name now), `source_kind`, `source_label`, `source_sheet` (the sheet of its drawing that holds it), `box` and `group` (`L<id>`: the id of every group it draws on the sheet), its design's `warnings` about it. One that cannot be drawn (its design is no longer linked or its file is not there, its drawing or view is gone, it cannot be worked out) keeps its place with `error`, `broken` and a box there to pick and delete it; the sheet's `warnings` say why. The `drawings` query lists it in its sheet's `contents` as `type` `"linked"`. With `cached` it is drawn from the projection cache only (kept by the file's text, the drawing, the view and the scale).

`linked_drawing_views` (file IO) lists the linked designs (`base` as above), each once, read from their files as they are now: `{sources: [{source, design, file, components, problem?, drawings: [{drawing, name, component_name, sheets, views: [{view, type, sheet, sheet_name, label}]}]}]}`.

```json
{"query": "linked_drawing_views"}
{"cmd": "add_linked_drawing_view", "drawing": "D1", "source": "brace.mitcad", "source_drawing": "D1", "source_view": 2, "at": [150, 120], "scale": "1:2"}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 4, "move": [20, 0]}
```
