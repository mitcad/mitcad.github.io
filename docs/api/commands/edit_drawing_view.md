# `edit_drawing_view`

Changes a view; what is given changes. On a cut sheet a part is moved and turned only (place, move, rotation); a view of a linked design's drawing is moved, scaled and hidden only (place, move, scale, hidden).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "edit_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `add_break` | object |  |  | no | A break: two sheet points whose coordinates along direction bound the band taken out |
| `add_local_section` | object |  |  | no | A local section of a base or projected view (an in-place cut): what lies inside the closed boundary and less than depth behind the front of what the view shows goes, the cut faces within the boundary hatched |
| `aligned` | boolean |  |  | no | Kept in line with its parent |
| `arrow_move` | object | mm |  | no | A section's arrow moved along its end leg by `by` (sheet mm, away from the view positive), its letter following; the cut stays. End 0 the one at the line's start, 1 at its end; an arrow comes no nearer than the cut's end |
| `arrow_reset` | one of `0`, `1` |  |  | no | A section's arrow put back to its place: 0 the one at the line's start, 1 at its end |
| `bend_notes` | boolean |  |  | no | A Flat Pattern view's bend notes (direction, angle and inside radius beside each bend line) on or off |
| `bounded` | boolean |  |  | no | A section limited to its line, or of the whole plane (one with its line on a parent) |
| `breaks` | array of object |  |  | no | The breaks, all of them (an empty list removes them) |
| `camera` | object |  |  | no | A base view seen as the 3D view's camera sees it: toward the eye and up in the design's coordinates, turned into the view's frame (instead of direction) |
| `center` | array of number | mm |  | no | A detail's circle: its centre: [x, y] in sheet mm |
| `center_marks` | boolean |  |  | no | Centre marks and centre lines worked out from the model |
| `cut` | one of `offset`, `angled` |  |  | no | What path makes (the section's own kind when left out, else offset) |
| `direction` | string or object |  |  | no | A base view's direction: a standard view (front, back, top, bottom, left, right, iso, iso_top_left, iso_bottom_right, iso_bottom_left), {"toward_eye": [x, y, z], "x_axis": [x, y, z]} or {"toward_eye", "up"} (a camera's); the front when left out |
| `edit_break` | object | mm |  | no | One of its own breaks (by its index in breaks) edited in place: from and to in view mm along its direction (model mm from the component's origin), gap in paper mm; what is left out stays; an overlapping band is refused |
| `edit_local_section` | object |  |  | no | A local section changed in place, by its index among the view's: its boundary drawn again (boundary with shape, sketch_at or sketch; its depth and pick kept), only its boundary's shape, its depth value, or its depth pick (null: back to the depth value) |
| `explode` | string |  |  | no | A base view's explode view by name; "" shows the design assembled |
| `flip` | boolean |  | `false` | no | A section seen the other way |
| `flipped` | boolean |  |  | no | A Flat Pattern view's Flip: its blank seen from the other side of the body's Seen From (bend directions, notes and bend tables follow), or false to follow the body's Seen From again |
| `frame` | one of `component`, `assembly` |  |  | no | What a base view is oriented in: component (the shown occurrence's own origin and axes, so it keeps its orientation when the occurrence moves or turns; only for an occurrence subject) or assembly (the drawing's component's); the default is component for an occurrence subject and assembly otherwise. Its direction's axes are this frame's |
| `hatch` | boolean |  |  | no | A section's cut faces hatched |
| `hidden` | boolean |  |  | no | Hidden on the sheet (kept with its annotations and links, not drawn, exported or printed), or shown again |
| `inherit_breaks` | boolean |  |  | no | Inherit Break of a projected view in line with its parent: on, its own breaks across the shared axis give way to the parent's; off, the parent's bands it took stay as its own |
| `label` | string |  |  | no | Its label; "" for the default |
| `label_move` | array of number | mm |  | no | Its label moved by this on the sheet (a drag): [x, y] in sheet mm |
| `label_offset` | array of number | mm |  | no | Where its label goes from under the middle of its box, sheet mm; [0, 0] puts it back: [x, y] in sheet mm |
| `letter` | string |  |  | no | A section's or a detail's letter |
| `letter_move` | object | mm |  | no | A section's letter on its parent's cutting line moved on the sheet by `by` (mm): end 0 the one at the line's start, 1 at its end; the other letter stays; a detail's one letter beside its circle is end 0 |
| `letter_reset` | one of `0`, `1` |  |  | no | A section's letter put back behind its arrow: 0 the one at the line's start, 1 at its end; a detail's letter 0, back beside its circle |
| `line` | array of array of number |  |  | no | A section's cutting line drawn again on its parent: two sheet points [[x, y], [x, y]]; the section is then straight and keeps looking the way it looked |
| `local_section_depth` | object | mm |  | no | A local section's new depth (model mm), by its index among the view's; a depth pick it had is dropped |
| `local_sections` | array of object |  |  | no | A base or projected view's local sections, all of them (an empty list removes them) |
| `model_annotations` | boolean |  |  | no | The model's annotations it sees square on |
| `move` | array of number | mm |  | no | Moved by this (a drag): [x, y] in sheet mm |
| `path` | array of array of number |  |  | no | A section's cutting line of more than one leg on its parent, in place of line: its corners, sheet points [[x, y], [x, y], ...]; an offset section's are squared into legs along the line and jogs across it, an angled section's are three (start, bend, end) |
| `place` | array of number | mm |  | no | Its anchor's new place: [x, y] in sheet mm |
| `placement` | one of `removed`, `revolved` |  |  | no | A cross-section removed (a view of its own beside its parent) or revolved onto its line on the parent (one with its line on a parent; makes it a cross-section when section_type is left out) |
| `radius` | number | mm |  | no | A detail's circle: its radius on the sheet, mm |
| `remove_local_section` | integer |  |  | no | A local section taken out, by its index among the view's |
| `retrieved_dimensions` | boolean |  |  | no | The sketch dimensions it sees square on |
| `rotation` | number | ° |  | no | How far it is turned on the sheet, degrees counter-clockwise |
| `scale` | string or number |  |  | no | "1:2", "2:1", an architectural scale ("3/4\" = 1'", "5/8\" = 1'", "1 1/2\" = 1'-0\""; its label and the title block then write it so) or a positive number; "parent" for its parent's; "fit" for one that fits the sheet (a base view's) |
| `section_type` | one of `view`, `cross_section` |  |  | no | A section view or a cross-section (only what lies in the plane); a section view is removed |
| `side` | one of `right`, `left`, `above`, `below`, `above_right`, `above_left`, `below_right`, `below_left` |  |  | no | A projected view's side of its parent |
| `style` | object |  |  | no | How the view is drawn |
| `subject` | object |  |  | no | What a base view shows: {"type": "design"} (the bodies shown now), {"type": "occurrence", "occurrence": "O1/O4"} or {"type": "bodies", "bodies": [{"body": "F2.b0", "occurrence": "O1"}]} or a sheet-metal body's Flat Pattern {"type": "flat_pattern", "body": "F3.b0", "occurrence": "O1", "bend_notes": false, "flipped": true} (its developed blank seen square on with its bend lines; occurrence, bend_notes and flipped optional; flipped shows the other side of the body's Seen From) |
| `thread_symbols` | boolean |  |  | no | Thread Symbols: its threads drawn by the drawing convention (on) or as their edges show them (off); the view's own, kept through style and orientation changes |
| `warn_out_of_date` | boolean |  |  | no | Warn When View Is Out of Date, of a base view placed with the whole component (others are refused): false keeps it off the sheet's marks and warnings; the drawing query still reports it |

