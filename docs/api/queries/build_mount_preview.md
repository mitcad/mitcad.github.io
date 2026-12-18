# `build_mount_preview`

Previews mounting a component on a BUILD profile's side: where it goes, each hole the profile gets with its size, depth and screw length, and the warnings, without changing the design.

A query of [Mount Component: slots, hidden frames, the preview's move](../topics/mount-component-slots-hidden-frames-the-previews-move.md). Asked as `{"query": "build_mount_preview", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "at": {
    "from": "a",
    "occurrence": "O1",
    "offset": 100,
    "point": [
      10,
      1.5,
      150
    ]
  },
  "component": "Bracket",
  "hole": {
    "kind": "drill"
  },
  "query": "build_mount_preview",
  "repeat": {
    "count": 3,
    "distance": 120
  }
}
```

## Refusals and errors

- A straight edge that is no slot's is refused as a hole that is not round.
- `build_mount` refuses `setup` (`setup is for the preview only: give the component its mount setup first (build_mount_setup)`).
- A size that is no ISO metric size is refused in words.
- Any other is refused in words (`the chosen screw has no mounting frame or no sizes and lengths: choose another screw`), nothing changed.
- `build_mount_preview` of a mounted component previews it mounted again on its own occurrence with the fields given (all of them: the application sends what its panel holds, `side` the record's frame), as `build_mount_edit` would mount it, not refused as mounted already; `moved` is then the move from where it is now.
- `build_mount` still refuses a mounted component.

## In the reference

Additions to [Mount Component](../topics/mount-component.md):

- **A slot is one hole.** `build_mount_setup` and `build_mount_holes` take a slot (an oblong hole: two half round walls of the same radius joined by two straight edges on the face) by any of its edges, its arcs or its straight edges, or by either half round wall. It is one hole at the slot's centre (halfway between its arcs' centres), its width as its `diameter`; the edges of one slot picked together count once (a slot is not "a mount hole picked twice"). `build_mount_holes` lists each slot once, with `slot: true`, `face` one of its walls and no `edge`. A straight edge that is no slot's is refused as a hole that is not round.
- **Hidden frames.** The joint origins `build_mount_setup` makes and the construction points `build_mount` adds for the profile's holes are hidden as they are made (their light bulbs off, as `set_visibility`); points a mount reuses keep their setting.
- **The preview of a component without its setup.** `build_mount_preview` takes `setup: {face, holes}`, the picks `build_mount_setup` would take, for a component that has no mount setup yet: the preview reads them as that setup, with nothing changed. `build_mount` refuses `setup` (`setup is for the preview only: give the component its mount setup first (build_mount_setup)`). A component that has its setup ignores it.
- **The preview's move.** For a component already in the design, `build_mount_preview` also answers `moved`, the rigid move (three rows of four, as `world`) in the design's coordinates from where the component's occurrence is now to where the mount puts it, and `occurrence`, that occurrence's path from the root (`O1/O4`); an application draws the component's bodies there.

**Sizes, the first wall and the screws' rows.**

- `hardware.size` (`M10`): the screws' size instead of the one the component's hole is a clearance of. Without it a `hole.thread` gives the size (`M12x1.25` read as M12), also for a drilled hole's clearance and a slot nut; without either, the ISO 273 size of the hole (13.5 mm is M12). A size that is no ISO metric size is refused in words.
- `depth` `first_wall` reads the hole axis's crossings with the profile in their order from outside the side: the second is where it leaves the first wall, whatever the faces' orientation (a tube whose inner faces pointed into its material had its first leaving at the far wall, and the hole went through both walls). The third, where the axis enters the material again (a tube's far wall), holds a tapped hole's screw: its engagement is at most that distance less 1 mm (never less than the wall), and its length the next standard one up but no longer than its end 1 mm short of the far wall (else the longest standard one that is).
- `screw_part` with a configuration table of rows named by size and length (`M5x16`, `M5 x 16`): the row of the size and the length worked out, else of that size the shortest that is long enough and stops short of a far wall, else the longest that does, else the shortest; a row of only the size (`M5`) as it is. A part with rows but none of the size is a warning and taken as given. The hole's `screw_length` is the row's length.
- The ISO kinds without `screw_part` take their parts library row the same way (ISO 4762 M10 starts at 16, M24 at 40): the length worked out where the row exists, else the next one up that fits; a `length` given takes its row or the next one up. A size the part has no row of leaves the screws out with a warning, as before.
- A `screw_part` must have a `shaft` mount frame to be held by (its z along the shank, at the underside of the head) and rows of sizes and lengths, or one size and length its frame gives (the frame's `diameter` and `height`, a screw of one size: `height` is allowed on a shaft frame, its length from the frame to the tip). Any other is refused in words (`the chosen screw has no mounting frame or no sizes and lengths: choose another screw`), nothing changed. A screw of one size keeps its size and length: a hole of another size is a warning (`the chosen screw is 6 mm thick and the hole … is for M10: it is not resized`).
- With `first_wall`, each hole of `build_mount_preview` also answers `crossings`, the distances (mm) along its axis from the side where it meets the profile's faces, in their order: the depth is the second.
- A mount edited (`build_mount_edit`, and the preview of a mounted component) measures the first wall on the profile as it was before the mount's own first feature: its own holes are not walls it meets.
- `build_mount`'s `copy: true` (Shift+Mount's next side): a component mounted already has its occurrence pasted as a new component, which carries its mount setup, and the copy is mounted with the fields, in one undo step; the answer's `component` is the copy. A component not mounted yet is mounted itself.

**Editing a mount from its features.**

- `build_mounts` lists with each mounted component what its mount made: `occurrence` (the component's occurrence in the Build host, as `at.occurrence` names a path from it), `joint` (the joint that places it) and `adds` (its construction points and holes, `F12`, and its hardware, `C5`). An application opens the mount's panel on any of them and loads it from `mount`.
- `build_mount_preview` of a mounted component previews it mounted again on its own occurrence with the fields given (all of them: the application sends what its panel holds, `side` the record's frame), as `build_mount_edit` would mount it, not refused as mounted already; `moved` is then the move from where it is now. `build_mount` still refuses a mounted component.
- `build_mount_edit` takes null for `side`, `across`, `rotate`, `face`, `holes` and `hardware`: null clears what the record keeps (`side` is found from `at`'s pick again, no screws), a field left out is kept. The panel sends `hardware: null` when Screws is turned off and `side: null` with a new side pick.

## Also described in

- [Mount Component](../topics/mount-component.md)
- [Mount Component: Rivet nut holes](../topics/mount-component-rivet-nut-holes.md)
- [Mount Component: the preview of a repeat](../topics/mount-component-the-preview-of-a-repeat.md)
