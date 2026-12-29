# `edit_analysis`

Replaces an analysis' definition (any type add_analysis takes).

A command of [Analyses](../topics/analyses.md). Run as `{"cmd": "edit_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | object |  |  | yes | What the analysis is, by its type: section, print, draft, point_cloud_deviation, min_radius, minimum_distance, zebra, curvature, isocurve, environment, accessibility, interference, thickness, curvature_comb, symmetry, surface_type, tolerance_stack or manufacturing |
| `name` | string |  |  | yes | The analysis by its name |
| `visible` | boolean |  |  | no | Shows it (hiding the others) or hides it; as it was when left out; an interference check, a tolerance stack or a manufacturing check cannot be shown |

## Example

```json
{
  "cmd": "edit_analysis",
  "def": {
    "flip": true,
    "offset": 20,
    "plane": "xz",
    "type": "section"
  },
  "name": "Section1"
}
```

## Result

undo step `Edit Section1` unless nothing changes

## Refusals and errors

- `name`, `def`, `visible` (optional: true shows it and hides the others, false hides it; as it was when left out; true is refused for an interference check and a tolerance stack)

## Also described in

- [Section Analysis](../topics/section-analysis.md)
- [Draft analysis](../topics/draft-analysis.md)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Minimum distance](../topics/minimum-distance.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
- [Thickness analysis](../topics/thickness-analysis.md)
- [Symmetry Check](../topics/symmetry-check.md)
- [Curvature comb](../topics/curvature-comb.md)
- [Interference › Interference checks kept in the document](../topics/interference.md#interference-checks-kept-in-the-document)
- [Surface type analysis](../topics/surface-type-analysis.md)
- [Interference over a motion](../topics/interference-over-a-motion.md)
- [Tolerance stack](../topics/tolerance-stack.md)
- [Manufacturing check](../topics/manufacturing-check.md)
- [Interference checks › Interference checks kept as analyses](../topics/interference-checks.md#interference-checks-kept-as-analyses)
- [Print analysis](../topics/print-analysis.md)
