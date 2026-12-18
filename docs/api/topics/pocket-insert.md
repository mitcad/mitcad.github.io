# Pocket Insert

`add_feature`, `edit_feature` and their previews take a `pocket_insert` definition. The command seats the picked part occurrence with a rigid joint, cuts its pocket into the target and opens a sideways insertion slot. All three are computed as one timeline feature and undo step.

- `context`: the assembly that owns the feature, as a `component` and absolute `occurrence` path (an empty path denotes the root).
- `target`: the selected `body`, `component` and absolute `occurrence` path, as an explicit Combine Cut target. The target's own component or selected machined occurrence keeps the cut.
- `target_axis`: the target's circular hole rim, or an axis accompanied by `target_face`, the planar face that sets the zero of `offset`. Positive `offset` in millimetres goes into the hole or the picked face.
- `exit_face`: the planar face of the target the slot opens onto.
- `part_occurrence`, `part_face`, `part_axis`: the absolute path and the seating face and axis in that component's coordinates. The seat follows those references and the part's solid bodies on recompute.
- `angle`: about the target's inward axis, radians. `clearance`: the Combine Cut clearance in millimetres, applied to all sides of the tool. Both default to zero.
- `sweep_from`: `axis` (default) or `back`. `axis` reports when its start section misses part of the insertion silhouette. `back` clears the full insertion path. The section travels out along the exit face's normal, opposite the part's insertion direction.

An evaluated preview includes `pocket_insert_frame` with its `origin`, `x_axis`, `y_axis` and `z_axis` in design coordinates. The origin includes the offset and the axes describe the zero-angle position of the tool.
