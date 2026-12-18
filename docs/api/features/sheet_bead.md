# `sheet_bead`

Bead presses stiffening ribs into a flat face of a sheet-metal body along lines and arcs of a sketch on that face, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.

A feature definition of type `sheet_bead` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_bead](../topics/feature-definitions.md#sheet_bead).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": "60 deg",
    "body": "F3.b0",
    "curves": [
      "c1",
      "c4"
    ],
    "depth": 3,
    "direction": "in",
    "ends": "run_out",
    "profile": "trapezoid",
    "radius": 1.5,
    "run_out": 12,
    "sketch": "F4",
    "type": "sheet_bead",
    "width": 10
  }
}
```

## In the reference

Bead presses stiffening ribs into a flat face of a sheet-metal body along lines and arcs of a sketch on that face, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_bead","body":"F3.b0","sketch":"F4","curves":["c1","c4"],
 "profile":"trapezoid","width":10,"depth":3,"angle":"60 deg",
 "direction":"in","ends":"run_out","run_out":12,"radius":1.5}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `sketch` | a sketch on the front or back surface of one of its flat faces (the bead's face) |
| `curves` | the sketch's lines, arcs and circles: the centre lines. Those meeting end to end make one bead; separate chains are separate beads of the feature |
| `profile` | `round` (default: a circular arc across, at most half as deep as it is wide), `u` (flanks normal to the face, a bottom of radius `width / 2`), `v`, `trapezoid` (flanks at `angle`, a flat crown) |
| `width` | across the bead on its face, between the lips' virtual sharps |
| `depth` | from the face to the crown's virtual sharp |
| `direction` | `out` (default): the face stands out, a rib on its side; `in`: the face is pressed in, the rib on the other side |
| `ends` | `round` (default: the section turned half a turn about the end) or `run_out` (a straight ramp from the face up to the crown) |
| `run_out` | a run-out's length along the centre line between its virtual sharps (default: the width) |
| `angle` | a trapezoid's flank angle to the face (default 60 degrees) |
| `radius` | the inside radius of the bead's bends (default: the rules' bend radius) |

The sheet keeps its thickness: across the bead the other surface is the face's curve offset by the thickness (each bend of the bead has the inside radius `radius`, so the face has `radius + thickness` where it is the outside). Along a line the section is swept straight, about an arc it turns about the arc's centre, a corner between two lines turns it on the corner's outer side, a round end turns half of it half a turn. Corners may join lines and arcs alike (the outline's inner side cut back where the offsets cross).

The body stays a sheet: the bead is kept in the sheet's state (`sheet_state`'s `overlays`, `{"type":"bead","feature":…,"panel":{…}, "side":"front","chains":[…],"section":{…}}`, the centre lines in the panel's chart) and pressed again wherever the panel lies, so Unfold, Refold, a flange or a rules edit keep it. A `sheet_fold` whose line leaves a bead on its moving side gives the bead to the moving panel (`panel` becomes the fold's), so it folds with it. The Flat Pattern keeps the blank flat and lists the beads (`flat_pattern`'s `beads`: `feature`, `direction` `up` when the bead stands out of the viewed side, `outline` and `centerlines` as lines and arcs in flat coordinates); the DXF draws them on the layer `BEAD`.

**Face names:** element `k` of the bead (its lines and arcs in order, then its corners and ends, from 1) sweeps the face's section curves as `side(c<1000 k + j>)` and the other surface's as `side(c<1000 k + 500 + j>)`, `j` from 1 at the first lip: a round bead's crown on its first line is `F5:side(c1002)`, the surface under it `F5:side(c1502)`. A line across bends counts as one element per face it runs on: a round bead's crown in the bend its first line crosses is `side(c2002)`, on the face beyond `side(c3002)`.

#### Bead: free edges and holes

A bead may cross its face's free edges, running off the outline or across a hole or cutout, made before or after it: it is pressed only on the face's material (its joined tool cut down to the face's outline swept through the sheet), so the form ends square to the face there, and a later `sheet_cut` or hole through a bead cuts through the form. Such a bead must change the sheet as it changes its face alone (a plate of the face's outline); the Flat Pattern draws its outline and centre lines only on the face's material.

#### Bead: across bends

A straight line of a bead may run across a bend of its face, at right angles to the bend and right through it. Its centre line stays in the panel's chart; past the panel it goes on as the sheet lies unfolded (a line sketched on the panel's plane past the bend runs its remaining length along the bend's developed strip and the face beyond; a line sketched across the bend of an unfolded sheet lies where it was drawn). Each part is pressed on the face it runs on, in that face's current place: in a folded bend the section is turned about the bend's axis, `z` radial, so the face and the surface under it follow the bend's inner and outer radii a thickness apart; in an unfolded bend it is swept straight. A bead pressed towards the inside of a bend needs an inside radius larger than its depth (`the bend's inside radius of 2 mm cannot take the bead's depth of 3 mm`); pressed towards the outside any radius above zero takes it. Arcs, corners and ends keep clear of bends by half the width (a run-out end by its ramp too); a bead across a bend keeps clear of the sheet's free edges and holes by half its width, and must change the sheet as it changes the faces it runs on alone (those faces and the bends between them). The Flat Pattern draws its outline and centre line on through the bend's developed strip, at the developed length (the bend's allowance), not cut at the seams.

#### Bead: refusals

Refused, in words:

- a sketch that is not on a flat face of the sheet (`a bead's sketch must lie on a flat face of the sheet`); curved faces and the faces of a Lofted Flange take no bead;
- a centre line that branches or doubles back, an arc tighter than half the bead's width, lines or arcs at a corner too short for the width;
- sizes that make no section (a round bead deeper than half its width, a trapezoid without a crown, bends that do not fit); a run-out the line at its end cannot hold;
- an end or corner within half its width of a bend (`the bead reaches a bend of its face at an end or a corner`), a bead running along a bend without crossing it (`the bead runs along a bend of its face`), a bend crossed at an angle or by an arc (`a bead crosses a bend only along a straight line at right angles to the bend`), a bend whose inside radius cannot take the depth of a bead pressed towards its inside, a bead across a bend near the sheet's edges or holes;
- a free edge running along the bead's lip within 0.01 mm without crossing it (`an edge or hole of the face runs along the bead's lip`), centre lines entirely off the face, beads that overlap (`beads overlap`), other material of the sheet in the bead's way (`other material of the sheet lies in the bead's way`, also from a later change that puts it there), and a Fold whose bend runs through a bead (`the fold's bend runs through a bead`).
