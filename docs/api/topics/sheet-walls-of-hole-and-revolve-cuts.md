# Sheet Walls of Hole and Revolve cuts

```json
{"type": "hole", "placement": {"type": "plane", "plane": "xy", "points": [[250, 2, 0]]},
 "flip": true, "diameter": 12, "extent": {"type": "through_all"},
 "participants": ["F3.b0"], "sheet_walls": "square"}
{"type": "revolve", "profiles": [...], "axis": "z", "extent": {"type": "full"},
 "operation": "cut", "participants": ["F9.b0"], "sheet_walls": "square"}
```

- The choice matters where the cut is not square to the sheet: a hole or a revolution across a bend or through an inclined face. A simple hole normal to one flat face is cut from that face's material domain as before, whatever it names.
- `square`: the walls are rebuilt square to the local faces, the body is the rebuilt sheet and keeps its Flat Pattern; a cut that does not go through the material is refused in words. `cutter`: the hole's or the revolution's own walls; where they are not square, the body is no longer sheet metal with `the cut keeps the cutter's walls, …`, which the preview and the Flat Pattern show. Without the field: as before.
- A Revolve with another operation and `sheet_walls` is refused (`only a cut chooses the walls it leaves in sheet metal`); a hole always cuts.
- **In a bend** (every cut that chooses its walls: Extrude, Combine, Hole, Revolve): `square` now removes what the cutter took on either surface of the bend, as on a flat face (where one surface's loss holds the other's, that loss alone; else both). Both footprints are in the bend's developed coordinates (the angle times the neutral radius), so the rebuilt wall is radial through the thickness. Where the losses cannot be cut, the cut's warning gives the reason in the preview (`its walls cannot be made square to the sheet, so the body is no longer sheet metal: …`).
