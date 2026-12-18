# Mount Component

Build's Mount Component puts any component of the design (a bracket, a motor, a plate, a model inserted with Component from Web) on a profile's side by its **mount setup**, cuts its holes into the profile and, optionally, puts library screws in them. Everything it makes is ordinary design content: an occurrence placed by a joint, construction points, Hole features and fastener components, owned by the component's Build record (role `mounted`, its `adds` and `mount`), as a connector owns its holes and fasteners. A component mounted by a round face goes into a hole instead ([Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)).

| Command | Fields | Result |
|---|---|---|
| `build_mount_setup` | `component`, `face` (a flat face of its bodies), `holes` (round edges, hole faces or slots), `name` (the face frame's; `base` when left out) | `{component, face: {feature, name}, holes: [{feature, name, diameter}]}`; one undo step `Mount Setup of <name>` ([Mount setup](../topics/mount-component.md#mount-setup)) |
| `build_mount` | `component`, `at`, `side`, `across`, `rotate`, `flip`, `face`, `holes`, `hole`, `hardware`, `repeat`, `copy` ([Mounting](../topics/mount-component.md#mounting)) | `{component, occurrence, joint, points, holes, hardware, copies, warnings}`; one undo step `Mount <name>` |
| `build_mount_edit` | `component` and any of `build_mount`'s `at`, `across`, `rotate`, `flip`, `side`, `face`, `holes`, `hole` and `hardware` (null for `side`, `across`, `rotate`, `face`, `holes` and `hardware` clears what the record keeps), `repeat` (the whole set), or `pattern` alone; another field is refused. A shaft mount takes `hole` and `flip` (its other fields through `build_mount_shaft` again) | as `build_mount`'s; one undo step `Edit <name>` (`Pattern <name>` for a pattern) ([Editing and keeping a mount up to date](../topics/mount-component.md#editing-and-keeping-a-mount-up-to-date)) |
| `build_mount_refresh` | `component` | `component`; its points and holes moved to the marker, one undo step `Bring the holes of <name> along` |
| `build_mount_dissolve` | `component` (uid or name) | `component`, `dissolved` (the components whose mounts were dissolved), `features` (the features the mounts made, kept: joints, points, holes, the hardware's derived parts and joints), `hardware`; one undo step `Dissolve the mount of <name>` ([A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)) |
| `build_mount_remove` | `component` (uid or name) | `component`, `unmounted` (the components), `removed`: `features`, `components` (the hardware); one undo step `Remove the mount of <name>` |

| Query | Fields | Result |
|---|---|---|
| `build_mount_holes` | `component`, `face` (optional), `like` (optional, a hole pick) | `holes`: the round hole faces of the face whose axes cross it square and open on it, each once, with `centre` (the component's coordinates), `world` (where the component is first placed), `diameter`, `edge` (the rim on the face) and `face`; a slot once with `slot: true`, `face` one of its walls and no `edge`; with `like`, those of its diameter (within 0.01 mm): picking one hole offers all holes of its size. `count`; `setup` (whether the component has its mount setup: a face frame and a hole frame with a diameter); without `face` only `setup`, with no holes |
| `build_mount_preview` | `build_mount`'s fields; `setup` (`{face, holes}`: the picks `build_mount_setup` would take, for a component without its setup) | what `build_mount` would do, nothing changed: `component`, `name`, `profile`, `side`, `face`, `from`, `offset`, `lift`, `placement` (`origin`, `x`, `y`, `z` in the design), `holes` (each `frame`, `diameter`, `kind`, `size`, `drill`, `thread`, `depth`, `over_slot`, `at`, `screw_length`, `crossings`, `hardware`, `rivet_nut`), `warnings`; `moved` and `occurrence` for a component in the design; `copies` with `repeat` ([The preview](../topics/mount-component.md#the-preview)) |
| `build_mounts` | none | `mounts`: each mounted component with `component`, `name`, `occurrence`, `joint`, `adds`, `features`, `mount`, `out_of_date`, `message`, `hardware`, `set`, `setup`, `component_features`, `copied`; `count` ([The mounts listed](../topics/mount-component.md#the-mounts-listed)) |

## Mount setup

`build_mount_setup` gives a component its mount face and holes, in the format of [Mount frames](../topics/mount-frames.md): a `face` mount frame and `hole` mount frames with their `diameter` (`mount:<name>` joint origins):

```json
{"cmd": "build_mount_setup", "component": "Bracket",
 "face": {"body": "F3.b0", "face": "F3:bottom"},
 "holes": [{"body": "F3.b0", "edge": "E{...|...}"}, {"body": "F3.b0", "face": "F7:side(...)"}],
 "name": "base"}
```

- `face` is a flat face of the component's bodies (of a STEP assembly's too: each frame goes into the component whose body it is on); `holes` round edges (a rim) or hole faces (STEP B-spline cylinders count), each square to the face. A hole frame lies where the hole's axis meets the face, on the rim there when one is (else on a fixed frame), its z out of the component through the face as the face frame's; `name` (`base` when left out) names the face frame, the holes are `hole_1`, `hole_2`, ...
- **A slot is one hole.** `build_mount_setup` and `build_mount_holes` take a slot (an oblong hole: two half round walls of the same radius joined by two straight edges on the face) by any of its edges, its arcs or its straight edges, or by either half round wall. It is one hole at the slot's centre (halfway between its arcs' centres), its width as its `diameter`; the edges of one slot picked together count once (a slot is not "a mount hole picked twice"). A straight edge that is no slot's is refused as a hole that is not round.
- **Hidden frames.** The joint origins `build_mount_setup` makes and the construction points `build_mount` adds for the profile's holes are hidden as they are made (their light bulbs off, as `set_visibility`); points a mount reuses keep their setting.
- Refused in words, with nothing changed: a component without bodies or with meshes only (`... needs a model with a solid to be mounted: a STEP, IGES or BRep file or a MitCad design; a mesh (STL, OBJ, glTF, 3MF) has no faces and holes to mount by`), a face that is not flat (`the mount face is flat; …`), and a round face with its own message (`the face picked is round: a component picked by a round face is mounted as a shaft into a hole, without a mount setup; click the hole to put it in`), a pick off the component, a hole not square to the face, no hole, a hole twice, a face name its frames use already.

## Mounting

`build_mount` (the query `build_mount_preview` takes the same fields and changes nothing):

```json
{"cmd": "build_mount", "component": "Bracket",
 "at": {"occurrence": "O2", "geometry": {"body": "F5.b0", "face": "..."},
        "point": [20, 0, 500], "offset": 100, "from": "a"},
 "across": 0, "rotate": "90 deg", "flip": false,
 "hole": {"kind": "tapped", "depth": "first_wall"},
 "hardware": {"screw": "iso4762", "washer": true},
 "repeat": {"count": 5, "distance": 150}}
```

- `component`: a component of the design with its mount setup, by uid or name; its occurrence in the Build host that no joint places (one inserted at the origin) is the one placed, else a new one. A component mounted already is refused (repeat it, or mount a copy), and so is `setup` (`setup is for the preview only: give the component its mount setup first (build_mount_setup)`). `face` (its face frame, the first when left out) and `holes` (its hole frames, all when left out) choose among its frames.
- `at`: the profile's side as Build's placements pick it (`occurrence` from the Build host, the side's face, the click), `offset` from `from` (`a`: the component's near face from end A; `b`: its far face from end B; `middle`: its middle from the profile's), or, without `offset`, the click (from end A). `side` names the side frame instead of the pick (a mount keeps it). A side with two or more slots takes the component centred across it; `across` (mm) moves it along the side's y. `rotate` turns it in quarter turns about the side's normal, `flip` end for end.
- The joint: a slider between the component's face frame and the side's frame, flipped (face to face), its slide bound to `from` as Build's side placements are (`build_edit` edits it; the assembly tools too), `angle` the turn, `x_offset`/`y_offset` the offset across; on rivet nuts `offset` the head's height.
- Per hole, in the profile's component, after the joint: a construction point (`coordinates` of the component's hole frame, 0, 0, 0) linked by its `datum_links` to the component's occurrence, and a Hole placed `at` that point with `plane` the profile's side frame (`{"mount": "F5:mount(slot_x+_1)"}`): it starts on the side's face, square to it, into the profile. Linked geometry reads the placements at its own place in the timeline, so the holes follow the component when its joint is edited or it is dragged. The profile's component must allow references to others and the component references from others (both by default); else it is refused in words.
- `hole` and `hardware`: [Hole kinds and hardware](../topics/mount-component.md#hole-kinds-and-hardware).
- `repeat`: `count` mounts in all (at most 1000), each `distance` further along from the one before (towards end B from end A, towards end A from end B): the first the component itself, the others copies of it (Paste New), each its own component, joint, points, holes and hardware, their records' `set` the first; one undo step. The first mount's record keeps the `repeat` (`count`, `distance`), as `build_mounts` lists it in `mount`.
- `copy: true` (Shift+Mount's next side): a component mounted already has its occurrence pasted as a new component, which carries its mount setup, and the copy is mounted with the fields, in one undo step; the answer's `component` is the copy. A component not mounted yet is mounted itself.
- The answer: `{component, occurrence, joint, points, holes, hardware, copies, warnings}`; the record's `mount` keeps the fields (without the click) to mount again. One undo step `Mount <name>`.
- The Cut List lists the holes as the profile's machining (`at` the side frame of the Hole's placement); the linked points are not the profile's own features, so identical profiles stay grouped.
- `part_info` reads a mounted component's mount frames from its own joint origins (and those of the components it holds), so that Build's rules see it as a part.

## Hole kinds and hardware

```json
{"cmd": "build_mount", "component": "Bracket",
 "at": {"occurrence": "O2", "point": [20, 0, 500], "offset": 100, "from": "a"},
 "hole": {"kind": "rivet_nut", "rivet_nut": {"size": "M5", "head": "flat", "material": "steel"}},
 "hardware": {"screw": "iso4762", "washer": false}}
```

- **`hole.kind`**: `none`, `drill`, `tapped`, `slot_nut` or `rivet_nut` (an extensible list; when left out a slot nut where the hole lies over a slot, as connectors' holes, else a drilled hole). A drilled hole's `diameter` (the ISO 273 normal clearance of the screw size when left out: 5.5 is M5, a 5.5 mm hole), a tapped hole's `thread` (that size, its bore the thread's minor diameter D1, as the Hole command cuts it); `depth` `first_wall` (to where the hole's axis first leaves the profile's material), `through` or `distance` with `distance` (mm). Slot nut over no slot is refused.
- **The screw size**: `hardware.size` (`M10`) when given; else a `hole.thread` gives it (`M12x1.25` read as M12), also for a drilled hole's clearance and a slot nut; else the size the component's hole is a clearance of (`screw_size_for`, ISO 273: 5.5 mm is M5, 13.5 mm is M12). A size that is no ISO metric size is refused in words.
- **The first wall.** `depth` `first_wall` reads the hole axis's crossings with the profile in their order from outside the side: the second is where it leaves the first wall, whatever the faces' orientation (a tube's inner faces pointing into its material too). The third, where the axis enters the material again (a tube's far wall), holds a tapped hole's screw: its engagement is at most that distance less 1 mm (never less than the wall), and its length the next standard one up but no longer than its end 1 mm short of the far wall (else the longest standard one that is). A mount edited (`build_mount_edit`, and the preview of a mounted component) measures the first wall on the profile as it was before the mount's own first feature: its own holes are not walls it meets.
- **`hardware`** (optional): `screw` `iso4762`, `iso4017` or `iso10642` of MitCad's component library (`library`, `url`, `rev` name another), `washer` (ISO 7089; none under a countersunk head), `nut` (ISO 4032 behind a drilled hole, its bearing face against the first wall's inside), `slot_nut` (a library part held by its `slot` frame, for Slot nut holes), `screw_part`/`washer_part` (another library's part, in the row given), `length` (mm), `size`. The length when left out: the component's wall at the hole (measured beside the hole, as connectors' walls are), the washer, then 1.5 d in a tapped hole, the slot nut's height, the rivet nut's reach, or the first wall and the nut behind a drilled hole, rounded up to the next of the standard lengths (`SCREW_LENGTHS`); a wall not found is a warning and no screw. Each piece is a fastener component on the hole frame, `added_by` the mounted component.
- **The screws' rows.** The ISO kinds take their parts library row of the size and the length worked out where the row exists, else the next one up that fits (ISO 4762 M10 starts at 16, M24 at 40); a `length` given takes its row or the next one up. A size the part has no row of leaves the screws out with a warning. A `screw_part` with a configuration table of rows named by size and length (`M5x16`, `M5 x 16`): the row of the size and the length worked out, else of that size the shortest that is long enough and stops short of a far wall, else the longest that does, else the shortest; a row of only the size (`M5`) as it is. A part with rows but none of the size is a warning and taken as given. The hole's `screw_length` is the row's length. A `screw_part` must have a `shaft` mount frame to be held by (its z along the shank, at the underside of the head) and rows of sizes and lengths, or one size and length its frame gives (the frame's `diameter` and `height`, a screw of one size: `height` is allowed on a shaft frame, its length from the frame to the tip). Any other is refused in words (`the chosen screw has no mounting frame or no sizes and lengths: choose another screw`), nothing changed. A screw of one size keeps its size and length: a hole of another size is a warning (`the chosen screw is 6 mm thick and the hole … is for M10: it is not resized`).
- **The slot nut chosen.** A `slot_nut` hole with `hardware` and no `hardware.slot_nut` gets the slot nut of the profile's system from the component libraries on this computer, as a connector's library names its nut: a `fastener` made for the profile's `system` (the pickers' rule of `library_build_candidates`) and held by a `slot` frame, in its row named by the screw size (`M5`), else one without rows whose name gives that size (`T-nut B8 M5`); the pickers' best first. Without one (a profile of no system, no such nut fetched) the hole gets the screw alone and a warning in words (`no slot nut of the profile's system in M5 is in the component libraries on this computer: ...`). The model reads the libraries through its resolver's `build_parts` (`LinkResolver`; the library, url, version, component, name, `build` block and rows; a resolver that cannot list its libraries has none), which `mitcad-vcs` answers from the clones the pickers read, never fetching.
- **Rivet nuts** (`kind` `rivet_nut`, the rivet nuts of [Rivet nuts](../topics/component-libraries.md#rivet-nuts)) in each hole of a profile without a slot there, such as a tube:
  - The size: `rivet_nut.size`, else the screw size the component's hole is a clearance of (`screw_size_for`, as Tapped: 5.5 mm is M5); a size without a rivet nut (M4 to M10) is refused in words. `head` `flat` (default) or `reduced`, `material` `steel` (default) or `aluminum`.
  - The hole: per hole, in the profile's component, a Hole of the rivet nut's mounting hole (7 mm for M5), naming it (`"rivet_nut": {"size": "M5"}`), no thread, `extent` `distance` the wall: through the first wall whatever `depth` says. A hole over a slot is refused (`… a rivet nut needs a wall to grip: choose Slot nut there`), a hole that meets no wall too.
  - The component lies on the rivet nuts' heads: the mount's joint has `offset` the head's height (the highest head of its holes; 1 mm for an M5 flat head, 0.6 mm reduced), along the side's normal. Each linked point is on the hole frame's axis where it meets the side's face (`coordinates` 0, 0 and the lift along the hole frame's z), so that the Hole starts on the profile's face; `build_mounts`' out-of-date check reads the point's coordinates in the hole frame.
  - A rivet nut the library cannot give is a warning (`the rivet nut of the hole … is left out: …`). It is hardware of the mount (`adds`, `added_by` the component), made anew when the mount is edited.
  - The screw (with `hardware`): of the rivet nut's thread, on the hole frame as the other kinds' screws; its length when left out the component's wall at the hole, the washer and the rivet nut's `screw_reach` (the head's height and the body's length: 12.5 mm for M5 flat 0.5-3), the next standard length up: a 4 mm bracket on M5 flat rivet nuts takes M5x20.
  - The preview gives `lift`, and per hole `kind` `rivet_nut`, `drill` (the mounting hole), `depth` (the wall) and `rivet_nut` `{size, head, material, wall, grip, component, row, reach}`.

## The preview

`build_mount_preview` takes `build_mount`'s fields and changes nothing.

- **A component without its setup.** It takes `setup: {face, holes}`, the picks `build_mount_setup` would take, for a component that has no mount setup yet: the preview reads them as that setup. A component that has its setup ignores it.
- **The move.** For a component already in the design it answers `moved`, the rigid move (three rows of four, as `world`) in the design's coordinates from where the component's occurrence is now to where the mount puts it, and `occurrence`, that occurrence's path from the root (`O1/O4`); an application draws the component's bodies there.
- **A mounted component** is previewed mounted again on its own occurrence with the fields given (all of them: the application sends what its panel holds, `side` the record's frame), as `build_mount_edit` would mount it, not refused as mounted already; `moved` is then the move from where it is now.
- **The holes.** With `first_wall`, each hole gives `crossings`, the distances (mm) along its axis from the side where it meets the profile's faces, in their order: the depth is the second.
- **A repeat.** With `repeat` (`count` 2 or more, `distance`) it says where each copy goes, as `build_mount`'s repeat mounts them, so that the application draws the copies before Mount: `copies`, one entry per copy after the first, in order, each with its `offset` (mm, from the first's `from`: the first's offset plus k times the distance, less from end B), its `side` and its `moved` (the rigid move, as the first's `moved`, from where the component is now to where the copy goes; left out when the mount makes a new occurrence). Without `repeat`, or with `count` 1, there is no `copies`. A count above 1000 is refused in words as `build_mount` refuses it. The copies are planned with the first's fields (its holes, hardware and setup picks), each at its own offset, so a copy that cannot be mounted there is refused as `build_mount` would refuse it.

```json
{"query": "build_mount_preview", "component": "Bracket",
 "at": {"occurrence": "O1", "point": [10, 1.5, 150], "offset": 100, "from": "a"},
 "hole": {"kind": "drill"}, "repeat": {"count": 3, "distance": 120}}
```

## Editing and keeping a mount up to date

- `build_edit` of a mounted component (`at.offset`, `at.from`, `rotate`, `flip`) mounts it again: its joint, points and holes edited in place (the same uids), its hardware made anew. `build_mount_edit` does so for all of its fields, the fields left out kept; null for `side`, `across`, `rotate`, `face`, `holes` and `hardware` clears what the record keeps (`side` is found from `at`'s pick again, no screws). The application's Mount Component panel sends `hardware: null` when Screws is turned off and `side: null` with a new side pick, and opens on any feature a mount made, loading it from `mount`. A mount done again (`build_mount_edit`, Replace's step) first moves its joint, points and holes after the component's own features when some of those come later (its setup given afterwards), in the same undo step.
- **A repeated set edited as one.** `build_mount_edit` with `repeat` edits the whole set, given any of its mounts:

```json
{"cmd": "build_mount_edit", "component": "Bracket", "repeat": {"count": 4, "distance": 120}}
```

`count` (1 or more, at most 1000) and `distance` (mm, a number or an expression), each kept when left out; a mounted component of no set becomes the first of one. The first mount is mounted again with the other fields given, then each copy k at the first's offset plus k times the distance (towards end B from end A, towards end A from end B), with the first's fields: the copies there edited in place (the same components, points and holes), more made as `build_mount`'s repeat makes them (Paste New), those no longer counted removed with what they added (`build_remove`). Count 1 leaves the first alone and drops its `repeat`. One undo step `Edit <name>`; the answer's `copies` lists the set, the first first. Without `repeat`, `build_mount_edit` edits the one mount. The application's Mount Component runs this command for its Count and Spacing.

- **A pattern of a mounted component.** `build_mount_edit` with `pattern` (and no other field) mounts a copy of the component wherever a pattern puts one (the application's Rectangular Pattern of a mounted component, app/COMMANDS.md, "Mount Component: copied with an array"):

```json
{"cmd": "build_mount_edit", "component": "Bracket",
 "pattern": {"type": "circular_pattern", "objects": {"type": "components", "occurrences": ["O2"]},
             "axis": "z", "quantity": 4, "angle": 6.283185307179586}}
```

- `pattern` is a Rectangular, Circular or Path Pattern or a Mirror definition of components (as `add_feature` takes it) whose objects are the mounted component's occurrence alone. The model works it out as the feature would place its copies, then takes the feature out again: no pattern feature stays in the timeline.
- Each copy's face frame is where the pattern puts the component's face frame. It must land on a side of a profile placed with the Build tab: a side frame (a slot, a member's face or a side's middle) that it faces, on that side's plane (within 0.01 mm, the component's lift on rivet nuts included) and within the profile's body along it; of a side's slots and middle the one across which it is nearest the original's Across. The copy is then a Paste New of the component, mounted there with the original's fields: its own `side`, `at.occurrence` (the profile), `at.offset` from the original's `from`, `across` and `rotate` (in quarter turns; Flip kept), its own joint, linked points, holes and hardware. Each copy is checked to lie where the pattern put it (0.01 mm).
- Copies that all land on the original's own side, Across and turn, the k-th k times one spacing further along: Build's repeat, `build_mount_edit` with `repeat` `{"count": copies + 1, "distance": spacing}` (a Pattern on Path along the profile, or a Rectangular Pattern along it), editable as one set. Any others (a Circular Pattern about the profile's axis puts one on each side, a Mirror across a plane through the profile's axis one on the opposite side, across a plane of the frame one on the mirrored profile) are the original's set (each copy's `set`): `build_remove` with `set` takes them all; `build_mount_edit` with `repeat` on such a set is refused in words (`the copies of <name> were mounted by a pattern, not repeated along its profile: ...`).
- Mirrored copies are the same component, not mirror images: the pattern's copy is made rigid as Mirror of components makes it, and the copy is mounted turned so.
- Refused in words, nothing changed: another feature type (`... not by box`), a pattern that fails or makes no copies of the component, a pattern of other components too, a copy that lands on no side of a profile (`copy 2 of Bracket lands on no side of a profile: ...`) or is turned off the quarter turns on its side, a copy in a set (`pattern the set's first mount`), a pattern that puts the copies of a repeated set's first mount elsewhere than along its profile.
- One undo step `Pattern <name>` (`Edit <name>` when it is Build's repeat); the answer is `build_mount`'s, `copies` the original first.
- **Holes out of date.** A timeline step added after the mount that moves the component (a new joint, a Move feature) is not seen by its points. `build_mounts` lists the mount `out_of_date` with the `message` in words (`The holes of <name> are out of date: a later step moved it. Bring them along to cut them where it is now.`); `build_mount_refresh` (`component`) moves its points and holes to the marker, after that step, one undo step `Bring the holes of <name> along`. The application marks such components and offers it (app/COMMANDS.md).
- `build_remove` of a mounted component takes its points, holes and hardware with it (as a connector's), and a joint on a frame of a component inside it.

## A mount dissolved or removed

The timeline shows a mount as one cell that Mount Component edits; a mount edit writes over its joint, points and holes and makes its screws again, so an application that edits one of them on its own dissolves the mount first.

- **`build_mount_dissolve`** `{"component": "Bracket"}`: the mounted component's Build record (role `mounted`, its `adds` and `mount`) is dropped and everything the mount made is kept as it is: the component's occurrence and its joint, the linked points, the holes, and the screws, washers and nuts, each still a Build fastener of its own but not added by the mount (`added_by` cleared). Nothing in the timeline changes. One undo step, `Dissolve the mount of Bracket`. The mounts of a repeated set are edited as one set, so a mount of a set dissolves the whole set. Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to dissolve`). Afterwards `build_mounts` does not list it and `build_mount_edit` refuses it (`Bracket is no mounted component`).
- **`build_mount_remove`** `{"component": "Bracket"}`, the timeline cell's Delete: the mount goes and its component stays. Its joint, its linked points, the holes it cut into the profile and its screws, washers and nuts (as `build_remove` takes a part: its derived part and joint) go, with the features that depend on them; the component stays where the mount put it (its occurrence held there), without a Build record. A mount of a repeated set is removed for the whole set. One undo step, `Remove the mount of Bracket`, which brings everything back. Refused in words for a component that is not mounted (`Bracket is not mounted by Mount Component: there is no mount to remove`).
- Neither takes the setup frames or a copy's own features: a removed copy's mount leaves the copy, its features and its setup in the design, unmounted, and they are in no list of [The mounts listed](../topics/mount-component.md#the-mounts-listed).

## The mounts listed

`build_mounts` lists each mounted component with:

- `component`, `name`, `occurrence` (the component's occurrence in the Build host, as `at.occurrence` names a path from it), `joint` (the joint that places it), `mount` (the record's fields, with a repeated set's `repeat`; a shaft mount's with `kind` `shaft`), `out_of_date` and `message` (above);
- `adds`: what the mount made, its construction points and holes (`F12`) and its hardware (`C5`); an application opens the mount's panel on any of them and loads it from `mount`;
- `features`: the features it added (the linked points first, then the holes; the application's timeline marks them while the mount is out of date);
- `hardware`: each part the mount added with its `component`, `name`, `part` (its derived part) and `joint` (the joint that places it);
- `set`: the lead of the repeated set or pattern it is in (null for none);
- `setup`: the mounted component's mount setup frames (its `mount:<frame>` joint origins, `build_mount_setup`'s or carried by a copy, in the component or a component placed in it, `F12`); a setup is listed in one mount only, the component's earliest in the timeline (a setup several mounts share is in the first's), and a setup with no mount is in no list;
- `component_features` and `copied`: for a mount that made its component (`copied` true for a copy `build_mount`'s `copy`, a repeat or a pattern pasted), the copy's own features: the run of its features right before the mount's own first feature in the timeline (its plate, its Base), without the setup frames; empty for a component mounted itself, whose own features are not the mount's. None of these is one of a mount's own features. The record keeps `copied` (a Build record's field, written by the mount that pasted the copy, cleared when Replace moves the record to another component).

The timeline's mount cell is a container for what one mount did: its joint, `features`, `hardware`, `setup` and `component_features`. Nothing here changes the design.

A feature's place: the `feature` query answers `index`, the feature's place in the timeline the user sees, as `reorder_feature` takes it.

## Replace Component of a Build part or a mounted component

After `replace_component` re-pointed what held the old component, a Build part's record moves to the replacement in the same undo step (the Replace's label), with what it added: a connector's holes and fasteners stay its own (the fasteners' `added_by` names the replacement).

- **The mount follows.** A mounted component's replacement that is a component of the design made later on the timeline is first followed by the mount: its joint, points and holes move, in their order, after the replacement's last feature, so that they can read its frames (left where they are when another feature before that place uses them; Replace then says what to move).
- **Mounted again.** A mounted component is mounted again by the replacement's mount setup: its points and holes on the same hole frames (else in their order) are edited in place, the same uids with new diameters; more holes are added; a point or hole no longer needed is deleted unless another feature uses it, else kept and reported in `warnings`; the screws are chosen again.
- **A replacement without a mount setup** is refused in words (`<name> has no mount setup: pick the face it lies on and its mount holes, then replace again`), with nothing changed: the old component stays, unless `replace_component` takes `mount_setup`:
  - `"later"`: the replacement takes the Build record (and keeps the joint, points and holes as Replace left them), with the warning `<name> has no mount setup yet: ...`; the answer has `mount_setup_needed: true`. `build_mount_edit` on it once it has a setup mounts it again (the same points and holes, new diameters).
  - `{"face": ..., "holes": [...], "name": ...}`: picks on the replacement's bodies, as `build_mount_setup`'s; the setup is made on it in the same undo step and it is mounted again at once.
  - A replacement that has a setup ignores `mount_setup`. A replacement of the design (`with`) gets the picks' setup before Replace moves the mount after it; with `"later"` the mount moves after it without a setup.
- **A shaft mount** needs no mount setup: the record goes to the replacement with its joint as Replace kept it, without the old component's round face (its edit then uses the replacement's shaft frame, or a face picked anew).
