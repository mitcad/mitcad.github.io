# `weld`

A weld between two parts in the 3D model: a fillet, a groove, spots or a stake weld, its bead a solid body or cosmetic curves.

A feature definition of type `weld` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › weld](../topics/feature-definitions.md#weld).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kind` |  |  |  |  | `fillet`, `groove`, `spot` or `stake` (the table below). |
| `body`, `other` |  |  |  |  | the first part and the second; they must differ, but for a groove along a part's own seam ([Groove welds along seams and gaps](../topics/groove-welds-along-seams-and-gaps.md)). |
| `edges` |  |  |  |  | the joint edges to weld, names on the first part; left out: found on the parts as they are at the weld's point of the timeline (per kind, below), so that the weld follows the parts when they change or move. |
| `size` | value | mm |  |  | (mm, more than 0, at most 1000): the leg, depth, nugget diameter or width, by kind. |
| `leg2` | value | mm |  |  | (mm, `fillet` only, more than 0, at most 1000): the leg along the second part (z2); `size` is then the leg up the first part (z1). |
| `penetration` | value | mm | `0` | no | (mm, `fillet` only, 0 to 1000, default 0): how far the bead reaches under the first part from the joint edge (s), along the second part's face; its side goes straight from there to the end of the leg up the first part. |
| `side` |  |  |  | no | `arrow` (default) welds the edges listed; `other` the joint edges across the first part from them (on the same contact face, running the same way, facing the other way: a tee's other side, a plate's… |
| `length`, `pitch` | value | mm | `four diameters` | no | (mm): an intermittent weld (`fillet`, `groove`, `stake`): welds `length` long, their middles `pitch` apart (more than `length`), centred along each joint edge; a joint edge shorter than one weld is welded whole. |
| `angle` | value | rad | `60°` | no | (radians, `"60 deg"`; groove only): the included angle, half of it in each part, default 60°, 0 to 170°. |
| `bevel1`, `bevel2` | value | rad |  |  | (radians, `"30 deg"`; groove only, both or neither, not with `angle`): the bevel angles in the first and the second part, each from square to the part's surface, 0 to 85°; 0 leaves that part's side square. |
| `root_gap` | value | mm | `0` | no | (mm, groove and fillet, default 0): how wide a groove's root is, half of it on each side of the joint (the contact face); across a seam the gap itself is the least. |
| `root_gap1`, `root_gap2` | value | mm | `0 each` | no | (mm, groove only, not with `root_gap`, default 0 each): the root gap on each side by itself, from the joint to the groove's root in the first part (g1, on `bevel1`'s side) and in the second (g2). |
| `bevel_height` | value | mm | `0` | no | (mm, `fillet` only, 0 to `size`; left out: `size`), `gap_height` (mm, `fillet` only, 0 to `bevel_height`, default 0), `gap_depth` (mm, `fillet` and `groove`, up to 1000; left out: `penetration`, a… |
| `bead` |  |  |  | no | `solid` (default) makes the bead a new body of the feature (the pieces of a weld united); `cosmetic` makes no body and changes no part: the weld's runs (a spot's circle) are the feature's curves,… |
| `process` |  |  |  |  | the welding process, an ISO 4063 number (`"135"`) or a word, 1 to 200 characters; a weld symbol's tail. |
| `links` |  |  |  |  | a part of another component (a BUILD frame's member) is read where it is seen, one occurrence link per such body (`{"source": <its occurrence path>, "target": <where the weld's component is seen>}`,… |
| `other_link` |  |  |  |  | where the second part is seen, in place of its link in `links`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 5, "process": "135"}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 6, "leg2": 4, "penetration": 1}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 4,
 "edges": ["E{F2:side0|F2:side1}"], "side": "both", "length": 30, "pitch": 50}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 6,
 "edges": ["E{F2:side1|F2:top}"], "angle": "60 deg", "root_gap": 2}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 8,
 "edges": ["E{F2:side1|F2:top}"], "bevel1": "30 deg", "bevel2": "15 deg", "root_gap1": 1, "root_gap2": 2}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 6, "leg2": 4, "penetration": 2,
 "bevel_height": 4, "gap_height": 1, "gap_depth": 4, "contour": "convex", "contour_height": 1}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 6,
 "edges": ["E{F2:side1|F2:top}"], "bevel1": "30 deg", "bevel2": "15 deg", "root_gap1": 1, "root_gap2": 2,
 "gap_depth": 8, "fill_gap": false, "contour": "convex", "contour_height": 1, "cap_overlap": 1}
{"type": "weld", "kind": "spot", "body": "F2.b0", "other": "F1.b0", "size": 5, "pitch": 25}
{"type": "weld", "kind": "stake", "body": "F2.b0", "other": "F1.b0", "size": 3, "bead": "cosmetic"}
{"type": "weld", "kind": "fillet", "body": "F5.b0", "other": "F3.b0", "size": 4,
 "links": {"F5.b0": {"source": "O3"}, "F3.b0": {"source": "O1"}}}
```

## In the reference

A weld between two parts in the 3D model: a fillet, a groove, spots or a stake weld, its bead a solid body or cosmetic curves.

```json
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 5, "process": "135"}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 6, "leg2": 4, "penetration": 1}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 4,
 "edges": ["E{F2:side0|F2:side1}"], "side": "both", "length": 30, "pitch": 50}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 6,
 "edges": ["E{F2:side1|F2:top}"], "angle": "60 deg", "root_gap": 2}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 8,
 "edges": ["E{F2:side1|F2:top}"], "bevel1": "30 deg", "bevel2": "15 deg", "root_gap1": 1, "root_gap2": 2}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 6, "leg2": 4, "penetration": 2,
 "bevel_height": 4, "gap_height": 1, "gap_depth": 4, "contour": "convex", "contour_height": 1}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 6,
 "edges": ["E{F2:side1|F2:top}"], "bevel1": "30 deg", "bevel2": "15 deg", "root_gap1": 1, "root_gap2": 2,
 "gap_depth": 8, "fill_gap": false, "contour": "convex", "contour_height": 1, "cap_overlap": 1}
{"type": "weld", "kind": "spot", "body": "F2.b0", "other": "F1.b0", "size": 5, "pitch": 25}
{"type": "weld", "kind": "stake", "body": "F2.b0", "other": "F1.b0", "size": 3, "bead": "cosmetic"}
{"type": "weld", "kind": "fillet", "body": "F5.b0", "other": "F3.b0", "size": 4,
 "links": {"F5.b0": {"source": "O3"}, "F3.b0": {"source": "O1"}}}
```

- `kind`: `fillet`, `groove`, `spot` or `stake` (the table below).
- `body`, `other`: the first part and the second; they must differ, but for a groove along a part's own seam ([Groove welds along seams and gaps](../topics/groove-welds-along-seams-and-gaps.md)).
- `edges`: the joint edges to weld, names on the first part; left out: found on the parts as they are at the weld's point of the timeline (per kind, below), so that the weld follows the parts when they change or move. An edge may be named by a whole face that lies in pieces (a round end crossed by the other part's closing line); the weld and the [`welds`](../topics/queries.md#welds) query have it by the part's own name for it, between the piece and the other face.
- `size` (mm, more than 0, at most 1000): the leg, depth, nugget diameter or width, by kind.
- `leg2` (mm, `fillet` only, more than 0, at most 1000): the leg along the second part (z2); `size` is then the leg up the first part (z1). Left out: as long as `size`.
- `penetration` (mm, `fillet` only, 0 to 1000, default 0): how far the bead reaches under the first part from the joint edge (s), along the second part's face; its side goes straight from there to the end of the leg up the first part. A solid bead takes what lies in the first part out of it, so that part must then be one of the weld's own component; a cosmetic bead changes no part.
- `side`: `arrow` (default) welds the edges listed; `other` the joint edges across the first part from them (on the same contact face, running the same way, facing the other way: a tee's other side, a plate's far surface); `both` both, a groove then a double groove each `size` deep. Without `edges` a fillet welds every joint edge and `side` only says how its weld symbol reads; another kind starts from the longest edge. Spot and stake welds have no other side.
- `length`, `pitch` (mm): an intermittent weld (`fillet`, `groove`, `stake`): welds `length` long, their middles `pitch` apart (more than `length`), centred along each joint edge; a joint edge shorter than one weld is welded whole. A spot weld takes `pitch` only (default four diameters).
- `angle` (radians, `"60 deg"`; groove only): the included angle, half of it in each part, default 60°, 0 to 170°.
- `bevel1`, `bevel2` (radians, `"30 deg"`; groove only, both or neither, not with `angle`): the bevel angles in the first and the second part, each from square to the part's surface, 0 to 85°; 0 leaves that part's side square.
- `root_gap` (mm, groove and fillet, default 0): how wide a groove's root is, half of it on each side of the joint (the contact face); across a seam the gap itself is the least. A fillet's is the widest gap between the parts that it is laid across (below), not with `penetration`.
- `root_gap1`, `root_gap2` (mm, groove only, not with `root_gap`, default 0 each): the root gap on each side by itself, from the joint to the groove's root in the first part (g1, on `bevel1`'s side) and in the second (g2). The root is as wide as both, and the groove opens `root_gap1 + size · tan(bevel1)` into the first part at the surface, `root_gap2 + size · tan(bevel2)` into the second. A `root_gap` of 2 is the same groove as 1 and 1.
- `bevel_height` (mm, `fillet` only, 0 to `size`; left out: `size`), `gap_height` (mm, `fillet` only, 0 to `bevel_height`, default 0), `gap_depth` (mm, `fillet` and `groove`, up to 1000; left out: `penetration`, a groove's `size`), `fill_gap` (default `true`), `contour` (`flush`, `convex`, `concave`), `contour_height` (mm, 0 to 1000) and `cap_overlap` (mm, `groove` only, 0 to 1000, default 0): [Gap, bevel height and contour of a weld](../topics/feature-definitions.md#gap-bevel-height-and-contour-of-a-weld).
- `bead`: `solid` (default) makes the bead a new body of the feature (the pieces of a weld united); `cosmetic` makes no body and changes no part: the weld's runs (a spot's circle) are the feature's curves, drawn in the view and listed by the `feature_curves` query as an Intersection Curve's are; drawing views draw the bead's outline ([Welds along curves, cosmetic beads on drawing views](../topics/welds-on-drawing-views.md)).
- `process`: the welding process, an ISO 4063 number (`"135"`) or a word, 1 to 200 characters; a weld symbol's tail.
- `links`: a part of another component (a BUILD frame's member) is read where it is seen, one occurrence link per such body (`{"source": <its occurrence path>, "target": <where the weld's component is seen>}`, as `derive`'s; [Geometry of other components](../topics/geometry-of-other-components.md)). The bead is a body of the weld's own component.
- `other_link`: where the second part is seen, in place of its link in `links`. Two copies of one component are one body, which has one link there: `body` and `other` are then the same, `links` has the first copy and `other_link` the second, and each kind welds them as two parts:

```json
{"type": "weld", "kind": "groove", "body": "F3.b0", "other": "F3.b0", "size": 3, "angle": 0,
 "links": {"F3.b0": {"source": "O2"}}, "other_link": {"source": "O1"}}
