# The model's items in drawing views

A drawing's views bring in the model's own annotations (*Annotations*, *Datums and feature control frames*, *Hole callouts and the reference look*), as they retrieve the sketches' dimensions (*Annotations on drawing views*, `retrieved_dimensions`), and the Drawing tab's Model Items switches both on for the views at once (`model_items`).

**A view's `model_annotations`** (`add_drawing_view`, `edit_drawing_view`; off when left out; the `drawing` query's views and the file list it, left out when off): the model's shown annotations whose plane the view sees square on, each laid out by the drawing's engine (the same as the drawing's own annotations: its paper text height, its defaults, the drawing's decimals where the annotation has none) with the model's value, format, tolerance, letter, frame and words, worked out whenever the sheet is drawn, so they follow the model:

- a length (`distance`, `offset`, `axis_distance`, `center_distance`) a linear dimension between its measured ends, horizontal or vertical where they lie level or plumb in the view, else aligned; a radius and a diameter of their circle (end on, or from the side for a diameter on a leader); an angle between its rays;
- a note, a material or process note and a hole callout a note on a leader to the arrow's point with the model's lines; a datum label a datum label of its letter; a feature control frame a frame (one that stands under a dimension on a leader to that dimension's first point);
- a hole callout (and a frame under it) where the view sees its hole end on, whatever its own plane.

The filters of `retrieved_dimensions` apply: not on pictorial views, behind a section's plane, in a detail's circle and beside breaks only, in the root's drawings only, and only where the view shows every body the annotation's picks are on (one of construction geometry alone is not brought in). An annotation hidden in the model (`visible: false`) or broken there is not brought in.

**Once on a sheet.** A model annotation is drawn in the first view of the sheet (in the sheet's order) that brings it in, and not in the views after it; so is each sketch dimension a view retrieves (each placement of it, once). One kept as the drawing's own (below) is not brought into any view of that sheet.

The `drawing` query's sheet asked for lists them as `model_items`: `{"view", "name", "kind"` (the model's), `"type"` (the drawing's type that draws it), `"label"` (its words on one line), `"box"}`. Group `model-annotation`, its `id` `M:` and the annotation's name (`M:Offset1`; not an annotation of the drawing's, which are `A<id>`).

| Command | Fields | Result |
|---|---|---|
| `drawing_model_items` | `drawing`, `sheet` (0), `views` (ids; all the sheet's when left out or empty), `sketch_dimensions`, `model_annotations` (each `true` when left out: switched on; `false` leaves it as it is) | `views` (those acted on), `switched` (those that changed); one undo step `Model Items on Sheet1 of Drawing1`, none when nothing changes; refused for a cut sheet, a view the sheet has not, and both `false` |
| `keep_drawing_model_items` | `drawing`, `view`, `names` (the model annotations the view draws; all of them when left out) | `annotations` (the new ids), `kept`; one undo step `Keep Offset1 in Drawing1`, `Keep 3 model annotations in Drawing1` |

**Kept as the drawing's own.** `keep_drawing_model_items` makes each model annotation the view draws an annotation of that view, of the type that drew it, with its format, tolerance, letter, frame or words, and `kept_from` (the model annotation's name; a rename in the model follows it, in the same undo step), so that it is moved, dragged and edited as the drawing's own without changing the model. Its picks are the model's picks as the view picks them: an edge by its name (with the end or middle at the measured point where there is one), a round face by its name, a planar face at the measured point on it (`on_face`), a vertex as the end of an edge there; refused (with why) for construction geometry or a whole body, for a view that does not draw it, and for a datum letter the drawing has already. A kept note keeps its words as they were. A hole callout is kept as the drawing's own `hole_callout` on the same pick, not as a note of its words: it follows the hole and takes Text Before, Text After and Replace Value. Files: an annotation's `kept_from`, left out when none.

The application (*Drawings*): the Drawing tab's **Model Items** (Dimensions group), a view's panel's **Model Annotations** beside Sketch Dimensions and its **Keep Model Annotations**.
