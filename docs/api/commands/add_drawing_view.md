# `add_drawing_view`

Adds a view to a sheet: a base view of the model, or a projected, section or detail view of another view; points in sheet mm. Not on a cut sheet.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `type` | one of `base`, `projected`, `section`, `detail` |  |  | yes | The view's type |
| `at` | array of number | mm |  | no | Where the view's middle goes (a detail's centre); beside its parent or in the sheet's middle when left out: [x, y] in sheet mm |
| `bounded` | boolean |  |  | no | A section limited to its line: only that stretch is cut and hatched, and its mark runs along it (a half section: from an outside edge to the symmetry axis); the whole plane, marked across the whole parent, when false; the drawing's sections_along_line when left out |
| `camera` | object |  |  | no | A base view seen as the 3D view's camera sees it: toward the eye and up in the design's coordinates, turned into the view's frame (instead of direction) |
| `center` | array of number | mm |  | no | A detail's circle on its parent: its centre: [x, y] in sheet mm |
| `center_marks` | boolean |  |  | no | Centre marks and centre lines worked out from the model (on when left out) |
| `cut` | one of `offset`, `angled` |  |  | no | What path makes (offset when left out) |
| `direction` | string or object |  |  | no | A base view's direction: a standard view (front, back, top, bottom, left, right, iso, iso_top_left, iso_bottom_right, iso_bottom_left), {"toward_eye": [x, y, z], "x_axis": [x, y, z]} or {"toward_eye", "up"} (a camera's); the front when left out |
| `explode` | string |  |  | no | A base view's explode view by name: its subject at the explode's places with thin phantom trail lines; assembled when left out |
| `flip` | boolean |  | `false` | no | A section seen the other way |
| `frame` | one of `component`, `assembly` |  |  | no | What a base view is oriented in: component (the shown occurrence's own origin and axes, so it keeps its orientation when the occurrence moves or turns; only for an occurrence subject) or assembly (the drawing's component's); the default is component for an occurrence subject and assembly otherwise. Its direction's axes are this frame's |
| `hatch` | boolean |  |  | no | A section's cut faces hatched (on when left out) |
| `inherit_breaks` | boolean |  |  | no | Inherit Break: a projected view beside, above or below its parent takes the parent's breaks across the axis both share (on when left out for such a view; true for another view is refused) |
| `label` | string |  |  | no | Its label; the default when left out |
| `letter` | string |  |  | no | A section's or a detail's letter; the next free one when left out |
| `line` | array of array of number |  |  | no | A section's line on its parent: two sheet points [[x, y], [x, y]] |
| `model_annotations` | boolean |  |  | no | The model's annotations it sees square on (off when left out) |
| `on_grid` | boolean |  |  | no | Its place snapped to the drawing's grid while the drawing's Snap to Grid is on (an aligned view's along its parent only); as worked out when left out |
| `parent` | integer |  |  | no | The view it comes from (projected, section and detail views) |
| `path` | array of array of number |  |  | no | A section's cutting line of more than one leg on its parent, in place of line: its corners, sheet points [[x, y], [x, y], ...]; an offset section's are squared into legs along the line and jogs across it, an angled section's are three (start, bend, end) |
| `placement` | one of `removed`, `revolved` |  |  | no | A cross-section drawn as a view of its own (removed; when left out) or turned a quarter onto its line on the parent and drawn there at the parent's scale, without label or section line (revolved; makes it a cross-section when section_type is left out) |
| `radius` | number | mm |  | no | A detail's circle on its parent: its radius on the sheet, mm |
| `retrieved_dimensions` | boolean |  |  | no | The sketch dimensions it sees square on (off when left out) |
| `scale` | string or number |  |  | no | "1:2", "2:1", an architectural scale ("3/4\" = 1'", "5/8\" = 1'", "1 1/2\" = 1'-0\""; its label and the title block then write it so) or a positive number; "parent" for its parent's; "fit" for one that fits the sheet (a base view's) |
| `section_type` | one of `view`, `cross_section` |  |  | no | A section view (what lies in the plane and behind it; when left out) or a cross-section (only what lies in the plane: the cut faces, hatched, and their outlines) |
| `sheet` | integer |  |  | no | The sheet, from 0 (default 0) |
| `side` | one of `right`, `left`, `above`, `below`, `above_right`, `above_left`, `below_right`, `below_left` |  |  | no | A projected view's side of its parent; from at when left out |
| `style` | object |  |  | no | How the view is drawn |
| `subject` | object |  |  | no | What a base view shows: {"type": "design"} (the bodies shown now), {"type": "occurrence", "occurrence": "O1/O4"} or {"type": "bodies", "bodies": [{"body": "F2.b0", "occurrence": "O1"}]} or a sheet-metal body's Flat Pattern {"type": "flat_pattern", "body": "F3.b0", "occurrence": "O1", "bend_notes": false, "flipped": true} (its developed blank seen square on with its bend lines; occurrence, bend_notes and flipped optional; flipped shows the other side of the body's Seen From) |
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

`view`; undo step `Add view 3 to Drawing1`

## In the reference

**Projected once, inside the command**. A view added or edited is projected at the scale it keeps inside its command: `add_drawing_view`, `edit_drawing_view` (all but a move or a label's move) and `edit_drawing_sheet` (when its projection method turns views) work their sheet out before they keep it, so the `drawing` query after them takes every view from the cache, and the work is the command's job in the application (its progress after 400 ms, its Cancel). A base view's scale that fits the sheet (`"fit"`, left out, or `"parent"` on a base view) comes from the boxes of its bodies seen along it, not from a projection: the view is projected once, at that scale (only a kernel without bodies' boxes projects it first to measure it). For tests the job's delay (the application's `MITCAD_TEST_RECOMPUTE_DELAY_MS=add_drawing_view=3000`) holds each projection that long, ending early on a cancel.

## Also described in

- [Thread Symbols: each drawing view's own](../topics/thread-symbols-each-drawing-views-own.md)
- [Breaks in line with the parent](../topics/breaks-in-line-with-the-parent.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Out-of-date views](../topics/out-of-date-views.md)
- [Drawing views oriented in their component, and linked drawing views › Orient In: a base view's frame](../topics/drawing-views-oriented-in-their-component-and-linked-drawing-views.md#orient-in-a-base-views-frame)
- [Offset and angled sections, section lines drawn again, arrows moved](../topics/offset-and-angled-sections-section-lines-drawn-again-arrows-moved.md)
- [Cross-sections beside section views](../topics/cross-sections-beside-section-views.md)
- [Cross-sections along offset and angled lines, revolved ones narrow](../topics/cross-sections-along-offset-and-angled-lines-revolved-ones-narrow.md)
- [Hidden edges in isometric views](../topics/hidden-edges-in-isometric-views.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [A Flat Pattern view's Flip](../topics/a-flat-pattern-views-flip.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Cut sheets](../topics/cut-sheets.md)
- [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)
- [Exploded views](../topics/exploded-views.md)
- [Flat Pattern views](../topics/flat-pattern-views.md)
- [A section limited to its line](../topics/a-section-limited-to-its-line.md)
