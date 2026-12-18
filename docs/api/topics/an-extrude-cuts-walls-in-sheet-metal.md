# An Extrude cut's walls in sheet metal

An `extrude` with the operation `cut` takes `sheet_walls`, the walls it leaves in a folded sheet's material (`SheetWalls`; the sheet-domain adapter):

```json
{"type": "extrude", "profiles": [...], "extent": {"type": "symmetric", "distance": 150},
 "operation": "cut", "participants": ["F3.b0"], "sheet_walls": "square"}
```

- `square` (what the Extrude panel writes for a new cut where the design has sheet metal): the walls are rebuilt square to the local sheet faces. No material of the sheet stays inside the cutter: on a leaning wall one surface's edge lies on the cutter and the other short of it, as Sheet Cut to a plane cuts. The sheet stays valid and its Flat Pattern holds the cut. A cut whose loss on one surface meets none on the other (a pocket, a cut into one surface) is refused: `it does not cut through the material in <the face>, so its walls cannot be made square to the sheet`.
- `cutter`: the cut keeps the cutter's walls. Where they are not square to the material the sheet meaning is lost with `the cut keeps the cutter's walls, which are not square to the material, so the sheet cannot be flattened; …`, which the Flat Pattern's reason gives.
- Without it (designs saved before): as before, square in the bends the cut crosses, the sheet meaning lost where the walls are not square elsewhere.

With `square` or `cutter`, a cut whose body is no longer sheet metal also says so in its own warning (`its walls cannot be made square to the sheet, so the body is no longer sheet metal: …`, `the body is no longer sheet metal and has no Flat Pattern: …`), which the panel's preview shows. Another operation with `sheet_walls` is refused (`only a cut chooses the walls it leaves in sheet metal`). Sheet Cut to a plane's refusals of a face removed whole or a bend cut into now end by saying to turn Flip.
