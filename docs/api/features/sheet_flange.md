# `sheet_flange`

A flange or contour flange that covers only part of a straight edge (offsets, a width) trims the panel there and leaves the edge as free stretches on its sides.

A feature definition of type `sheet_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Pieces of one edge beside a partial flange](../topics/pieces-of-one-edge-beside-a-partial-flange.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 1.5707963267948966,
    "body": "F3.b0",
    "boundary": {
      "at": [
        5,
        2
      ],
      "curve": {
        "segment": "c2[c1,c3]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      },
      "piece": 0
    },
    "length": {
      "mode": "tangent",
      "value": 10
    },
    "position": "inside",
    "type": "sheet_flange"
  }
}
```

## In the reference

A flange or contour flange that covers only part of a straight edge (offsets, a width) trims the panel there and leaves the edge as free stretches on its sides. The trim returns each stretch as a line of its own with the source's piece number and the range 0 to 1, so `piece` and `range` name all of them alike. A boundary reference then carries `at`, a point of the panel's chart (the panel's own 2D coordinates, those of its sketch for a Face) on the stretch:

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"},
             "piece":0,"at":[5,2]},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":10},"position":"inside"}
```

- **Resolving.** Among the pieces the reference names (its own or by an inherited alias), the one whose span lies across from the point: a straight piece when the point's foot on its line falls between its ends (an edit that moves the line square to itself keeps it), a curved one when it passes within 1 µm of the point inside its range; a piece itself before one that inherited its alias, then the nearest across. So the stretch follows the contour flange's offsets, a relief that shortens it, regeneration and reopening.
- **Refusals.** No piece holds the point (the contour flange now covers it, or the stretch is gone): "the selected piece of the sheet's edge is no longer there: select the edge again", also when another stretch of the edge is left: the reference is never moved to a neighbouring stretch. Several pieces and no point (a reference by piece number alone): "the selected edge of the sheet runs in several separate pieces: select the piece you mean in the view again".
- **Picks.** `sheet_reference` writes `at` (the middle of the picked piece) only where the piece number alone leaves several; elsewhere its answer is as before, and references without `at` resolve as before. Without a point picked on a wall of several pieces, `straight` says whether they are all straight (it was false), so the Flange's own refusal reaches the panel. The query takes an optional `boundary` (a stored reference on the same wall): with no point picked, it chooses the piece (the answer's `boundary` is the stored one) or refuses a stored piece that is gone in the words above.
