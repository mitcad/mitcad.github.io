# `sheet_reference`

Tells what a picked face or edge of a sheet-metal body stands for: the panel, bend or wall and the boundary it belongs to.

A query of [Sheet-metal command UI and Flat Pattern DXF › Picks as semantic references](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#picks-as-semantic-references). Asked as `{"query": "sheet_reference", …}`.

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

## In the reference

```json
{"query":"sheet_reference","body":"F3.b0","face":"F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))"}
{"query":"sheet_reference","body":"F3.b0","edge":"E{F3:sheet_front(0)|F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))}","at":[5,10,0]}
{"query":"sheet_seam","body":"F3.b0","stationary":{"feature":"F3","slot":0},"moving":{"feature":"F3","slot":1}}
```

`sheet_reference` names what a face or edge of a sheet body picked in the view stands for. Sheet faces are named by their domains: `sheet_front(<slot>)` and `sheet_back` for a panel, `sheet_bend_front`/`sheet_bend_back` for a bend, and `sheet_side<slot>(<curve>)` (`sheet_bend_side` on a bend) for the wall along a boundary curve, whose key is `<S>:sheet_curve(<segment>)` for a sketch curve or `<G>:sheet_curve(<slot>)` for a generated one. The answer has `body` and `domain` (`{kind, id}`); a wall, or the edge between a wall and its own panel's surface, adds `boundary` (the Flange/Bend form `{panel, curve, piece?}`), `pieces` (how many pieces of the curve the panel has) and `straight`; the edge between two walls of one panel adds `corner` (the Corner Round/Chamfer form, incoming and outgoing in the contour's direction, with pieces when the curves have several) and `straight`. When a curve has several pieces, `at` (a point of the pick in the body's coordinates) chooses the nearest (and the answer's `boundary` carries the chart point `at` where the piece number alone leaves several, an edit sends the stored `boundary` with the query to keep its piece); without it `piece` is left out and the feature reports the ambiguity. The kernel joins the coplanar caps of panels that meet at a seam into one face named after one of them: on a panel's surface, an `at` outside the named panel's material that lies on another panel's surface picks that panel. A face of another kind, a domain the sheet does not have or a body that is no sheet at the marker fail. `sheet_seam` gives the two boundaries of the registered seam two panels share (a coplanar seam a Bend can fold), stationary first; none or several fail.

## Also described in

- [Extend and Joins that stay sheet](../topics/extend-and-joins-that-stay-sheet.md)
- [Contour Flange on an edge](../topics/contour-flange-on-an-edge.md)
- [Corner Seam and Rip](../topics/corner-seam-and-rip.md)
- [Fillet and Chamfer on sheet corners away from bends](../topics/fillet-and-chamfer-on-sheet-corners-away-from-bends.md)
- [Diagonal corners, corner rounds at an arc, sheet corners by where they run](../topics/diagonal-corners-corner-rounds-at-an-arc-sheet-corners-by-where-they-run.md)
- [Corner Seam over bends and Rip at a picked point](../topics/corner-seam-over-bends-and-rip-at-a-picked-point.md)
- [Pieces of one edge beside a partial flange](../topics/pieces-of-one-edge-beside-a-partial-flange.md)
- [A flange on edges that do not meet](../topics/a-flange-on-edges-that-do-not-meet.md)
- [Sheet rules and base Face](../topics/sheet-rules-and-base-face.md)
- [Folded sheet features](../topics/folded-sheet-features.md)
- [Folded sheet features › A flange on several edges](../topics/folded-sheet-features.md#a-flange-on-several-edges)
- [Sheet-metal command UI and Flat Pattern DXF › The edges of stored corners](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#the-edges-of-stored-corners)
- [Sheet-metal command UI and Flat Pattern DXF › DXF export](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#dxf-export)
- [Mirrors and patterns of sheet metal bodies](../topics/mirrors-and-patterns-of-sheet-metal-bodies.md)
