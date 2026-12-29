# `analyses`

Lists the analyses kept in the design, such as section analyses, with their definitions, their visibility and where their planes are at the timeline marker.

A query of [Analyses](../topics/analyses.md). Asked as `{"query": "analyses", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "analyses"
}
```

## Result

the analyses in the order added: `name`, `type`, `visible`, the `def`'s fields, and what its type adds (above) or `error`

## In the reference

Analyses kept in the document: the browser's Analysis folder. Each is a `def` with a `type`:

Each analysis gets `error` in the `analyses` query instead, in words, while what it needs is not there at the marker (a body, a face, a reference, an obstacle, a cloud); the analysis stays and the application shows it red with the reason. Each kind's own section says which.

## Also described in

- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Analyses](../topics/analyses.md)
- [Section Analysis](../topics/section-analysis.md)
- [Section Analysis › A section through a pick](../topics/section-analysis.md#a-section-through-a-pick)
- [Draft analysis](../topics/draft-analysis.md)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Minimum distance](../topics/minimum-distance.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
- [Accessibility analysis](../topics/accessibility-analysis.md)
- [Thickness analysis](../topics/thickness-analysis.md)
- [Symmetry Check](../topics/symmetry-check.md)
- [Curvature comb](../topics/curvature-comb.md)
- [Interference › Interference checks kept in the document](../topics/interference.md#interference-checks-kept-in-the-document)
- [Surface type analysis](../topics/surface-type-analysis.md)
- [Interference over a motion](../topics/interference-over-a-motion.md)
- [Commands › reorient_design](../topics/commands.md#reorient_design)
- [Interference checks › Interference checks kept as analyses](../topics/interference-checks.md#interference-checks-kept-as-analyses)
- [Point clouds › Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation)
- [Print analysis](../topics/print-analysis.md)
