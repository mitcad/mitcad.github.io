# `draft_analysis`

Analyzes the draft angles of the faces of bodies for a pull direction and gives the areas with too little draft.

A query of [Draft analysis](../topics/draft-analysis.md). Asked as `{"query": "draft_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (all at the marker when empty or left out) |
| `pull` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `flip` |  |  |  |  |  |
| `angle` |  |  |  |  | (1) |
| `refinement` |  |  |  |  | (`"medium"`) as above |
| `deviation` | value | mm |  |  | (mm; replaces the refinement's surface deviation) |
| `triangles` |  |  |  |  | (true; false: the areas only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "pull": {
    "body": "F2.b0",
    "face": "F2:end_a"
  },
  "query": "draft_analysis",
  "triangles": false
}
```

## Result

`pull` (unit, design coordinates), `angle`, `bodies`: [{`body`, `name`, `area`, `positive_area`, `under_area`, `negative_area` (mm²), `positive_share`, `under_share`, `negative_share` (0 to 1), `triangles`: {`positive`, `under`, `negative`: [[x, y, z, x, y, z, x, y, z], …]}, `triangle_faces`: {`positive`, `under`, `negative`: [the face each triangle lies on, by its place among the body's faces, …]}, `mesh` (true for a mesh body, whose one face has every triangle; else left out)}], and `area`, the three areas and the three shares of all of them

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Silhouette Curve from a draft analysis](../topics/silhouette-curve-from-a-draft-analysis.md)
- [Linear and radial dimension of a body's faces](../topics/linear-and-radial-dimension-of-a-bodys-faces.md)
