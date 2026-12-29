# `kerf_cuts`

A row of parallel kerfs cut into the side of a flat board that ends up inside a bend, so that the board bends to a radius when they close.

A feature definition of type `kerf_cuts` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Kerf Cuts: `kerf_cuts`](../topics/kerf-cuts-kerf_cuts.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face` |  |  |  |  | the planar face cut into (inside the bend). |
| `from_face`, `from_edge` |  |  |  |  | , one of them (neither: `no From selected: an end face or an end edge of the board`; both: `From takes an end face or an end edge, not both`): the board's end measured from, a planar end face at… |
| `straight` |  |  |  | no | (default; a saw or a straight bit): `kerf_width`, and `flute_length` the deepest it cuts (none: a saw). |
| `tapered_flat` |  |  | `0` | no | (a V-bit or a tapered bit with a flat tip): `tip` (the tip's width, default 0, a sharp V), `diameter`, and by `taper_by` `included_angle` (`angle`, default) or `flute_length` (the length over which… |
| `tapered_ball` | value | ° |  |  | (a tapered ball nose): `tip` the ball's radius, `diameter`, and `included_angle` or `flute_length` as above (vendors' `R0.5-15-D3.175`: `tip` 0.5, `flute_length` 15, `diameter` 3.175, about 4.28° a side). |
| `kerfs_close` |  |  |  | no | `touching` (default): `2·atan(w / 2d)`, its face edges meeting (for a sharp V exactly its included angle); |
| `glue_gap` |  |  |  |  | with `glue_gap` `g` > 0: `2·atan((w − g) / 2d)`, the kerfs `g` apart at the target (`the glue gap must be smaller than the kerf's width`); |
| `glue_gap` |  |  |  |  | without `glue_gap`, or 0: blocklayer's `w / T`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "kerf_cuts", "body": "F1.b0", "face": "F1:top", "from_face": "F1:side3",
 "distance": 100, "radius": 300, "angle": "90 deg", "kerf_width": 2,
 "min_thickness": 3, "kerfs_close": "glue_gap"}
{"type": "kerf_cuts", "body": "F3.b0", "face": "F3:top", "from_edge": "E{F3:side3|F3:top}",
 "extent": "end_to_end", "specify_by": "width", "width": 424, "tool": "tapered_ball",
 "tip": 0.5, "diameter": 3.175, "taper_by": "flute_length", "flute_length": 15,
 "min_thickness": 2}
```

## In the reference

```json
{"type": "kerf_cuts", "body": "F1.b0", "face": "F1:top", "from_face": "F1:side3",
 "distance": 100, "radius": 300, "angle": "90 deg", "kerf_width": 2,
 "min_thickness": 3, "kerfs_close": "glue_gap"}
{"type": "kerf_cuts", "body": "F3.b0", "face": "F3:top", "from_edge": "E{F3:side3|F3:top}",
 "extent": "end_to_end", "specify_by": "width", "width": 424, "tool": "tapered_ball",
 "tip": 0.5, "diameter": 3.175, "taper_by": "flute_length", "flute_length": 15,
 "min_thickness": 2}
```

A row of parallel kerfs cut into the side of a flat board that ends up inside a bend, so that the board bends to a radius when they close. The layout is blocklayer.com's kerf spacing calculator's (its `Kerf_V18.js`); the board is not bent. The kerfs are cut from `body`, which keeps its id, and its faces keep their names.

**The board.**

- `face`: the planar face cut into (inside the bend). Not planar: `the face to cut must be planar`.
- `from_face` or `from_edge`, one of them (neither: `no From selected: an end face or an end edge of the board`; both: `From takes an end face or an end edge, not both`): the board's end measured from, a planar end face at right angles to `face` (`From must be an end of the board, at right angles to the face`) or a straight edge of `face` (`From must be a straight edge of the face to cut`). The kerfs run parallel to it, across the whole face and out through the board's sides; the face's outline must start at it (`From must be an end of the board`).
- The thickness `T` is measured along the face's normal under the face's centre line at the board's middle or, when the kerfs do not find the same wood under them (the middle lies over a kerf in the opposite face, a step or a fold), at the bend's `distance`, if the wood there is solid (`the board's thickness cannot be measured from the face` where no material is there). On a board a Bend Board bent it ends before another leg that lies past it, and is no more than before (`the board is 200.0 mm thick 292.0 mm from the end, more than before it was bent: Kerf Cuts needs a straight stretch of it`, at a closed fold). The board's length is measured from the end along the face. A kerf may run over a window or a notch cut right through the board: the wood is then measured in the strips beside it, and there must be some (`there is no wood under the kerf 131.4 mm from the end`). On a bent board a window with another leg of it behind is refused, as too thick there.

