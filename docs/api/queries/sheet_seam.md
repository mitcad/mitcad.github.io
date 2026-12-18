# `sheet_seam`

Gives the two boundaries of the seam two panels of a sheet-metal body share, the stationary one first.

A query of [Sheet-metal command UI and Flat Pattern DXF › Picks as semantic references](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#picks-as-semantic-references). Asked as `{"query": "sheet_seam", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "moving": {
    "feature": "F3",
    "slot": 1
  },
  "query": "sheet_seam",
  "stationary": {
    "feature": "F3",
    "slot": 0
  }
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

- [Sheet-metal command UI and Flat Pattern DXF › DXF export](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#dxf-export)
