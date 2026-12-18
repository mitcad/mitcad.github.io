# Replace face carrying its tangent chain

`replace_face` takes `carry_tangent` (default false, left out of stored definitions when false). With it and `tangent_chain` on, the faces the tangent chain adds (those joined to the faces replaced through smooth edges, and so on) are not replaced by the target: they move with the faces replaced, by the same translation, and the faces outside the chain extend or shorten to them as Move Face's neighbours do.

```json
{"type": "replace_face", "body": "F2.b0", "faces": ["F2:end(…)"],
 "target": {"origin": [0, 0, 25], "normal": [0, 0, 1]}, "carry_tangent": true}
```

- A block whose two long top edges are rounded, its top replaced by a plane above it: the top lies on the plane, the rounds are raised with it (same radius), and the long sides tangent to the rounds reach up to them (a side parallel to the motion, moved along itself, is the same side, longer). The volume grows by the block's whole section times the distance. Below the top, the same downwards.
- The faces replaced must be flat, in one plane parallel to the target: a plane, a flat face, or a body whose faces all lie in one plane (a flat surface body). Other faces or targets are refused in words ("… only where the replaced faces are flat", "… only onto a target parallel to them", "… only onto a plane or a flat face").
- Where no face is tangent to the faces replaced, the result is the plain replace face's.
- Names as before: the faces replaced become `<feature>:replace(<face>)`; the chain's other faces and the neighbours keep theirs.
- Without `carry_tangent` (the application's Replace Face) nothing changes: the tangent chain's faces are replaced by the target.
