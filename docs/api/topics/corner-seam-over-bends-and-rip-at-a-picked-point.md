# Corner Seam over bends and Rip at a picked point

Follow-up of "Corner Seam and Rip" above.

**Corner Seam over bends.** A seam whose cut reaches a wall's bend (the seam between the wall and the bend, e.g. a Symmetric gap or an Overlap gap wider than the walls' clearance at the corner, or flanges whose bends run on to the corner) trims the bend with the wall instead of refusing: the bend is developed into the wall's plane, as a Sheet Cut across bends does, and the wall's cut line runs on straight across it to its far tangent line, so the face the bend leaves keeps all its material and the seam between that face and the bend ends where the bend now ends (the rest of the face's edge becomes a free edge). Where a trimmed bend meets a bend of the other wall at a corner of the face they both leave, the rules' corner relief is cut there, as a flange cuts it at its corners ("Corner relief at flange corners": only when the rules relieve flange corners, neither bend's feature has a relief of its own, and the relief is Rectangular or Round). Two Flanges' bends keep the relief the later Flange cut where its bend met the earlier one: it lies at the same place, which the trim does not move. The Flat Pattern holds the trimmed bends. Refused in words, the wall painted: a seam that would cut across where a wall joins a flat face beside it in its plane, one through a bend that is not round, one that would remove a wall's whole bend (`make the gap smaller`), and a corner relief that does not fit.

**Rip at a picked point.** A `single_point` rip takes the point it starts from, kept as a reference, so the rip follows the model:

```json
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "point": {"sketch": "F23", "point": "p1"}, "gap": 1}
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "at": 0.3}
```

A Single Point rip runs across its face, so it parts the face; the sheet must stay one piece through other faces (a face with a hole ripped from the hole's edge parts only one strip). The two sides of a closed section whose lid ends on a wall (an Open corner) only touch there, with no seam: a rip across its base would leave two pieces that touch, which the sheet refuses.

- `point`: a vertex, a sketch point or a construction point (any point reference, "References to geometry"), taken square onto the edge's line in the face's plane; the rip runs through that place, square to the edge.
- `at`: a point picked on the edge itself: how far along the edge it lies, 0 at its start and 1 at its end as the face's outline runs, so it keeps its place on the edge when the edge changes length. `sheet_reference` on a wall picked with `at` answers it as `along`, and gives the straight boundary's ends in its own direction as `line` (`{"start": [x, y, z], "end": [x, y, z]}`, on the face's front surface).
- Neither: the edge's middle, as before. `offset` (mm) moves the rip along the edge from the point, positive towards the edge's end.
- Refused when the definition is checked: `point` and `at` together (`starts from one point`), `at` outside 0 to 1, a point reference that names nothing or no point, and either on a rip along a sketch line. A point whose place lies off the edge, or so near an end that the rip would not fit, is refused in words when the rip is computed.

The panels: app/COMMANDS.md.
