# Draft: Move Parting Line

`"move_parting_line": true` on a draft about a fixed plane keeps the drafted faces' size at their far end and leans them out towards the plane, so the part keeps its outside size and grows towards the plane instead of narrowing away from it:

```json
{"type": "draft", "body": "F1.b0", "faces": ["F1:side1", "F1:side3"],
 "plane": "xz", "angle": 0.0524, "symmetric": true, "move_parting_line": true}
```

Each side's faces turn about the plane parallel to the fixed plane through their farthest point along that side's pull direction, measured over all the side's drafted faces together (their tangent chain with them), so that the faces of one side stay flush where they meet; the angle and its sign mean what they mean about the plane.

- One-sided: about the faces' far end along the pull direction (after `flip`).
- `symmetric` and `angle2`: the body is split at the fixed plane as before and each side turns about its own far end, by `angle` and `angle2`. Where the sides grow by different amounts (unequal lengths either side of the plane, or two angles) they meet at the plane with a step face lying in it, named `<draft>:step` (pieces `#k`).

On an 88 x 88 x 12 mm block drafted 3 degrees about XZ on its sides at x = +-44, symmetric: the sides stay at +-44 at y = +-44 and reach +-(44 + 44 tan 3 deg) = +-46.306 at y = 0 (without the option they stay at +-44 at y = 0 and narrow to +-41.694 at the ends).

Refused with `fixed_edges` ("a draft about fixed edges turns its faces about those edges and cannot move the parting line") and with `parting_edges` ("a draft from a parting line cannot move the parting line; draft about a plane to move it"), by the model and the kernel. Written only when true, so drafts without it read and write as before. Copies in a pattern or mirror carry it: each copy's faces turn about their own far end.

The Draft command's check box Move Parting Line, in Fixed Plane while Fixed Edges is empty, writes it (app/COMMANDS.md "Draft: Move Parting Line").
