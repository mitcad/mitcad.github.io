# Mirror of Components about the centre of the contents

The copy is now turned about the plane through the centre of the component's contents instead (the Mirror bullet of "Components in the patterns and Mirror"):

```json
{"type": "mirror", "objects": {"type": "components", "occurrences": ["O1/O3"]},
 "plane": "yz", "about_centre": true}
```

- **The rule.** The copy is `R ∘ P ∘ S_c`: `R` the mirror, `P` the source's placement in the mirror's component, `S_c` the reflection in the component's plane through `c`, the centre of the bounding box of its bodies and its occurrences' bodies at that point of the timeline (in its own coordinates; its origin when it has none), at right angles to the local axis least aligned with the mirror normal (X, then Y, then Z on a tie, as before). Two reflections: the placement stays rigid, and the `step` of the copy stays `[1, 0, 0]`. The copy fills the box the mirror image fills, whatever the plane (XY, XZ, YZ, a plane of another occurrence, `plane_occurrence`), and is the exact mirror image of a component symmetric about that plane. The mirror reads the component's bodies through the evaluation, so the copy follows when they change.
- **`about_centre`** (an option; `true`, `false` or left out) is the rule's version flag: a mirror of components added or edited by a command without it gets `true` (beside `settle_compute`); a design saved before has none and its copies stay where they were, turned about the component's origin plane, until the mirror is edited (joints on the copies keep their places on opening); an explicit `false` keeps the origin plane. A mirror of bodies, features or faces keeps none.
- **Unchanged.** Mirror of Bodies, Features and Faces; Rectangular, Circular and Path Pattern and Pattern at Points of components; the `.f3d` import's component mirrors (which mirror bodies); a Build mount's mirrored copy of a bracket centred on its origin.
