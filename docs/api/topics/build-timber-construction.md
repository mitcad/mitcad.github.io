# BUILD: timber construction

Timber members, wood fasteners, brackets and hangers, joinery and sheets use the commands of *BUILD: profile assemblies* above, extended here. Everything said there holds; the slot path (profiles with `slot` frames, their connectors, nuts and panels) is unchanged: no field below is needed for it and none changes what it does. The app's Timber tool (*Timber*) and its Profile tool drive the same commands; the Profile picker lists no timber.

## Library metadata the model reads

The library's format is in docs/libraries.md (*Timber*). The model reads these fields of a source's `build` block, leniently (unknown fields are ignored, a value is a number in mm, kg, kg/m³ or % or a text with its unit):

- **Rows.** `build.rows` is `{"<configuration row>": {a partial build block}}`. For a part made in a row, the row's block is deep-merged over the component's: objects merge key by key, other values (numbers, texts, arrays) replace. The component's own fields are the default row's. Every read below is of the merged block of the part's row (`config`, or the source's default row when left out).
- **A timber member**: `role: "profile"`, `kind: "timber"`. `section` `{width, height}` is the actual size: the section lies on XY centred at the origin, `width` (W) along X and `height` (T, the thickness) along Y; `L` runs along +Z. `nominal` `{width, height}` is the nominal size (at 20 % moisture), with an optional `name`, the nominal size it is sold by (`2x4`), which the cut list carries. `material` `{species, finish, grade, density, moisture, product}`: `species` `spruce`, `pine`, ...; `finish` `sawn`, `planed` or `dimensioned`; `grade` (`""` or `C24`, ...) the default grade; `density` kg/m³; `moisture` %. `availability` `standard` or `less common`. `tolerance` is carried, not used. `length` as a profile's (`parameter` `L`, `min`, `max`, `stock` the stock lengths, `default`). `frames`: `end_a`, `end_b` (kind `end`) and four `face` frames `face_xp`, `face_xn`, `face_yp`, `face_yn` at z = 0 on the side's centre line, z out of the side, x along +Z (as slot frames). No `system`, no slot frames, no `mass_per_metre`: the mass is the density times the volume (W × T × the length).
- **A wood fastener**: `role: "fastener"`, `wood` `{kind: "screw" | "nail", diameter, length, head}` (the row's sizes, through `rows`), and an `axis` frame (kind `shaft`): on the axis at the head's bearing surface, z along the shank towards the tip (the tip at z = length).
- **A bracket, joist hanger or post base**: `role: "connector"`, `connector.placement: "outer"`, `connector.fit` `{kind: "angle" | "hanger" | "post_base", section: [a, b], width: [min, max]}`, `connector.mates` whose first frame (`{"frame": "mount", "to": "face"}`) places it (*Brackets, hangers and post bases* below), and `connector.fasteners`: `[{"frames": [hole frames], "count": n, "on": "a"

frame (kind `hole`) lies on the connector's surface the head bears on, z out of it towards the head (facing the screw's `axis` frame). `on` is the member the fasteners are driven into (`a` the one whose end meets).

- **A sheet**: `role: "panel"`, `panel.mount: "face"`, `panel.thickness` (a value or its parameter), `panel.width` and `panel.height` (the parameters that size it), `panel.stock` (`[[w, h], ...]`, the sheet sizes sold, mm), `material` `{product, density}`; thicknesses as rows. The design's width runs along X, its height along Y and its thickness along +Z, as other panels.

A part is **timber** when its merged block's `kind` is `timber`; a design **has timber** when one of its BUILD parts is. A placed part whose block names a `material` (timber, sheets, their brackets and screws) takes its source's body appearance and material, when the source's bodies that set one set the same (a document appearance of the source is copied in); slot profiles keep their look. A cut-to-length part whose source gives the caps of its extrusion (`<F>:start(...)`, `<F>:end(...)`, its faces at z = 0 and L) one face appearance (`set_face_appearance`; the timber's end grain) shows it on its end faces, `<F>:end_a` and `<F>:end_b`, square or cut at an angle.

## Face sides

A `face` frame of a member (`role: "profile"`) is a side as a slot frame is: `build_place` (and `build_preview`, `build_edit`, `build_junctions`, bound lengths) treat it as one, with these differences:

- `at.geometry` may be a face frame (`{"mount": "F7:mount(face_yp)"}`) or a side face of the member with `at.point`: the face frame of that side (the one on the face's plane when the kernel tells it, else the nearest to `at.point`). A side with a slot frame takes the slot as before; a face frame is taken only where a side has no slot frame.
- The new part sits anywhere along the side: no grid snaps (a member has no system); the end and middle snaps, `at.offset` and `at.from` (`a`, `b`, `middle`), keeping within the length, `rotate`, `flip`, `tilt`, `mitre` (`new`), bound lengths (`face`, `centre`, `through`), corners and shared mitres on an end work as for profiles.
- Across the side the new part stands centred on the side's centre line.
- No systems are checked between members (a part without `systems` fits any); a slot connector or nut is refused on a member (`a member has no slots`).
- A bound length's ray meets a member's face frames as it meets a profile's slot frames.

## Members by two points

`build_place` takes `to` and `lie`:

```json
{"cmd": "build_place", "part": {"source": "S1", "config": "48x148"},
 "at": {"occurrence": "", "geometry": "xy", "point": [0, 0, 0]},
 "to": {"point": [3000, 0, 0]}, "lie": "edge"}
```

- `at.point` is the start and `to.point` the end, both in the BUILD host's coordinates. The member runs from start to end (end A at the start, unless `flip`). Without `length` its length is the distance; a `length` (a value or a `bind`) replaces it.
- `at.geometry` (optional) is what the member lies on: a plane (`"xy"`), a planar face, or a face frame or side face of a member (with `at.occurrence`). The member lies on that plane: its axis is lifted off it by half the section across it, and it is held to it by a `rigid` joint whose `frame_override` gives the start and the axes (so it follows a member it lies on). Without `at.geometry` it is grounded, its axis through the two points.
- `lie` turns it about its axis: `flat` (the default), the section's smaller dimension across the plane it lies on (without a plane: along the host's +Z, its "up"); `edge`, the larger one. On a plane the side that faces it lies on it. A member standing square to the plane (a post) stands centred on the start, its X along the host's X. `rotate` (quarter turns) turns it further.
- **A point and a direction** (the app's Timber tool: a click, then a typed or auto length): with `length`, `to.point` gives only the direction. A value runs the member that long from the start; a `bind` (`mode` `face`, `centre`, `through`, `add`) binds it to what the ray from its start along the direction meets, as on a side: its `bound_length` starts at the plane it lies on (the host's origin when grounded), shifted to the start, so the length follows the target.
- The answer's `place` is `points`. `build_preview` answers as for any placing (`frame`, `length`, `box`). Without `length` its `length.value` is the points' distance (as placed), and `length.target` names what the ray from the start towards `to.point` meets first, the target an auto length binds to (null when nothing is in the way).
- `build_edit` of a member by two points takes `to` (`{"point"}`), `at` (`{"point"}`) and `lie` again: it is placed anew from them (the same component, derived part and junctions).
- **Between members**: without `length` (and without `spacing`), an end whose point is inside another member cut to length (a timber member or a profile; its box), while the other point is not on that member, is cut back to where the member's axis meets that member's face: a square butt there, so that a member clicked between two studs (on their centre lines, as the app's snaps give them) fits between them, not into them. A free member (no `at.geometry`: its axis through the points) is cut so too where its point is on a member's face and its axis runs through that member (a click on its far side); on the near face it ends there already. A member lying on a plane has its axis off the points: only a point inside a member counts (members lapped on a plane stay so). The far end so cut that meets a member end to end closes the corner (*Frames of members*: a square butt, `closing`). Ends that would meet leave nothing between them: refused (`nothing is left between them`). The member keeps the points given (`build_edit` places it anew from them, cut again). `build_preview` answers `points`: `{"start": {"on", "name", "cut"}, "end": {...}, "lies": "plane" | "free"}`, the member each point is on or in (its component and name, or null), whether that end was cut back, and whether the member lies on `at.geometry` or is free; its `length.value` is the length after the cuts.

## Members along an edge

`build_place` takes `along`: a member laid along a straight edge, lying on a face beside it (a batten along a plate's edge, flush with it):

```json
{"cmd": "build_place", "part": {"source": "S1", "config": "28x45"},
 "along": {"occurrence": "",
           "edge": {"body": "F1.b0", "edge": "E{F1:side0|F1:top}"},
           "face": {"body": "F1.b0", "face": "F1:top"},
           "inset": 10, "start": 50, "end": 20, "lift": 5},
 "lie": "flat"}
```

- `occurrence` is the path from the BUILD host to the component the edge and the face are in (empty: the host's own bodies); `edge` a straight edge and `face` the planar face the member lies on, which decides the side of the edge it is on. The edge is taken onto the face's plane.
- The member runs the edge from end to end, its side flush with the edge and its underside on the face. The offsets are values (numbers in mm or expressions), 0 when left out: `inset` across the face away from the edge (negative out over it), `start` and `end` along the edge at each end (positive shortens, negative runs past the end), `lift` off the face along its normal.
- The edge's **start** is the end from which, looking along the edge with the face's normal up, the face lies on the left (the edge frame's start, below); `start` is measured from it.
- `lie` turns it about its axis as for a member by two points: `flat` (the default) puts the section's smaller dimension up, `edge` the larger one. `rotate`, `to`, `length`, `spacing`, `mitre`, `tilt` and `at.geometry` are refused with it: the edge and its offsets give the member's place and length.
- It is placed **associatively**: an `edge_frame` feature (below) keeps the edge, the face and the offsets, before the member's derived part; the member's `bound_length` runs from the frame `start` along z to the plane of the frame `end` (its length is the edge's less `start` and `end`), and its `rigid` joint (flipped) is between its `end_a` frame and `start`, shifted by half its section so that it lies flush. So a change of the body the edge is on (its length, width or thickness) moves and resizes the member on recompute, the offsets kept. The edge frame is in the component record's `adds`, so `build_remove` takes it with the member.
- A curved edge is refused (`the edge is curved: a member along an edge needs a straight edge`), as are a face that is not flat, an edge that does not run along the face and offsets that leave nothing of the edge; the messages name no edge or face (the place is painted). After it is placed, a lost edge or face fails the edge frame in words, as other features' lost references do, and the member keeps its last length.
- The answer's `place` is `edge`. `build_preview` with `along` answers as for any placing (`frame`, `length.value` the run's length, `box`).
- `build_parts` gives such a member `along`: `{"feature", "joint", "lie"}`, its edge frame (whose definition has the edge, the face and the offsets), its joint and how it lies (`flat` or `edge`); null for other parts.
- **Along a sketch line** (*Along sketch lines*): `edge` may be a sketch line (`{"sketch", "curve"}`) with no `face`; the member follows the line, sits on it as `align` says (`center` by default) and is turned by `rotate` (quarter turns) and run the other way by `flip`; `lie` is refused with it, and `align` along a body's edge.
- **Editing** (`build_edit`): `along` (`{"occurrence", "edge", "face", "inset", "start", "end", "lift"}`, each left out kept) changes the edge frame; `lie` turns the member; `config` changes its row. With any of them the joint's turn and the shift that keeps the member flush and on the face are worked out again for the lie and the row's section, and `parameters` and `ends` may come along; one undo step (`Edit <name>`), `changed` lists `along`, `lie`, `config`, `parameters`, `ends`. The edge, the face and the offsets are checked as when placing. `length`, `rotate`, `flip`, `at`, `tilt`, `machining`, `cuts`, `to` and `grade` are refused with them (edit them apart); `along` on a member not placed along an edge is refused.

## edge_frame

```json
{"type": "edge_frame", "occurrence": "O3",
 "edge": {"body": "F2.b0", "edge": "E{F2:side0|F2:top}"},
 "face": {"body": "F2.b0", "face": "F2:top"},
 "inset": 10, "start": 50, "end": 20, "lift": 5}
```

`EdgeFrame<n>` is a feature of the component that places the member (the BUILD host): two frames along a straight edge on a planar face, `<feature>:mount(start)` and `<feature>:mount(end)`, which joints and bound lengths name as a derived part's frames (`{"mount": "F9:mount(start)"}`). `occurrence`, `edge`, `face` and the offsets `inset`, `start`, `end` and `lift` (lengths, 0 when left out) are as `along`'s above. The edge and the face are geometry of the component the path ends in, taken into the feature's component through the occurrences' placements at its point of the timeline, as a bound length's are.

- Both frames have z along the edge from its start to its end, x across the face away from the edge and y the face's outward normal. `start` is at the edge's start moved `start` along it, `end` at its end moved `end` back along it; both are moved `inset` along x and `lift` along y. The distance between them along z is the edge's length less `start` and `end`.
- It fails in words for a curved edge, a face that is not planar, an edge not parallel to the face, offsets that leave no length, and a lost edge or face. Its frames are not stored with the results (evaluated again when a design opens), as a derived part's are not.
- Along a sketch line: `edge` is one line of a planar or a 3D sketch and `face` is left out. Both frames have z along the line from its start to its end (`"reversed": true`: from its end to its start), y the sketch's normal square to the line (a 3D sketch's line: the component's Z square to it, its Y for a line along Z) and x `y × z`; `inset` and `lift` move them along x and y. An arc, a circle, an ellipse or a spline fails it in words: members go along straight lines only.
- Along a sketch line, `start_meets` and `end_meets` (*Joint conditions*) keep the joint the member's end A (at `start`) or end B (at `end`) is in: `{"to", "edge", "section", "own"}`. `to` is `near_side` (the end's section middle on the side of the other member facing it), `far_side` (on its far side) or `corner` (a shared miter's long point: the end square to its line through the point where the outer sides of both members cross; the other member's end there is its line's end nearer this one); `edge` the other member's sketch line, in the same component; `section` and `own` the other member's and this one's section across their lines, `[x min, x max, y min, y max]` in mm in the frame of each line as it runs from its start to its end (x and y as above, `reversed` left out). The end is worked out from both lines at every evaluation and `start` or `end` adds to it; a line along the other one fails the feature in words.
- `start_angle` and `end_angle` (angles): at an end whose joint is `corner`, the shared miter's cut angle, measured from both lines at every evaluation into the feature's own reference parameter (as a bound length's): half the turn from the member's way out of the corner into the other member's line, so both members are cut on the corner's bisector. The member's derived part takes it as the end's cut angle (`ends.a.angle` or `ends.b.angle` naming the parameter). A new one is given its first value as a number; a parameter of another feature or a user parameter is refused. At an end that is not `corner` it is not measured and keeps its last value.

## Spacing sets

`build_place` with `spacing` places a member and repeats it: studs, joists, rafters (a centre distance), deck boards, fence boards and cladding (a board row: a gap).

```json
{"cmd": "build_place", "part": {"source": "S1", "config": "48x198"},
 "at": {"occurrence": "O3", "geometry": {"mount": "F9:mount(face_yn)"}},
 "length": {"bind": {"occurrence": "O4", "geometry": {"mount": "F12:mount(face_yp)"}}},
 "spacing": {"mode": "centre", "distance": 400}}
```

`spacing` is `{"mode", "distance", "count", "from", "to", "along", "length", "fit"}`:

- `mode`: `centre` (the default: `distance` is the centre distance) or `gap` (a board row: `distance` is the gap between boards).
- **On a side** (`at` on a member's side or slot, the base placement a side placement): the members stand along the host member, the first flush with `from` (an offset of its near face from end A, default 0) and the last flush with `to` (its far face's offset from end A; default end B, and then the last is bound from end B, so it stays flush when the host's length changes). A set between two members is this with `length` bound to the second member (as above): the members stand on the first and reach the second, each with its own bound length.
- **Otherwise** (members by two points, or one at a point): `along` (a direction in the host's coordinates, required) and `length` (the span along it, required): the first member is the one `at` and `to` give, the others moved along `along`.
- The span is from the first member's near face to the last one's far face. With `w` the member's width along the set (its box along it):
  - `centre`: the members at 0, d, 2d, ... and the last at `span - w`; the count is `ceil((span - w) / d) + 1` (the last space is at most `d`);
  - `gap`: the step is `w + gap`; with `fit` `cut` (the default) the count is `ceil(span / (w + gap))` and the last board is ripped to what is left (a `rip` cut, *Joinery*, when less than `w`); with `fit` `spread` the count is `floor((span + gap) / (w + gap))` and the gaps are widened so that the last board ends at the span. Profiled boards that join are laid edge to edge instead (*Profiled boards* below).
  - `count` (optional) fixes the count instead: `centre` spreads the members evenly over the span, `gap` spreads the gaps; `0` (in `build_edit`) goes back to the count from the span.
- `build_preview` with `spacing` answers the first member as a placing does and adds `spacing`: `{count, frames, rip}` (each member's own axes at its end A, and whether the last is ripped); `analysis_shape` with the same fields gives every member's bodies.
- One member is placed when the span holds only one. A refusal of any member refuses the whole set.
- The answer's `component` is the first member (the set's **lead**), `set` lists every member's component, `count` their number; undo step `Place <designation> x<count>`.
- The lead's record keeps the set (`spacing`: the definition and the base placement, the part as `{"source", "config"}`); every member's record has `set`, the lead's component. `build_parts` gives both.
- **Editing the set**: `build_edit` with `spacing` (any of its fields; `{}` lays the set out again from the members' places now, after the host or the span changed) and optionally `config` acts on the whole set, through any of its members: the members are laid out anew in one undo step. The first `min(old, new)` members keep their components (their joints, bound lengths and lengths are made anew; connectors and junctions on them stay), new ones are added after them, extra ones removed as by `build_remove`. `changed` has `spacing` (and `config`); the answer adds `set` and `count`.
- `build_remove` with `"set": true` removes every member of the set; without it one member goes and the set keeps the others (laying it out again counts what is left as its members).

## Wood fasteners

`build_connect` at a junction of two members with a wood fastener as `part` drives screws or nails through one member into the other:

```json
{"cmd": "build_connect", "junction": "C5:end_a|C3:face_xp",
 "part": {"library": "mitcad-parts", "url": "...", "rev": "...", "component": "wood-screw"},
 "count": 2}
```

- **Which way.** An end on a side (`T`, and an `L` whose end meets the other's side or end face): through the member whose side it is (`b`) into the end of `a`, along `a`'s axis, from `b`'s far face; at a cut end met by its cut face square to the cut face, the contact the cut face within `b` (a rafter nailed through the ridge board into its plumb cut end, horizontally). Two members crossing or lying on each other (`cross`): through the newer (`a`) into `b`, square to both axes, from `a`'s far side. Ends meeting on one axis (`inline`) are refused (`an inline joint takes a plate`).
- **Where.** `count` (default 2) fasteners in a row along the longer side of the contact (the end's section on the side face, or the members' overlap), centred across it, at `(i + 0.5) / count` of its length.
- **The size.** `part.config` names the row. Left out, for a source with rows: the diameter is the largest row's `wood.diameter` not over the thinner member's smaller section dimension / 7 (else the smallest diameter); the length the shortest of that diameter at least the thickness gone through + 8 × the diameter (else the longest). `build_junctions` gives the numbers for a picker (`wood` below).
- **Seating**. A wood screw or nail is driven until its head top lies on the unchanged entry face. `build.wood.seat` can name a mount frame or use `head_top` / `head_underside`. A named frame has z along the shaft. Without one, `head_top` is the least body coordinate along the source's axis-aligned shaft; oblique library parts must supply a frame. Pan, hex, washer, button and socket heads default to `head_underside` (the existing axis bearing frame); other wood screws and nails default to `head_top`. A non-wood bolt keeps its existing bearing placement. Nominal `wood.length` and row selection are unchanged: a head K mm behind the axis is driven K mm deeper, with tip and embedment increased by K. A countersunk source already starting at its axis needs no shift, and keeps its tip at L. No head holes are cut; intentional head/shank overlap with wood is not an error of the frame's fastening checks. Fasteners on a metal connector keep their hole's bearing placement. Swap Fastener recomputes seating from the new source and selected row while keeping the member's entry frame, component and joint. `build_parts.parts[].seating` gives the measured `head_top_distance` from the entry face (negative stands proud, positive is sunk) and `tip_distance`, in millimetres; both come from the placed body's bounds for an axis-aligned source (otherwise `seating` is null), whatever way the fastener is driven (a sloped roof's too). With them `members` and `of`: how many of its junction's members its shaft passes through (its points from the entry face to the tip, every half millimetre, in a member's material) and how many the junction has.
- **Warnings, not refusals** (in `warnings`, `d` the diameter):
  - the embedment (the length less the thickness gone through) under 6 × `d`: `screw 1 embeds 22 mm in Beam1: at least 30 mm` (the members by their component names);
  - a fastener nearer than 3 × `d` to an edge of the contact: `screw 2 is 10 mm from an edge: at least 15 mm`;
  - nearer than 10 × `d` to an end of the member it goes through, along that member's axis: `screw 1 is 37 mm from the end of C3: at least 50 mm`;
  - longer than both members together: `screw 1 goes through C5`.
- **What is made.** One component per fastener (role `fastener`, its source the wood fastener's), each with a `rigid` joint, flipped, between its `axis` frame and the member it is driven from, at its entry point (that member's `end_a` frame with a `frame_override`: the entry point, z out of the member towards the head). The first is the answer's `component`; its record's `adds` lists the others, and `build_remove` of it takes them all. Every one's record has `junction`. No holes are cut.
- `build_preview` with the same fields answers `fasteners` (`{frame, at}` per fastener, `at` the joint's frame in the design), `fastener_parts`, `size` (`{config, diameter, length}`) and `warnings`.

## Brackets, hangers and post bases

`build_connect` with a connector whose `placement` is `outer` fits it by the members' sections and places it on their outer faces:

- `fit.kind` `hanger` and `angle` go on a junction with an end on a side (`T`, `L`); `post_base` on a member's free end, named instead of a junction: `"end": {"component": "C3", "end": "a"}`.
- `fit.section` `[a, b]`: the member that is carried (`a`; the post) has that section, either way round, within 1 mm; `fit.width` `[min, max]`: its smaller section dimension is within it. Otherwise refused (`the hanger fits 48 × 148, C5 is 48 × 123`). A slot connector at a junction of members, or an outer one at a junction of slot profiles, is refused.
- The connector's first mate's frame (`mount`; its `to`, `face` or `end`, is not read) is placed by a `rigid` joint, flipped, on `b`'s (the post's) `end_a` frame with a `frame_override` whose z points out of `b` towards the connector; so in the connector's design the `mount` frame's z points into the carrier or the post. Where the `mount` frame goes, its axes in the connector's design:
  - `hanger`: at the middle of `a`'s end on `b`'s face, z into `b`, x the direction of `a`'s section most up (the host's +Z; of a vertical `a`, its +X);
  - `angle`: on `b`'s face at the middle of the edge where `a`'s chosen side meets it, z into `b`, x that side's outward normal; `side` (`x+`, `x-`, `y+`, `y-` of `a`'s section; default the larger side, `y+` when W ≥ T, else `x+`) chooses it;
  - `post_base`: at the middle of the end, z into the member along its axis, x its +X.
- Its fasteners: one per hole frame of each `fasteners` entry, a `rigid` joint, flipped, between the fastener's `axis` frame and the hole frame; the warnings above (embedment into `on`, edges) apply to each.
- The answer and the record as a slot connector's (`adds`, `junction`).

## Joinery

`build_connect` with `joint` instead of `part` cuts the members:

```json
{"cmd": "build_connect", "junction": "C7:end_b|C6:side", "joint": {"kind": "half_lap"}}
```

`joint` is `{"kind", "depth", "on"}`:

- `housing` (an end on a side): a pocket in `b` the size of `a`'s section where it meets, `depth` deep (default a third of `b`'s thickness there, at most 15 mm);
- `notch` (members crossing or lying on each other): a cut in `on` (default `a`) the size of the other's section across it, `depth` deep (default their overlap, or a third of `on`'s thickness when they only touch);
- `half_lap` (members crossing in one plane, overlapping): both are cut over their overlap, `a` from below and `b` from above (along `a`'s axis × `b`'s, turned towards the host's +Z), `a` by `depth` (default half the overlap's thickness) and `b` by the rest. Members that do not overlap are refused (`a half-lap needs the members overlapping`).

The cuts are kept in the members' derived parts, in `cuts` (beside `ends`):

```json
{"type": "derived_part", "source": "S1", "config": "48x148", "parameters": {"L": "d12"},
 "cuts": [{"kind": "half_lap", "with": "C7", "junction": "C7:end_b|C6:side",
           "origin": [-74, 0, "d12 - 148"], "x": [1, 0, 0], "y": [0, 1, 0],
           "size": [148, 24, 148], "depth": 24}]}
```

- Each is a box in the part's coordinates: from `origin` along `x`, `y` and their cross product by `size`; `origin` and `size` are values; `depth` (a number) is the depth the joint was asked for, kept to cut it anew. `kind` is `housing`, `notch`, `half_lap` or `rip` (a board ripped to the width left, *Spacing sets*), or `birdsmouth` (a rafter notched over a wall's top plate, *BUILD: timber frames*). `with` and `junction` name the other member and the junction.
- **Bound to the members.** The coordinate along the member is an expression: of the other member's slide when it slides on this one (`d20 + 24`), else of this member's length when the cut is nearer end B (`d12 - 148`), else a number. So a cut follows a joist moved along its beam and a member's end when its length changes. `build_edit` with `"cuts": "refit"` cuts the member's joinery anew from where the members are now.
- The cuts are made inside the derived part after the end cuts; the cut list reads them from the definition. `build_remove` of a member takes the cuts `with` it out of the others.
- The answer: `component` null, `features` (the derived parts cut), `cuts` (`{component, kind, size}`), `warnings`; undo step `Connect half_lap`. `build_preview` with `joint` answers `cuts` likewise.

## Sheets on a face

`build_panel` with a sheet (`panel.mount: "face"`) picks a member's face (a face frame, or a side face with `at.point`) and lays the sheet on it:

- `faces` (optional): more picks (`[{"occurrence", "geometry"}]`). The sheet covers the rectangle of the picked faces in the picked face's plane (x along the first member, y across); without `faces`, of every member face on that plane facing the same way.
- Its width and height, where they are parameters, are that rectangle's (numbers, not bound: placing it again sizes it again); a fixed size keeps its value and `fits` is false with `reason` when it does not cover the rectangle. `thickness` and `part.config` as for other panels.
- It is held by a `rigid` joint (not flipped) on the first member's face frame with a `frame_override`. The middle of the design's box at its sizes goes to the middle of the rectangle and the box's back (its least z) lies on the face, so the design may be drawn from a corner (a box from (0, 0, 0) to (W, H, T)) or centred; no frame of the sheet is read. The answer as for panels (`fits`, `bound` empty).

## Lists

`build_cut_list` (a design without timber answers exactly as before):

- With timber the answer adds `timber: true` and `totals` (`{running_metres, volume, mass}` over the timber rows), and every row adds `kind` (`timber` or null), `material` (`{species, finish, grade, density}`, the grade the part's own), `nominal` and `section` (`{width, height}`, mm; `nominal` adds `name`, the nominal size the member is sold by, when its part's `nominal` has one: lumber's `2x4`), `availability`, `running_metres` (length × quantity / 1000) and `volume` (m³, the section's area × length × quantity; the area W × T, a profiled board's `board.area`). A timber row's `mass` (each) is the density × the area × length.
- With profiled boards (*Profiled boards* below) the answer adds `profiled: true` and `totals.area`, and every row `profile`, `cover` and `area` (null for other rows).
- Rows are grouped by the grade too, and `machining` lists the joinery cuts after the holes: `{at: null, kind, size, with, diameter: null}`.
- `stock` is per source and configuration row (`config` in the entry when the source has rows). A timber entry adds `stock_lengths`: each stock piece's length, the shortest of the source's stock lengths that holds its cuts (first fit of the longest pieces into the longest stock, then each piece shortened).
- `build_parts` adds to each part `kind` (`timber` or null), `grade`, `set` (the lead's component or null), `spacing` (the lead's: the definition and `count`), `cuts` (`{kind, with, junction, size}`), and `board` (a profiled board's `{profile, cover, joined}`, else null).
- `build_junctions` adds `wood` to a junction whose members are both timber: `{through, into, thickness, max_diameter, sections}` (the member a fastener goes through and the one it goes into, the thickness gone through, the largest diameter by the sizing rule, and `sections` `{"a": [W, T], "b": [W, T]}` for the pickers).
- `build_place`, `build_edit` take `grade` (text; null clears): the part's own grade, else its row's `material.grade`.

## Profiled boards

```json
"board": {"profile": "tongue_and_groove", "cover": "112 mm", "area": 3123.5,
          "tongue": {"length": "8 mm", "thickness": "8 mm"}}
```

- `profile`: `tongue_and_groove`, `shiplap`, `feather_edge` or `deck`; `cover` the width a board covers in a row (a deck board's: its width, when left out); `area` the section's area in mm²; `tongue`, `overlap`, `edge_radius` and `grooves` the sizes of its joint or edges (a row's own through `build.rows`). The section's box lies as any member's (centred, `section.width` its full width along X, the thickness along Y), its visible face towards +Y.
- **Boards that join** (tongue and groove, shiplap, feather-edge) have two more frames: `groove` (kind `groove`) on the box's −X side, z −X, and `tongue` (kind `tongue`) the cover width on from it, z +X, both at y = 0 and z = 0, x along +Z. The tongue's edge goes under the next board (a shiplap's lip, a feather-edge board's thin edge).
- **Against another board.** `build_place` with `at.geometry` a board's `tongue` frame mates the new board's `groove` there (its `tongue` in a `groove` frame): a `rigid` joint, flipped, so the new board lies beside it the cover width on, tongue into groove, its ends level (its length as `length` gives). The profiles must match: both boards of one `profile` and thickness, with the same tongue (length and thickness) or overlap within 0.01 mm; otherwise refused (`the profiles do not match: the tongues of <new> and <target> differ`). The answer's `place` is `frame`.
- **Rows.** A spacing set in `gap` mode (*Spacing sets*) of boards that join, laid across their width (the set's direction along the board's X), is laid edge to edge: the step is the cover width `c`, no gap (a gap asked for is not kept, and `warnings` says so: `<part> joins edge to edge: laid without the gap of 5 mm`), the count `ceil((span - (w - c)) / c)` with `w` the full width, and the last board ripped to what is left (`span - (n - 1) × c`) when that is less than `w`. `fit` `spread` lays them as `cut`; a `count` lays that many edge to edge (refused when they do not fit the span). Deck boards, and boards laid another way, keep the gap and the rules above.
- **Lists.** A profiled board's `mass` and `volume` come from its `board.area`. With profiled boards the cut list adds `profiled: true`, each row `profile`, `cover` (mm) and `area` (m², the area covered: the cover width × length × quantity; a ripped board covers what is left of it up to its cover width), and `totals.area`. `build_parts` gives each part's `board`.

## Pickers

`library_search` and `library_build_candidates` (*Library commands*):

- `role: "profile"` with `kind: "timber"` lists timber only; `role: "profile"` without `kind` lists no timber (the Profile picker).
- `role: "panel"` with `mount: "face"` lists sheets; without `mount`, no sheets.
- A junction with `wood` (from `build_junctions`) is offered wood fasteners and outer connectors whose `fit` fits its members, and no slot connectors; a junction without `wood`, as before.

## Frames of members

- **A member on the ground lies flat or on edge.** `build_place`'s `lie` (*Members by two points*) also turns a member placed on the ground along `at.direction`: on a plane or a face (the plane's normal is "up") or grounded (the host's +Z): `flat` puts the section's smaller dimension across the plane, `edge` the larger one. A member standing square to the plane keeps its X along the host's X. Without `lie` (Profile) the placement is as before.
- **A member on a member's end lies as that member does.** A timber member placed on a timber member's end, straight on or turned at a corner, has its thickness axis (its section's smaller side) parallel to the target's where the direction allows it: the end frame's x is turned a quarter about the new axis when only that does (straight on, a `frame_override` with `x_axis` only). Two boards of one size meet with ends of the same width and flush faces. `rotate` and `flip` turn it further; a square section, or a slot profile, is placed as before.
- **Closing a frame.** A part placed on an end (`place` `end`) whose length is bound (`length.bind`) to a member its far end meets end to end, as a corner, gets that end made as its start: the ray from its start along its axis meets the member, not along the member's axis, within the member's section size of one of its ends (as `build_junctions` finds an `L`), and the member is not the one the start is on. Then:
  - with the start mitred (a cut at the end that meets, a corner's shared mitre), both ends at the corner get a shared mitre, each by half the angle between the axes (45° in a square frame), leaning towards the other's axis away from the corner, and the bound length's `mode` is `through`: the length runs to the member's outer side, the long point, so the outer corners meet;
  - with the start square, the bound length's `mode` is `face`: a square butt on the member's face, never into it. The bound length stays: moving either member (a length changed, a joint dragged) keeps the corner. `build_preview` answers it as `closing`: `{component, end ("a" or "b": the member's end at the corner), mitre ("shared" or "none"), angle}`, null when the placing closes no corner; its `length.mode` is the mode the length gets.

## Resting, lying as the host, typed corners

- **A member lying on a plane rests on it.** A part placed on the ground (`place` `grounded`: on the host's XY plane; `geometry`: on a picked plane or planar face) with `at.direction` along the plane is lifted along the plane's normal until its box's lowest point is on the plane: it lies on the normal's side (+Z on XY, +Y on XZ, +X on YZ, a face's outward side), not centred on the plane, timber and slot profiles alike, as `lie`, `rotate` and `flip` turn it. On a picked plane or face the lift is in the joint's override's origin (its `relative` one, `frame_override.origin` in older designs) (and a bound length's ray starts from the lifted axis); `build_edit`'s `rotate` and `flip` lift it anew, so it keeps resting. A part standing along the normal (or without `at.direction`) stands on its end as before. An `at.offset` lifts it further, as the override's `shift` apart from the rest.
- **A member on a member's side lies as that member does.** A timber member placed standing on a timber member's side (`place` `side`, not tilted) is turned a quarter about its axis when only that puts its section's thickness axis parallel to the target's or, where its axis takes the target's thickness axis (on the target's wide face), its width axis parallel to the target's width axis: same-size members have flush sides. The turn is the joint's own frame override (`a.frame_override` with `x_axis`), so the slide along the side and its offsets are as before; `rotate` turns it further, and a `flip` edit sets the turn anew for the end that then meets. A square section, or a slot profile, is placed as before.
- **A typed length closes a corner too.** A part placed on an end whose typed length (`length` a value) ends on the face or the outer side of a member it meets as a corner (as *Closing a frame* finds it, the far end within 0.05 mm of that face or side) closes the corner as a bound length does: ending on the outer side after a mitred start, both ends get the shared mitre; on the face, a square butt. A typed length that ends inside the member gets a warning naming the two lengths that would meet it. `build_preview` answers it as `closing`. Its axis must run through the member, not along one of its faces. A member by two points (`place` `points`, whose start is square) with the points' distance or a typed length gets the same: a square butt where it ends on the member's face, else the warning; a bound length keeps the mode given. With the points' distance, an end in the member (or, free, on its outer side) is cut back to its face first (*Members by two points*): the square butt, no warning.
- **A set on a side starts at the typed offset.** In a spacing set on a side whose base placement has `at.offset` (the app's Offset and From) and no `spacing.from` or `spacing.to`: from end A (or the middle) the first member's near face is where that offset puts it; from end B the last member's far face.

## Classes

`build_connect` with `joint` (no `part`) is class `model`; with a part, as before.
