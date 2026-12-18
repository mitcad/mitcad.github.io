# A joint's X Offset and Y Offset

GitHub mitcad/. A `joint` puts origin `a` on origin `b`, and its `offset` moves it along the joint's z only (Joints): two rails joined at their edges, each origin at its edge's middle, could slide along the edge but not across it. Two more values move origin `a` across z:

- `joint` definitions and `add_joint` take `x_offset` and `y_offset` (lengths, values: numbers, parameters or expressions; slots `x_offset` and `y_offset`, parameters in the parameters table like `offset`'s). Each defaults to 0 and is written to the design file only when given; `edit_feature` changes them as any value.
- The joint holds when `frame_a = frame_b · motion(values) · Rz(angle) · T(x_offset, y_offset, offset) · flip`: the three offsets go along the joint's axes as `angle` turned them, before the flip and after the free motions, for every kind (they place the joint's frame; the free motions, their limits, `position` and `start` are as before).
- Unchanged: `offset`, `angle`, `flip`, a joint without the new fields (a design saved before them opens with both at 0 and the same placements), `as_built_joint`, `joint_origin` (its `offset` and `angle` stay the only ones), the joints the `.f3d` and other imports and BUILD make (offsets 0).

```json
{"cmd": "add_joint", "kind": "rigid",
 "a": {"occurrence": "Rail:1", "geometry": {"body": "F4.b0", "edge": "E{…|…}"}},
 "b": {"occurrence": "Base:1", "geometry": {"body": "F2.b0", "edge": "E{…|…}"}},
 "x_offset": 6, "y_offset": "4 mm", "offset": -30}
```
