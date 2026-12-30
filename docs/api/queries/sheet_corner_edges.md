# `sheet_corner_edges`

Gives the thickness edge that each stored corner of a sheet-metal corner round or chamfer lies on in the body at the timeline marker.

A query of [Queries › sheet_corner_edges](../topics/queries.md#sheet_corner_edges). Asked as `{"query": "sheet_corner_edges", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "corners": [
    {
      "incoming": {
        "feature": "F6",
        "slot": 53,
        "type": "generated"
      },
      "outgoing": {
        "segment": "c2[c1,c3]",
        "sketch": "F5",
        "type": "sketch"
      },
      "panel": {
        "feature": "F6",
        "slot": 0
      }
    }
  ],
  "query": "sheet_corner_edges"
}
```

## Refusals and errors

- A body that is no sheet at the marker fails, as for `sheet_reference`.

## In the reference

```json
{"query": "sheet_corner_edges","body":"F3.b0","corners":[{"panel":{"feature":"F6","slot":0},
 "incoming":{"type":"generated","feature":"F6","slot":53},
 "outgoing":{"type":"sketch","sketch":"F5","segment":"c2[c1,c3]"}}]}
```

The thickness edge each corner of a `sheet_corner_round` or [`sheet_corner_chamfer`](../topics/feature-definitions.md#sheet_corner_chamfer) (the form [`sheet_reference`](../topics/queries.md#sheet_reference) answers, pieces included) lies on in the body at the marker, in the corners' order: `{"body": "F3.b0", "edges": ["E{F6:sheet_bend_side0(F6:sheet_curve(40))|F6:sheet_side0(F5:sheet_curve(c2[c1,c3]))}"]}`. It is the body's edge between a wall along one of the corner's curves and another wall, of the same panel for a corner between two walls, or the side of a bend for a corner beside a bend (whose tangent line to the bend has no wall), that `sheet_reference` names as that corner (the edge's middle choosing among pieces). A wall that an Extrude, a Hole, a Combine or another ordinary feature left in the sheet carries that feature's name (`F5:side(c1)`) until a sheet feature builds the body again: a corner at such a wall is the edge that runs through the thickness there, named as the body names it (`E{F5:side(c1)|F5:side(c4)}`), the edge `sheet_reference` answers with that corner. A corner the body has no edge for is `null`: one the feature's own round or bevel took away (asked after it), or curves that do not meet. Where the kernel lists no edge between two walls of the body, a corner between two walls is the edge named after the walls of its curves. A body that is no sheet at the marker fails, as for `sheet_reference`. The command UI asks it when it edits a Corner Round or Corner Chamfer, once the timeline is rolled back to the feature, so the view highlights the corners where the feature finds them (app/COMMANDS.md). It is an MCP read-only query.

## Also described in

- [Feature definitions › sheet_corner_round](../topics/feature-definitions.md#sheet_corner_round)
- [Sheet-metal bodies › The sheet-metal command UI](../topics/sheet-metal-bodies.md#the-sheet-metal-command-ui)
- [Feature definitions › sheet_corner_chamfer](../topics/feature-definitions.md#sheet_corner_chamfer)