**The bend.** `extent`: `in_longer_board` (default; `measure_to` `start`, the default, puts the first kerf `distance` from the end, `middle` centers the bend on it; `distance` required, at least 0) or `end_to_end` (the whole board is the bend, its length the arc). `radius_side` (`outside`, default, or `inside`) says which radius `radius`, `width` and `height` describe; the outside radius is the inside one plus `T`. `specify_by`:

| `specify_by` | In Longer Board | End to End |
|---|---|---|
| `radius_angle` (default) | `radius` and `angle` | refused |
| `radius`, `angle` | refused | one of them; the other is the length over it |
| `width_height` | the chord `width` and `height`: `R = (W²/4 + H²) / (2H)`, `θ = 4·atan(2H / W)` (right past 180°) | the same; the board must be the arc's length within 0.1 mm: `the board is too short for this width and height: it must be at least 471.1 mm long`, `the board is 128.9 mm longer than this width and height need` |
| `width`, `height` | refused | one of them; the angle solved for the board's length |

With square kerfs (ψ = 0) the angle is at most 360° (`the bend's angle is more than 360°: the board would overlap itself`); slanted kerfs have no such cap (see "Slanted kerfs and helices" below).

The values are checked when the feature is added or edited, and a value out of range refuses the command (`the kerf cuts' radius must be greater than zero, got -300`): `radius`, `width`, `height`, `kerf_width`, `flute_length`, `diameter`, `min_thickness` and a ball's `tip` greater than zero; `distance`, a flat `tip` and `glue_gap` not negative; `angle` more than 0° and, at ψ = 0, at most 360°; `included_angle` from 0° to less than 180°. A value a choice needs and the definition leaves out is refused too (`the kerf cuts need a radius`). `cutter` is the tool the sizes were taken from, for the panel only ([a feature's cutter](../topics/cnc-library-items-and-their-places.md#a-features-cutter)).

**The tool.** `tool`:

- `straight` (default; a saw or a straight bit): `kerf_width`, and `flute_length` the deepest it cuts (none: a saw).
- `tapered_flat` (a V-bit or a tapered bit with a flat tip): `tip` (the tip's width, default 0, a sharp V), `diameter`, and by `taper_by` `included_angle` (`angle`, default) or `flute_length` (the length over which it widens from the tip to the diameter). The kerf at the face is `tip + 2·d·tan(β/2)` wide.
- `tapered_ball` (a tapered ball nose): `tip` the ball's radius, `diameter`, and `included_angle` or `flute_length` as above (vendors' `R0.5-15-D3.175`: `tip` 0.5, `flute_length` 15, `diameter` 3.175, about 4.28° a side). Its flanks are tangent to the ball; a cut shallower than the ball is the ball's circle.

A cut deeper than the bit cuts is refused (`the cut is deeper than the bit's cutting edge`).

**The kerfs.** The depth is `d = T − min_thickness` (`the uncut wood must be thinner than the board`); `min_thickness` more than half `T` warns (`the uncut wood is more than half the board's thickness: it may crack before it bends; test on scrap first`). Each kerf lets the board turn by:

- `kerfs_close` `touching` (default): `2·atan(w / 2d)`, its face edges meeting (for a sharp V exactly its included angle);
- `glue_gap` with `glue_gap` `g` > 0: `2·atan((w − g) / 2d)`, the kerfs `g` apart at the target (`the glue gap must be smaller than the kerf's width`);
- `glue_gap` without `glue_gap`, or 0: blocklayer's `w / T`.

The count `n` is the angle over that, rounded up (at least one). In Longer Board the first kerf is at the bend's start and the last at its end, `L / (n − 1)` apart (`L` the outside arc); End to End the board is `n + 1` equal pieces of wood, the kerfs `(L + w) / (n + 1)` apart from that less half a kerf. One kerf is at the bend's middle. Wood between the kerfs narrower than a kerf is refused (`the wood between the kerfs is narrower than a kerf: …`), and so is a kerf past the board's end (`the bend runs 72.2 mm past the end of the board`).

Each kerf is its tool's profile, continued straight up 1 mm above the face and 1 mm past the board's sides, all extruded together and cut from the board; their faces are named after the extrusion's curves (`<feature>:side(c…)`, eight curve numbers a kerf). The preview's tool is the kerfs.

**The layout as a query.**

| Query | Fields | Result |
|---|---|---|
| `kerf_cuts` | `uid` (a Kerf Cuts feature), or `preview: true` for the previewed `add_feature` or `edit_feature` | `uid`, `name`, `status` and `error` (not with `preview`), and from the last evaluation, also of one whose cut failed after the layout: `count`, `kerf_width` (at the face), `included_angle_deg`, `per_side_deg`, `spacing` and `wood_between` (null for one kerf), `centers` (from the end), `gap_at_target` (how open each kerf still is at the target), `outside_radius`, `inside_radius`, `angle_deg`, `arc_length`, `thickness`, `depth`, `board_length` and `warnings`. Refused: `preview` with no Kerf Cuts being previewed (`no Kerf Cuts feature is being previewed`), a `uid` that is no Kerf Cuts (`F2 is not a Kerf Cuts feature`) |

`{"query": "kerf_cuts", "uid": "F2"}`, `{"query": "kerf_cuts", "preview": true}`. The layout is not kept in the result store.

**Slanted kerfs and helices.** `kerf_angle` ψ (an angle, left out = 0, from 0° to less than 90°) turns the kerfs from square to the board's edges (ψ = 0) to slanted by ψ, so that the bent board winds as a helix instead of a ring. It is used by the `radius_angle`, `radius` and `angle` choices and ignored by the helix ones, which derive it. `hand` (`right`, default, or `left`) is the helix's hand, ignored at ψ = 0. With ψ > 0 the angle is not capped at 360° (the turns must not overlap instead, see below). The Width and Height choices describe a flat bend and refuse ψ > 0 (`Width and Height describe a flat bend: set the kerf angle to 0 or describe the helix`).

`specify_by` gains, for an In Longer Board bend (`turns` N required, `the kerf cuts need their turns`; End to End takes no `turns`, it is ignored and the bend is the board's length):

| `specify_by` | Gives | ψ |
|---|---|---|
| `helix_rise` | `radius`, `rise` P (mm a turn, along the helix's axis) | `atan(P / A)` |
| `helix_gap` | `radius`, `turn_gap` g (mm between one turn and the next) | `atan(g / A) + asin(b / √(A² + g²))` |
| `helix_height` | `radius`, `helix_height` H (mm, the whole helix) | solves `N·A·tan ψ + b·cos ψ = H` |

with θ = 2π·`turns`.

The values, `R_o` the outside radius, `A = 2π·R_o`, `N = θ / 2π`, `b` the board's width on the face (square to its length):

| Quantity | Formula |
|---|---|
| rise per turn P | `A·tan ψ` |
| gap between turns g | `P − b / cos ψ` |
| height H | `N·P + b·cos ψ` |
| board length used (on the centre line) | `R_o·θ / cos ψ` |
| edge offset e | `(b / 2)·tan ψ` |

Distance is measured along the board's centre line. `spacing`, `wood_between` and `arc_length` are square to the kerfs (where the board bends), `centers` along the centre line (`positions[i] / cos ψ`). The turns must not overlap when the angle is over 360° (`the helix's turns overlap by 40.2 mm: at this radius it needs a rise of at least 100.6 mm per turn (a kerf angle of at least 6.1°)`; `the board is wider than the helix's circumference (… mm): a helix this tight cannot pass one turn`). Also refused: `the kerf cuts' kerf angle must be from 0° to less than 90°`, `no helix of this radius has that gap: the board is too wide for it`, `a helix is at least as high as the board is wide (… mm)`, `no helix of this radius and turns is … mm high`, `too few turns to give a height: give a rise or a kerf angle instead`, and End to End `the board is too short to wind … mm high`.

**The board's ends.** Each kerf's footprint on the centre line (`c ± w / (2·cos ψ)`) must lie on the board (`the bend runs 10.0 mm past the end of the board`; at ψ = 0 the check there always was). A slanted kerf whose corner on a long edge (`c ± (w / (2·cos ψ) + e)`) passes an end cuts out through the end face: the feature still cuts and warns (`the first kerf runs 10.0 mm out through the end of the board: trim the end or move the bend in`, and `the last kerf runs … mm out through the far end of the board: …`). End to End the whole board's centre line is the bend.

**The `kerf_cuts` query, slanted.** Only when ψ > 0 (at ψ = 0 the answer is exactly the one above): `kerf_angle_deg`, `hand`, `positions` (each kerf's distance from the end square to the kerfs), `edge_offset`, and with a helix `rise`, `turn_gap`, `helix_height`, `turns` and `board_length_used`.
