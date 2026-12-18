# `bodies`

Lists the bodies at the timeline marker with their names, components, visibility, materials and appearances; on request also their volumes, areas, bounding boxes and shape versions.

A query of [Queries](../topics/queries.md). Asked as `{"query": "bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `properties` |  |  |  |  |  |
| `volumes` |  |  |  |  |  |
| `versions` |  |  |  |  |  |
| `bbox` |  |  |  |  |  |
| `bbox_known` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "last_features": true,
  "query": "bodies"
}
```

## Result

Answer: `count`, `solids` (how many are solids), `bodies`: `uid`, `name`, `kind` (`solid`, `sheet`, `mesh`, `empty`), `solid`, `volume` (mm³), `visible`, `component` (a component's body)

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Feature definitions › Patterns](../topics/feature-definitions.md#patterns)
- [Feature definitions › pattern_at_points](../topics/feature-definitions.md#pattern_at_points)
- [Feature definitions › bounding_solid](../topics/feature-definitions.md#bounding_solid)
- [Feature definitions › base](../topics/feature-definitions.md#base)
- [Feature definitions › Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)
- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences)
- [Commands › Appearances](../topics/commands.md#appearances)
- [Commands › Appearances of faces](../topics/commands.md#appearances-of-faces)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Physical Properties' extent](../topics/queries.md#physical-properties-extent)
- [Preview](../topics/preview.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Import and export › STEP assemblies as components](../topics/import-and-export.md#step-assemblies-as-components)
- [Import and export › Coordinates and placements of exports](../topics/import-and-export.md#coordinates-and-placements-of-exports)
- [Import and export › 3MF](../topics/import-and-export.md#3mf)
- [Import and export › USDZ](../topics/import-and-export.md#usdz)
- [Import and export › Base features from shapes](../topics/import-and-export.md#base-features-from-shapes)
