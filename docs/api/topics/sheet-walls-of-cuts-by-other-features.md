# Sheet Walls of cuts by other features

An `extrude`, a `revolve` or a `combine` with the operation `cut`, and a `hole` (which always cuts), take `sheet_walls`, the walls they leave in a folded sheet's material.

```json
{"type": "hole", "placement": {"type": "plane", "plane": "xy", "points": [[250, 2, 0]]},
 "flip": true, "diameter": 12, "extent": {"type": "through_all"},
 "participants": ["F3.b0"], "sheet_walls": "square"}
{"type": "revolve", "profiles": [...], "axis": "z", "extent": {"type": "full"},
 "operation": "cut", "participants": ["F9.b0"], "sheet_walls": "square"}
```

- The choice matters where the cut is not square to the sheet: a hole or a revolution across a bend or through an inclined face. A simple hole normal to one flat face is cut from that face's material domain as a `sheet_cut` is, whatever `sheet_walls` names ([hole](../topics/feature-definitions.md#hole)).
- `square`: the walls are rebuilt square to the local faces; the body is the rebuilt sheet and keeps its Flat Pattern. A cut that does not go through the material is refused in words.
- `cutter`: the hole's or the revolution's own walls. Where they are not square, the body stops being sheet metal, with the warning `the cut keeps the cutter's walls, …`, which the preview and the Flat Pattern show.
- A Revolve with another operation and `sheet_walls` is refused (`only a cut chooses the walls it leaves in sheet metal`).

**In a bend** (every cut that chooses its walls: Extrude, Combine, Hole, Revolve): `square` removes what the cutter took on either surface of the bend, as on a flat face: where one surface's loss holds the other's, that loss alone, else both. Both footprints are taken in the bend's developed coordinates (the angle times the neutral radius), so the rebuilt wall is radial through the thickness and no sliver of the bend's inner surface stays inside the cutter. Where the losses cannot be cut, the cut's warning gives the reason in the preview (`its walls cannot be made square to the sheet, so the body is no longer sheet metal: …`).

**A cut without `sheet_walls`** (an `extrude` or `revolve` cut, a `combine` cut or a `hole` saved without the field) is cut square in the bends it crosses and keeps the cutter's walls elsewhere. When that leaves the sheet body without a valid sheet, the feature succeeds with a warning (status `warning`) that the panel's preview and the Timeline show: `the body is no longer sheet metal and has no Flat Pattern: <reason>`. Where the re-derived sheet is not the cut's result (the adapter's reason `the result is not the sheet's material changed through its thickness (…)`, with volumes), the reason is given in words in its place, in the warning and in the sheet's invalidation, and so in the Flat Pattern's diagnostic too: `the cut keeps the cutter's walls outside the bends, and they do not go through the sheet's thickness square to the material, so the sheet cannot be flattened; choose the Sheet Walls Square to Sheet to keep it sheet metal`. A reason the adapter already gives in words is kept as it is. Other features that replace a sheet body without `sheet_walls` (fillets, joins, moves, an import's stored bodies) say it in their own ways; a cut that keeps a valid sheet warns nothing.

## Rounded and bevelled corners of a lofted flange or a contour roll

A `fillet` or a `chamfer` on an edge through the thickness of a lofted flange's flat facet or of a contour roll's flat region (a roll of its own) is re-derived as a cut: its faces stand square to the sheet, and the blank loses the rounded or bevelled corner (by the facet's map exactly, by the roll's map on a roll). Where the edge of such a face ends within the sheet's tolerance (0.1 nm) of the chart's edge, the cut is closed along the boundary without a line or a piece of no length.

`sheet_corner_round` and `sheet_corner_chamfer` take these corners too ([Corner Round and Corner Chamfer on a lofted flange or a contour roll](../topics/sheet-process-profiles.md#corner-round-and-corner-chamfer-on-a-lofted-flange-or-a-contour-roll)).
