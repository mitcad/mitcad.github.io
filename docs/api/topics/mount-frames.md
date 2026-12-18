# Mount frames

Any part may say where it mounts (the library's side in docs/libraries.md, the app's Place Part in app/COMMANDS.md): a joint origin with a `mount` is a **mount frame** of its design.

```json
{"type": "joint_origin", "geometry": {"body": "F1.b0", "face": "F1:top"},
 "mount": {"name": "head", "kind": "shaft", "joint": "cylindrical"}}
{"type": "joint_origin", "geometry": {"origin": [0, 0, 5], "normal": [0, 0, 1], "x_axis": [1, 0, 0]},
 "mount": {"name": "grid", "kind": "grid", "pitch": [42, 42], "cells": [3, 2]}}
{"type": "joint_origin", "geometry": {"origin": [21, 21, 0], "normal": [0, 0, -1], "x_axis": [1, 0, 0]},
 "mount": {"name": "foot", "kind": "foot", "footprint": [1, 1], "pitch": [42, 42]}}
```

- `name`: 1 to 64 of letters, digits, `_`, `-`, `+` and `.`.
- `kind`: `face` (the default), `shaft`, `hole`, `grid` or `foot`; what each frame is and what it goes on is the table of docs/libraries.md. Mated frames face each other: the placed frame's z is opposite the target's.
- `joint`: how the placed part may move, the joint its placement makes: `rigid` (the default; the only one of `grid` and `foot`), `planar` and `revolute` on a face, `revolute`, `cylindrical` and `slider` (along the axis) in a hole or on a shaft.
- `pitch` (two lengths, mm, along the frame's x and y) of a `grid` and, optionally, of a `foot`; `cells` (two counts) of a `grid`, the cells along +x and +y from the frame's origin; `footprint` (two counts) of a `foot`, the cells it covers along its x and y, the frame in their middle. A check of the feature refuses anything else (`mount: a grid gives its cells`).
- `height` (a length above 0, mm, along the frame's z away from what it mounts on; optional): a `grid`'s free height above its cells (a lid, the drawer above, `"height": 42`), so that a part that reaches higher is refused; a `foot`'s part's height above it, given only where the part's bounds do not give the right one. Without it a grid has no ceiling, and a foot's part reaches as high as its shown bodies' bounds do above the foot's frame, measured with the row or options it is inserted in (a body turned other than in quarter turns is measured by its box's corners); an insert that places a component of the design again (the same source in the same values) measures it in its design in those values as the first insert did. Any grid system: nothing of it is tied to one.

```json
{"type": "joint_origin", "geometry": "xy",
 "mount": {"name": "slots", "kind": "grid", "pitch": ["Pitch", "Pitch"], "cells": ["Cols", "Rows"],
           "height": "Units * 7 mm"}}
```

A number stays a number (in the file too, `[3, 2]`, as before); an expression becomes a parameter of the joint origin (`cells_x`, `cells_y`, `pitch_x`, `height`, ...; unitless for the counts, mm for the pitch and the height) as its `offset` does, and the feature query and the file give its name. The values are read with the parameters at each recompute: cells and a footprint are whole numbers of 1 to 10000, a pitch and a height lengths above 0. A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message. Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).

- A joint origin named `mount:<name>` without a `mount` (BUILD's parts, [BUILD](../topics/build-profile-assemblies.md)) is a `face` frame of that name, fixed. A design's frames are its joint origins before the marker, not suppressed, each name once (the first); a derived part's frames ([derived_part](../topics/build-profile-assemblies.md#derived_part)) are these too.

**Inserted parts keep their frames.** `insert_component` (a file or a library part):

- linked: the design's frames become joint origins of the new component on fixed planes where the design has them (in its row), each with its `mount`, named `mount:<name>` (`mount:<name> (2)` when the name is taken); `update_links` and `update_library_parts` move them with a new version or row (one the design no longer has stays where it was); a design linked with its components puts a frame of one of its components on the component made for it, so that it moves with that part (A linked design's part frames);
- a copy: the copied joint origins are the frames (a `mount:<name>` one gets its `mount` and its name back).

So a part dropped in is joined later with `add_joint` by a frame as by any joint origin (`"a": {"occurrence": "Lamp:1", "geometry": "F12"}`). Paste New of a linked part copies its bodies only, not its frames.

**Placing by a frame.** `insert_component` with `mount`:

```json
{"cmd": "insert_component", "library": {"id": "test-mounts", "url": "...", "rev": "v1.0.0", "component": "bin1x1"},
 "mount": {"frame": "foot",
           "at": {"occurrence": "Baseplate:1", "geometry": "F9", "point": [68, 21, 5], "toward": [0, 0, 1]},
           "rotate": "90 deg", "offset": 0, "flip": false}}
```

- `frame`: the part's frame (its name; the first frame when left out).
- `at`: what was picked, as a joint's origin from the active component: `occurrence` (a path, uids or names; empty: its own geometry), `geometry`, the click's `point` and the way `toward` the viewer, both in the active component's coordinates.
- `rotate` (an angle about the frame's z; a number is radians), `offset` (a length along it: a gap) and `flip` (the target turned over: a plane's other side, a hole's other end).

The part goes into the active component as without `mount`, placed where its frame meets the target face to face, and a joint of the frame's `joint` is made in the active component: `a` the new occurrence's frame, `b` the target, `flip` true, `angle` and `offset` the values given, its free motions driven at 0 (`position`) there. So the part moves with what it stands on (a planar joint does not slide when its face moves) and a drag still moves it as the joint lets it (`drag_occurrence` drives the new values). One undo step, `Insert <name>`.

| The frame | Takes | Side `b` |
|---|---|---|
| `face`, `grid` | a planar face, an origin or construction plane, a joint origin | the plane's frame (a face's: its middle), its `shift` the click's place in the plane |
| `shaft`, `hole` | a cylindrical or conical face, a circular edge, an axis | a cylindrical face's frame at the end towards `toward` (the other with `flip`), z out of that end (`frame_override` z and `shift`); an edge's or an axis' frame with z towards the viewer |
| `foot` | a grid of the picked part: its joint origin, else the grid the click is over (any geometry of a part with a grid, with half a cell's margin); else a flat face or plane (a fixed plane too), by the part's first `face` frame when it has one (a Gridfinity bin's `base`: its foot is at the height it seats in a socket; the plan's `frame` names it), else by the foot as a `face` frame takes it, at the click and turned by any angle | the grid's joint origin, its `shift` the middle of the footprint's cells; on a fixed plane as for `face` |

On a grid the footprint is turned by `rotate`, which must be quarter turns (`on a grid Bin 1x1 turns in quarter turns (0, 90, 180 or 270 deg)`); its first cell is the one that centres the footprint nearest the click, kept within the grid ((0, 0) without a point). The cells another foot's joint to the same grid covers (its `shift`, `angle` and footprint) are taken: a placement onto one is refused (`the cell (1, 2) of Baseplate:1's grid is taken by Bin 2x1:1`; several: `the cells (1, 1) and (2, 1) ... are taken by A and B`). The message counts the cells from 1, as Place Component's card does; the `cell` fields count from 0. A foot whose `pitch` is not the grid's (`Bin 1x1 stands on a grid of 40 × 40 mm; Baseplate:1's grid is 42 × 42 mm`), a footprint larger than the grid, a part that reaches above a grid's `height`, its `offset` (a gap) added (`Bin 2x1x9 is 63 mm tall; Case:1's grid has room for 42 mm`; with a gap `Bin 1x1x3 is 21 mm tall and lifted 25 mm; Case:1's grid has room for 42 mm`), a pick the frame does not take (`Lamp lies on a face: pick a flat face or a plane, not a round one`, `Screw goes into a hole or onto a shaft: pick its round face or its rim`) and a frame the part has not (`Lamp has no mount frame wall (its frames: ceiling)`) are refused; the document is as it was.

| Query | Fields | Result |
|---|---|---|
| `mount_frames` | `occurrence` (a path from the active component; empty: its own) | `component`, `frames`: the mount frames at the marker of the component the path ends in and of those placed in it, each `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `height` (when given; the number its value gives now), `feature`, `occurrence` (its path name), `path`, `frame` (`{origin, x_axis, y_axis, z_axis}` in the design) |
| `mount_preview` | `insert_component`'s fields (`link`, `name`, `transform` taken, not used; `parameters` and `config` configure the part as the insert does, so that its frames, their cells and its shape follow the options) | the part's `name` and `frames` (each `frame` in the part's coordinates, in those options); with `mount` what the placement would do: `frame`, `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), or `problems` with the refusal (a part too tall for the grid's `height` too); nothing changes |

`analysis_shape` with `{"shape": "mount_preview", ...}` and the same fields gives the part's bodies where the placement puts them, in the design's coordinates; without `mount` where `insert_component` without `mount` and `transform` drops the part in, at the active component's origin (Place Component's preview before a pick). `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` both are `model`, as `insert_component`'s.
