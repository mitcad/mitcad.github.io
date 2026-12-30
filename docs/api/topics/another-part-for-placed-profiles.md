# Another part for placed profiles

`build_edit` with `part` makes placed profiles from another library part in their places, one (`component`) or several at once (`components`), whatever way they were placed:

```json
{"cmd": "build_edit", "components": ["C2", "C3"],
 "part": {"library": "example-profiles", "component": "p20x20-b6"}}
{"cmd": "build_edit", "component": "C4", "part": {"source": "S2"}, "parameters": {"finish": "\"black\""}}
```

- **Fields.** `part` is as `build_place`'s. `components` stands beside `component`, never with it, and takes `part`, `config` and `parameters` for all of them (without `part`: another row or other values of the parts they are made from). Any other field goes on one `component`; there it is edited after the part, in the same step.
- **All or nothing**, in one undo step (`Edit <name>`, or `Edit <n> components`). The order of `components` makes no difference. A member of a [spacing set](../topics/build-timber-construction.md#spacing-sets) brings the whole set along, with a warning.
- **What changes.** Profiles cut to length: the first one (at a point, on a plane or a face), on a side, on an end straight or at a corner, by two points, in parallel, in a spacing set, along an edge or a sketch line.
- **What stays.** The components, their occurrences, their places in the timeline and their joints with their offsets, `from`, `rotate`, `flip`, `tilt` and `limits`; end cuts and shared miters, joint conditions, machining, end caps, `grade`; the length with the parameter or the expression that drives it; the component's own properties and a name you gave. An automatic name follows the new designation. The other options start from the new part's defaults, then take `parameters`.
- **Another section.** Each profile is seated again as it stood: flush with an end stays flush, on the middle stays on the middle, a corner closes at its outer corner, a lying profile rests on its plane, a bound length ends at the new side, and a panel fills the opening. A member by two points whose length its points gave is cut back again to the members it runs between, also when only those change; its points go with the face it lies on. A length typed for it, or given in the command, stays. When the new part is not cut to the points' distance, or nothing is left between the members, the change is refused as placing it would be. A free one moved off its points since stays where it is, with its length.
- **What named the old profile's geometry follows** (joints, bound lengths, connectors, panels, mounted components, sketches, holes, cuts, ...): a mount frame by its name, as Replace Component pairs them ([How mount frames are paired](../topics/how-mount-frames-are-paired.md)), else by its side; a face by what it is in the section (its side, its slot and which of the slot's faces, a corner, an end), else by its place.

The answer:

| Field |  |
|---|---|
| `changed` | `part`, `config`, `parameters`, and what the other fields changed |
| `components` | each component: `component`, `name`, `changed`, `warnings` (a length outside the new part's limits, an option its rules moved) |
| `unmatched` | what has no counterpart: `feature`, `name`, `field` (which of its references; `length` for a bound length that no longer ends on anything) and `reason`, in words. The feature stays and fails until it is given other geometry; it is never moved to another face unasked |
| `warnings` | about what is on the profiles: a connector, a fastener or a cap whose `build` block does not list the new part's system stays where it is and is named here |

Refused in words, with nothing changed: a member of a timber frame (its parts are its `frame`'s), a part of another role or not cut to length, on either side of the change, `component` and `components` together, neither of them, and another field with `components`.

[`replace_component`](../topics/replace-component.md) of a placed profile by a library's profile cut to length is this change. Connectors are removed and connected again; screws and nuts are swapped with `build_swap_fasteners`.
