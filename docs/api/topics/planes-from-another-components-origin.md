# Planes from another component's origin

A construction plane's definition names origin datums (`"xy"`, `"y"`) of its own component. `"origin_links"` names those of another component instead: an `OccurrenceLink` per origin datum, keyed by its id, as `datum_links` is keyed by a datum feature ([Geometry of other components](../topics/feature-definitions.md#geometry-of-other-components)). An origin datum listed there is the linked component's (the root's, with no `source`), moved into the plane's coordinates by the placements at the plane's point of the timeline; one not listed stays the plane's own component's. A plane at an angle about the root's Y axis from the root's XY plane, made in a component placed through occurrence O1:

```json
{"cmd": "add_feature", "def": {"type": "construction_plane",
 "definition": {"type": "angle", "line": "y", "angle": "45 deg", "plane": "xy"},
 "origin_links": {"xy": {"target": "O1"}, "y": {"target": "O1"}}}}
```

A link of an origin datum the definition does not use is refused ("the link of the origin XZ names nothing the plane uses"), and so is an id that is no origin datum. The links follow reparenting and copies as `datum_links` do, go to the replacement's component or are marked in Replace Component ([Replace Component](../topics/replace-component.md)), count as references for the design policy, and make the plane `fixed` where it is when its component is saved on its own with the linked component outside. The `.f3d` import writes them for a plane at an angle picked in the assembly about another component's origin axis (the decoder's `_f3d_origin_component` of the axis, the component whose origin it is), where the plane's own origin planes do not give the file's stored plane: the first reading in the stored plane's place is kept, the own origin planes before that component's, so a plane that lies there without links takes none.
