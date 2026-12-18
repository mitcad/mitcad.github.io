# Sketch profiles of another component

A feature of one component may take the closed planar regions of a sketch of another component. A profile reference then carries the occurrence link it was picked at, as other references to another component's geometry do:

```json
{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
 "link": {"source": "O2", "target": "O3"}}
```

`source` is the occurrence path the region was picked at (one of the sketch's component), `target` the one the feature's component is seen at; an empty path (the root) is left out, as in other links. The sketch is evaluated in its own component and its frame moved into the feature's coordinates by `T = placement(target)⁻¹ · placement(source)` at the feature's point of the timeline, so the feature follows the sketch's edits and both occurrences' placements. The feature and its bodies stay in the feature's component (the active one for `add_feature`), the sketch in its own. Without `link` a profile is its own component's, as before, and a sketch of another component is refused as before (`Sketch1 is in Support; a feature of Avant cannot use it`). The `feature` query and the design file keep the link as given; designs saved before read unchanged.

- Where: `profiles` of Extrude, Revolve, Sweep, Patch, Emboss, Helix, Cell Grid, Sheet Face, Sheet Cut and Perforate's `outline`, a Flex item's `profile`, and a Loft's `profile` section (`{"type": "profile", "sketch": …, "region": …, "link": {…}}`).
- The regions of one sketch are picked at one place: a feature whose profiles of one sketch carry different links is refused (`the profiles of one sketch must be picked at one place of the design`).
- A link whose `source` no longer leads anywhere (the occurrence deleted) fails the feature (`the occurrence the profiles were picked at is no longer in the design`); one that leads to another component than the sketch's fails too (`… no longer shows their sketch`). Another occurrence is never taken in its place.
- A sketch on a curved face gives its profiles to features of its own component only (`a sketch on a curved face gives its profiles to features of its own component only`).
- The design policy counts the link as a reference: the feature's component needs `reference_others`, the sketch's `references_from_others` (a new feature that breaks it is refused, `Extrude1 in Avant cannot reference geometry of Support: …`).
- The feature's other picks in the same sketch (a Revolve's axis on one of its lines) are moved by the same link.
