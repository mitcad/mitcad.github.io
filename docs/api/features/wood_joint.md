# `wood_joint`

A `wood_joint` feature is a woodworking joint between two parts, built on Mortise and Tenon's model: a planar end face (`face`) of the first part (`body`) meets the second part (`other`); what grows…

A feature definition of type `wood_joint` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Wood Joint](../topics/wood-joint.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "wood_joint", "kind": "dado", "body": "F1.b0", "face": "F1:side1", "other": "F2.b0",
 "depth": 6}
{"type": "wood_joint", "kind": "tongue_and_groove", "body": "F4.b0", "face": "F4:side1",
 "other": "F5.b0", "depth": 10, "thickness": 8, "offset_thickness": 2}
{"type": "wood_joint", "kind": "box_joint", "body": "F10.b0", "face": "F10:side1",
 "other": "F11.b0", "count": 5, "flip": true}
{"type": "wood_joint", "kind": "dowel", "body": "F16.b0", "face": "F16:side1",
 "other": "F17.b0", "diameter": 8, "depth": 20, "count": 3, "start_offset": 5, "end_offset": 5}
```

## In the reference

A `wood_joint` feature is a woodworking joint between two parts, built on [Mortise and Tenon](../topics/mortise-and-tenon.md)'s model: a planar end face (`face`) of the first part (`body`) meets the second part (`other`); what grows out of the end face, or loose pieces set into both parts, goes into the other part, which loses it grown by `clearance` (default 0.1 mm per side), as a mortise is the tenon grown by it. It is not an assembly joint (`joint`). The application's command is Wood Joint in the Build tab's Connect group, whose Type also offers Mortise and Tenon and Dogbone (their own features; app/COMMANDS.md).

```json
{"type": "wood_joint", "kind": "dado", "body": "F1.b0", "face": "F1:side1", "other": "F2.b0",
 "depth": 6}
{"type": "wood_joint", "kind": "tongue_and_groove", "body": "F4.b0", "face": "F4:side1",
 "other": "F5.b0", "depth": 10, "thickness": 8, "offset_thickness": 2}
{"type": "wood_joint", "kind": "box_joint", "body": "F10.b0", "face": "F10:side1",
 "other": "F11.b0", "count": 5, "flip": true}
{"type": "wood_joint", "kind": "dowel", "body": "F16.b0", "face": "F16:side1",
 "other": "F17.b0", "diameter": 8, "depth": 20, "count": 3, "start_offset": 5, "end_offset": 5}
