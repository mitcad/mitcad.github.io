# `add_drawing_view`

Adds a view to a sheet: a base view of the model, or a projected, section, detail or auxiliary view of another view; points in sheet mm. Not on a cut sheet.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `type` | one of `base`, `projected`, `section`, `detail`, `auxiliary` |  |  | yes | The view's type (auxiliary: looking along the parent's plane square to a straight edge picked on it, so that a face seen edge on along that edge shows its true shape) |
| `at` | array of number | mm |  | no | Where the view's middle goes (a detail's center); beside its parent or in the sheet's middle when left out: [x, y] in sheet mm |
| `bounded` | boolean |  |  | no | A section limited to its line: only that stretch is cut and hatched, and its mark runs along it (a half section: from an outside edge to the symmetry axis); the whole plane, marked across the whole parent, when false; the drawing's sections_along_line when left out |
| `camera` | object |  |  | no | A base view seen as the 3D view's camera sees it: toward the eye and up in the design's coordinates, turned into the view's frame (instead of direction) |
| `center` | array of number | mm |  | no | A detail's circle on its parent: its center: [x, y] in sheet mm |
| `center_marks` | boolean |  |  | no | Center marks and center lines worked out from the model (on when left out) |
| `cut` | one of `offset`, `angled` |  |  | no | What path makes (offset when left out) |
| `depth` | number | mm |  | no | A section view's depth, model mm: only what lies within it behind the cut is shown, the cut faces staying; everything behind the cut when left out. Not for a cross-section |
| `direction` | string or object |  |  | no | A base view's direction: a standard view (front, back, top, bottom, left, right, iso, iso_top_left, iso_bottom_right, iso_bottom_left), {"toward_eye": [x, y, z], "x_axis": [x, y, z]} or {"toward_eye", "up"} (a camera's); the front when left out |
| `edge` |  |  |  | no | An auxiliary view's straight edge on its parent: a model edge as drawing_pick answers it ({"body", "edge", ...}), or a sheet point [x, y] where the parent's straight edge nearest it is found; an edge seen as a point or a curved one is refused |
| `explode` | string |  |  | no | A base view's explode view by name: its subject at the explode's places with thin phantom trail lines; assembled when left out |
| `explode_step` | integer |  |  | no | One step of it alone, by its number in assembly instructions (1 is the first thing put in place: the explode view's last step): what is in place before it light, what it adds in its color with trail lines ending in an arrowhead, what comes later left out; every step done when left out |
| `flip` | boolean |  | `false` | no | A section seen the other way; an auxiliary view looking from the other side of its edge than at says |
| `frame` | one of `component`, `assembly` |  |  | no | What a base view is oriented in: component (the shown occurrence's own origin and axes, so it keeps its orientation when the occurrence moves or turns; only for an occurrence subject or a flat_pattern with its occurrence) or assembly (the drawing's component's); the default is component for those and assembly otherwise. Its direction's axes are this frame's |
| `hatch` | boolean |  |  | no | A section's cut faces hatched (on when left out) |
| `inherit_breaks` | boolean |  |  | no | Inherit Break: a projected view beside, above or below its parent takes the parent's breaks across the axis both share (on when left out for such a view; true for another view is refused) |
| `label` | string |  |  | no | Its label; when left out the default, with its scale where that is not the sheet's (SCALE 1:2, SECTION A-A (1:2)) |
| `letter` | string |  |  | no | A section's, a detail's or an auxiliary view's letter; the next free one when left out |
| `line` | array of array of number |  |  | no | A section's line on its parent: two sheet points [[x, y], [x, y]] |
| `model_annotations` | boolean |  |  | no | The model's annotations it sees square on (off when left out) |
| `on_grid` | boolean |  |  | no | Its place snapped to the drawing's grid while the drawing's Snap to Grid is on (an aligned view's along its parent only); as worked out when left out |
| `parent` | integer |  |  | no | The view it comes from (projected, section, detail and auxiliary views) |
| `path` | array of array of number |  |  | no | A section's cutting line of more than one leg on its parent, in place of line: its corners, sheet points [[x, y], [x, y], ...]; an offset section's are squared into legs along the line and jogs across it, an angled section's are its start, its bends (one or more, a degree at least at each) and its end |
| `placement` | one of `removed`, `revolved` |  |  | no | A cross-section drawn as a view of its own (removed; when left out) or turned a quarter onto its line on the parent and drawn there at the parent's scale, without label or section line (revolved; makes it a cross-section when section_type is left out) |
| `radius` | number | mm |  | no | A detail's circle on its parent: its radius on the sheet, mm |
| `retrieved_dimensions` | boolean |  |  | no | The sketch dimensions it sees square on (off when left out) |
| `scale` | string or number |  |  | no | "1:2", "2:1", an architectural scale ("3/4\" = 1'", "5/8\" = 1'", "1 1/2\" = 1'-0\""; its label and the title block then write it so) or a positive number; "parent" for its parent's; "sheet" for the sheet's, the first base view's, which it then follows (not for that view itself; a linked design's view takes neither it nor "fit"); "fit" for one that fits the sheet (a base view's) |
| `section_type` | one of `view`, `cross_section` |  |  | no | A section view (what lies in the plane and behind it; when left out) or a cross-section (only what lies in the plane: the cut faces, hatched, and their outlines) |
| `sheet` | integer |  |  | no | The sheet, from 0 (default 0) |
| `side` | one of `right`, `left`, `above`, `below`, `above_right`, `above_left`, `below_right`, `below_left` |  |  | no | A projected view's side of its parent; from at when left out |
| `style` | object |  |  | no | How the view is drawn |
| `subject` | object | mm |  | no | What a base view shows: {"type": "design"} (the bodies shown now), {"type": "occurrence", "occurrence": "O1/O4"} or {"type": "bodies", "bodies": [{"body": "F2.b0", "occurrence": "O1"}]} or a sheet-metal body's Flat Pattern {"type": "flat_pattern", "body": "F3.b0", "occurrence": "O1", "bend_notes": false, "flipped": true} (its developed blank seen square on with its bend lines; occurrence, bend_notes and flipped optional; flipped shows the other side of the body's Seen From) or a model space viewport {"type": "model_space", "window": {"min": [0, 0], "max": [4000, 3000]}, "scale": 0.02, "frozen_layers": ["1A"]} (a window of the drawing's 2D model space, model mm, drawn at scale without the layers of those handles; give the view no scale of its own; "hide_frame": true hides its frame, Show Frame off) or the bodies a display state shows {"type": "display_state", "name": "Review"} (worked out each time the view is drawn, without applying the state; it follows the state's renames) |
| `thread_symbols` | boolean |  |  | no | Thread Symbols: its threads drawn by the drawing convention, or as their edges show them; off for an isometric or shaded view, on for others when left out |

## Example

```json
{
  "at": [
    120,
    150
  ],
  "cmd": "add_drawing_view",
  "direction": "front",
  "drawing": "D1",
  "scale": "1:2",
  "type": "base"
}
```

```json
{
  "cmd": "add_drawing_view",
  "drawing": "D1",
  "parent": 1,
  "side": "right",
  "type": "projected"
}
```

```json
{
  "cmd": "add_drawing_view",
  "drawing": "D1",
  "line": [
    [
      100,
      150
    ],
    [
      140,
      150
    ]
  ],
  "parent": 1,
  "type": "section"
}
```

## Result

the view's id and place.

`drawing`, `sheet`, `view` (its id); undo step `Add view 3 to Drawing1`

## Refusals and errors

- On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused.
- Refused on a cut sheet

## In the reference

On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

## Also described in

- [Exploded views › Exploded views in drawings and export](../topics/exploded-views.md#exploded-views-in-drawings-and-export)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawing settings](../topics/drawing-settings.md)
- [Views](../topics/views.md)
- [Views › Orient In: a base view's frame](../topics/views.md#orient-in-a-base-views-frame)
- [Views › Auxiliary views](../topics/views.md#auxiliary-views)
- [Views › Breaks](../topics/views.md#breaks)
- [Views › Out-of-date views](../topics/views.md#out-of-date-views)
- [Flat Pattern views](../topics/flat-pattern-views.md)
- [Flat Pattern views › Flip: the other side of the blank](../topics/flat-pattern-views.md#flip-the-other-side-of-the-blank)
- [Section views › The cutting line](../topics/section-views.md#the-cutting-line)
- [Section views › A section limited to its line](../topics/section-views.md#a-section-limited-to-its-line)
- [Section views › Cross-sections](../topics/section-views.md#cross-sections)
- [Section hatching per body](../topics/section-hatching-per-body.md)
- [How views are projected › Projected once, inside the command](../topics/how-views-are-projected.md#projected-once-inside-the-command)
- [Lines of a view › Hidden edges in isometric views](../topics/lines-of-a-view.md#hidden-edges-in-isometric-views)
- [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)
- [Snap to Grid › New views on the grid](../topics/snap-to-grid.md#new-views-on-the-grid)
- [Snap to Grid › Labels and letters moved](../topics/snap-to-grid.md#labels-and-letters-moved)
- [Previews of views being placed](../topics/previews-of-views-being-placed.md)
