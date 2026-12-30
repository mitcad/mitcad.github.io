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
- `height` (a length above 0, mm, along the frame's z away from what it mounts on; optional): a `grid`'s free height above its cells (a lid, the drawer above, `"height": 42`), so that a part that reaches higher is refused; a `foot`'s part's height above it, given only where the part's bounds do not give the right one; a `shaft` frame's length from the frame to the tip (a screw of one size, [Hole kinds and hardware](../topics/mount-component.md#hole-kinds-and-hardware)). Without it a grid has no ceiling, and a foot's part reaches as high as its shown bodies' bounds do above the foot's frame, measured with the row or options it is inserted in (a body turned other than in quarter turns is measured by its box's corners); an insert that places a component of the design again (the same source in the same values) measures it in its design in those values as the first insert did. Any grid system: nothing of it is tied to one.
- `diameter` (mm, a number or a value of the parameters, above 0): of `hole` and `shaft` frames only (Mount Component's mount holes and a shaft's diameter); `library_check` reads and compares it, and Publish to Library writes it into `mounts` (*Mount frames*).
- `groove` (of a `face`, `hole` or `shaft` frame): a retaining ring's or a key's frame says which [shaft groove](../topics/shaft-grooves.md) it goes into and which of the design's options (user parameters) take the groove's values:

```json
{"type": "joint_origin", "geometry": {"origin": [0, 0, 1.2], "normal": [0, 0, 1], "x_axis": [1, 0, 0]},
 "mount": {"name": "groove", "kind": "shaft", "joint": "rigid",
           "groove": {"standard": "din_471", "size": "Size"}}}
{"type": "joint_origin", "geometry": {"origin": [0, 0, 0], "normal": [0, 0, -1], "x_axis": [1, 0, 0]},
 "mount": {"name": "keyway", "kind": "face",
           "groove": {"standard": "din_6885_1", "size": "Width", "length": "Length"}}}
```

`standard` is one of the feature's; `size` (the ring's or the key's size) and `length` (a key's only) are optional. A part placed `at` any face of a groove, an edge of one or its frame `groove` is placed on that frame: a ring against the far wall, on the axis; a key on the keyway's bottom, x along the axis. Inserted with `link`, the options named are bound to the groove's own parameters (`"Size": "ring_size1"`), so the part follows the groove when the shaft changes; an option given in `parameters` stays as given, and a copy keeps the design's own values. Without `frame`, the frame made for the groove's standard is taken. `size` `by_diameter` ([Placing on a hole frame](../topics/placing-on-a-hole-frame.md)) changes nothing there: the groove gives the size. A groove of another standard is refused in words, so is `flip`. A part without such a frame, and a groove without a standard (`custom`), are placed as on any other face. The plan (`mount_preview`, `insert_component`'s `mount`) gives `groove`: `feature`, `name`, `standard`, `size` and `length` (mm; null without that option), or null elsewhere; the preview shows the part in the groove's size.

- `system` (a `grid`'s) and `systems` (a `foot`'s): [Systems](../topics/mount-frames.md#systems).
- `thread` (a `shaft`'s, a `hole`'s or a `face`'s): [Threaded ends](../topics/threaded-ends.md).
- **Values of the parameters**: each value of `pitch`, `cells`, `footprint` and `height` is a number or, as a feature's other values, a parameter's name or an expression of the design's parameters, so that a configurable part's grid follows its options:

```json
{"type": "joint_origin", "geometry": "xy",
 "mount": {"name": "slots", "kind": "grid", "pitch": ["Pitch", "Pitch"], "cells": ["Cols", "Rows"],
           "height": "Units * 7 mm"}}
```

A number stays a number (in the file too, `[3, 2]`); an expression becomes a parameter of the joint origin (`cells_x`, `cells_y`, `pitch_x`, `height`, ...; unitless for the counts, mm for the pitch and the height) as its `offset` does, and the feature query and the file give its name. The values are read with the parameters at each recompute: cells and a footprint are whole numbers of 1 to 10000, a pitch and a height lengths above 0. A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message. Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).

- A joint origin named `mount:<name>` without a `mount` (BUILD's parts, [BUILD](../topics/build-profile-assemblies.md)) is a `face` frame of that name, fixed. A design's frames are its joint origins before the marker, not suppressed, each name once (the first); a derived part's frames ([derived_part](../topics/build-profile-assemblies.md#derived_part)) are these too.

**Inserted parts keep their frames.** `insert_component` (a file or a library part):

- linked: the design's frames become joint origins of the new component on fixed planes where the design has them (in its row), each with its `mount`, named `mount:<name>` (`mount:<name> (2)` when the name is taken); `update_links` and `update_library_parts` move them with a new version or row (one the design no longer has stays where it was); a design linked with its components puts a frame of one of its components on the component made for it, so that it moves with that part ([A design linked with its components](../topics/a-design-linked-with-its-components.md)); a design of several parts gives each part its own ([Library designs of several parts](../topics/component-libraries.md#library-designs-of-several-parts));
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
- `frame_choice`: `"fit"`, instead of `frame`: the frame that fits what was picked ([The frame that fits](../topics/the-frame-that-fits.md)). With `frame` it changes nothing.
- `at`: what was picked, as a joint's origin from the active component: `occurrence` (a path, uids or names; empty: its own geometry), `geometry`, the click's `point` and the way `toward` the viewer, both in the active component's coordinates, where the design shows what was picked; or `frame`, the name of one of its mount frames, instead of `geometry` ([Placing on a hole frame](../topics/placing-on-a-hole-frame.md)).
- `rotate` (an angle about the frame's z; a number is radians), `offset` (a length along it: a gap) and `flip` (the target turned over: a plane's other side, a hole's other end).
- `gap` (mm, 0 or more): the joint's Gap where two threaded ends meet ([Gap](../topics/gap-joints-of-threaded-ends.md)); left out: the ends' default. Unused elsewhere.
- `size`: `"by_diameter"` or `"by_hole"`, the part's size from the hole it goes into, its thread or its diameter ([Placing on a hole frame](../topics/placing-on-a-hole-frame.md)); left out: as its row and options say.
- `size_kept`: with `size` and `frame_choice`, the names of the frames whose size does not follow the hole, because a person set it.
- `aim`: `{"occurrence", "geometry", "limit"}`, what the joint's z axis is turned towards, as a pipe's to an end a little aside ([Piping](../topics/piping.md)); `limit` is the angle allowed at each end, radians.

The part goes into the active component as without `mount`, placed where its frame meets the target face to face, and a joint of the frame's `joint` is made in the active component: `a` the new occurrence's frame, `b` the target, `flip` true, `angle` and `offset` the values given, its free motions driven at 0 (`position`) there. So the part moves with what it stands on (a planar joint does not slide when its face moves) and a drag still moves it as the joint lets it (`drag_occurrence` drives the new values). One undo step, `Insert <name>`.

| The frame | Takes | Side `b` |
|---|---|---|
| `face`, `grid` | a planar face, an origin or construction plane, a joint origin | the plane's frame (a face's: its middle), its `shift` the click's place in the plane |
| `shaft`, `hole` | a cylindrical or conical face, a circular edge, an axis | a cylindrical face's frame at the end towards `toward` (the other with `flip`), z out of that end (`frame_override` z and `shift`); an edge's or an axis' frame with z towards the viewer |
| `foot` | a grid of the picked part: its joint origin, else the grid the click is over (any geometry of a part with a grid, with half a cell's margin); else a flat face or plane (a fixed plane too), by the part's first `face` frame when it has one (a Gridfinity bin's `base`: its foot is at the height it seats in a socket; the plan's `frame` names it), else by the foot as a `face` frame takes it, at the click and turned by any angle | the grid's joint origin, its `shift` the middle of the footprint's cells; on a fixed plane as for `face` |

On a grid the footprint is turned by `rotate`, which must be quarter turns (`on a grid Bin 1x1 turns in quarter turns (0, 90, 180 or 270 deg)`); its first cell is the one that centres the footprint nearest the click, kept within the grid ((0, 0) without a point). The cells another foot's joint to the same grid covers (its `shift`, `angle` and footprint) are taken: a placement onto one is refused (`the cell (1, 2) of Baseplate:1's grid is taken by Bin 2x1:1`; several: `the cells (1, 1) and (2, 1) ... are taken by A and B`). The message counts the cells from 1, as Place Component's card does; the `cell` fields count from 0. A foot whose `pitch` is not the grid's (`Bin 1x1 stands on a grid of 40 × 40 mm; Baseplate:1's grid is 42 × 42 mm`), a footprint larger than the grid, a part that reaches above a grid's `height`, its `offset` (a gap) added (`Bin 2x1x9 is 63 mm tall; Case:1's grid has room for 42 mm`; with a gap `Bin 1x1x3 is 21 mm tall and lifted 25 mm; Case:1's grid has room for 42 mm`), a foot made for another grid system ([Systems](../topics/mount-frames.md#systems)), a pick the frame does not take (`Lamp lies on a face: pick a flat face or a plane, not a round one`, `Screw goes into a hole or onto a shaft: pick its round face or its rim`) and a frame the part has not (`Lamp has no mount frame wall (its frames: ceiling)`) are refused; the document is as it was.

| Query | Fields | Result |
|---|---|---|
| `mount_frames` | `occurrence` (a path from the active component; empty: its own) | `component`, `frames`: the mount frames at the marker of the component the path ends in and of those placed in it, each `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `height` (when given; the number its value gives now), `system` (a grid's) or `systems` (a foot's), as the names they are now, `feature`, `occurrence` (its path name), `path`, `frame` (`{origin, x_axis, y_axis, z_axis}` in the design; inside a flexible occurrence where its joints stand now, [Frames in flexible occurrences](../topics/frames-in-flexible-occurrences.md)) |
| `mount_preview` | `insert_component`'s fields (`link`, `name`, `transform` taken, not used; `show_origins` taken, not used; `parameters` and `config` configure the part as the insert does, so that its frames, their cells and its shape follow the options); `looks` (true: also what its bodies show, [What a placed part shows](../topics/placing-on-a-hole-frame.md#what-a-placed-part-shows)); `sizes` (true: also `sizes`, the frames whose size a hole can choose, [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)); `modeled_threads` (a library's component: as the insert has it, [Modeled Threads](../topics/modeled-threads-of-a-library-component.md)); `properties` (true: also `volume`, of its bodies together, mm³) | the part's `name` and `frames` (each `frame` in the part's coordinates, in those options; a grid's `system` and a foot's `systems`); with `mount` what the placement would do: `frame` (with `frame_choice`, why it was taken, when that was asked for: [The frame that fits](../topics/the-frame-that-fits.md)), `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), `edge` (an edge placement, [Edge to edge](../topics/mount-frames.md#edge-to-edge); null for any other), `zones` (a foot aimed at a grid, also when refused: [A foot's cells and the grid's zones](../topics/mount-frames.md#a-foots-cells-and-the-grids-zones)), or `problems` with the refusal (a part too tall for the grid's `height` too); with `modeled_threads` `cosmetic_threads` and `cosmetic_threads_message`; nothing changes |

`analysis_shape` with `{"shape": "mount_preview", ...}` and the same fields gives the part's bodies where the placement puts them, in the design's coordinates; without `mount` where `insert_component` without `mount` and `transform` drops the part in, at the active component's origin (Place Component's preview before a pick). `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` (and no `path`, `base`, `copy_into_project` or `parts`) both are `model`, as `insert_component`'s: a library not installed is refused.

## Systems

A joint origin's `mount` of kind `grid` takes an optional `system`, a name of up to 64 characters (`"openGrid Lite"`); one of kind `foot` an optional `systems`, a list of them. No other kind takes them. They are separate from Build's `build.system` objects. A name is compared without regard to case or the spaces around it (docs/libraries.md).

- A system can follow the design's parameters, as `pitch` and `cells` do: `{"param": "System"}` (a text parameter, or a text expression of them; the file keeps that form), and in a command also the plain string when it is an expression that refers to the design's parameters and gives a text (`"system": "System"` with a text parameter `System`). Any other string is a name (`"Gridfinity"` in a design without such a parameter). Its slots are `mount.system` and `mount.systems[0]`, ... (text slots, as a sketch text's); a parameter they use is in use.
- Placing a foot on a grid (`insert_component`, `mount_preview`) is refused only when the grid names a system, the foot names systems and none of them is the grid's: `This component is made for another grid system than the grid it is placed on.` A grid or a foot without a system keeps the pitch and footprint rule.
- The answers' frames (`mount_frames`, `insert_component`'s `frames`, `mount_preview`'s `frames`) give a grid's `system` and a foot's `systems` as the names they are now.
- `library_add` writes them into the component's `mounts` as names, and a system that follows a parameter also as `system_options` (every name the parameter's `values` and the design's rows give it). `library_check` checks the block's `system`, `systems` and `system_options` against the design's.

## Edge to edge

A `mount` without `frame`, `rotate` (or 0) and `flip`, whose `at` is a planar face of a component (with a click `point`), is an edge placement when:

- the new component has a `grid` frame, and the target component a `grid` frame of the same pitch (each way, the new one's turned a quarter when its cells are not square; systems do not keep them apart);
- the face carries a `face` frame of the target component: its origin in the face's plane, its z the face's outward normal, across the grid of the frame's own occurrence (its z), which is the grid that counts.

The new component then keeps the target's orientation (its grid's z the target grid's, its axes the target grid's or, for cells that are not square, turned the quarter that makes the pitches meet) and goes by its `face` frame whose z then meets that frame's (the opposite edge, found by where the frames are, not their names). Along the edge the offset of the click from the target's frame, in the target's coordinates, is rounded to whole pitches of the target's grid, kept on its cells. The joint is `rigid` between the two mount frames, the target's side the frame's joint origin (`Datum`) with a `frame_override` `shift` of those whole cells, and an `angle` that keeps the orientation; an `offset` is a gap along the frame's z. Anywhere else the placement is as without the edge.

The plan (`mount_preview`, `insert_component`'s `mount`) gives `edge`: `{"frame": "TopEdge", "feature", "occurrence", "path", "cell", "cells", "shift", "start", "along", "across", "pitch"}` (the target's frame, its cell along the edge from 0, the edge's cells, whole cells from the frame; where the cells are, in the design: the first cell's centre at the frame's height, the way along the edge, the way across the face into the target from its front, and the pitch along the edge), `null` for any other placement. A pick of the target's edge frame itself (its joint origin, `{"occurrence", "geometry": "F12"}`, which lies in the side face) places as a pick of that face, by that frame; without a `point`, on the frame's own cell.

## Origins of inserted components

A component's origin and joint origins can be hidden for it alone: the display's folder `origins` (`set_folder_visible` with `"folder": "origins"`, labelled `Show Origins of <component>` / `Hide Origins of <component>`, an undo step that recomputes nothing; the `document` query's `display.folders.<component>.origins`, saved with the design). `insert_component` takes `show_origins`: left out, a library component's are hidden and a design file's shown; `false` hides a file's too, `true` shows a library component's. The setting is part of the insert's own undo step and applies to the components the insert makes (not to another occurrence of one the design had). Hidden, they are not drawn or picked in the view; placing by them, Joint and the queries work as when shown. `mount_preview` takes `show_origins` and does not use it.

A design without the setting for a component has its origins hidden when the component is from a library and shown when it is not, so nothing that loses an entry brings a part's mount frames into the view. From a library are a component with a `library` record, linked or copied, those linked with a library part, which follow that part until they have a setting of their own, and those a linked design has from a library: the design file lists them at its top level, `linked_library_parts` (`{"C5": true, "C6": false}`, by the component made here), and a link without them takes them when it next reads its design. A copy of components (`"link": false`, Copy to a New Design, Make Unique) keeps what they had by entries of its own. A MitCad before this shows the origins of a library component without an entry.

A library part that `replace_component` inserts takes the setting of the library part it replaces, hidden or shown, in the same undo step; in place of a component that is from no library it is hidden. So does the component that `set_component_parameters` or `set_occurrence_parameters` makes of a library part: in place of a part in its row at its first change of options, or for one `occurrence` alone, whose old component keeps its setting for the others. A replacement the design already has (`with`, or a component `reused` in the new values) keeps its own.

## A foot's cells and the grid's zones

A foot placed on a grid takes the cells the pick looks at: with `at.toward` (the way towards the viewer) the click is moved along it onto the grid's plane before its cell is worked out (and before the grid it is over is chosen), so that a click through a hole, on a side face or on a part already standing there takes the cell seen; without `toward`, or with it along the plane, the click as it is. `mount_preview` of a foot aimed at a grid gives `zones`, also when the placement is refused: `{"origin", "x_axis", "y_axis", "z_axis" (the grid's frame in the design), "pitch", "cells", "cell" (the first cell the footprint would cover, from 0), "footprint" (as Rotate turns it), "taken" (the cells parts stand on), "problem" (why it does not fit there: another pitch, another system, too large, too tall, cells taken; `null` when it fits), "fits_system"}`; no `zones` for any other placement.

**Several cells at once** (Place Component). The app chooses several cells of one grid before Place and places them as one command array of `insert_component` with `mount`, one per placement, each `at` aimed at the middle of its footprint on the grid's plane with `toward` the grid's z, so that each lands on its cells; the array is one undo step and a refused entry takes the whole array back. Each entry's cells are checked against the joints already there, those the entries before it made included, so an overlap is refused as a taken cell. The app checks its chosen cells among themselves and against `zones.taken` before Place (app/COMMANDS-2.md).

## A one-component link made whole

A link that stands for its design's one component keeps the design's mount frames as joint origins of the linked component on fixed planes; when the link comes back whole they stay the linked component's, moved into the coordinates of the design's root, and the one component gets a component of its own with no frames.

- A joint on such a frame keeps its path through the link's occurrence and holds where it did.
- A joint origin on a fixed point or the origin point of the link goes on into the new occurrence with its direction when that is a fixed or origin axis.
- A mount frame here is a joint origin, which stays with the linked component, so a joint or an as-built joint on a fixed point aimed along one is refused when it is made, or edited to be so (`a point of a linked design given by its coordinates takes no direction along a mount frame of that design, …`): a point cannot go on into the new occurrence while its direction stays on the frame. It is so for every linked design and the components in it. A joint origin of a component of the design itself, such as one Convert to Features made, gives a fixed point its direction as a part's own frame does.
- A design whose file has a direction that stays with the linked component all the same opens, and its joint holds and can be edited. When the link comes back whole, `deepen_fixed_origins` marks it as Replace Component marks a direction it finds no match for (on a face of the one component's bodies no face is): the joint keeps its direction field and fails with `the geometry its direction was along is gone: …`, and the update's line lists it (`<joint>: its point goes on into <component>, but the geometry its direction is along stays with <link>; the direction is lost, and the joint fails until it is given a new one`). Joint directions through Replace Component: [Joint directions through Replace Component and re-pointing](../topics/joints.md#joint-references-through-copies).
