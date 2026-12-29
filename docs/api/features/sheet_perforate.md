# `sheet_perforate`

Perforate cuts round holes on a grid through a sheet-metal body, as a developed cut with every bend open, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.

A feature definition of type `sheet_perforate` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_perforate](../topics/feature-definitions.md#sheet_perforate).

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

Perforate cuts round holes on a grid through a sheet-metal body, as a developed cut with every bend open, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_perforate","body":"F3.b0","diameter":5,"pitch":10,"margin":5,
 "pattern":"square","stationary":{"feature":"F3","slot":0},
 "outline":{"profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `diameter` | the holes' diameter |
| `pitch` | the distance between neighbouring holes' centres |
| `pattern` | `staggered` (default) or `square` grid |
| `margin` | how far each hole's edge keeps from every edge, cut-out and bend tangent line (default: the diameter) |
| `stationary` | the panel whose chart, developed with all bends, holds the grid (default: the sheet's lowest panel, as the Flat Pattern's) |
| `outline.profiles` | optional: closed regions of one sketch on a flat face of the sheet (`r{t<n>}`: a whole text's letters), the field the holes fill; without it the whole sheet |

The grid starts at the developed material's lower left corner (with an outline, the clipped outline's lower left), a margin and a radius in; a hole is kept where it lies on a panel, on no bend, and `margin` or more from every edge, cut-out and bend tangent line (with an outline, from its outer and inner loops too). The outline's profiles are clipped to the panels they lie on and follow those panels into the development. The holes are generated curves `g<k>` of the feature. The feature tells how many holes it cuts (`The perforation cuts <n> holes.`).

Refused: a diameter not above zero, a pitch at most the diameter or a negative margin (`a perforation needs a positive diameter, a pitch larger than it and a margin not below zero (diameter …, pitch …, margin …)`); an open profile; an outline outside the sheet's flat faces (`the perforation outline must overlap a flat face of the sheet`); a sheet whose overlays have no developed form (a Straight cut through a bend or an inclined panel, a fillet or chamfer the sheet keeps as an overlay: `Perforate needs the sheet's developed form, …`); more than 100000 holes (`the perforation would cut more than 100000 holes`, or `the perforation's pitch is too small for the sheet's size` when the grid alone is too large).
