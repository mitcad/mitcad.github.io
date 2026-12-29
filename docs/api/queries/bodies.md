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

`uid`, `name`, `component` (when not the root's), `visible`, `material`, `appearance`, `face_appearances` ([Appearances of faces](../topics/appearances.md#appearances-of-faces)) (when set), `print_appearance` ([Print appearances](../topics/print-appearances.md)) (when it has one), `kind` (`solid`, `sheet`: a surface body, faces or open shells without a closed solid, `mesh`, `empty`; for every body, by which the Browser draws a body's icon; none from a kernel that cannot tell), `mesh`: true for a mesh body ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)); with `"properties": true` also `volume`, `area`, `center`, `bbox` {`min`, `max`} (in the component's coordinates), `faces`, `edges` (counts); with `"volumes": true` only `volume` (cheaper); with `"versions": true` also `version`, the shape's version as 32 hexadecimal digits, which changes whenever the body's shape does (MCP's command results list the bodies a command changed); with `"bbox": true` also `bbox` without the other properties (the boxes in MCP's `changes`), measured beside each other, except for the bodies `bbox_known` names ({uid: version}) at their current versions (MCP's snapshot after a command measures only the bodies it added or changed)

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Names by formulas](../topics/names-by-formulas.md)
- [Queries › The features that insert, move or join picks](../topics/queries.md#the-features-that-insert-move-or-join-picks)
- [Preview](../topics/preview.md)
- [Preview › Several features in one preview](../topics/preview.md#several-features-in-one-preview)
- [Scripts › A preview's answer from mitcad-cli run](../topics/scripts.md#a-previews-answer-from-mitcad-cli-run)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Parameter commands and queries › A parameter's range tried on a copy](../topics/parameter-commands-and-queries.md#a-parameters-range-tried-on-a-copy)
- [Feature definitions › derive](../topics/feature-definitions.md#derive)
- [Feature definitions › reference_faces, reference_edges › Reference Geometry in exported files](../topics/feature-definitions.md#reference-geometry-in-exported-files)
- [Trim, Extend, Break and Offset in a 3D sketch › silhouette_curve](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md#silhouette_curve)
- [Measurement objects](../topics/measurement-objects.md)
- [Physical Properties](../topics/physical-properties.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Center of Mass](../topics/center-of-mass.md)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Draft analysis](../topics/draft-analysis.md)
- [Minimum radius analysis](../topics/minimum-radius-analysis.md)
- [Surface quality analyses](../topics/surface-quality-analyses.md)