```

The end face's axes are Mortise and Tenon's: its **length** along the face's longest straight edge (pointing along its largest component's positive direction), its **thickness** across it (normal × length), and its outward normal into the other part. Lengths are in millimetres.

| `kind` | Needs | May have | What it makes |
|---|---|---|---|
| `dado` | `depth` |  | the whole end face grows `depth` into the other part, which loses a housing |
| `rabbet` | `depth` |  | the same, at the other part's end, where the housing is open |
| `tongue_and_groove` | `depth`, `thickness` | `offset_thickness` | a tongue along the whole length, `thickness` thick, its middle `offset_thickness` from the face's; the other part loses the groove |
| `bridle` | `thickness` | `offset_thickness` | the same tongue through the other part (to where its material ends last along the tongue's middle): an open slot |
| `box_joint` |  | `count`, `flip` | the length divided into `count` fingers (both parts' together; default the odd count nearest the length over the thickness, at least 3, the larger on a tie); the first part takes those at even places from the start (with `flip` at odd places), the whole thickness, through the other part |
| `loose_tenon` | `depth`, `width`, `thickness` | `body_depth`, `offset_width`, `offset_thickness`, `count`, `start_offset`, `end_offset` | `count` (default 1) separate tenons `width` x `thickness` |
| `dowel` | `depth`, `diameter` | the same | `count` (default 1) separate round dowels |
| `dovetail_through` |  | `count`, `width`, `angle` | `count` tails (default one for about each three times the thickness along the length, at least 1) evenly along the length, each `width` wide at the end face (default half their spacing) and wider by the slope on each side towards its tip (`angle`, default a slope of 1 in 8, at most 30°), the whole thickness across, through the other part |
| `dovetail_half_blind` | `depth` | `count`, `width`, `angle` | the same tails `depth` into the other part, their sockets' bottoms inside it |
| `dovetail_sliding` | `depth`, `thickness` | `offset_thickness`, `angle` | a dovetail tongue the whole length, `thickness` at the end face, widening by the slope on each side, `depth` into the other part, which loses its groove |
| `half_lap` |  | `thickness`, `flip` | the half of the end at the side at +thickness (with `flip` at the other side; `thickness` of it instead of half), the whole length, through the other part, which loses it |
| `cross_lap` |  | `flip` | `face` is a side of the first part that the other part crosses square; where it crosses, the first part loses the half of the overlap away from `face` and the other part the half towards it (with `flip` the other way round) |
| `biscuit` | `depth` | `thickness`, `diameter`, `offset_width`, `offset_thickness`, `count`, `start_offset`, `end_offset` | `count` (default 1) lens-shaped plates `thickness` thick (default 4) of a blade of `diameter` (default 100), `depth` into each part, spaced as loose pieces; each a new body |
| `miter_spline` | `depth`, `thickness` | `body_depth`, `width`, `offset_width`, `offset_thickness` | `face` is the first part's miter face; a loose strip `thickness` thick and `width` long (default the whole face) in grooves of both parts, `depth` into the other and `body_depth` (default `depth`) into the first; a new body |
| `miter_key` | `depth`, `thickness` | `offset_thickness`, `count`, `start_offset`, `end_offset`, `flip` | `face` is the first part's miter face; keys `thickness` thick at the miter's outer corner (the end of its length away from where the parts lie; with `flip` the other end), reaching `depth` in along the miter, spaced across the face as loose pieces are along it, each trimmed to the two parts' material and a new body |
| `pocket_hole` | `depth` | `body_depth`, `diameter`, `pilot_diameter`, `angle`, `offset_width`, `offset_thickness`, `count`, `start_offset`, `end_offset`, `flip` | holes spaced as loose pieces, each leaving the end face at its middle across and running back at `angle` (default 15°, at most 60°) to the first part's side at +thickness (with `flip` the other side): a pilot of `pilot_diameter` (default 3.5) `body_depth` (default 10) long, then a bore of `diameter` (default 9.5) out of the side; the pilot goes on `depth` into the other part (the screw's); no clearance |
| `scarf` | `depth` | `flip` | the first part grows a wedge the whole length, its whole thickness at the end face down to nothing `depth` along, sloping from the side at -thickness to the side at +thickness (with `flip` the other way); the other part loses it |

- **Whole-face kinds** (dado, rabbet, tongue and groove, bridle, box joint, the dovetails, half lap and scarf) need a rectangular end face (only straight edges, each on a side of the face's extent), as a panel's or a board's end is.
- **Through and half-blind dovetails** sit at a corner as a box joint's fingers do (the end face on the other part's side, at its end): the sockets are wider than the tails by the clearance on each side along the length, and snug across; the other part's pins are what stays between them. A through dovetail's length is where the other part ends along the line out of the end face's middle.
- **Sliding dovetails, scarfs and laps:** a sliding dovetail's groove and a scarf's cut are the clearance larger across and longer by it at both ends of the length (a scarf's sloped face moved the clearance away across itself); a half lap's notch is wider by it along the length and snug across. The sliding dovetail's groove is routed as Router Edge routes a path, each end stopped with the dovetail bit's round (section *Router Edge's round inside corners, profiles drawn in a sketch and library bits*).
- **A cross lap** measures where the other part crosses along the face's length at both edges and the middle of the face (they must agree within 0.001 mm: the parts cross square), and the overlap's height along the face's normal; each notch is wider than the other part by the clearance on each side.
- **Biscuits, miter splines and keys** are cut into both parts by one slot each (thicker by the clearance on each side and reaching it farther); a key is trimmed to the material of the two parts as they were (so that a key at a corner is the triangle the corner leaves).
- **Pocket holes** cut the pilot and bore from the first part and the pilot's run into the other part; the screws themselves are not made.
- **The holes** are the pieces grown by the clearance on every side and past their ends; a box joint's slots only along the length, so that the fingers fill them across the thickness (the other part's fingers are what stays between the slots). A through joint's holes run on 1 mm past the other part.
- **What grows** out of the end face starts a little inside its part (5 % of its length, 0.001 to 0.5 mm) and joins it: the panel or board is longer by the joint, as a dado's depth or a tenon's length.
- **Loose pieces** (loose tenon, dowel) go `depth` into the other part and `body_depth` (default `depth`) back into the first; one hole through both parts cuts each, and each piece is a new body of the feature. One piece sits at the face's middle moved by `offset_width` along the length and `offset_thickness` across it; `count` from 1 to 100 spaces them evenly along the length, the first one's side `start_offset` from the face's start, the last one's `end_offset` from its end (default 0), as Mortise and Tenon's tenons (`offset_width` is not used then).

Both parts keep their ids and names; a piece a hole splits off becomes a body of the feature, as a cut's pieces do. The input shapes are not modified, and an edit of any value builds the joint again. The feature's tool (for previews) is the holes. The parts may be timber members placed as components of their own (`body_occurrence`, `other_occurrence`; [Wood joints between placed members](../topics/wood-joints-between-placed-members.md)).

**Face names:** what grows, or loose piece `k` (from 0, from the start), has the curves `20 k + 1` on: `side(c1)` … `side(c4)` counter-clockwise from the side along the length at minus half the thickness (a dowel's cylinder `side(c1)`); its hole `20 k + 11` on (`side(c11)` …).

**Refused, in words:** a size the kind needs left out ("the joint needs a depth") or a field it does not use ("this kind of joint does not use the field depth"); the same part twice ("the joint needs two different parts"); sizes not greater than zero, negative offsets or clearance, a count that is no whole number from 1 (a box joint: 2) to 100 (a box joint: 1000); an end face that is not planar, or not a rectangle where the kind takes the whole face ("this kind of joint needs a rectangular end face"); a tongue thicker than the face ("the tongue (24 mm) is thicker than the end face (20 mm)"); pieces past the face's edge ("the joint's offset takes it past the end face's edge (by 5 mm)") or whose holes overlap; box joint fingers not wider than twice the clearance; a joint that does not reach the other part ("the joint does not reach the other part"). The second round's kinds add: dovetails whose wide ends leave no pins ("the dovetails' wide ends (30.2 mm with the clearance) leave no pins between them (30 mm apart)"), a dovetail angle outside 0 to 30° or a pocket hole's outside 0 to 60°, a lap or spline thicker than the face, parts of a cross lap that do not cross square ("the parts of a cross lap must cross at right angles"), a biscuit as deep as the blade's radius, miter keys reaching past the miter or whose kerfs overlap, a pocket hole's pilot as wide as its bore or running past the part's side ("the pocket hole's pilot (40 mm) must end before the hole reaches the part's side (38.637 mm along it)").

Their faces: a tail, tongue, wedge or piece `k` has the curves `20 k + 1` on, its socket, groove or slot `20 k + 11` on, a cross lap's notch in the first part `c31` …, a pocket hole's pilot `c(20 k + 11)` and bore `c(20 k + 12)`.
