# `edge_continuity`

Measures the continuity across edges of bodies (gaps, tangent angles and changes of curvature) at samples along each edge.

A query of [Continuity analysis](../topics/continuity-analysis.md). Asked as `{"query": "edge_continuity", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `samples` |  |  |  |  |  |
| `gap` |  |  |  |  |  |
| `angle` |  |  |  |  |  |
| `curvature` |  |  |  |  | (below) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "angle": 0.1,
  "bodies": [
    {
      "body": "F2.b0",
      "edges": [
        "E{…|…}"
      ],
      "faces": [
        "F5:fillet(…)"
      ],
      "occurrence": "O1"
    }
  ],
  "curvature": 2,
  "gap": 0.01,
  "query": "edge_continuity",
  "samples": 16
}
```

## Result

the settings, `edges`, `counts` and `worst` (below)

## In the reference

```json
{"query": "edge_continuity",
 "bodies": [{"body": "F2.b0", "occurrence": "O1", "edges": ["E{…|…}"], "faces": ["F5:fillet(…)"]}],
 "samples": 16, "gap": 0.01, "angle": 0.1, "curvature": 2}
```

## Also described in

- [Continuity analysis](../topics/continuity-analysis.md)
- [Feature definitions › patch](../topics/feature-definitions.md#patch)