```

The first part (`body`) meets the second (`other`) along **joint edges**: edges of the first part that lie on the second (within 0.01 mm, the import's geometric tolerance), where the first part's contact face lies against the second part's material. At a joint edge the first part's contact face (its outward normal into the second part) meets its side face (a fillet with a `root_gap` also takes edges that lie off the second part by an even gap no wider than that); `d1` runs from the edge along the second part's face, away from the first part, and `d2` up the side face, away from the second part.

| `kind` | `size` | What it makes |
|---|---|---|
| `fillet` | the leg | a triangular bead in the corner between the parts, its legs `size` along `d2` and `leg2` along `d1`, reaching `penetration` under the first part; without `edges`, every joint edge where a fillet fits (all round a profile's end; an edge facing into a hollow the part closes round, such as a tube's bore, is left out); a continuous fillet is wrapped round the joint's convex corners (its section revolved about the corner) |
| `groove` | the depth | a butt joint's preparation: a V of the included `angle` or of the two bevel angles (all 0 for a square groove, which without a root gap is as wide as the gap between the parts) opened by `root_gap`, half on each side of the contact face, or by `root_gap1` and `root_gap2`, `size` deep from the side face's surface; a solid groove weld cuts the preparation out of both parts (both must then be parts of the weld's own component; a square groove that only fills the gap between them cuts nothing and joins parts of other components too, by `links`) and its bead fills it; without `edges`, along the joint's longest edge; parts that do not meet face to face are welded across the gap between them ([below](../topics/groove-welds-along-seams-and-gaps.md)) |
| `spot` | the nugget's diameter | resistance spots on a lap joint, nuggets `size` across and half as high centred on the faying surface, one diameter in from the joint edge, `pitch` apart, centred along it and at least one diameter from its ends; without `edges`, along the joint's longest edge |
| `stake` | the width | a weld through the second part into the first (a web welded through a flange from its far side): `size` wide, centred on the first part's thickness at the joint, through the second part and `size` into the first; without `edges`, along the joint's longest edge |

A straight weld is its section extruded along its joint edge, a round one (a round tube's end) the section revolved about the circle's axis, one along any other curve (a spline, an ellipse) the section swept along the edge. The parts keep their ids and are not modified, but by a solid groove weld's preparation and a solid fillet weld's `penetration`. A fillet wrapped round a corner of the joint is wrapped there with its part outside the first part. The weld's result keeps its joint edges, its welds along them and their totals in its inputs (`feature_inputs` lists the welds' runs as polylines in `edges`), which the [`welds`](../topics/queries.md#welds) query, the lists and drawings read; welds are not kept in the result store (their runs are made again on opening).

**Fillet welds across a gap.** A flange slipped on a pipe has play round it, so its rim lies off the pipe. With a `root_gap` a fillet is laid there too, across the gap as it is: `leg2` runs along the second part from the point straight across the gap from the joint edge, `size` up the side face from the edge, and the bead fills the corner with the gap's mouth. The gap is the same all along the edge within 0.01 mm, and the edge is straight or round. Where the parts touch, the `root_gap` changes nothing.

**The bead's name:** the body of a solid bead is named `WeldBody<n>`, `n` the number a new body would get (`Body1`, `Body2`, `WeldBody3`, `Body4`); a renamed one keeps its name, and so do the beads of designs saved before (`Body<n>`).

**Preview:** the preview's report of a fillet has `weld_corner`, the angle in degrees between the parts' faces the bead lies in, at the middle of its first joint edge.

**Face names:** weld piece `k` (from 0) has the curves `10 k + 1` on (`side(c1)` …), in a fillet with a bevel height below its leg or a gap `20 k + 1`; a corner's wrap after the pieces likewise. Where a bead follows curved faces, the face of a leg that lies on a part's face `n` is `leg(n)` (`F4:leg(F1:side0)`; [Fillet welds round curved faces](../topics/fillet-welds-round-curved-faces.md)).

**Refused, in words:** the same part twice ("the weld needs two different parts"), a field the kind does not use ("only a groove weld has an angle", "only a fillet weld has a second leg", "a fillet weld across a gap has no penetration", "a spot weld has no length; its pitch spaces the spots"), one bevel angle without the other or beside `angle`, `root_gap` beside `root_gap1` or `root_gap2`, a root gap below 0 or above 1000 mm in all, `length` without `pitch` or the other way round, a pitch not more than the length, a size not greater than zero or above 1000 mm, a groove angle above 170°, a bevel angle above 85°, another side of a spot or stake weld, a process text that is empty or too long; at an edge listed: one whose curve the weld cannot follow ("the weld cannot follow the joint edge's curve"), one not on the other part ("the edge does not lie on the other part"), one off it by a gap that is not even ("the gap between the parts is not even along the edge"), parts that do not meet face to face there, a fillet with no face of the other part under its toe ("the other part's face does not reach under the weld's toe; a fillet weld needs a corner between the parts"; a curved face bears a toe that lies on it, [Fillet welds round curved faces](../topics/fillet-welds-round-curved-faces.md)), faces lying nearly flat to each other ("the parts' faces at the edge lie nearly flat to each other; a fillet weld needs a corner between the parts"; a curved edge that is flat only in places is welded beside them, [Fillet welds leaving a flat out](../topics/fillet-welds-leaving-a-flat-out.md)), a fillet section that cannot be laid in the corner, a square groove without a root gap where the parts meet ("a square groove (an angle of 0) needs a root gap"), a side face shorter than the leg, a penetration that reaches out of the first part or over a hole in it ("the weld's penetration reaches out of the part"), a groove deeper than the parts ("the groove is deeper than the parts"), a spot off the parts' overlap, a joint without an edge on its other side; without edges, parts whose edges meet nowhere a weld fits ("no edge of the part lies on the other part where this weld fits"); a solid groove weld of a part of another component, or a solid fillet weld with a penetration into one; more than 10 000 welds or spots.

The application's command is Weld in the Build tab's Connect group (app/COMMANDS-2.md); the Welds list in the Output group lists the welds.

#### Gap, bevel height and contour of a weld

A weld without these keys is a triangle or a V with a flat face.

- **A fillet's bevel.** The bevel in the first part goes from the `penetration`'s end (s) up to `bevel_height` (c) on the side face; from there to the top of `size` the bead lies on the side face. At 0 nothing is cut out of the first part.
- **A fillet's gap**, `gap_height` (g) high along the second part's face, goes from the bevel to `gap_depth` (t) under the first part, at least the `penetration`. With t as deep as the penetration there is no gap. A solid bead cuts bevel and gap out of the first part. The gap needs a `penetration`; neither bevel height nor gap goes with a fillet's `root_gap`.
- **A groove's gap** goes on from the root, as wide as that is, down to `gap_depth` (t) below the surface, at least `size`, and is cut out of both parts. Along a seam, and between parts that stand apart, the gap there is the one that is filled. It needs a root gap or a gap between the parts, and does not go with `side` `both`.
- **`fill_gap`**: the bead fills the gap; `false` leaves it empty, cut out of the parts all the same.
- **`contour`**: the bead's face is an arc through both its toes, `contour_height` (h) out of the straight line between them (`convex`) or into the bead (`concave`, `fillet` only). `convex` and `concave` need `contour_height`, the others have none. A groove's cap has its toes on the parts' surface `cap_overlap` (c) beyond the groove's edges and stands h over the surface at the joint; beside round faces, such as a rolled tube's, it ends on them. The arc is in the bead however it is made: extruded, revolved, swept, lofted, wrapped round a corner or drawn as a cosmetic bead's outline. Left out, the face is flat and the [weld's symbol](../topics/weld-symbols-on-drawing-views.md#propose_drawing_welds) has no contour; `flush` is as flat and is written into the symbol.

The section and the volume of the [`welds`](../topics/queries.md#welds) query have the filled gap and the contour in them. A cosmetic bead changes no part here either.

Refused in words: a field for another kind ("only a fillet weld has a bevel height or a gap height", "only a fillet or groove weld has a contour", "a groove weld's contour is flush or convex", "only a convex groove weld has a cap overlap"), fields that do not go together ("a fillet weld's gap under the part needs a penetration", "a fillet weld across a root gap has no bevel height and no gap under the part", "a groove weld on both sides has no gap depth and no gap to leave empty", "a convex or concave weld needs its contour height"), a value out of its range (named with the range), a gap that is higher than its bevel in a slanted corner or reaches out of the part, "the weld's gap depth is deeper than the parts", "a gap depth deeper than the groove needs a root gap or a gap between the parts", an arc of more than half a circle or one that would run into a part, and a cap whose toes find no surface ("the weld's cap does not end on the parts' surface; make its overlap or the groove smaller").

#### Weld symbols from the model's welds

The symbols proposed from the model's Weld features (`propose_drawing_welds` with `"from_model": true`): [`propose_drawing_welds`](../topics/weld-symbols-on-drawing-views.md#propose_drawing_welds). welds that are not built or not in the design; all in one undo step.
