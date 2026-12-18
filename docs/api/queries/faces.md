# `faces`

Lists the faces of a body with their topological names; on request also their geometry (surface type, area, normal and more), filtered and in pages.

A query of [Queries](../topics/queries.md). Asked as `{"query": "faces", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `geometry` |  |  |  |  | filters `surface` |
| `min_area` |  |  |  |  |  |
| `max_area` |  |  |  |  |  |
| `normal` |  |  |  |  |  |
| `normal_tolerance` |  |  |  |  | and `offset` |
| `limit` |  |  |  |  | ([Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "normal": [
    0,
    0,
    1
  ],
  "normal_tolerance": 0.001,
  "query": "faces"
}
```

## Result

per face: `names`, `surface` (`plane`, `cylinder`, …), `area`; with `"geometry": true` also its surface's geometry and `bbox`; with a filter, `offset` or `limit` an object: `total`, `offset`, `faces` (each also with `index`)

## Also described in

- [Feature definitions › thread](../topics/feature-definitions.md#thread)
- [Feature definitions › fillet](../topics/feature-definitions.md#fillet)
- [Feature definitions › chamfer](../topics/feature-definitions.md#chamfer)
- [Feature definitions › Face features: shell, draft, offset_face, delete_face, replace_face, split_body, split_face](../topics/feature-definitions.md#face-features-shell-draft-offset_face-delete_face-replace_face-split_body-split_face)
- [Feature definitions › Face features: shell, draft, offset_face, delete_face, replace_face, split_body, split_face › Shell: faces with their own thickness](../topics/feature-definitions.md#shell-faces-with-their-own-thickness)
- [Feature definitions › Patterns](../topics/feature-definitions.md#patterns)
- [Feature definitions › Patterns › Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features)
- [Feature definitions › construction_plane, construction_axis, construction_point](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)
- [Commands › Appearances](../topics/commands.md#appearances)
- [Commands › Appearances of faces](../topics/commands.md#appearances-of-faces)
- [Queries › Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Physical Properties' extent](../topics/queries.md#physical-properties-extent)
- [Import and export › .f3d import with the timeline › Appearances and materials of the file](../topics/import-and-export.md#appearances-and-materials-of-the-file)
- [Import and export › .f3d import with the timeline › Deviating results kept at import](../topics/import-and-export.md#deviating-results-kept-at-import)
- [Import and export › .f3d import with the timeline › From the dump IR](../topics/import-and-export.md#from-the-dump-ir)
- [Import and export › .ipt import](../topics/import-and-export.md#ipt-import)
- [Import and export › .solidcraft import](../topics/import-and-export.md#solidcraft-import)
- [Import and export › .3dm import](../topics/import-and-export.md#3dm-import)
- [Import and export › Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files)
