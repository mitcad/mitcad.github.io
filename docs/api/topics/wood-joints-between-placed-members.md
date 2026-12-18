# Wood joints between placed members

A [Wood Joint](../topics/wood-joint.md) or a [Mortise and Tenon](../topics/mortise-and-tenon.md) may join timber members placed as components of their own, as Build places each member: a component with the member's body, placed once. Each part is named by its body and, when the body is not one of the feature's own component, by the occurrence path from the feature's component to the body's (`"O1/O4"`):

| Feature | The first part's path | The second part's path |
|---|---|---|
| `wood_joint` | `body_occurrence` (of `body`, whose end face `face` is) | `other_occurrence` (of `other`) |
| `mortise_tenon` | `body_occurrence` (of `body`, the tenon's) | `mortise_occurrence` (of `mortise_body`) |

```json
{"type": "wood_joint", "kind": "dado", "body": "F23.b0", "face": "F23:side1",
 "other": "F24.b0", "depth": 6, "body_occurrence": "O1", "other_occurrence": "O2"}
{"type": "mortise_tenon", "body": "F29.b0", "face": "F29:side1", "mortise_body": "F30.b0",
 "width": 40, "thickness": 8, "length": 25, "body_occurrence": "O5", "mortise_occurrence": "O6"}
```

Both paths are left out (empty) for bodies of the feature's own component, as before. The feature goes into a component that holds both occurrences (the application puts it in the deepest one, the root for members placed side by side there: `add_feature`'s `component`). It reads each part in its component, moved into the feature's coordinates by the placements on its path at the feature's point of the timeline, so the joint is made where the design shows the members. What it makes of each part (a grown end or tenon, a housing, groove, slot or mortise, the holes of loose pieces, the pieces a cut splits off) is moved back into the part's coordinates and stays in the part's component under the part's ids; the members keep their components and placements, and nothing else changes. Loose pieces (dowels, loose tenons, biscuits, splines, keys) are bodies of the feature's component. An edit builds both members again, and an undo takes the feature back in one step.

Each component on a path must be placed once and not be linked: the feature changes the component's definition, which every placement would show. Refused in words: "a part of the joint is in a component placed more than once, and the joint would change every placement of it", "a part of the joint is in a linked component, which this design cannot change", and a path that no longer leads to the body's component, "a part of the joint is no longer placed where it was picked; pick it again". When an occurrence on a path moves into another component inside the feature's component, the path follows it; a copy of the occurrences with the feature names the copies.
