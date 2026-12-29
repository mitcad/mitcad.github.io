# `sheet_contour_flange`

Contour Flange on an edge: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its…

A feature definition of type `sheet_contour_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | the sheet body. |
| `boundary` |  |  |  |  | the edge the section starts on (the Flange form, from the [sheet_reference](../topics/queries.md#sheet_reference) query of a picked edge or side face); straight and free, on a flat face of the sheet. |
| `sketch`, `curves` | value | mm |  |  | the cross-section, sketch lines joined end to end into one open chain, listed in any order. |
| `extent` |  |  |  |  | the part of the edge the section runs along (none: the whole edge). |
| `relief` |  |  |  |  | the bend relief at an end of the span inside the edge, in place of the rules' bend relief, as a flange's offset end gets; it takes the same types as a flange's, `slit` (Tear) among them (the bend… |
| `radius` |  |  |  |  | the bends' inside radius in place of the rules'; above 0. |
| `boundaries`, `miter`, `corner_gap`, `corner_miters` |  |  |  |  | further edges and their corners (below). |
| `length`, `lines`, `position` |  |  |  |  | what the lines' lengths are and where the first bend lies on the edge ([Contour Flange by Tangent Length](../topics/insert-sheet-parts.md#contour-flange-by-tangent-length)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c2[c1,c3]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "curves": [
      "c1",
      "c4"
    ],
    "extent": {
      "end": 6,
      "start": 4,
      "type": "offsets"
    },
    "radius": 3,
    "sketch": "F4",
    "type": "sheet_contour_flange"
  }
}
```

## In the reference

