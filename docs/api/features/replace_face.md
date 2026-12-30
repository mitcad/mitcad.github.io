# `replace_face`

Replaces faces of any surface type with a target: a plane (`offset` moves it along its normal), a face of a body (any surface type; a face of the body itself too) or a body (all its faces, such as a…

A feature definition of type `replace_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › replace_face](../topics/feature-definitions.md#replace_face).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `tangent_chain` | boolean |  | `true` | no | (default true) also replaces the faces tangent to the replaced ones, such as the straight sides of a slot with its round end; replacing only the round end needs `"tangent_chain": false`. |
| `keep_appearances` | boolean |  | `false` | no | (default false, left out when false; the panel's Keep Appearances): the new face keeps the look of the target face or body it lies on ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"],
 "target": {"origin": [0, 0, 25], "normal": [0, 0, 1]}, "tangent_chain": true}
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"], "target": {"body": "F4.b0"}}
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"],
 "target": {"origin": [0, 0, 25], "normal": [0, 0, 1]}, "carry_tangent": true}
```

## In the reference

```json
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"],
 "target": {"origin": [0, 0, 25], "normal": [0, 0, 1]}, "tangent_chain": true}
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"], "target": {"body": "F4.b0"}}
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"],
 "target": {"origin": [0, 0, 25], "normal": [0, 0, 1]}, "carry_tangent": true}
```

Replaces faces of any surface type with a target: a plane (`offset` moves it along its normal), a face of a body (any surface type; a face of the body itself too) or a body (all its faces, such as a surface body; not the body itself: "the target: body … cannot replace its own faces"); sketch curves are refused ("the target must be a plane, a face or a body").

- The neighbours extend or shorten along their own surfaces to it; the new face is `<feature>:replace(<face>)` (pieces `#k`) and the neighbours keep their names.
- Planar faces onto a plane or a planar face move there. One tilted to the target moves past it everywhere, its whole outline (a round top's circle, not only its vertices), and is cut back to it, so a cylinder's top onto a slanted plane becomes the ellipse where they meet. Otherwise the region between the faces and the target, closed by the neighbours continued along their surfaces and by the target (when it is one face) continued along its own, is added to or removed from the body; B-splines continue by extrapolation, so their results are close, not exact.
- The target need not cover the faces' neighbourhood (it is continued); a face with the target on both sides goes to the nearer side (the smaller region).
- **Through the body**: faces replaced into the material up to the body's far side or past it (a pocket's floor onto the outside face under it, or onto a plane beyond that face) remove the region between them and the target as far as the body goes: the wall between goes and the opening is open, with no face of no thickness across it. Planar faces onto a plane or a planar face take this region too where the region they sweep reaches the body's surface. Of a face with the target on both sides, a region through the body counts only when the other side has none. A region that would add material past the body's other faces does not count (`the target passes beyond the other faces of the body`).
- **Past a face beside them**: planar faces onto a plane or a planar face whose move passes over a face that stays beside them (one sharing an edge with a moved face and lying wholly between its place and its new one along its normal, so that it would shrink to nothing or turn inside out) take the region between them and the target too, and that face goes with it. So a pocket's floor onto the top fills the pocket, and a shell's inner ceiling onto the rim 3 mm below it (or the rim onto the ceiling) removes the wall between them and joins the two in one face.
- **Onto a face of the same body**: the target face is continued past its edges on a copy of its surface (a B-spline extended along its open directions); where the target is a face of the replaced faces' own body (rib ends that stick out of a rounding replaced by that rounding), the body's faces on the target's surface move onto the continued copy too, so that the new faces merge with them: the merged face holds the target's name and the new face's (`F8:replace(…)`). Planar targets merge by their geometry.
- `tangent_chain` (default true) also replaces the faces tangent to the replaced ones, such as the straight sides of a slot with its round end; replacing only the round end needs `"tangent_chain": false`.
- `keep_appearances` (default false, left out when false; the panel's Keep Appearances): the new face keeps the look of the target face or body it lies on ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)).
- **`carry_tangent`** (default false, left out when false; the application's Replace Face leaves it off): with it and `tangent_chain` on, the faces the chain adds are not replaced by the target: they move with the faces replaced, by the same translation, and the faces outside the chain extend or shorten to them as Move Face's neighbours do. A block whose two long top edges are rounded, its top replaced by a plane above it: the top lies on the plane, the rounds are raised with it (same radius), and the long sides tangent to the rounds reach up to them; the volume grows by the block's section times the distance. The faces replaced must be flat, in one plane parallel to the target, which is a plane, a flat face or a body whose faces all lie in one plane; otherwise refused in words ("… only where the replaced faces are flat", "… only onto a target parallel to them", "… only onto a plane or a flat face"). Where no face is tangent to the faces replaced, the result is the plain replace's. The `.f3d` import sets it where the file's replace face has its tangent chain on.
- Refused: `the target does not meet the body where the faces are`, `the target splits the body`, `face … could not be replaced` (the target does not reach all of it), for planar faces onto a plane `the target is perpendicular to face …`, and, as for Offset Face, "the faces cannot be moved: the body rebuilt around them does not close up …".
