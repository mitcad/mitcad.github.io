# `finger_joint`

Laser-sheet plates that meet at an edge get alternating fingers along it.

A feature definition of type `finger_joint` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Sheet process profiles › Finger Joint](../topics/sheet-process-profiles.md#finger-joint).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "bodies": [
        "F1.b0",
        "F2.b0"
      ],
      "clearance": 0.1,
      "finger_width": 12,
      "type": "finger_joint"
    }
  }
}
```

## In the reference

```json
{"cmd":"add_feature","def":{"type":"finger_joint","bodies":["F1.b0","F2.b0"],
 "finger_width":12,"clearance":0.1}}
```

Laser-sheet plates that meet at an edge get alternating fingers along it. Plates whose faces lie along the component's axes are planned exactly from their boxes, as below; plates at any other angle from their slabs (each plate's largest planar face, its axes and its thickness behind it): where two plates' solids overlap, the overlap is divided along the line their planes meet on (the cross product of their normals), each segment's slab, wider by the clearance as below, kept to the overlap and cut from the plate that does not own it, a third plate's overlap at a joint's end kept by the first of the three. Plates at an angle that only touch, one's end on the other's face, are joined where the end meets the face: the end plate's slab carried on past its end runs into the other plate there, and the end plate grows its fingers into it as for touching plates below. Plates that neither overlap nor touch are refused in words ("the plates do not meet: …"). Two plates meet where their boxes overlap (a corner prism: each plate drawn to the outside of the joint) or touch (one plate's end against the other's face). The joint's region is the overlap, or for touching plates the end's footprint taken through the other plate's thickness, and runs along its longest side. Its length is divided into fingers of `finger_width` (default 2.5 times the joint's thickness): the odd count nearest to the length over the width (the larger on a tie), or `count` when given. The first plate in `bodies` (the second with `flip`) takes the fingers at both ends of an odd count; `end_margin` (default 0) keeps that much at each end whole for it. Each plate's fingers keep their size and the other plate's slots are wider by `clearance` (default 0.1 mm) on each side along the joint, so every finger has the clearance on both sides. Touching plates: the end's plate grows its fingers into the other plate, which loses them with the clearance. With more than two bodies every pair that meets is joined; where three plates meet (a box's corner) the part of the joint inside the third stays with the plate listed first of the three. Both bodies keep their ids. Refused in words: fewer than two plates, "the two plates do not meet: …", a count that is not a whole number from 1 to 1000, "the fingers (… mm) are too narrow for the clearance of … mm on each side", a plate its slots cut apart. Slots are `finger_width`, `count`, `clearance` and `end_margin` (the count unitless).
