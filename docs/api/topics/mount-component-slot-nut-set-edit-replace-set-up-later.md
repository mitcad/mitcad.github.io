# Mount Component: slot nut, set edit, Replace set up later

Follow-up of "Mount Component" above.

**The slot nut chosen.** A `slot_nut` hole with `hardware` and no `hardware.slot_nut` gets the slot nut of the profile's system from the component libraries on this computer, as a connector's library names its nut: a `fastener` made for the profile's `system` (the pickers' rule of `library_build_candidates`) and held by a `slot` frame, in its row named by the screw size (`M5`), else one without rows whose name gives that size (`T-nut B8 M5`); the pickers' best first. Without one (a profile of no system, no such nut fetched) the hole gets the screw alone and a warning in words (`no slot nut of the profile's system in M5 is in the component libraries on this computer: ...`). The model reads the libraries through its resolver's `build_parts` (`LinkResolver`; the library, url, version, component, name, `build` block and rows; a resolver that cannot list its libraries has none), which `mitcad-vcs` answers from the clones the pickers read, never fetching.

**A repeated set edited as one.** `build_mount` with `repeat` keeps the `repeat` (`count`, `distance`) in the first mount's record (`mount`, as `build_mounts` lists it). `build_mount_edit` with `repeat` edits the whole set, given any of its mounts:

```json
{"cmd": "build_mount_edit", "component": "Bracket", "repeat": {"count": 4, "distance": 120}}
```

- `count` (1 or more, at most 1000) and `distance` (mm, a number or an expression), each kept when left out; a mounted component of no set becomes the first of one.
- The first mount is mounted again with the other fields given, then each copy k at the first's offset plus k times the distance (towards end B from end A, towards end A from end B), with the first's fields: the copies there edited in place (the same components, points and holes), more made as `build_mount`'s repeat makes them (Paste New), those no longer counted removed with what they added (`build_remove`). Count 1 leaves the first alone and drops its `repeat`. One undo step `Edit <name>`; the answer's `copies` lists the set, the first first.
- Without `repeat`, `build_mount_edit` edits the one mount as before.
- The application's Mount Component runs this command for its Count and Spacing ("Mount Component: the preview of a repeat"); its Rectangular Pattern of a mounted component sends `pattern` since then (app/COMMANDS.md, "Mount Component: copied with an array").

**Replace set up later.** `replace_component` takes `mount_setup` for a mounted component whose replacement has no mount setup:

- `"later"`: the replacement takes the Build record (and keeps the joint, points and holes as Replace left them), with the warning `<name> has no mount setup yet: ...`; the answer has `mount_setup_needed: true`. `build_mount_edit` on it once it has a setup mounts it again (the same points and holes, new diameters).
- `{"face": ..., "holes": [...], "name": ...}`: picks on the replacement's bodies, as `build_mount_setup`'s; the setup is made on it in the same undo step and it is mounted again at once.
- Left out, such a replacement is refused in words as before. A replacement that has a setup ignores `mount_setup`.
- A replacement of the design (`with`) gets the picks' setup before Replace moves the mount after it; with `"later"` the mount moves after it without a setup. A mount done again (`build_mount_edit`, Replace's step) first moves its joint, points and holes after the component's own features when some of those come later (its setup given afterwards), in the same undo step.

**Holes out of date.** The application marks the components that `build_mounts` lists `out_of_date` and offers `build_mount_refresh` (app/COMMANDS.md).
