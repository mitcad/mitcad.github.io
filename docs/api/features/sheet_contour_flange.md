# `sheet_contour_flange`

GitHub mitcad/: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its thickness, bend…

A feature definition of type `sheet_contour_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Contour Flange on an edge](../topics/contour-flange-on-an-edge.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `boundary` |  |  |  |  | is the edge the section starts on (the Flange form, from the `sheet_reference` query of a picked edge or side face), and must be straight and free. |
| `sketch`, `curves` | value | mm |  |  | the cross-section, sketch lines joined end to end into one open chain, listed in any order. |
| `extent` |  |  |  |  | , the part of the edge the section runs along (none: the whole edge). |
| `boundaries` |  |  |  |  | further straight free edges connected to the first at their ends (a chain or a loop); the section runs along each, the walls mitred at their corners as a flange's on several edges are (`miter`,… |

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

GitHub mitcad/: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its thickness, bend radius, allowance and reliefs). Without an edge the same section with a distance is the standalone `sheet_contour` (Contour Flange), a new sheet body; the Contour Flange command (Sheet Parts › Create, after Flange) makes either.

```json
{"type":"sheet_contour_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "sketch":"F4","curves":["c1","c4"],
 "extent":{"type":"offsets","start":4,"end":6},"radius":3}
```

- `boundary` is the edge the section starts on (the Flange form, from the `sheet_reference` query of a picked edge or side face), and must be straight and free.
- `sketch` and `curves`: the cross-section, sketch lines joined end to end into one open chain, listed in any order. The sketch lies in a plane at right angles to the edge that crosses it, and the chain starts on the edge: on its corner line on the panel's front surface or on its back surface (within 0.001 mm). That surface is the one the chain stands for, carried on through the bends: each corner, the first one where the chain leaves the panel among them, is the virtual sharp of a bend of the rules' radius (or `radius`), and the material stays on the panel's side of the chain. A bend towards the panel's back has its front outside: on the front the chain is set back from its corners by the outer setback `(r+t) tan(a/2)`, on the back by the inner one `r tan(a/2)`, and the other way round for a bend towards the front. Line `k`'s wall is its length less the setbacks at its two ends; the first bend's tangent line lies its setback inside the panel, which is cut back to it, as Flange's position Inside (outer setback) or Outside (inner setback) cuts.
- `extent`, the part of the edge the section runs along (none: the whole edge). Distances along the edge are measured in its own direction, as a flange's offsets are (the `sheet_reference` answer's `axial` start and end):
  - `{"type":"offsets","start":s,"end":e}`: all but `s` at the edge's start and `e` at its end (Offsets from the Ends);
  - `{"type":"width","width":w,"from":ref,"reverse":false}`: `w` from a point: where `from` (a point: a vertex, a sketch or construction point; or a plane crossing the edge: a planar face, a construction or origin plane) meets the edge, else where the section's plane crosses it, towards the edge's farther end from there (the nearer with `reverse`);
  - `{"type":"between","from":ref,"to":ref}`: between two such points or planes, a point taken at its foot on the edge's line. An end of the span inside the edge gets the rules' bend relief (or `relief`), as a flange's offset end does.
- `boundaries`: further straight free edges connected to the first at their ends (a chain or a loop); the section runs along each, the walls mitred at their corners as a flange's on several edges are (`miter`, `corner_gap`, `corner_miters`, A flange on several edges) and the rules' corner reliefs. Each edge is covered whole. A section of several lines is mitred at every corner, each wall and bend of it ([Contour Flange along chains and loops of edges](../topics/contour-flange-along-chains-and-loops-of-edges.md)).

The bends are the feature's bend slots `0, 1, …` (strip curves `40 + 100 k`), the walls its panel slots (curves `50 + 100 k`, the root `53 + 100 k`, the far end `51 + 100 k`), exactly as a flange's: the sheet unfolds, refolds and lays flat with them, and its Flat Pattern draws their bend lines. A section of one line is a flange of that angle and wall in every respect. Refused in words, the sheet left as it was: a curve that is not a line, lines that branch, do not join into one chain from the edge or close; a sketch not at right angles to the edge or a plane that misses it; a section that does not start on the edge (or does twice); a first line in the face's plane, two lines in one line, a bend of 180 degrees, a line too short for its setbacks; offsets or limits that leave no width of the edge, or a width that runs past an end of it; a lofted flange's sheet.
