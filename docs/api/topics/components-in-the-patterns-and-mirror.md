# Components in the patterns and Mirror

```json
{"type": "rectangular_pattern",
 "objects": {"type": "components", "occurrences": ["O2", "O5/O7"]},
 "direction1": {"axis": "F12", "occurrence": "O9", "quantity": 3, "distance": 40},
 "direction2": {"axis": "y", "quantity": 2, "distance": 15},
 "distance_type": "extent", "context": ""}
{"type": "circular_pattern", "objects": {"type": "components", "occurrences": ["O2"]},
 "axis": "z", "quantity": 6, "angle": 6.283185307179586}
{"type": "path_pattern", "objects": {"type": "components", "occurrences": ["O2"]},
 "path": {"type": "sketch_curve", "sketch": "F4", "curve": "c1"}, "path_occurrence": "O9",
 "quantity": 3, "distance": 60, "distance_type": "extent"}
{"type": "mirror", "objects": {"type": "components", "occurrences": ["O2"]},
 "plane": "yz", "plane_occurrence": "O9"}
{"type": "rectangular_pattern",
 "objects": {"type": "components", "occurrences": ["O3", "O4", "O5"]},
 "direction1": {"axis": "x", "quantity": 2, "distance": 20}, "distance_type": "spacing",
 "follow": {"feature": "F7", "occurrence": "O1"}}
```

GitHub mitcad/. `objects` of a Rectangular, Circular or Path Pattern or a Mirror may be `components`, as Pattern at Points' (absolute occurrence paths, each once, none containing the feature's component): each copy is an occurrence of the source's component (a shared definition, no new bodies), placed in the feature's component at `element ∘ source placement`, the source placement carried into the feature's component through `context` (the absolute path of the occurrence that places the feature's component; omitted: its first placement).

- **References on other occurrences**: `direction<n>.occurrence`, `axis_occurrence`, `axis2.occurrence`, `path_occurrence` and `plane_occurrence` name the absolute path of the occurrence whose component the axis, path or plane is geometry of (omitted: the feature's component). A path on another occurrence is lines and arcs of a sketch (`sketch_curve`, `curves`); its elements are worked out in the sketch's component and conjugated into the feature's. The check refuses a reference whose sketch or construction feature is not in the component its occurrence places (`check_components`).
- **Mirror**: a copy is the same component, so its placement must stay rigid: the mirror image `R ∘ P` of the source's placement `P` is reflected again in the component's own plane through the centre `c` of its contents (the bounding box of its bodies and of its occurrences' bodies at that point of the timeline, in its own coordinates; its origin when it has none) at right angles to the local axis whose image is least aligned with the mirror normal (X before Y before Z on a tie): `R ∘ P ∘ S_c`, `S_c = T(c) ∘ S ∘ T(−c)` (`mirrored_placement`). The copy fills the box the mirror image fills and follows when the contents change; a component symmetric about that plane is its exact mirror image, any other comes out turned. A part at (20, 0, 0) with a 10 mm box from its origin, mirrored in YZ: the box at x −30..−20, y 0..10, the part turned half a turn about Z, its origin at (−20, 10, 0). `about_centre` is the version flag of this rule: a mirror of components added or edited without it gets `true`; one saved before (without it) reflects in the component's origin plane (`c` the origin) until it is edited, and so does an explicit `false`.
- **Follow** (`follow`, the three patterns): the copies go to the instances of an earlier Rectangular, Circular or Path Pattern or Pattern at Points (`feature`), in the component `occurrence` places (omitted: the feature's own): at each active element `T` of it (suppressed elements left out, the feature's own `suppressed_elements` too, by the followed pattern's numbers) the copy is `W ∘ T ∘ W⁻¹ ∘ P`, `W` that occurrence's placement in the feature's component. A fastener set grouped at the original hole is so placed at every other hole and follows the hole pattern's spacing, quantity, suppressed elements and the plate's placement; none lands on the original. The feature's own directions, axis or path are kept but unused. A mirror cannot be followed, nor a pattern whose copies are scaled (`… scales or mirrors its copies`). The followed pattern is not a reference: deleting it is allowed, and the feature then fails with `the pattern the components follow is no longer in the design` and keeps no copies; it must come before the feature in the timeline.
- **Identity**: the copies are definition-state occurrences owned by the feature, keyed by `pattern: {"feature", "source", "step": [i, j, k]}` in the design file (Pattern at Points' keep `target`): the copy's steps along the directions (turns about the axes, steps along the path; a mirror's `[1, 0, 0]`; following, the followed pattern's steps, a Pattern at Points' n-th target `[n, 0, 0]`). A definition whose copies cannot be numbered now keeps none. The recompute places them (never cached or stored); one it does not place is not in the design. A missing source or reference fails the feature in words (`a component the pattern repeats is no longer in the design`) without stale copies.
- **Refused**: `scale`, `scales`, `scale_center`, `combine`, `combine_any`, `skipped_copies`, `inner_elements` (`copies of components cannot be scaled`, `… joined`, `… skipped`) and Distance Type `to_object` (`a pattern of components is spaced by Spacing or Extent`); `compute` and `cell_names` are ignored. The occurrence fields, `context` and `follow` on bodies, features or faces: `references on other components and followed patterns are for patterns of components`.
