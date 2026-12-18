# `boss`

A round post `diameter` across at the face, `height` high, narrowing by its draft (default the rule's, else none).

A feature definition of type `boss` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › boss](../topics/plastic-part-features.md#boss).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `rib_angle` |  |  | `0` | no | (an angle, default 0): the first rib's angle about the axis from the boss's x axis (the direction × X above) towards its y axis (the direction × x); the others follow it evenly. |
| `rib_draft_angle` |  |  |  |  | the ribs lean by it, thinner towards their tops (their sides and their outer ends; `rib_thickness` and `rib_length` are measured at the face). |
| `hole_draft_angle` |  |  |  |  | the hole narrows towards its bottom by it (`hole_diameter` is the top's; a negative angle widens it). |
| `rib_ends` |  |  | `0` | no | where each rib ends, entry k for rib k (entries past the ribs are not used; a rib without one ends at its length): `{"end": "length"}` at `rib_length` as before, or `{"end": "wall", "short": 3}` up… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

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

## In the reference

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

Its ribs and its hole have drafts and ends of their own (values left out build the boss as before them):

- `rib_angle` (an angle, default 0): the first rib's angle about the axis from the boss's x axis (the direction × X above) towards its y axis (the direction × x); the others follow it evenly. Rib k is the k-th from it.
- `rib_draft_angle`: the ribs lean by it, thinner towards their tops (their sides and their outer ends; `rib_thickness` and `rib_length` are measured at the face). `rib_draft: true` without an angle takes the rule's draft. Refused: a draft that closes them before their tops.
- `hole_draft_angle`: the hole narrows towards its bottom by it (`hole_diameter` is the top's; a negative angle widens it). `hole_draft: true` without an angle takes the rule's draft. Refused: a draft that closes it before its bottom, or takes it through the post's wall.
- `rib_ends`: where each rib ends, entry k for rib k (entries past the ribs are not used; a rib without one ends at its length): `{"end": "length"}` at `rib_length` as before, or `{"end": "wall", "short": 3}` up to the wall or face of the body it meets first along its length, `short` (default 0, not negative) before it. Such a rib is the kernel's rib (as the Rib feature with Extend Ends builds it): from its top edge down to the face (To Next), its outer end continued until it meets the body's faces across its whole thickness and height, so that it fills up to a slanted or curved wall, and moved back `short` along its length; its inner end cut back to the post's wall; leaning by the ribs' draft. A rib that meets no face keeps its length, and the boss warns. Its faces are the rib's inside `rib<k>(…)`: `F5:rib0(F5:wall1)`, `F5:rib0(F5:side(c11))` (its top).

A draft of a rib or the hole below the rule's smallest draft is a warning, as the post's.
