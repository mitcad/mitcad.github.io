# `welds`

Lists the design's welds with their kind, parts, size, side and process, their joint edges and welds, and their total length, filler volume and mass, with the totals of the welds that are built.

A query of [Weld](../topics/weld.md). Asked as `{"query": "welds", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "welds"
}
```

## Refusals and errors

- **Refused, in words:** the same part twice ("the weld needs two different parts"), a field the kind does not use ("only a groove weld has an angle", "a spot weld has no length; its pitch spaces the spots"), `length` without `pitch` or the other way round, a pitch not more than the length, a size not greater than zero or above 1000 mm, a groove angle above 170°, a square groove without a root gap, another side of a spot or stake weld, a process text that is empty or too long; at an edge listed: one whose curve the weld cannot follow ("the weld cannot follow the joint edge's curve"), one not on the other part ("the edge does not lie on the other part"), parts that do not meet face to face there, a fillet with no face of the other part under its toe ("the other part's face does not reach under the weld's toe; a fillet weld needs a corner between the parts"), a side face shorter than the leg, a groove deeper than the parts ("the groove is deeper than the parts"), a spot off the parts' overlap, a joint without an edge on its other side; without edges, parts whose edges meet nowhere a weld fits ("no edge of the part lies on the other part where this weld fits"); a solid groove weld of a part of another component; more than 10 000 welds or spots.
- `picks` (picks of parts on the view) limits the proposal to the welds of those parts; `weld` and `members` are refused with `from_model`.

## In the reference

A `weld` feature is a weld between two parts in the 3D model: a fillet, a groove, spots or a stake weld, its bead a solid body or cosmetic curves. The first part (`body`) meets the second (`other`) along **joint edges**: edges of the first part that lie on the second (within 0.01 mm, the import's geometric tolerance), where the first part's contact face lies against the second part's material. The joint edges are those listed in `edges` (names on the first part), or when `edges` is left out found on the parts as they are at the weld's point of the timeline, so that the weld follows the parts when they change or move. A part of another component (a BUILD frame's member) is read where it is seen through `links` (one occurrence link per such body, `{"source": <its occurrence path>, "target": <where the weld's component is seen>}`, as `derive`'s; see [Geometry of other components](../topics/geometry-of-other-components.md)); the weld's bead is a body of the weld's own component. The application's command is Weld in the Build tab's Connect group (app/COMMANDS.md); the Welds list in the Output group lists the welds.

```json
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 5, "process": "135"}
{"type": "weld", "kind": "fillet", "body": "F2.b0", "other": "F1.b0", "size": 4,
 "edges": ["E{F2:side0|F2:side1}"], "side": "both", "length": 30, "pitch": 50}
{"type": "weld", "kind": "groove", "body": "F2.b0", "other": "F1.b0", "size": 6,
 "edges": ["E{F2:side1|F2:top}"], "angle": "60 deg", "root_gap": 2}
{"type": "weld", "kind": "spot", "body": "F2.b0", "other": "F1.b0", "size": 5, "pitch": 25}
{"type": "weld", "kind": "stake", "body": "F2.b0", "other": "F1.b0", "size": 3, "bead": "cosmetic"}
{"type": "weld", "kind": "fillet", "body": "F5.b0", "other": "F3.b0", "size": 4,
 "links": {"F5.b0": {"source": "O3"}, "F3.b0": {"source": "O1"}}}
