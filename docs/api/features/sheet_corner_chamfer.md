# `sheet_corner_chamfer`

Corner Chamfer bevels corners of a sheet's panels through the thickness, in the developed outline; `sheet_corner_round` (Corner Round) takes the same corners and rounds them with `radius` instead of `distances`.

A feature definition of type `sheet_corner_chamfer` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_corner_chamfer](../topics/feature-definitions.md#sheet_corner_chamfer).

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
    "distances": {
      "first": 2,
      "second": 3
    },
    "type": "sheet_corner_chamfer"
  }
}
```

## In the reference

Corner Chamfer bevels corners of a sheet's panels through the thickness, in the developed outline; `sheet_corner_round` (Corner Round) takes the same corners and rounds them with `radius` instead of `distances`.

```json
{"type":"sheet_corner_chamfer","body":"F3.b0",
 "corners":[{"panel":{"feature":"F3","slot":0},
   "incoming":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"},
   "outgoing":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}}],
 "distances":{"first":2,"second":3}}
```

- **Corners.** Each corner is `{panel, incoming, outgoing}`: two boundaries that follow the directed material contour and meet at one vertex (`sheet_corner_edges` and `sheet_reference` answer them for picked edges). Optional `incoming_piece` / `outgoing_piece` disambiguate source pieces. All corners of one feature are found on its input sheet.
- **Sizes.** `distances` is `{"first", "second"}` or `{"first", "angle"}`, exactly one of `second` and `angle`. `first` measures away from the vertex along `incoming`, `second` along `outgoing`. With `angle` (slot `distances.angle`) the bevel leaves the incoming boundary `first` from the vertex at that angle; at a corner whose boundaries leave it `beta` apart the distance along the outgoing boundary is `first sin(angle) / sin(angle + beta)`. The angle must be more than 0 (`A corner chamfer's angle must be more than 0 degrees.`) and stay under 180 degrees with `beta` (`The chamfer's angle is too large for this corner: with the corner's own angle it must stay under 180 degrees.`). A round's `radius` must be above 0 (`sheet corner radius must be positive`).
- **Boundaries.** A chamfer needs two straight boundaries. A round also takes a straight side and an arc of a circle (a round notch meeting a panel's straight end): the round's circle is tangent to the straight side within it and to the arc's circle within the arc, in the smaller angle the two leave the corner at (outside the arc's circle where the material lies outside it, inside where it lies inside); refused where no single such circle fits (`sheet corner exceeds its adjacent material boundaries`). A corner may take a whole adjacent boundary, to its far vertex; a longer one is refused, unless the contour continues on an arc beyond it: then a round takes that side whole and is tangent to the arc.
- **Material.** Convex corners remove material; concave hole corners add the bounded wedge and reduce the void. Oversized, degenerate or ambiguous corners fail.
- **A corner beside a bend**, where one boundary is the panel's tangent line to a bend (a wall's side or a face's side meeting the bend line at another angle than 90 degrees), is a corner of the developed outline: the bend is opened into the panel's plane, the corner is the one between the panel's other boundary and the bend's side, and the round or bevel is removed from every chart in that plane as `sheet_cut` removes regions; the bend then folds again. The bend's side (and the side of the panel beyond the bend, where it runs on in line) is trimmed with the panel's, and the Flat Pattern has the rounded outline. Refused in words when it is larger than that straight side allows (`The corner beside the bend is larger than the bend's straight side allows; make it smaller.`), for an inside corner (it would add material across the bend), between two bends (Corner Relief's), where the bend's side is not straight there, and where it would remove a whole wall or bend. Other tangent-port corners (a seam between coplanar panels) are refused. A round there whose other side is an arc is tangent to the bend's side and to the arc. A side square to the bend line runs on straight into the bend's side, so the flat outline has no corner there: refused in words.
- **A corner at a bend's end**, where the panel's side runs on along the bend line past the end of a bend over part of the edge (a Flange at Edge with offsets; a Tear's slit between them, whose corners are this corner), is the inside corner of the developed outline between that side and the bend's side. Its round or bevel adds material to the bend beyond its end and joins it to the panel's side over the stretch the round takes (the slit there closed), as a `sheet_cut` across the bend with a rounded corner leaves it; the Flat Pattern has it. Refused in words when it takes more than the panel's side or the bend's side allows.
- **Refusals** are worded with the feature's name, what limits the corner and what to change (`Corner Round1 cannot round a corner of the sheet through its thickness: the round is larger than the sides of the corner allow; make it smaller.`), as an ordinary Fillet's on sheet corners.
- Saved `corner_slots` keep removed selections as tombstones, so reordering or adding a corner again does not change its provenance.

An ordinary Fillet or Chamfer on a sheet's thickness edges at panel corners rounds or bevels them the same way ([Fillet and Chamfer on sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)).
