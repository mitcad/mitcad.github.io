# `scale`

A scale makes scaled copies of bodies in their place, about a point.

A feature definition of type `scale` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › scale](../topics/feature-definitions.md#scale).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the bodies to scale. |
| `point` |  |  |  |  | the point scaled about (`"origin"`, a vertex, a construction point, …). |
| `scale` |  |  |  |  | `{"type": "uniform", "factor"}` or `{"type": "non_uniform", "x", "y", "z"}` along the model axes; factors greater than zero. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F2.b0"
    ],
    "point": "origin",
    "scale": {
      "factor": 2,
      "type": "uniform"
    },
    "type": "scale"
  }
}
```

## In the reference

A scale makes scaled copies of bodies in their place, about a point.

```json
{"type": "scale", "bodies": ["F2.b0"], "point": "origin",
 "scale": {"type": "uniform", "factor": 2}}
```

- `bodies`: the bodies to scale.
- `point`: the point scaled about (`"origin"`, a vertex, a construction point, …).
- `scale`: `{"type": "uniform", "factor"}` or `{"type": "non_uniform", "x", "y", "z"}` along the model axes; factors greater than zero.

The names stay. A non-uniform scale keeps planes, B-splines and the cylinders and cones it scales alike in every direction across their axis, also those of a modelled thread (a hole along Z scaled by 1.25, 1.25 and 2). A body with a face it puts out of round gets all its faces as B-splines.
