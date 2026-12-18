# `boundary_regions`

Lists the closed regions that tool bodies and planes enclose at the timeline marker and places points among them, for Boundary Fill.

A query of [Feature definitions › boundary_fill › Boundary regions query](../topics/feature-definitions.md#boundary-regions-query). Asked as `{"query": "boundary_regions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `tools` |  |  |  |  |  |
| `planes` |  |  |  |  |  |
| `points` |  |  |  |  | (as the feature's) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "planes": [
    "F9"
  ],
  "points": [
    [
      10,
      10,
      15
    ]
  ],
  "query": "boundary_regions",
  "tools": [
    "F2.b0",
    "F4.b0"
  ]
}
```

## Result

`regions` [{`point`, `min`, `max`}], `places` (one per point): `{"region": i}`, `{"on_face": true}` or `{"open": true, "gap": [...]}`

## In the reference

The closed regions of tools and planes for the panel, at the timeline marker, with points placed among them:

```json
{"query": "boundary_regions", "tools": ["F2.b0", "F4.b0"], "planes": ["F9"], "points": [[10, 10, 15]]}
→ {"regions": [{"point": [10, 10, 15], "min": [0, 0, 5], "max": [20, 20, 25]}],
   "places": [{"region": 0}]}
```

Each region has a point inside it (its centre of mass where that is inside), in the order of the points (x, then y, then z). The regions are those of the faces (as with a surface or a plane among the tools) also for solids alone, whose cell holding such a point may be larger.

## Also described in

- [Feature definitions › boundary_fill › Boundary regions query](../topics/feature-definitions.md#boundary-regions-query)
