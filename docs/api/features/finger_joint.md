# `finger_joint`

Finger Joint: laser-sheet plates that meet at an edge get alternating fingers along it.

A feature definition of type `finger_joint` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › finger_joint](../topics/feature-definitions.md#finger_joint).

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

Finger Joint: laser-sheet plates that meet at an edge get alternating fingers along it.

```json
{"cmd": "add_feature","def":{"type":"finger_joint","bodies":["F1.b0","F2.b0"],
 "finger_width":12,"clearance":0.1}}
```

| Field | Meaning |
|---|---|
| `bodies` | The plates, at least two. With more than two, every pair that meets is joined. |
| `finger_width` | The fingers' width, mm; 2.5 times the joint's thickness when left out. |
| `count` | The number of fingers, a whole number from 1 to 1000; left out, the odd count nearest to the joint's length over `finger_width` (the larger on a tie). |
| `flip` | The second plate in `bodies` takes the end fingers in place of the first. |
| `end_margin` | mm, default 0: kept whole at each end for the plate that takes the end fingers. |
| `clearance` | mm, default 0.1: the other plate's slots are wider by it on each side along the joint. |

Slots are `finger_width`, `count`, `clearance` and `end_margin` (the count unitless).

**Where plates meet.** Plates whose faces lie along the component's axes are planned exactly from their boxes. Two such plates meet where their boxes overlap (a corner prism: each plate drawn to the outside of the joint) or touch (one plate's end against the other's face). The joint's region is the overlap, or for touching plates the end's footprint taken through the other plate's thickness, and runs along its longest side.

Plates at any other angle are planned from their slabs (each plate's largest planar face, its axes and its thickness behind it): where two plates' solids overlap, the overlap is divided along the line their planes meet on (the cross product of their normals); each segment's slab, wider by the clearance, is kept to the overlap and cut from the plate that does not own it; a third plate's overlap at a joint's end is kept by the first of the three. Plates at an angle that only touch, one's end on the other's face, are joined where the end meets the face: the end plate's slab carried on past its end runs into the other plate there, and the end plate grows its fingers into it as for touching plates.

**Fingers.** The joint's length is divided into `count` fingers. The first plate in `bodies` (the second with `flip`) takes the fingers at both ends of an odd count; `end_margin` keeps that much at each end whole for it. Each plate's fingers keep their size and the other plate's slots are wider by `clearance` on each side along the joint, so every finger has the clearance on both sides. Touching plates: the end's plate grows its fingers into the other plate, which loses them with the clearance. Where three plates meet (a box's corner) the part of the joint inside the third stays with the plate listed first of the three. Both bodies keep their ids.

**Refused** in words: fewer than two plates; plates that neither overlap nor touch ("the plates do not meet: …", "the two plates do not meet: …"); a count that is not a whole number from 1 to 1000; "the fingers (… mm) are too narrow for the clearance of … mm on each side"; a plate its slots cut apart.

In the application, Finger Joint is offered for laser sheet only ([sheet_process](../topics/queries.md#sheet_process)).
