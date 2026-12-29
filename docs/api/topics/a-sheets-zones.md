# A sheet's zones

A template's `zones` (true; left out while false, so a template or a design without it reads and writes as ever) marks the sheet's frame with zones: fields named by a letter along the upright edges and a number along the level ones, so that `A2` names a place on the sheet. `edit_drawing_title_block` takes `zones` (as it is when left out), `save_drawing_template` keeps it, and no built-in or imported template has it.

The sheet's size decides the fields:

| Size | Fields | Names |
|---|---|---|
| A4 to A0, and a size of its own (ISO 5457) | 50 mm long from the sheet's middle lines, an even number each way, the fields in the corners taking what is left: A0 24 x 16, A1 16 x 12, A2 12 x 8, A3 8 x 6, A4 6 x 4 | letters from the top down, numbers from the left |
| `ANSI_A` to `ANSI_E` (ASME Y14.1) | equal fields of the sheet: A 2 x 2, B 4 x 2, C 4 x 4, D 8 x 4, E 8 x 8 | letters from the bottom up, numbers from the right, so that the title block is in A1 |

The letters I and O are left out, and AA, AB, … follow Z. A sheet in portrait has the same fields the other way round. A field ends at the frame; one that lies wholly in a wide margin is none. A place where two fields meet is in the one below or on the right.

The Fiducial column of an [inspection table](../topics/inspection-balloons-fiducials-and-inspection-tables.md) names these fields too, also on a sheet without `zones`: there they are counted over the whole sheet, whatever its margins.

A sheet draws them as the group `zones`, after `frame`: thin ticks from the frame outward 5 mm long where two fields meet, and each field's letter or number 3.5 mm high in its middle, along all four edges (A4: the top and the right only, as ISO 5457 has it). In a margin narrower than 5 mm they are as much smaller; margins under 2 mm are refused with `zones`. Exports (PDF, SVG, DXF, DWG) and prints have them as drawn. They change neither the views' area nor anything else on the sheet. The zones stand along the frame: with `show_frame` false there are none, and `edit_drawing_title_block` then keeps none.

**The zone in a label.** `edit_drawing_view` takes `show_zone` (bool, off for a new view) of a section or a detail view; another view is refused. Its label then ends with the sheet's number and the zone its mark is in on its parent view, a detail by its circle's center, a section by the middle of its line as drawn: `DETAIL A (4:1) (SHEET 1 A2)`. A label of its own (`label`) gets it too. It is worked out whenever the sheet is drawn, so it follows the parent, the circle and the line; a mark outside the frame is in the nearest zone. The label stays as it is without zones on the sheet and while the parent is hidden, as is a linked drawing view's. The `drawing` query lists each view's `show_zone` and, on the sheet drawn, its `zone` (`"A2"`, null when its label names none); its `label` is without the zone.

A view on another sheet than its parent ([Views moved to another sheet](../topics/views-moved-to-another-sheet.md)) names the parent's sheet and the zone there, by that sheet's fields, whether its own sheet has zones or not: `DETAIL A (4:1) (SHEET 1 A2)`, in an ASME drawing `DETAIL A (4:1) SEE SHEET 1 A2`. It follows a change of the parent's sheet (its size, its template, its zones) too. Without zones there, or while the parent is hidden, the label names the sheet alone.

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "zones": true,
 "title_block": {"width": 180, "height": 36}}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 3, "show_zone": true}
```

The application: app/command-notes/drawing-zones.md.