## Example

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

```json
{
  "cmd": "edit_drawing_view",
  "drawing": "D1",
  "frame": "assembly",
  "view": 1
}
```

## Result

undo step `Move view 3 of Drawing1` (a move alone) or `Edit view 3 of Drawing1`

## Refusals and errors

- `edit_drawing_view` with `"subject": {"type": "design"}` records what the 3D view shows then (the application's Update from Model; undo step `Update view 1 of Drawing1` when nothing else changes); with nothing of the component shown it is refused (`nothing of the design is shown in the 3D view: …`) and the view keeps its subject.

## In the reference

**Projected once, inside the command**. A view added or edited is projected at the scale it keeps inside its command: `add_drawing_view`, `edit_drawing_view` (all but a move or a label's move) and `edit_drawing_sheet` (when its projection method turns views) work their sheet out before they keep it, so the `drawing` query after them takes every view from the cache, and the work is the command's job in the application (its progress after 400 ms, its Cancel). A base view's scale that fits the sheet (`"fit"`, left out, or `"parent"` on a base view) comes from the boxes of its bodies seen along it, not from a projection: the view is projected once, at that scale (only a kernel without bodies' boxes projects it first to measure it). For tests the job's delay (the application's `MITCAD_TEST_RECOMPUTE_DELAY_MS=add_drawing_view=3000`) holds each projection that long, ending early on a cancel.

