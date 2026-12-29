# Section hatching per body

By ISO 128-50, bodies whose cut faces touch are hatched in different directions or spacings, and one body keeps its hatching in every view of the sheet; by ISO 128-44, balls, rollers, pins, keys, shafts and fasteners cut along their axis are drawn whole in their outline.

**What a sheet draws by itself.** Each cut face of a section (and of its details and broken views, also a section limited to its line, and a local section's) knows its body. Every body cut in a hatched view of the sheet gets one pattern for all the sheet's views: in the order the sheet shows the bodies, the first of 45° at 2.5 mm, 135° at 2.5 mm, 45° at 4 mm, 135° at 4 mm, 45° at 1.5 mm, 135° at 1.5 mm (paper mm between the lines) that no body whose cut faces come within 0.5 mm of its own on the sheet has. A body that touches none keeps the plain 45° at 2.5 mm. A view's **Hatching** switch (`hatch` of `add_drawing_view` and `edit_drawing_view`, on unless given) turns all of its hatching off; a view without hatching does not count for which bodies touch. `export_drawing` without a stored drawing hatches its section the same way.

**Not sectioned.** Bodies whose library component says `not_sectioned` (docs/libraries.md, "Not sectioned in drawings"; kept on the part's library record) are drawn whole in every section: the kernel does not cut them, they have no cut faces and no hatching, and their edges hide and are hidden as any other body's. One that lies wholly on the side a section takes away is not drawn in it, as a cut body would not be (a ball set not sectioned in one section of a sheet, lying in front of the other section's plane, is not drawn in that one). A shaded section shades them whole, and their edges are picked and dimensioned at their full length, in front of the plane too; one that is not drawn is neither shaded nor picked (`the body lies in front of the section's plane`). What stands on one is drawn where the body is, in front of the plane too: its cosmetic weld beads, weld symbols placed from the model's welds and BUILD's joints, and the model's annotations. A section's depth ends them as it ends the others.

**The sheet's choices.** A sheet keeps `hatches` (in the file and in the `drawing` query's sheet, when it has any): each names a `body` (where `occurrence` places it) or an `occurrence` alone (every body it places, also in its subassemblies), with any of `angle` (45 or 135), `spacing` (paper mm, 0.5 to 20) and `sectioned` (false: drawn whole; true: cut, also where its library says not). A body's own choice wins over its occurrence's, a deeper occurrence's over the one it lies in, field by field; what no choice sets stays the sheet's own. A body with a fixed pattern keeps it; the others keep clear of it.

| Command | Fields | Result |
|---|---|---|
| `edit_drawing_hatch` | `drawing`, `view` (a view of the sheet; it must show what is named); what: `body` and `occurrence`, or `occurrence` alone, or `at` (a sheet point on the view: the body whose cut face holds it, else whose edge is nearest) with `of` (`body` (default) or `component`: the occurrence that places the picked body); `angle`, `spacing`, `sectioned`, one or more: each given replaces the choice's, `null` gives it back to the sheet; or `reset: true` | `drawing`, `sheet`, `hatch` (the choice as kept; null after a reset or when nothing is left chosen); undo step `Edit hatching on Sheet1 of Drawing1` or `Reset hatching on Sheet1 of Drawing1` |

| Query | Fields | Result |
|---|---|---|
| `drawing_hatch` | `drawing`, `view`, `at` (a sheet point on the view) | `body` and `occurrence` found at the point as `edit_drawing_hatch` finds them, `body_choice` and `component_choice` (the sheet's choices for the body and for its occurrence, or null), `library_not_sectioned`, `sectioned` (whether the sheet's sections cut it) |

```json
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F6.b0", "sectioned": false}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0], "angle": 135, "spacing": 4}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F4.b0", "angle": null}
{"query": "drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0]}
```

Refused in words: a spacing out of range (`the hatch spacing is 0.5 to 20 mm on the sheet`), another angle (`a hatch's angle is 45 or 135 degrees, not 60`), `of: component` on a body in no component, what the view does not show, a point on no body, a cut sheet.

The editor's **Edit Hatching…** (a section's or a detail's context menu, on a cut face or an edge) sets the same choices.
