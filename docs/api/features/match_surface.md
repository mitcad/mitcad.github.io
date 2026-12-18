# `match_surface`

A face of a surface body (`face`; left out: the body's only face) rebuilt against a chain of `target`'s edges (another body; Chains of edges, `target_face` the face beside the chain): the side of the…

A feature definition of type `match_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › match_surface](../topics/feature-definitions.md#match_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F5.b0",
    "continuity": "g2",
    "edges": [
      "E{F7:bottom|F7:side2}"
    ],
    "face": "F5:side(c1)",
    "target": "F7.b0",
    "target_face": "F7:side2",
    "type": "match_surface"
  }
}
```

## In the reference

```json
{"type": "match_surface", "body": "F5.b0", "face": "F5:side(c1)", "target": "F7.b0",
 "edges": ["E{F7:bottom|F7:side2}"], "target_face": "F7:side2", "continuity": "g2"}
```

A face of a surface body (`face`; left out: the body's only face) rebuilt against a chain of `target`'s edges (another body; [Chains of edges](../topics/surface-modelling.md#chains-of-edges), `target_face` the face beside the chain): the side of the face nearest the chain moves onto it, meeting the face beside the chain through it (`g0`), tangent (`g1`) or also curved as it (`g2`, the default), while the opposite side stays where it was. The face is resampled with the changes fading across it (quintic blends, no change at the opposite side) and fitted again, its slopes across held at both sides. The face must be bounded by its surface's parameter range alone (four sides, no holes; `unsupported: …` otherwise); a closed chain is not supported. The body keeps its id and the face its name; its faces are sewn again within 0.001 mm (neighbours along the moved sides come apart). Refused: the body as its own target (`body … cannot be matched to itself`), a solid (`body … is a solid; Match Surface rebuilds a face of a surface body`). Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md).
