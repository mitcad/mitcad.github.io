# `check_geometry`

Checks bodies for defects before stitching, shelling or booleans: openings, gaps between free edges, non-manifold edges and vertices, small or collapsed edges and faces, crossing or turned faces and invalid geometry, each with where it is. Nothing changes.

A query of [Check geometry](../topics/check-geometry.md). Asked as `{"query": "check_geometry", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `gap` |  |  |  |  |  |
| `small` |  |  |  |  |  |
| `intersections` |  |  |  |  | (below) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0",
    {
      "body": "F3.b0",
      "occurrence": "O1"
    }
  ],
  "gap": 1,
  "intersections": true,
  "query": "check_geometry",
  "small": 0.01
}
```

## Result

the limits, `bodies`, `findings`, `counts`, `unlisted` and `gaps_between` (below)

## In the reference

```json
{"query": "check_geometry",
 "bodies": ["F2.b0", {"body": "F3.b0", "occurrence": "O1"}],
 "gap": 1, "small": 0.01, "intersections": true}
```

## Also described in

- [Check geometry](../topics/check-geometry.md)
- [Feature definitions › Ends on smoothly joined swept faces](../topics/feature-definitions.md#ends-on-smoothly-joined-swept-faces)
