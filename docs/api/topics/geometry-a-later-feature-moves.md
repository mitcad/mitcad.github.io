# Geometry a later feature moves

While a sketch edit holds the placements (`set_marker` with `hold_placements`, [Where a sketch edit shows the components](../topics/where-a-sketch-edit-shows-the-components.md)), a feature after the sketch, a joint or a Move, may move another component relative to the sketch's. A linked projection of its geometry would have it where it is before that feature, away from where it is shown. So, for the two components' geometry only when such a feature moves one against the other (by more than the model's tolerance):

- `plane_geometry` (in the plane, `out_of_plane` and `section`) lists the geometry where the design shows it, and its key follows.
- `sketch.project` without `linked` makes the curves where the geometry is shown. `keep_source` remembers no source: linked later, they would leave that place.
- `sketch.project` with `linked` is refused (`a later feature, such as a joint, moves the picked geometry relative to the sketch's component, …: project it without Projection Link`), as a linked end of `sketch.blend_curve` on a model edge is. With `unlink_if_moved` true it is made as without `linked`, and `notes` (`note_messages`) say so. `position` (a saved Position) places both components itself: no change.
- `sketch3d.add_point`, `sketch3d.add_line`, `sketch3d.add_arc` and `sketch3d.attach` refuse such a source; with `unlink_if_moved` true the source is left out, the point stays where the command gives it, and `notes` say so (`sketch3d.attach` then changes nothing). `sketch3d.include` and `sketch3d.replace_reference` refuse it.

```json
{"cmd": "sketch.project", "sketch": "F5", "source": "E{F2:end(…)|F2:side(…)}",
 "body": "F2.b0", "occurrence": "O1", "linked": true, "unlink_if_moved": true}
→ {"entities": ["p1", "p2", "c3"], "notes": ["projected where it is shown, …"], …}
```

The curves are then on the geometry in the finished design too. Projections the design already has are not changed. Without held placements (the marker moved without `hold_placements`, or at the end of the timeline) `sketch.project` works as before.
