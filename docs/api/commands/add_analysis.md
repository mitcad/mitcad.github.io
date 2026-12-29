# `add_analysis`

Adds a section, print, draft, point cloud deviation, minimum radius, minimum distance, zebra, curvature, isocurve, environment, accessibility, thickness or surface type analysis, a curvature comb or a symmetry check, shown (the others hidden), or an interference check, a tolerance stack or a manufacturing check, which are never shown (the others left as they are); no geometry changes.

A command of [Analyses](../topics/analyses.md). Run as `{"cmd": "add_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | object |  |  | yes | What the analysis is, by its type: section, print, draft, point_cloud_deviation, min_radius, minimum_distance, zebra, curvature, isocurve, environment, accessibility, interference, thickness, curvature_comb, symmetry, surface_type, tolerance_stack or manufacturing |
| `name` | string |  |  | no | Its name; the next free Section<n>, Print<n>, Draft<n>, Deviation<n>, MinRadius<n>, MinDistance<n>, Zebra<n>, Curvature<n>, Isocurves<n>, Environment<n>, Accessibility<n>, Interference<n>, Thickness<n>, CurvatureComb<n>, Symmetry<n>, SurfaceType<n>, ToleranceStack<n> or Manufacturing<n> when left out |

## Example

```json
{
  "cmd": "add_analysis",
  "def": {
    "offset": 10,
    "plane": "xz",
    "type": "section"
  }
}
```

```json
{
  "cmd": "add_analysis",
  "def": {
    "bodies": [
      "F2.b0"
    ],
    "overhang": {
      "angle": 50
    },
    "type": "print"
  },
  "name": "Print1"
}
```

```json
{
  "cmd": "add_analysis",
  "def": {
    "angle": 2,
    "bodies": [
      "F2.b0"
    ],
    "pull": "xy",
    "type": "draft"
  }
}
```

## Result

name.

`name`; undo step `Add Section1`. It is shown and the others are hidden; an interference check and a tolerance stack are never shown and leave the others as they are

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
- [Feature definitions › draft](../topics/feature-definitions.md#draft)
- [Interference checks › Interference checks kept as analyses](../topics/interference-checks.md#interference-checks-kept-as-analyses)
- [Print analysis](../topics/print-analysis.md)
