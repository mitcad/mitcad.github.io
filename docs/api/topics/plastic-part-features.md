# Plastic part features

Molded plastic parts' features: a Boss, a Lip, a Groove, a Snap Fit and a Rest, each on a face of one body which it joins (a groove cuts it), and the plastic rules they take their defaults from. The application's Plastic Feature panel makes them all (app/COMMANDS.md).

A boss, a snap fit and a rest stand on `point` of `face` of `body`: put on the face's plane for a planar face, else the face's point nearest to it. They grow along `direction` ([x, y, z]; default: out of the face). The tools start a little inside the material (5 % of their height, 0.001 to 0.5 mm) so that they overlap the body; sizes are measured at the face, and a draft (`draft_angle`, radians or an angle expression) narrows the walls from there. Values left out take the defaults below.

The snap fit's options have their own ([snap_fit](../topics/plastic-part-features.md#snap_fit)).

## plastic_rule

```json
{"type": "plastic_rule", "rule_name": "ABS (1.5mm)", "material": "ABS Plastic",
 "thickness": 1.5, "draft_angle": "2 deg", "clearance": 0.1, "min_thickness": 1.2,
 "max_thickness": 3.5}
```

A molded part's design values; it changes no body. `thickness` is the nominal wall; `nominal_radius` (default half the thickness), `clearance` (0.1 mm), `knife_edge` (1 mm), `reveal_height` (0.5 mm), `thickness_variation` (0.15 times the thickness), `draft_angle` (2 degrees), `min_draft_angle` (0.5 degrees), `min_thickness` and `max_thickness` (no limit without). A boss, rest or groove names one by its uid in `rule`: a left-out `draft_angle` of a boss or rest and a left-out `gap` of a groove are the rule's draft and clearance (a lip names one too, for its side draft; the side draft of a lip or groove and a boss's rib and hole drafts take the rule's draft when their flag asks for it), and the feature warns when its draft is below the rule's `min_draft_angle`, or a wall (a boss's around its hole, a hollow rest's) is outside the rule's thicknesses. A suppressed rule is not used (a warning says so); a failed one fails the features that name it. Refused: a thickness not above 0, negative values, drafts of 85 degrees or more, a smallest thickness above the largest. The Thickness analysis takes its limits from the plastic rules (construction-measure.md, "Thickness analysis").

## boss

```json
{"type": "boss", "body": "F1.b0", "face": "F1:top", "point": [30, 30, 3],
 "diameter": 10, "height": 12, "hole_diameter": 4, "hole_depth": 10,
 "draft_angle": "1 deg", "fillet": 1, "ribs": 4, "rib_thickness": 1.5,
 "rib_length": 6, "rib_offset": 2, "rule": "F2"}
{"type": "boss", "body": "F50.b0", "face": "F51:offset(F50:bottom)", "point": [1830, 30, 2],
 "diameter": 10, "height": 12, "hole_diameter": 4, "hole_draft_angle": "1 deg",
 "ribs": 3, "rib_thickness": 1.5, "rib_angle": "30 deg", "rib_draft": true,
 "rib_ends": [{"end": "wall"}, {"end": "wall", "short": 3}], "rule": "F2"}
```

A round post `diameter` across at the face, `height` high, narrowing by its draft (default the rule's, else none). `ribs` (0 to 64, rounded; a count in a length slot, as pattern quantities) stand round it from half its radius out to `rib_length` past its wall (default its radius), `rib_thickness` thick (default 0.3 times its radius), their tops `rib_offset` below its top; the first along the direction × X (× Y for a direction near X: +Y on a face facing up). `fillet` rounds the root where the post meets the face (the post's wall only). The hole of `hole_diameter` runs `hole_depth` down from the top (default: to the face), straight. Faces: the post `side(c1)` and its top `end(r{c1})`, rib k's sides `side(c<10+4k>…)`, the hole's wall `side(c2)` and its bottom `start(r{c2})`, the root's rounds `fillet(<edge>)`. Refused: a draft that closes the post before its top, a hole not inside the top. A boss cannot be patterned or mirrored (its hole cuts after its post joins).

Its ribs and its hole have drafts and ends of their own (each left out: none, the ribs at their length):

