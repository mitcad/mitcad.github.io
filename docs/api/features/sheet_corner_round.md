# `sheet_corner_round`

Rounds corners of a sheet's developed outline through its thickness (the Corner Round command): the corners are those of `sheet_corner_chamfer`, with `radius` (a slot) instead of `distances`.

A feature definition of type `sheet_corner_round` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_corner_round](../topics/feature-definitions.md#sheet_corner_round).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "corners": [
      {
        "incoming": {
          "segment": "c1[c4,c2]",
          "sketch": "F2",
          "type": "sketch"
        },
        "outgoing": {
          "segment": "c2[c1,c3]",
          "sketch": "F2",
          "type": "sketch"
        },
        "panel": {
          "feature": "F3",
          "slot": 0
        }
      }
    ],
    "radius": 2,
    "type": "sheet_corner_round"
  }
}
```

## In the reference

```json
{"type": "sheet_corner_round", "body": "F3.b0",
 "corners": [{"panel": {"feature": "F3", "slot": 0},
   "incoming": {"type": "sketch", "sketch": "F2", "segment": "c1[c4,c2]"},
   "outgoing": {"type": "sketch", "sketch": "F2", "segment": "c2[c1,c3]"}}],
 "radius": 2}
```

Rounds corners of a sheet's developed outline through its thickness (the Corner Round command): the corners are those of `sheet_corner_chamfer`, with `radius` (a slot) instead of `distances`. Incoming and outgoing follow the directed material contour and meet at one vertex; optional `incoming_piece`/`outgoing_piece` disambiguate source pieces; saved `corner_slots` keep removed selections as tombstones. The corners' common rules (a corner beside a bend, corners that take a whole boundary, convex and concave corners, the refusals) are the sheet-metal reference's, in the section that holds `sheet_corner_chamfer` ([Folded sheet features](../topics/feature-definitions.md#sheet_flange)). The thickness edge each corner lies on: the `sheet_corner_edges` query.

- A round's corner lies between two straight boundaries, or between a straight side and an arc of a circle (a round notch meeting a panel's straight end): the round's circle is tangent to the straight side within it and to the arc's circle within the arc, in the smaller angle the two leave the corner at (outside the arc's circle where the material lies outside it, inside where it lies inside). Refused where no single such circle fits (`sheet corner exceeds its adjacent material boundaries`). A chamfer needs two straight sides.
- A corner may take a whole adjacent boundary, to its far vertex; a longer one is refused, unless the contour continues on an arc beyond it: then a round takes that side whole and is tangent to the arc.
- An ordinary Fillet of constant radii on a sheet's thickness edges at panel corners rounds them as this feature does ([Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)).
