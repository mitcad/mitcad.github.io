# Mount Component: Rivet nut holes

```json
{"cmd": "build_mount", "component": "Bracket",
 "at": {"occurrence": "O2", "point": [20, 0, 500], "offset": 100, "from": "a"},
 "hole": {"kind": "rivet_nut", "rivet_nut": {"size": "M5", "head": "flat", "material": "steel"}},
 "hardware": {"screw": "iso4762", "washer": false}}
```

- **The size**: `rivet_nut.size`, else the screw size the component's hole is a clearance of (`screw_size_for`, as Tapped: 5.5 mm is M5); a size without a rivet nut (M4 to M10) is refused in words. `head` `flat` (default) or `reduced`, `material` `steel` (default) or `aluminum`.
- **The hole**: per hole, in the profile's component, a Hole of the rivet nut's mounting hole (7 mm for M5), naming it (`"rivet_nut": {"size": "M5"}`), no thread, `extent` `distance` the wall: through the first wall whatever `depth` says. A hole over a slot is refused (`… a rivet nut needs a wall to grip: choose Slot nut there`), a hole that meets no wall too.
- **The component lies on the rivet nuts' heads**: the mount's joint has `offset` the head's height (the highest head of its holes; 1 mm for an M5 flat head, 0.6 mm reduced), along the side's normal. Each linked point is on the hole frame's axis where it meets the side's face (`coordinates` 0, 0 and the lift along the hole frame's z), so that the Hole starts on the profile's face; `build_mounts`' out-of-date check reads the point's coordinates in the hole frame.
- A rivet nut the library cannot give is a warning (`the rivet nut of the hole … is left out: …`). It is hardware of the mount (`adds`, `added_by` the component), made anew when the mount is edited.
- **The screw** (with `hardware`): of the rivet nut's thread, on the hole frame as the other kinds' screws; its length when left out the component's wall at the hole, the washer and the rivet nut's `screw_reach` (the head's height and the body's length: 12.5 mm for M5 flat 0.5-3), the next standard length up: a 4 mm bracket on M5 flat rivet nuts takes M5x20.
- **The preview** (`build_mount_preview`): `lift`, and per hole `kind` `rivet_nut`, `drill` (the mounting hole), `depth` (the wall) and `rivet_nut` `{size, head, material, wall, grip, component, row, reach}`.