**A drawing keeps what was put into it**. Visibility in the 3D view decides nothing a view draws: a view placed with the whole component (`design`, the default) records the bodies shown at that moment, each with its occurrence (none for the component's own bodies), so that hiding or showing in the 3D view later does not change it and a component added later does not appear in it; more comes in only by editing the view (`edit_drawing_view` with `subject`: the application's Shows list). `edit_drawing_view` with `"subject": {"type": "design"}` records what the 3D view shows then (the application's Update from Model; undo step `Update view 1 of Drawing1` when nothing else changes); with nothing of the component shown it is refused (`nothing of the design is shown in the 3D view: …`) and the view keeps its subject. Its projected, section and detail views follow, as they show their parent's subject. A recorded body or occurrence that is deleted from the design leaves the view drawing the rest with a warning naming it (`warnings` of the view, `the occurrence O3 is gone`, `the body F9.b0 is gone`, and the sheet's `view 1: …`); only a view with nothing of its subject left is not drawn (`error`). The title block's material and mass are those of the bodies the drawing's views show (its component's shown bodies while it has no view). File › Export Drawing's layout records its bodies where the 3D view shows them (wherever the design places them when nowhere).

`edit_drawing_view` takes `place` (the anchor's new place) or `move` (`[dx, dy]`, a drag), `scale` (`"parent"`: the parent's again; a base view, which has no parent, takes the one that fits the sheet, as `"fit"` does), `style`, `label` (`""`: the default), a base view's `direction` and `subject`, a projected view's `side`, a section's `letter`, `hatch` and `flip`, a detail's `center` and `radius` (on the sheet) and `letter`, `breaks` (all of them, `[]` none) or `add_break`, and `aligned`. A view that moves takes the views that come from it along. A projected or section view is kept in line with its parent (`aligned`, true): one beside its parent keeps its parent's y, one above or below its x (a section the axis its view shares with the parent's; a view of a detail lines up with the detail's centre); `"aligned": false` lets it go. A break: `{"direction": "horizontal" | "vertical", "from": [x, y], "to": [x, y], "gap": 6}`, two sheet points whose coordinates along the view's x (horizontal) or y (vertical) bound the band taken out; the two sides close up to `gap` millimetres of paper with a break line at each. A break is its own view's: the views in line with it keep their length.

## Also described in

- [Thread Symbols: each drawing view's own](../topics/thread-symbols-each-drawing-views-own.md)
- [Snap to Grid: labels, letters, Line, Arc, Break and Detail View](../topics/snap-to-grid-labels-letters-line-arc-break-and-detail-view.md)
- [A Flat Pattern view turned to its other side](../topics/a-flat-pattern-view-turned-to-its-other-side.md)
- [Breaks in line with the parent](../topics/breaks-in-line-with-the-parent.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Section hatching per body](../topics/section-hatching-per-body.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Local sections of drawing views](../topics/local-sections-of-drawing-views.md)
- [Out-of-date views](../topics/out-of-date-views.md)
- [Drawing views oriented in their component, and linked drawing views › Orient In: a base view's frame](../topics/drawing-views-oriented-in-their-component-and-linked-drawing-views.md#orient-in-a-base-views-frame)
- [Drawing views oriented in their component, and linked drawing views › Linked drawing views](../topics/drawing-views-oriented-in-their-component-and-linked-drawing-views.md#linked-drawing-views)
- [A local section's depth picked on a view across it](../topics/a-local-sections-depth-picked-on-a-view-across-it.md)
- [Offset and angled sections, section lines drawn again, arrows moved](../topics/offset-and-angled-sections-section-lines-drawn-again-arrows-moved.md)
- [Cross-sections beside section views](../topics/cross-sections-beside-section-views.md)
- [Cross-sections along offset and angled lines, revolved ones narrow](../topics/cross-sections-along-offset-and-angled-lines-revolved-ones-narrow.md)
- [Hidden edges in isometric views](../topics/hidden-edges-in-isometric-views.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [Shaded drawing views without their edges](../topics/shaded-drawing-views-without-their-edges.md)
- [A Flat Pattern view's Flip](../topics/a-flat-pattern-views-flip.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
