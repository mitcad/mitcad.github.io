# A concave rounding's fill run on past its end

A `fillet` on concave edges, each a line between two planes, can run its fill on past an end along the edge's line, as a convex rounding runs on ([A rounding carried on past its ends along the face it runs along](../topics/feature-definitions.md#a-rounding-carried-on-past-its-ends-along-the-face-it-runs-along)). For example, a channel's floor and outer wall rounded with 9. The channel ends at a wall 1 thick with a slot through it that reaches the floor in front of the rounding, then a gap 1 wide and a block. The geometry kernel ends the rounding against the end wall. The design's stored body has the rounding run on straight through the slot, over the end wall's top and across the gap up to the block. The end wall's faces beside the slot are cut down to the rounding.

Past each such end it clears the corner between the two planes, continued along the edge's line, of material. That corner reaches as far as it holds air joined on from the end, and a little further into the material that stops it. The edge, carried on through the cleared space, is rounded, and the material taken out is put back. The result must add more than the kernel's rounding, be the same outside the spaces, and be one valid closed solid. Its faces are named as the kernel's rounding names them.

The kernel may also fail the rounding at its size, because the end face does not reach across the rounding's section where the slot opens it. Then the rounding is first ended on the end face's plane (`ended_on_end_planes`) or built over narrow faces continued, and its fill is run on from that result in the same way (`filled_on_where_built`). In the cleared body, an end the kernel still cannot close (the channel's start wall) is ended on its plane.

An end counts only where all of these hold:

- no other selected edge meets the edge at the end;
- air in the rounding's corner past the plane through the end, square to the edge, touches that plane and has a face on one of the edge's two planes there: the floor goes on past the end;
- the run ends in the body's material;
- the body's material lies behind both of the edge's planes along the whole run: both walls go on;
- no edge of the body lies on the edge's line past the end within the run.

Points just past each end, behind both planes, are classified before any boolean on the body. An end where a face's wall stops (a rib's side, a ledge's top) is refused at once. Otherwise, a fillet of many such ends on a large body (a box floor's ribs rounded against its walls, 900 faces) spends seconds per end on booleans that cannot lead to a result.

Where the slot stops short of the floor, the rounding ends against the end wall, as the kernel builds it. Where the wall beside the rounding ends at the end wall's back (a rib 1 thick with a gap behind it), the kernel's end stays too. The stored body there turns the rounding's section round the rib's end and cuts the rib's far face; such an end is not built, and the kernel's end stays. `MITCAD_TRACE_END_PLANES` traces the steps ("filled on: …"). The fillet's fields are the same.

Where no face of the body reaches into the corner just past an end and a point there lies in the material (a pocket's upright corner ending on a flat floor at right angles to it), no air touches the end's plane, and the corner's boolean through the body is not run. Where the corner is not told so, that boolean runs on the body's part near the ends, a stretch past the end first (six times the cleared corner's width); over the whole run only where the air and the walls behind both planes go on to the stretch's end. The trace says why it runs: the first face that reaches into it, its kind and how far past the end's plane, a flat face's angle to the edge's line and distance from the end, or that the corner is air ("filled on: the corner past the end not told material only, the boolean runs: …").

It builds such a channel with a rib, a slot reaching the floor at the far end and one stopping 0.8 above it at the start. The outer rounding's volume must be exact within 1e-5 against the body joined with the rounding's fill made apart, from the start wall into the block. The rib-side rounding, alone and with the outer one, must leave the far slot and the gap behind the rib as they were.
