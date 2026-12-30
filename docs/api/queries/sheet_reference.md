# `sheet_reference`

Tells what a picked face or edge of a sheet-metal body stands for: the panel, bend or wall and the boundary it belongs to.

A query of [Queries › sheet_reference](../topics/queries.md#sheet_reference). Asked as `{"query": "sheet_reference", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "face": "F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))",
  "query": "sheet_reference"
}
```

```json
{
  "at": [
    5,
    10,
    0
  ],
  "body": "F3.b0",
  "edge": "E{F3:sheet_front(0)|F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))}",
  "query": "sheet_reference"
}
```

```json
{
  "blank_at": [
    493.5,
    8
  ],
  "body": "F4.b0",
  "query": "sheet_reference"
}
```

## Refusals and errors

- On a sheet a feature took away (`invalid`), a pick that cannot be answered is refused with that feature and why (`this body is no longer sheet metal: Extrude1 changed it …`), not as a wall that is not its own; so are `sheet_seam` and `sheet_flange_corners`.
- With no point picked, a given `boundary` chooses the piece (the answer's `boundary` is the stored one) or the query refuses a stored piece that is gone (`the selected piece of the sheet's edge is no longer there: select the edge again`); without either, `piece` is left out, `straight` says whether the pieces are all straight (so the Flange's own refusal reaches the panel), and the feature reports the ambiguity.

## In the reference

```json
{"query": "sheet_reference","body":"F3.b0","face":"F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))"}
{"query": "sheet_reference","body":"F3.b0","edge":"E{F3:sheet_front(0)|F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))}","at":[5,10,0]}
```

