# `sheet_perforate`

Round holes of `diameter`, `pitch` apart on a `staggered` (default) or `square` grid, cut through the sheet as a developed cut with every bend open.

A feature definition of type `sheet_perforate` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Contour Flange, Convert to Sheet Metal and Perforate › Perforate](../topics/contour-flange-convert-to-sheet-metal-and-perforate.md#perforate).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "diameter": 5,
    "margin": 5,
    "outline": {
      "profiles": [
        {
          "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
          "sketch": "F4"
        }
      ]
    },
    "pattern": "square",
    "pitch": 10,
    "stationary": {
      "feature": "F3",
      "slot": 0
    },
    "type": "sheet_perforate"
  }
}
```

## In the reference

```json
{"type":"sheet_perforate","body":"F3.b0","diameter":5,"pitch":10,"margin":5,
 "pattern":"square","stationary":{"feature":"F3","slot":0},
 "outline":{"profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

Round holes of `diameter`, `pitch` apart on a `staggered` (default) or `square` grid, cut through the sheet as a developed cut with every bend open. The grid lies in the chart of `stationary` (default: the sheet's lowest panel) developed with all bends, from the developed material's lower left corner; a hole is kept where it lies on a panel, on no bend, and `margin` (default: the diameter) or more from every edge, cut-out and bend. Optional `outline.profiles` selects closed regions of one sketch on a flat face of the sheet. The sketch profiles are clipped to the panels they lie on and follow those panels into the development. The grid starts at the clipped outline's lower left, with the same margin from its outer and inner loops. An open profile or outline outside the sheet's flat faces is refused. Without an outline the field covers the whole sheet.

The holes are generated curves `g<k>` of the feature. The operation also refuses a pitch at most the diameter, a negative margin, a sheet with overlays that block development and more than 100000 holes.
