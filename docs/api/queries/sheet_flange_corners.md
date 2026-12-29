# `sheet_flange_corners`

Gives the corners a flange on several edges of a sheet-metal body would have, for choosing a miter per corner.

A query of [Queries › sheet_flange_corners](../topics/queries.md#sheet_flange_corners). Asked as `{"query": "sheet_flange_corners", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "edges": [
    {
      "curve": {
        "segment": "c1[c4,c2]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    {
      "curve": {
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
  "query": "sheet_flange_corners"
}
```

## Refusals and errors

- Edges that meet none of the others have no corner, nor have edges of one face that run on from each other in one line: their run is one edge, named by its first index, and its ends meet the others; more than two edges at one corner are refused in words (`More than two of the flange's edges meet at one corner; …`).

## In the reference

The corners a flange on several edges would have, for the Flange panel's per-corner Miter and Corner Shape ([sheet_flange](../topics/feature-definitions.md#sheet_flange), several edges).

```json
{"query": "sheet_flange_corners","body":"F3.b0",
 "edges":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
          {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}}]}
```

`edges` are the boundaries as the definition gives them (`boundary`, then `boundaries`), on the sheet at the timeline marker. The answer is `{"body": …, "corners": [{"edges": [0, 1], "at": [x, y, z]}, …]}`: each pair of the edges that meet, by their indices, and the corner's point (the middle of the two ends on the front surface; across a recorded corner gap, where the two edges' lines come closest). Edges that meet none of the others have no corner, nor have edges of one face that run on from each other in one line: their run is one edge, named by its first index, and its ends meet the others; more than two edges at one corner are refused in words (`More than two of the flange's edges meet at one corner; …`). The panel takes a picked corner (an edge or a vertex) as the corner nearest the pick.

## Also described in

- [Feature definitions › sheet_flange › Flange: several edges](../topics/feature-definitions.md#flange-several-edges)
- [Queries › sheet_reference](../topics/queries.md#sheet_reference)
