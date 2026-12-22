# Offsets measured from faces

A joint's X Offset, Y Offset and Offset (`x_offset`, `y_offset`, `offset`) are plain distances along the joint's axes. Each may instead be measured between two references: `offset_from` gives, per offset, a reference `a` on origin A's component and `b` on origin B's, and the offset's value is then the distance from `b` to `a` along the joint's axis of that offset. 0 mm keeps a face of each component flush, and it stays flush when a component's size changes, a parameter or an edit moving the faces:

```json
{"cmd": "add_joint", "kind": "rigid",
 "a": {"occurrence": "Box:1", "geometry": {"body": "F2.b0", "vertex": "V{…}"},
       "direction": {"geometry": {"body": "F2.b0", "face": "F2:bottom"}}},
 "b": {"occurrence": "Plate:1", "geometry": {"body": "F1.b0", "vertex": "V{…}"},
       "direction": {"geometry": {"body": "F1.b0", "face": "F1:top"}}},
 "x_offset": 0,
 "offset_from": {"x_offset": {"a": {"occurrence": "Box:1", "geometry": {"body": "F2.b0", "face": "F2:side3"}},
                              "b": {"occurrence": "Plate:1", "geometry": {"body": "F1.b0", "face": "F1:side3"}}}}}
```

- **References.** Each of `a` and `b` is an origin as a joint's `a` and `b` take it (`occurrence`, `geometry`), on the same occurrence path as the origin of its side: a planar face, an origin or construction plane, a joint origin, a point (a vertex, a sketch point, a construction point), a circle (its centre) or an axis. A face or a plane must be square to the offset's axis (its normal along it), an axis across it; a point or a circle's centre counts as it is.
- **Solved in closed form.** With `frame_a = frame_b · Rz(angle) · T(shift) · flip` (the free motions at 0) and `p_a`, `p_b` the references' points in their components (`L_a`, `L_b` the origins' frames there), the plain offset along axis `e` is `value − (flip · L_a⁻¹ · p_a)·e + (Rz(−angle) · L_b⁻¹ · p_b)·e`. It does not depend on where the components are, so a recompute after a size change keeps the distance without a solve.
- **Refusals, in words.** `X Offset: the face on Box:1 is not square to the joint's X axis` (`edge`, `sketch line`, `plane`, `axis` the same), `X Offset: the face on Box:1 is curved: pick a planar face, a point, a circle's edge or an axis`, `Y Offset: the reference on side A is on another component than origin A: pick it on origin A's component`, `… takes no direction and no frame override`, `… is no face, plane, point, circle or axis`. A reference Replace Component or a linked file found no match for fails the joint: `X Offset: the geometry the offset is measured from is gone: …; pick it again in Edit Joint`.
- **Through the design's changes.** The references are carried as the origins are: Move Features, Reparent, Replace Component (its slots `x_offset_from: a` and so on), a linked design read again and its envelope, the design file. A design linked with its components fixed takes the plain offsets the joint was placed with.
- **The joints query** lists each offset's `offset_from` (`a` and `b` as the sides are listed) and `offsets`: the plain offsets the joint is placed with.

## The joint_offset_snaps query

`{"query": "joint_offset_snaps", "a": <origin>, "b": <origin>, "field": "x_offset", "angle": 0, "flip": false, "from": {"a", "b"}, "component": "Root"}` gives where a drag of one offset of a joint being made or edited lies flush: `{"snaps": [{"value", "a", "b"}], "shift"}`. Each snap is the plain offset (mm) at which a planar face of side A's component square to the offset's axis lies in the plane of a parallel planar face of side B's component, with the two faces (`a`, `b`: `occurrence` path and `geometry`), sorted, each value once; `shift` is what the offset's reference now (`from`, left out for a plain offset) adds to its value, so that a panel shows a snap at `value − shift`. `field` is `x_offset`, `y_offset` or `offset`; `angle` (radians) and `flip` as the joint has them; `component` where the origins' paths start (the active one when left out). Errors: `field: … is none of x_offset, y_offset and offset`, `angle must be finite`, an origin's error prefixed with `a:` or `b:`.

```json
{"query": "joint_offset_snaps", "a": {"occurrence": "Box:1", "geometry": "xy"}, "b": {"occurrence": "Plate:1", "geometry": "xy"}, "field": "x_offset", "angle": 0, "flip": true}
→ {"snaps": [{"value": 40, "a": {"occurrence": "Box:1", "geometry": {"body": "F2.b0", "face": …}},
              "b": {"occurrence": "Plate:1", "geometry": {"body": "F1.b0", "face": …}}}],
   "shift": 0}
```

The Joint panel asks it once per state its handles are made in: a drag of an offset's arrow snaps to these places within 10 px, and released there the row takes the two faces as its reference at 0 mm (app/COMMANDS.md, "Joint: face points, offsets from faces and icon rows"). A row measured from two planar faces at a distance d other than 0 also snaps at each `value − shift + d`, where that snap's faces lie d apart measured the same way, and released there takes them at d (from the same answer, no other query).