What a face or edge of a sheet body picked in the view stands for, in the form the sheet features store (faces named by their domains: [Sheet-metal bodies](../topics/sheet-metal-bodies.md); the boundary form: [Boundary references](../topics/sheet-metal-bodies.md#boundary-references)). Arguments: `body`, `face` or `edge`, optional `at` (a point of the pick in the body's coordinates) and optional `boundary` (a stored reference on the same wall, which an edit loads). On a contour roll `blank_at` (`[x, y]`, a point of its blank) instead of `face` and `edge` asks where that point lies on the body.

- On a sheet a feature took away (`invalid`), a pick that cannot be answered is refused with that feature and why (`this body is no longer sheet metal: Extrude1 changed it …`), not as a wall that is not its own; so are `sheet_seam` and `sheet_flange_corners`.
- The answer has `body` and `domain` (`{kind, id}`). Only the walls along a contour roll with a section of arcs alone have no `domain`: they answer `wall` and the arc the roll runs along as `bend` ([picking an arc](../topics/insert-sheet-parts.md#unfold-of-a-contour-rolls-chosen-arcs)).
- A front or back face of a lofted flange on one of its folds (picked with `at` within the bend's lines, or beside a sharp fold), or of a contour roll on an arc of its profile, adds `fold` (`{feature, slot}`): the bend as the Flat Pattern numbers it, which a Sheet Cut's `open_bends` takes. That name as a bend's face (`F5:sheet_bend_front(0)`) answers the lofted flange's or the roll's panel with the same `fold`, and where the bend lies on the body (an edit loads a Sheet Cut's Across Bends so): a roll's arc as `face`, the front face of the piece of the roll's section it turns (`<F>:side(c<k>)`), a lofted flange's fold as `at`, a point of its front on the fold's line where the blank has material (its middle first, then points nearer its ends). That face, or a front face picked at that point, answers the same `fold`.
- A wall, or the edge between a wall and its own panel's surface, adds `boundary` (the Flange/Bend form `{panel, curve, piece?}`), `pieces` (how many pieces of the curve the panel has) and `straight`. For a straight boundary the answer gives its `axial` start and end, from which a flange's `width` (`middle`, `before`, `after`) is measured.
- A wall picked with `at` (a point picked on a straight edge) also answers how far along the edge it lies as `along` (0 at its start, 1 at its end as the face's outline runs), and gives the straight boundary's ends in its own direction as `line` (`{"start": [x, y, z], "end": [x, y, z]}`, on the face's front surface). A Rip's `single_point` `at` takes `along` ([`sheet_rip`](../topics/feature-definitions.md#sheet_rip)).
- The edge between two walls of one panel adds `corner` (the Corner Round/Chamfer form, incoming and outgoing in the contour's direction, with pieces when the curves have several) and `straight`.
- The edge between a panel's wall and a bend's side (`E{F6:sheet_bend_side0(…)|F6:sheet_side0(…)}`) answers the panel's corner between that wall and its tangent line to the bend.
- The edge between the side walls of two different panels whose names give no corner (a wall's side named after another panel whose side lies in one plane with it, as the far corner of a channel's second flange) is found by where the edge runs, as an edge named after an ordinary feature is: the panel corner whose thickness edge it is.
- **An edge in several pieces.** When a curve has several pieces, `at` chooses the nearest, and the answer's `boundary` carries `at` (the middle of the picked piece, a point of the panel's chart) only where the piece number alone leaves several pieces (a flange's edge in several pieces: [`sheet_flange`](../topics/feature-definitions.md#sheet_flange)). With no point picked, a given `boundary` chooses the piece (the answer's `boundary` is the stored one) or the query refuses a stored piece that is gone (`the selected piece of the sheet's edge is no longer there: select the edge again`); without either, `piece` is left out, `straight` says whether the pieces are all straight (so the Flange's own refusal reaches the panel), and the feature reports the ambiguity.
- **Joined caps.** The kernel joins the coplanar caps of panels that meet at a seam into one face named after one of them (on a flat sheet of several panels in one plane the whole front is one face). On a panel's surface, an `at` outside the named panel's material that lies on another panel's surface picks that panel. The edge between a panel's wall and such a face answers the wall's boundary, as for the edge between the wall and its own panel's surface (the panel named by the cap and the wall's panel lie in one plane), `straight` for a straight one.
- An edge an ordinary feature named (a thickness edge at a panel corner) is named by where it runs: the corner whose vertex it joins on the front and back surfaces. A straight edge such a feature named on a panel's front or back surface (the outline of material a Join added to a panel in its plane) is the boundary it runs along: the answer of a picked wall (`boundary`, `pieces`, `straight`, `axial`) with its `domain` and the `surface` it lies on (`front`, `back`), when exactly one straight boundary piece of the panels' charts holds both its ends. A planar face such a feature named, with `at`, is the panel whose surface holds that point on its material (`domain`).
- **Walls an ordinary feature named** (what an Extrude, a Hole or a Combine cut, or the sides of what an Extrude joined, `F5:side(c1)` until a sheet feature builds the body again) answer as a wall with the sheet's own name, straight or curved: the side face, and its edges on the panel's front and back. They add `flat_face: true`, which says the pick is a wall of a flat face. A wall is told by where it runs, or where a rounding took its rim by the sheet's record of the cut's walls. A side face that runs on through a bend is the panel's or the bend's that `at` lies on; without `at` it answers `flat_face` alone. An edge where a bend or another panel joins on is no such wall.
- **One edge along several pieces.** Where the body has one edge or side face along several pieces of the panel's outline (a Join whose side goes on from the panel's in one line), `boundaries` lists them all in the outline's order, and `boundary` is the piece at the point picked. A [`sheet_flange`](../topics/feature-definitions.md#sheet_flange) on the whole edge takes one with `run`, or all of them.
- **A wall's name on the body.** With a stored `boundary` and the wall's name by the sheet, the answer adds `face`, the name the body at the marker has for that wall, where it is another (`F5:side(c1)` for `F3:sheet_side0(F5:sheet_curve(0))`).
- A [sheet_lofted_flange](../topics/feature-definitions.md#sheet_lofted_flange)'s front and back faces (`<F>:lofted_front(<i>)`, `<F>:lofted_back(<i>)`, one for each region of the transition) are its one panel, `{"kind": "panel", "id": {"feature": "<F>", "slot": 0}}`. A [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll)'s faces named after its section's front and back curves (`<F>:side(c<k>)`, `k` from 1 to the profile's pieces `m` and from `m + 2` to `2m + 1`) are the roll's panel; the lines across the section's ends and the roll's start and end are no surface and fail. So Sheet Cut's and [set_flat_pattern](../topics/commands.md#set_flat_pattern)'s `stationary` come from a pick of either body's face; the Flat Pattern keeps the chart's own layout.
- A face of another kind, a domain the sheet does not have, or a body that is no sheet at the marker fail.

It is an MCP read-only query.

## Also described in

- [Feature definitions › Mirrors and patterns of sheet metal bodies](../topics/feature-definitions.md#mirrors-and-patterns-of-sheet-metal-bodies)
- [Feature definitions › Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)
- [Sheet-metal bodies](../topics/sheet-metal-bodies.md)
- [Sheet-metal bodies › Boundary references](../topics/sheet-metal-bodies.md#boundary-references)
- [Sheet-metal bodies › The sheet-metal command UI](../topics/sheet-metal-bodies.md#the-sheet-metal-command-ui)
- [Feature definitions › sheet_bend](../topics/feature-definitions.md#sheet_bend)
- [Feature definitions › sheet_extend](../topics/feature-definitions.md#sheet_extend)
- [Feature definitions › sheet_corner_chamfer](../topics/feature-definitions.md#sheet_corner_chamfer)
- [Feature definitions › sheet_corner_seam](../topics/feature-definitions.md#sheet_corner_seam)
- [Feature definitions › sheet_rip](../topics/feature-definitions.md#sheet_rip)
- [Feature definitions › sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange)
- [Feature definitions › sheet_unfold](../topics/feature-definitions.md#sheet_unfold)
- [Queries › sheet_corner_edges](../topics/queries.md#sheet_corner_edges)
- [Sheet process profiles › Unfold and Refold of a Contour Roll](../topics/sheet-process-profiles.md#unfold-and-refold-of-a-contour-roll)
- [Insert Sheet Parts › Unfold of a Contour Roll's chosen arcs](../topics/insert-sheet-parts.md#unfold-of-a-contour-rolls-chosen-arcs)
