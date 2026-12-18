# A joint origin on a point aimed along a direction

A joint's origin on a point (a vertex, a sketch point, a construction point, the origin point or a fixed point) resolves to the point with its component's axes (Kinds and frames). Its `direction` turns that frame (GitHub mitcad/aiming a corner along one of its edges without a joint origin feature in the part):

```json
{"occurrence": "O2",
 "geometry": {"body": "F4.b0", "vertex": "V{…}"},
 "direction": {"geometry": {"body": "F4.b0", "edge": "E{…}"}, "reverse": true}}
```

- `direction.geometry` is a reference with an axis, of the component the origin's path ends in: a straight edge (from its start to its end), a circular edge, a sketch line, an origin, construction or fixed axis, or a cylindrical, conical or toroidal face (their axes as `resolve_axis` gives them). A plane, a point or a body is refused, and so is geometry of another component.
- The frame stays at the point; its z axis points along the direction (`reverse`: the other way) and its x axis is the default for that z (the model X projected across z, Y when z is along X), as any frame along an axis has it. `frame_override` then applies to the turned frame, and `offset`, `angle` and `flip` as for any origin.
- The direction is a reference, not a vector: when the point moves or the geometry turns, the next recompute moves or turns the frame with it. While a linked design is shown by its envelope, the direction's frame is kept with the origin's and its z axis used.
- A direction on another origin (a face, an edge, a plane) is refused ("a direction is only for an origin on a point"), and so is one in a constraint row's or a motion link's reference ("only a joint's origin on a point takes a direction"). Joints' and as-built joints' origins take it; origins without one resolve as before.
- `add_joint` and `add_as_built_joint` take `direction` in an origin; the `joint_frame` query takes `direction` beside `geometry`, so that a panel shows the turned frame before the joint exists; the `joints` query lists each side's `direction`.