```

At a joint edge the first part's contact face (its outward normal into the second part) meets its side face; `d1` runs from the edge along the second part's face, away from the first part, and `d2` up the side face, away from the second part. Lengths are in millimetres, the angle in radians (`"60 deg"`).

| `kind` | `size` | What it makes |
|---|---|---|
| `fillet` | the leg | a triangular bead in the corner between the parts, its legs `size` along `d1` and `d2`; without `edges`, every joint edge where a fillet fits (all round a profile's end; an edge facing into a hollow the part closes round, such as a tube's bore, is left out); a continuous fillet is wrapped round the joint's convex corners (its section revolved about the corner) |
| `groove` | the depth | a butt joint's preparation: a V of the included `angle` (default 60°; 0 for a square groove, which then needs a `root_gap`) opened by `root_gap` (default 0), `size` deep from the side face's surface, centred on the contact face; a solid groove weld cuts the preparation out of both parts (both must then be parts of the weld's own component) and its bead fills it; without `edges`, along the joint's longest edge |
| `spot` | the nugget's diameter | resistance spots on a lap joint, nuggets `size` across and half as high centred on the faying surface, one diameter in from the joint edge, `pitch` apart (default four diameters), centred along it and at least one diameter from its ends; without `edges`, along the joint's longest edge |
| `stake` | the width | a weld through the second part into the first (a web welded through a flange from its far side): `size` wide, centred on the first part's thickness at the joint, through the second part and `size` into the first; without `edges`, along the joint's longest edge |

- **Intermittent** (`fillet`, `groove`, `stake`): `length` and `pitch` together make welds `length` long, their middles `pitch` apart (more than `length`), centred along each joint edge; a joint edge shorter than one weld is welded whole.
- **`side`**: `arrow` (default) welds the edges listed; `other` the joint edges across the first part from them (on the same contact face, running the same way, facing the other way: a tee's other side, a plate's far surface); `both` both, a groove then a double groove each `size` deep. Without `edges` a fillet welds every joint edge and `side` only says how its weld symbol reads; another kind starts from the longest edge. Spot and stake welds have no other side.
- **`bead`**: `solid` (default) makes the bead a new body of the feature (the pieces of a weld united); `cosmetic` makes no body and changes no part: the weld's runs (a spot's circle) are the feature's curves, drawn in the view and listed by the `feature_curves` query as an Intersection Curve's are; drawing views draw the bead's outline (see [Welds along curves, cosmetic beads on drawing views](../topics/welds-along-curves-cosmetic-beads-on-drawing-views.md)).
- **`process`**: the welding process, an ISO 4063 number (`"135"`) or a word, 1 to 200 characters; a weld symbol's tail.

A straight weld is its section extruded along its joint edge, a round one (a round tube's end) the section revolved about the circle's axis, one along any other curve (a spline, an ellipse) the section swept along the edge (below). The parts keep their ids and are not modified, but by a solid groove weld's preparation. The weld's result keeps its joint edges, its welds along them and their totals in its inputs (`feature_inputs` lists the welds' runs as polylines in `edges`), which the `welds` query, the lists and drawings read; welds are not kept in the result store (their runs are made again on opening).

**Face names:** weld piece `k` (from 0) has the curves `10 k + 1` on (`side(c1)` …); a corner's wrap after the pieces likewise.

**Refused, in words:** the same part twice ("the weld needs two different parts"), a field the kind does not use ("only a groove weld has an angle", "a spot weld has no length; its pitch spaces the spots"), `length` without `pitch` or the other way round, a pitch not more than the length, a size not greater than zero or above 1000 mm, a groove angle above 170°, a square groove without a root gap, another side of a spot or stake weld, a process text that is empty or too long; at an edge listed: one whose curve the weld cannot follow ("the weld cannot follow the joint edge's curve"), one not on the other part ("the edge does not lie on the other part"), parts that do not meet face to face there, a fillet with no face of the other part under its toe ("the other part's face does not reach under the weld's toe; a fillet weld needs a corner between the parts"), a side face shorter than the leg, a groove deeper than the parts ("the groove is deeper than the parts"), a spot off the parts' overlap, a joint without an edge on its other side; without edges, parts whose edges meet nowhere a weld fits ("no edge of the part lies on the other part where this weld fits"); a solid groove weld of a part of another component; more than 10 000 welds or spots.

### The `welds` query

`{"query": "welds"}` lists the design's Weld features in timeline order with their totals (the welds that are built):

```json
{"count": 1, "length": 200.0, "volume": 2500.0, "mass": 0.019625,
 "welds": [{"uid": "F3", "name": "Weld1", "kind": "fillet", "side": "arrow", "bead": "solid",
            "process": "135", "size": 5.0, "body": "F2.b0", "other": "F1.b0",
            "parts": ["Body2", "Body1"], "status": "ok", "joints": 2,
            "edges": ["E{F2:side0|F2:side1}", "E{F2:side1|F2:side2}"], "welds": 2, "spots": 0,
            "all_around": false, "length": 200.0, "section": 12.5, "volume": 2500.0,
            "material": "Steel", "mass": 0.019625}]}
```

A row's `status` is `ok`, `error` (with the `error` a person reads), `suppressed` or `rolled_back`; a weld not built has no joints, length, volume or mass. `length` is the welds' total length along their joint edges (mm, spots 0), `section` the bead's section (mm², a spot's nugget's round section), `volume` the filler metal's (mm³: a solid bead's as the kernel measures it, a cosmetic one's its section along its length and round its corners; spot and stake welds lay none), `mass` the filler's (kg) of the density of the first part's material (steel when it has none), `all_around` whether the joint edges close a loop. A groove's row has its `angle` (degrees) and `root_gap`, an intermittent weld's its `weld_length` and `pitch`, a spot weld's its `pitch`.

`parts_list` and `build_cut_list` take `"welds": true`: their answers then carry the same rows as `welds` beside their own (the Bill of Materials' and the cut list's exports list the welds after their tables).

### Weld symbols from the model's welds

`propose_drawing_welds` with `"from_model": true` (see [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)) proposes the symbols of the model's welds instead of BUILD's joints: each Weld feature that is built and whose first part the view shows gets the symbol its definition gives, its arrow on one of its joint edges the view draws as a visible line (the longest seen), keyed by the weld (`joint`: `"weld:<uid>"`). A fillet is written by its leg (`z`), a groove as a V (a square butt at an angle of 0) of its depth, spots as a spot of their diameter with their count on the arrow's joint edge, a stake weld as a seam of its width; an intermittent weld with its count on that edge, its length and pitch; on the arrow side, the other side or both as the weld's `side`; all around when its joint edges close; its process as the tail. Sizes are in the sheet's length unit (else the design's). `picks` (picks of parts on the view) limits the proposal to the welds of those parts; `weld` and `members` are refused with `from_model`. Proposing again keeps a symbol as edited, finds its edge again when its pick is gone, and removes those of welds no longer built or no longer in the design; all in one undo step.
