# Mount Component: patterns, the features of a mount

**A pattern of a mounted component.** `build_mount_edit` with `pattern` (and no other field) mounts a copy of the component wherever a pattern puts one:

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

**The features of a mount.** `build_mounts` lists with each mount its `joint`, the `features` it added (the linked points first, then the holes; the application's timeline marks them while the mount is out of date) and the `set` it is a copy in (null for none).

**A feature's place.** The `feature` query answers `index`: the feature's place in the timeline the user sees, as `reorder_feature` takes it.
