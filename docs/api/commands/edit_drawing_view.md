# `edit_drawing_view`

Changes a view; what is given changes. On a cut sheet a part is moved and turned only (place, move, rotation); a view of a linked design's drawing is moved, scaled and hidden only (place, move, scale, hidden).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "edit_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `add_break` | object |  |  | no | A break: two sheet points whose coordinates along direction bound the band taken out |
| `add_local_section` | object |  |  | no | A local section of a base, projected or auxiliary view (an in-place cut): what lies inside the closed boundary and less than depth behind the front of what the view shows goes, the cut faces within the boundary hatched |
| `aligned` | boolean |  |  | no | Kept in line with its parent |
| `arrow_move` | object | mm |  | no | A section's arrow moved along its end leg by `by` (sheet mm, away from the view positive), its letter following; the cut stays. End 0 the one at the line's start, 1 at its end; an arrow comes no nearer than the cut's end. An auxiliary view's viewing arrow is end 0, moved along its line of sight (away from its edge positive) |
| `arrow_reset` | one of `0`, `1` |  |  | no | A section's arrow put back to its place: 0 the one at the line's start, 1 at its end |
| `bend_notes` | boolean |  |  | no | A Flat Pattern view's bend notes (direction, angle and inside radius beside each bend line) on or off |
| `bounded` | boolean |  |  | no | A section limited to its line, or of the whole plane (one with its line on a parent) |
| `breaks` | array of object |  |  | no | The breaks, all of them (an empty list removes them) |
| `camera` | object |  |  | no | A base view seen as the 3D view's camera sees it: toward the eye and up in the design's coordinates, turned into the view's frame (instead of direction) |
| `center` | array of number | mm |  | no | A detail's circle: its center: [x, y] in sheet mm |
| `center_marks` | boolean |  |  | no | Center marks and center lines worked out from the model |
| `cut` | one of `offset`, `angled` |  |  | no | What path makes (the section's own kind when left out, else offset) |
| `depth` | number or object or null | mm |  | no | A section view's depth, only what lies within it behind the cut being shown: model mm above 0; {"leg": k, "to": [x, y]}, as far behind the plane of its cutting line's leg k (0 the first) as this sheet point on the parent lies; null shows everything behind the cut again |
| `direction` | string or object |  |  | no | A base view's direction: a standard view (front, back, top, bottom, left, right, iso, iso_top_left, iso_bottom_right, iso_bottom_left), {"toward_eye": [x, y, z], "x_axis": [x, y, z]} or {"toward_eye", "up"} (a camera's); the front when left out |
| `edit_break` | object | mm |  | no | One of its own breaks (by its index in breaks) edited in place: from and to in view mm along its direction (model mm from the component's origin), gap in paper mm; what is left out stays; an overlapping band is refused |
| `edit_local_section` | object |  |  | no | A local section changed in place, by its index among the view's: its boundary drawn again (boundary with shape, sketch_at or sketch; its depth and pick kept), only its boundary's shape, its depth value, or its depth pick (null: back to the depth value) |
| `explode` | string |  |  | no | A base view's explode view by name; "" shows the design assembled; another one shows every step done |
| `explode_step` | integer |  |  | no | One step of its explode view alone, by its number in assembly instructions (1 is the first thing put in place: the explode view's last step); 0 shows every step done |
| `flip` | boolean |  | `false` | no | A section seen the other way; an auxiliary view looking from the other side of its edge |
| `flipped` | boolean |  |  | no | A Flat Pattern view's Flip: its blank seen from the other side of the body's Seen From (bend directions, notes and bend tables follow), or false to follow the body's Seen From again |
| `frame` | one of `component`, `assembly` |  |  | no | What a base view is oriented in: component (the shown occurrence's own origin and axes, so it keeps its orientation when the occurrence moves or turns; only for an occurrence subject or a flat_pattern with its occurrence) or assembly (the drawing's component's); the default is component for those and assembly otherwise. Its direction's axes are this frame's |
| `hatch` | boolean |  |  | no | A section's cut faces hatched |
| `hidden` | boolean |  |  | no | Hidden on the sheet (kept with its annotations and links, not drawn, exported or printed), or shown again |
| `hidden_placements` | array of object |  |  | no | The bodies and components this view alone hides, all of them (an empty list shows them all again); each must be in the view |
| `hide_placements` | array of object |  |  | no | Bodies and components hidden in the view, or in the views in_views says; they stay in its Bill of Materials |
| `in_views` | one of `this`, `all`, `others` |  | `this` | no | The views hide_placements and show_placements change: this view alone, every view of the drawing that draws what is named (on all its sheets), or all of them but this one; one undo step |
| `inherit_breaks` | boolean |  |  | no | Inherit Break of a projected view in line with its parent: on, its own breaks across the shared axis give way to the parent's; off, the parent's bands it took stay as its own |
| `label` | string |  |  | no | Its label; "" for the default |
| `label_move` | array of number | mm |  | no | Its label moved by this on the sheet (a drag): [x, y] in sheet mm |
| `label_offset` | array of number | mm |  | no | Where its label goes from under the middle of its box, sheet mm; [0, 0] puts it back: [x, y] in sheet mm |
| `letter` | string |  |  | no | A section's, a detail's or an auxiliary view's letter |
| `letter_move` | object | mm |  | no | A section's letter on its parent's cutting line moved on the sheet by `by` (mm): end 0 the one at the line's start, 1 at its end; the other letter stays; a detail's one letter beside its circle and an auxiliary view's behind its viewing arrow are end 0 |
| `letter_reset` | one of `0`, `1` |  |  | no | A section's letter put back behind its arrow: 0 the one at the line's start, 1 at its end; a detail's letter 0, back beside its circle |
| `line` | array of array of number |  |  | no | A section's cutting line drawn again on its parent: two sheet points [[x, y], [x, y]]; the section is then straight and keeps looking the way it looked |
| `local_section_depth` | object | mm |  | no | A local section's new depth (model mm), by its index among the view's; a depth pick it had is dropped |
| `local_sections` | array of object |  |  | no | A base, projected or auxiliary view's local sections, all of them (an empty list removes them) |
| `model_annotations` | boolean |  |  | no | The model's annotations it sees square on |
| `move` | array of number | mm |  | no | Moved by this (a drag): [x, y] in sheet mm |
| `path` | array of array of number |  |  | no | A section's cutting line of more than one leg on its parent, in place of line: its corners, sheet points [[x, y], [x, y], ...]; an offset section's are squared into legs along the line and jogs across it, an angled section's are its start, its bends (one or more, a degree at least at each) and its end |
| `place` | array of number | mm |  | no | Its anchor's new place: [x, y] in sheet mm |
| `placement` | one of `removed`, `revolved` |  |  | no | A cross-section removed (a view of its own beside its parent) or revolved onto its line on the parent (one with its line on a parent; makes it a cross-section when section_type is left out) |
| `radius` | number | mm |  | no | A detail's circle: its radius on the sheet, mm |
| `remove_local_section` | integer |  |  | no | A local section taken out, by its index among the view's |
| `retrieved_dimensions` | boolean |  |  | no | The sketch dimensions it sees square on |
| `rotation` | number | ° |  | no | How far it is turned on the sheet, degrees counter-clockwise; a model space view by quarter turns only, its 2D drafting and frame with it |
| `scale` | string or number |  |  | no | "1:2", "2:1", an architectural scale ("3/4\" = 1'", "5/8\" = 1'", "1 1/2\" = 1'-0\""; its label and the title block then write it so) or a positive number; "parent" for its parent's; "sheet" for the sheet's, the first base view's, which it then follows (not for that view itself; a linked design's view takes neither it nor "fit"); "fit" for one that fits the sheet (a base view's) |
| `section_type` | one of `view`, `cross_section` |  |  | no | A section view or a cross-section (only what lies in the plane); a section view is removed |
| `show_placements` | array of object |  |  | no | Hidden bodies and components shown again, a component with what is hidden within it |
| `show_zone` | boolean |  |  | no | Show Zone in Label, of a section or a detail view (others are refused): its label also names the sheet and the zone of its line's middle or its circle's center on its parent view, DETAIL A (4:1) (SHEET 1 A2), while the frame of its parent's sheet has zones |
| `side` | one of `right`, `left`, `above`, `below`, `above_right`, `above_left`, `below_right`, `below_left` |  |  | no | A projected view's side of its parent |
| `style` | object |  |  | no | How the view is drawn |
| `subject` | object | mm |  | no | What a base view shows: {"type": "design"} (the bodies shown now), {"type": "occurrence", "occurrence": "O1/O4"} or {"type": "bodies", "bodies": [{"body": "F2.b0", "occurrence": "O1"}]} or a sheet-metal body's Flat Pattern {"type": "flat_pattern", "body": "F3.b0", "occurrence": "O1", "bend_notes": false, "flipped": true} (its developed blank seen square on with its bend lines; occurrence, bend_notes and flipped optional; flipped shows the other side of the body's Seen From) or a model space viewport {"type": "model_space", "window": {"min": [0, 0], "max": [4000, 3000]}, "scale": 0.02, "frozen_layers": ["1A"]} (a window of the drawing's 2D model space, model mm, drawn at scale without the layers of those handles; give the view no scale of its own; "hide_frame": true hides its frame, Show Frame off) or the bodies a display state shows {"type": "display_state", "name": "Review"} (worked out each time the view is drawn, without applying the state; it follows the state's renames) |
| `thread_symbols` | boolean |  |  | no | Thread Symbols: its threads drawn by the drawing convention (on) or as their edges show them (off); the view's own, kept through style and orientation changes |
| `warn_out_of_date` | boolean |  |  | no | Warn When View Is Out of Date, of a base view placed with the whole component (others are refused): false keeps it off the sheet's marks and warnings; the drawing query still reports it |

## Example

```json
{
  "cmd": "edit_drawing_view",
  "drawing": "D1",
  "hide_placements": [
    {
      "occurrence": "O2"
    }
  ],
  "in_views": "others",
  "view": 2
}
```

```json
{
  "cmd": "edit_drawing_view",
  "drawing": "D1",
  "scale": "1:1",
  "style": {
    "hidden_lines": true
  },
  "view": 2
}
```

```json
{
  "cmd": "edit_drawing_view",
  "drawing": "D1",
  "move": [
    10,
    0
  ],
  "view": 1
}
```

## Result

`drawing`; undo step `Move view 3 of Drawing1` (a move alone) or `Edit view 3 of Drawing1` (other steps are named where their fields are described)

## Refusals and errors

- On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused.

## In the reference

On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

## Also described in

- [Exploded views › Exploded views in drawings and export](../topics/exploded-views.md#exploded-views-in-drawings-and-export)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawing settings › Labels and letters of views](../topics/drawing-settings.md#labels-and-letters-of-views)
- [Views](../topics/views.md)
- [Views › Base views](../topics/views.md#base-views)
- [Views › Orient In: a base view's frame](../topics/views.md#orient-in-a-base-views-frame)
- [Views › Auxiliary views](../topics/views.md#auxiliary-views)
- [Views › Linked drawing views](../topics/views.md#linked-drawing-views)
- [Views › Breaks](../topics/views.md#breaks)
- [Views › Views turned on the sheet](../topics/views.md#views-turned-on-the-sheet)
- [Views › Out-of-date views](../topics/views.md#out-of-date-views)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [Flat Pattern views](../topics/flat-pattern-views.md)
- [Flat Pattern views › Flip: the other side of the blank](../topics/flat-pattern-views.md#flip-the-other-side-of-the-blank)
- [Flat Pattern views › What a view keeps follows its blank](../topics/flat-pattern-views.md#what-a-view-keeps-follows-its-blank)
- [Section views › The cutting line](../topics/section-views.md#the-cutting-line)
- [Section views › A section limited to its line](../topics/section-views.md#a-section-limited-to-its-line)
- [Section views › Cross-sections](../topics/section-views.md#cross-sections)
- [Section hatching per body](../topics/section-hatching-per-body.md)
- [Local sections › Adding and editing local sections](../topics/local-sections.md#adding-and-editing-local-sections)