- `rib_angle` (an angle, default 0): the first rib's angle about the axis from the boss's x axis (the direction × X above) towards its y axis (the direction × x); the others follow it evenly. Rib k is the k-th from it.
- `rib_draft_angle`: the ribs lean by it, thinner towards their tops (their sides and their outer ends; `rib_thickness` and `rib_length` are measured at the face). `rib_draft: true` without an angle takes the rule's draft. Refused: a draft that closes them before their tops.
- `hole_draft_angle`: the hole narrows towards its bottom by it (`hole_diameter` is the top's; a negative angle widens it). `hole_draft: true` without an angle takes the rule's draft. Refused: a draft that closes it before its bottom, or takes it through the post's wall.
- `rib_ends`: where each rib ends, entry k for rib k (entries past the ribs are not used; a rib without one ends at its length): `{"end": "length"}` at `rib_length`, or `{"end": "wall", "short": 3}` up to the wall or face of the body it meets first along its length, `short` (default 0, not negative) before it. Such a rib is the kernel's rib (as the Rib feature with Extend Ends builds it): from its top edge down to the face (To Next), its outer end continued until it meets the body's faces across its whole thickness and height, so that it fills up to a slanted or curved wall, and moved back `short` along its length; its inner end cut back to the post's wall; leaning by the ribs' draft. A rib that meets no face keeps its length, and the boss warns. Its faces are the rib's inside `rib<k>(…)`: `F5:rib0(F5:wall1)`, `F5:rib0(F5:side(c11))` (its top).

A draft of a rib or the hole below the rule's smallest draft is a warning, as the post's.

## lip, groove

```json
{"type": "lip", "body": "F17.b0", "face": "F18:offset_cap(F17:top)", "width": 1, "height": 2}
{"type": "groove", "body": "F20.b0", "face": "F21:offset_cap(F20:top)", "width": 1,
 "depth": 2, "gap": 0.1, "outside": true, "rule": "F2"}
```

A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`. A lip raises the band `width` into the face and `height` up. A groove cuts it `width + gap` into the face and `depth + gap` down, `gap` defaulting to the rule's clearance (else 0), the cutter reaching as far past the edge so that none of its walls lies on the body's. Corners stay sharp; lines and arcs stay lines and arcs. Faces: `band_side(<edge>)` along the offset into the face and `band_edge(<edge>)` along the face's edge they follow, `band_top` and `band_bottom`. Refused: a face that is not planar, one with no inner loop, one whose inner loops are the feet of features standing on it ("not an opening"), one with two openings alike in size (the second more than half the first's area), a band that does not fit.

Its two walls (left out, both rise along the face's normal):

```json
{"type": "lip", "body": "F34.b0", "face": "F37:offset_cap(F36:bottom)", "width": 1,
 "height": 2, "tangent": true, "draft_angle": "3 deg"}
{"type": "groove", "body": "F42.b0", "face": "F43:offset_cap(F42:top)", "width": 1,
 "depth": 2, "tangent": true, "side_draft": true, "rule": "F2"}
```

- `tangent`: the wall along the edge (`band_edge`) goes on from the face beside the edge (the body's other face there: a shelled body's inside wall along the opening, its outside wall along the outer edge) along that face's tangent, at right angles to the edge, instead of rising straight: a plane beside a plane, a cone beside a surface of revolution about the opening's axis, a ruled wall beside any other. A groove's cutter keeps its free side beyond that wall at every depth, so that it opens a groove through a wall that leans out or bulges below the rim. A lip that follows the face starts at the rim face (no overlap below it). Lines meet in mitred corners; at a sharp corner a curved edge's wall goes on along its end tangent.
- `draft_angle`: the other wall (`band_side`) leans by it about the rim face's plane, narrowing a lip towards its top and a groove towards its bottom, so that a groove of a lip's draft takes the lip (with the gap); `width` is measured at the rim face. `side_draft: true` without an angle takes the rule's draft (a lip names its rule in `rule` as a groove does).
- Refused in words, the rim face painted (and the face beside it where it is the cause): a draft that closes the lip before its top or the groove before its bottom, a band whose walls meet (a face beside it that leans into the band), a face beside the rim that runs along the rim face, a sharp corner where a curved edge's wall would have to be cut back, `side_draft` with neither an angle nor a rule.

## snap_fit

```json
{"type": "snap_fit", "body": "F15.b0", "face": "F15:top", "point": [20, 20, 4],
 "hook": [1, 0, 0], "length": 15, "thickness": 1.5, "width": 6,
 "catch_depth": 1, "catch_length": 3}
```

A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out `catch_depth` towards `hook` (across the direction) over `catch_length` (shorter than the arm), a triangle from its foot out to the tip. Faces `side(c1)` … `side(c6)` round its side profile (c1 the arm's foot, c2 its face on the hook's side, c3 and c4 the catch, c5 the tip, c6 its back), its ends `start(…)` and `end(…)`. It can be patterned and mirrored, unless it has a `mating_face`.

It also takes these fields, each of them optional:

```json
{"type": "snap_fit", "body": "F8.b0", "face": "F8:top", "point": [420, 8, 4],
 "square_to": {"body": "F8.b0", "face": "F8:side1"}, "length": 15,
 "thickness": 1.5, "width": 6, "catch_depth": 1, "catch_length": 3,
 "rule": "F10", "mating_face": {"body": "F9.b0", "face": "F9:side3"}}
```

| Field | Meaning |
|---|---|
| `square_to` | in place of `hook` (one of the two is needed): a face `{"body", "face"}` the catch points square out of, its normal taken across the arm (a curved face's nearest to the arm); followed by its topological name |
| `flip` | true: the catch points the other way |
| `other_side` | true: the arm stands on the other side of the wall and grows away from it, against the direction; `point` stays on `face` |
| `fit_foot` | true: the foot reaches a curved or leaning wall everywhere across the width and the thickness; without it the foot is flat, as in snap fits saved before, and a strongly curved wall leaves a gap under its ends. The application writes it where the wall is not flat, for the other side and with a direction of its own |
| `rule` | a plastic rule before it: its clearance is the window's, and an arm (`thickness`) outside its walls is a warning |
| `mating_face` | a flat face `{"body", "face"}` of another body of the component, facing the catch and reached by it: the window the catch goes into is cut into that body |
| `window_through` | true: the window goes through the wall behind the face; else `catch_depth` and the clearance deep, from the face |
| `clearance` | round the catch on every side of the window: added on both sides of `catch_length` and of `width`, and to the depth; default the rule's, else 0 |

The foot is found by crossing lines along the arm with the body, a grid of them over the foot: the arm starts just below the lowest place of the wall under it. The window's walls are the feature's faces `side(c21)` … `side(c24)`, its bottom `end(…)`; a wall it splits gives bodies of the feature's own. The feature changes both bodies.

Refused in words, the face painted where one is the cause: neither `hook` nor `square_to`, or both; a `square_to` face that lies across the arm; a wall too curved or too thin for the foot, which would come out on its other side; a mating face that is not flat, is of the same body, does not face the catch or lies where the catch does not meet it. The catch itself must go into the face, inside the face's edges: a face parallel to the arm lies less than `catch_depth` from it, and on a leaning or turned face some part of the catch's triangle, across its `width`, passes through. A catch that only touches the face is refused, and neither `clearance`, the rule's nor `window_through` makes it longer. No body is changed then.

## rest

```json
{"type": "rest", "body": "F10.b0", "face": "F10:top", "point": [430, 30, 3],
 "along": [1, 0, 0], "width": 10, "length": 20, "height": 4,
 "draft_angle": "2 deg", "thickness": 1, "rule": "F2"}
```

A pad centred on the point: round (`width` the diameter) or, with `length`, a rectangle `length` along `along` (default the direction × X, as a boss's first rib) and `width` across; `height` high, narrowing by its draft (default the rule's, else none), solid or with `thickness` a wall (thinner than half its width). Faces: its walls `side(c1)` … `side(c4)` (round: `side(c1)`), its hollow's `side(c5)` … (`side(c2)`), its top `end(…)`. Refused: a draft that closes it (or its wall) before its top. It can be patterned and mirrored.