Contour Flange on an edge: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its thickness, bend radius, allowance and reliefs). The Contour Flange command (Sheet Parts › Create, after Flange) makes it when an edge is picked; without an edge the same section with a distance is a [sheet_contour](../topics/feature-definitions.md#sheet_contour), a new sheet body.

```json
{"type":"sheet_contour_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "sketch":"F4","curves":["c1","c4"],
 "extent":{"type":"offsets","start":4,"end":6},"radius":3}
```

- `body`: the sheet body.
- `boundary`: the edge the section starts on (the Flange form, from the [sheet_reference](../topics/queries.md#sheet_reference) query of a picked edge or side face); straight and free, on a flat face of the sheet.
- `sketch` and `curves`: the cross-section, sketch lines joined end to end into one open chain, listed in any order. The sketch lies in a plane at right angles to the edge that crosses it, and the chain starts on the edge: on its corner line on the panel's front surface or on its back surface (within 0.001 mm). That surface is the one the chain stands for, carried on through the bends: each corner, the first one where the chain leaves the panel among them, is the virtual sharp of a bend of the rules' radius (or `radius`), and the material stays on the panel's side of the chain. A bend towards the panel's back has its front outside: on the front the chain is set back from its corners by the outer setback `(r+t) tan(a/2)`, on the back by the inner one `r tan(a/2)`, and the other way round for a bend towards the front. Line `k`'s wall is its length less the setbacks at its two ends; the first bend's tangent line lies its setback inside the panel, which is cut back to it, as Flange's position Inside (outer setback) or Outside (inner setback) cuts.
- `extent`: the part of the edge the section runs along (none: the whole edge). Distances along the edge are measured in its own direction, as a flange's offsets are (the `sheet_reference` answer's `axial` start and end):
  - `{"type":"offsets","start":s,"end":e}`: all but `s` at the edge's start and `e` at its end (Offsets from the Ends); neither negative;
  - `{"type":"width","width":w,"from":ref,"reverse":false}`: `w` (above 0) from a point: where `from` (a point: a vertex, a sketch or construction point; or a plane crossing the edge: a planar face, a construction or origin plane) meets the edge, else where the section's plane crosses it, towards the edge's farther end from there (the nearer with `reverse`);
  - `{"type":"between","from":ref,"to":ref}`: between two such points or planes, a point taken at its foot on the edge's line. A joint origin is its plane, a derived part's mount frame a point, its origin. `"from_point": true` and `"to_point": true` beside `from` and `to` read a joint origin as a point too, as a [flange's picks](../topics/feature-definitions.md#flange-sizes-from-picked-geometry) do: Convert to Features sets them where a joint origin takes a frame's place.
- `relief`: the bend relief at an end of the span inside the edge, in place of the rules' bend relief, as a flange's offset end gets; it takes the same types as a flange's, `slit` (Tear) among them (the bend reliefs are in [sheet_rules](../topics/feature-definitions.md#sheet_rules)). An edit to a Tear:

```json
{"cmd": "edit_feature","uid":"F13","def":{"type":"sheet_contour_flange",
 "body":"F3.b0","boundary":{...},"sketch":"F7","curves":["c9","c11"],
 "extent":{"type":"offsets","start":35,"end":50},
 "relief":{"type":"slit","width":0,"depth":0}}}
```

- `radius`: the bends' inside radius in place of the rules'; above 0.
- `boundaries`, `miter`, `corner_gap`, `corner_miters`: further edges and their corners (below).
- `length`, `lines`, `position`: what the lines' lengths are and where the first bend lies on the edge ([Contour Flange by Tangent Length](../topics/insert-sheet-parts.md#contour-flange-by-tangent-length)).

The bends are the feature's bend slots `0, 1, …` (strip curves `40 + 100 k`), the walls its panel slots (curves `50 + 100 k`, the root `53 + 100 k`, the far end `51 + 100 k`), exactly as a flange's: the sheet unfolds, refolds and lays flat with them, and its Flat Pattern draws their bend lines. A section of one line is a flange of that angle and wall in every respect. A Contour Flange that covers only part of a straight edge (offsets, a width, limits) leaves the rest of the edge as free stretches, named by `piece` and `at` as beside a partial flange ([sheet_flange](../topics/feature-definitions.md#sheet_flange)); the Contour Flange panel keeps the boundaries it loaded when the feature is edited.

**Sizes in the view.** The preview of a Contour Flange on one edge (a section of one line or several) reports `flange_sizes` as a flange's sizes in the view ([sheet_flange](../topics/feature-definitions.md#sheet_flange)): `start` and `end` with Offsets from the Ends, and `relief_width` and `relief_depth` of the relief beside its first bend's end (its own or the rules', none for a Tear); no `angle` or `length`, the section's angles and lengths being its sketch's dimensions. The panel draws them as Flange's. A Contour Flange on several edges reports none of these. Where a line is measured by its Tangent Length, `lines` gives every line's finished straight ([Contour Flange by Tangent Length](../topics/insert-sheet-parts.md#contour-flange-by-tangent-length)).

Refused in words, the sheet left as it was: a curve that is not a line, lines that branch, do not join into one chain from the edge or close (`The cross-section's lines are not joined end to end into one chain from the edge.`); a line listed twice, a line no longer in its sketch, a line with no length; a sketch not at right angles to the edge or a plane that misses it; a section that does not start on the edge (or does twice); a first line in the face's plane, two lines in one line, a bend of 180 degrees, a line too short for its setbacks (by its number in the section, its length and what the bends take); a face less deep than the first bend starts inside it; an edge that is not straight on a flat face (`A contour flange goes on a straight edge of a flat face of the sheet.`); offsets or limits that leave no width of the edge (`The contour flange's limits leave no width of the edge: set them apart along it.`), or a width that runs past an end of it; negative offsets, a width or radius not above 0; the same edge twice among `boundary` and `boundaries`; a lofted flange's sheet; a contour roll's sheet.

#### Contour Flange on an edge: chains and loops of edges

```json
{"type":"sheet_contour_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "boundaries":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
               {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c3[c2,c4]"}}],
 "sketch":"F4","curves":["c1","c4"],"corner_gap":1,
 "corner_miters":[{"edges":[0,1],"miter":"earlier_runs_past"}]}
```

`boundaries` are further straight free edges. The section runs along all of them and covers each edge whole: an `extent` with `boundaries` is refused (`A contour flange on several edges covers each edge whole: choose Edge for its width.`). As for a Flange on several edges ([sheet_flange](../topics/feature-definitions.md#sheet_flange)), the edges need not make one chain or loop: each chain, loop or lone edge gets its walls in the one feature, a lone edge's ends free; edges connected at their ends are mitred (below), and the rules' corner reliefs apply at their corners. More than two edges at one corner, or edges that leave a corner the same way, are refused with the messages a Flange on several edges gives.

- The section is drawn on the first edge (`boundary`), as on one edge; each further edge gets the same bends and walls, set back from the edge as the first edge's are.
- **Mitred at every corner.** Each step (a line's bend and the wall after it) is cut at a corner as a flange's one wall on several edges is ([sheet_flange](../topics/feature-definitions.md#sheet_flange)): `bisect` (the default `miter`) on the plane bisecting the corner, half the `corner_gap` (none: the thickness; not negative) off it on each side; a wall cut square to its surfaces where the plane meets the surface that reaches further, a bend ending square where all its material clears the plane. The same section on two edges of one face meets on that plane, so the later walls (a lip running outwards over the corner, a return) are cut on it too, past the edges' ends where they reach out. A later bend also stays within the walls on either side of it, so both carry it whole; a wall's far end beyond the bend after it is free.
- **Miter and shape per corner.** `miter` for all corners, or `corner_miters` (the Contour Flange panel's Corners list, as Flange's): `[{"edges":[a,b],"miter":"earlier_runs_past"}]`, `a` and `b` the edges' indices (0 the `boundary`, 1 the first of `boundaries`), with an optional `shape` (`miter`, `trim_to_bend`, `weld_gap`). Where one wall runs past the other, each step's walls do so (the earlier edge's to the other's outer surface, the other's ending the gap short of its inner surface). Walls of a later step that lie in one plane (the outward lips of a hat section) can meet only on the bisecting plane, and are bisected at such a corner whatever its miter or shape; Trim to Bend and the rules' corner relief at flange corners open the first bends, at the face, as Flange's.
- **Ids.** The bends of the `k`-th of `n` edges are the feature's bend slots `k + n s` for the section's step `s`, its walls the panel slots of the same numbers (curves `100` per slot as a flange's: the root `53`, the far end that carries the next bend `51`, the far end beside that bend `54` and `57`), so the first step keeps a flange on several edges' ids. The corner gap between the walls of each step is recorded, for a later flange on their edges.
- **Refused in words,** the sheet left as it was: a corner whose walls in one plane would touch (a Corner Gap of 0 with lips in one plane: `Walls of the flange that lie in one plane need a Corner Gap above 0 where they meet`); a corner gap that leaves no room for a further bend, or leaves a wall short of the bend after it; a corner of `corner_miters` naming edges the feature does not have, or the same edge twice (`A corner of the contour flange names edges it does not have; a corner is two different edges of the flange.`), or edges that do not meet; the refusals of a flange on several edges and of a contour flange on one edge.
