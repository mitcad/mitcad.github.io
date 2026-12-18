# CAM: a lathe's tool change position by G30

Most lathe controls keep a tool change position of their own, set once at the machine: the G30 position (the second reference point on a Fanuc control, parameters 5181 to 5189 on LinuxCNC). A lathe can go there instead of to the setup's change position.

```json
{"cmd": "cam_machine_put", "machine": {"id": "lathe", "machine": {
  "controller": "fanuc_turning",
  "lathe": {"turret_stations": 8, "chuck_diameter": 160, "chuck_length": 50,
            "change_g30": true}}}}
```

- `lathe` `change_g30` (optional, default false; written only when set): the machine keeps it, and so does its library copy. When it is on, the program goes to the tool change position by G30 everywhere it went there by a rapid: before each tool change (a live tool's too), before manual code and at the end. The rapid to the setup's change position is left out. Before the sub-spindle's hand-over the turret still goes to the setup's change position.
  - Fanuc (`fanuc_turning`): `G30 U0. W0.`, straight to the second reference point in X and Z. A G30 without U and W moves no axis there.
  - LinuxCNC (`linuxcnc_turning`): `G30` alone. Every axis goes to the G30 position. An axis word would add a point to pass through first, and U and W are axes there.
- After G30 the post assumes nothing about where the tool is. The next turning move writes its motion and both X and Z. A live tool still comes in one rapid leg at a time, as it did from the change position: across first, at the Z where G30 left the tool, then along its axis.
- MitCad does not know the G30 position. The toolpaths, the lathe check and the simulation still take the setup's change position as where the tool changes. Set that position near the G30 position. At the machine, check that the G30 position is clear of the chuck, the stock and the part for every tool on the turret. Check also the way there: G30 goes straight from where the last cut left the tool, and on a Fanuc control each axis may move at its own rapid rate, so the path need not be a straight line. On LinuxCNC check that a remapped M6 does not move to another position first. With `change_g30` off nothing changes.
- **The program check** reads G30 as a move to a place the program does not say. A move that names only one of X and Z right after it is refused, unless it is a rapid while the spindle stands (a live tool's approach leg). Refused, in words: a G30 with X or Z; on a Fanuc control one without both U0. and W0., or with other values, or with a P other than 2 (another reference point); on LinuxCNC one with U or W; a G30 with anything else in its block (another G code, a T word); a G30 in polar or cylindrical interpolation or the tilted working plane. G30.1 is not read.
