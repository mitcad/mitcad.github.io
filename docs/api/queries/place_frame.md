# `place_frame`

Gives where a placement puts an item at the timeline marker: its origin and axes.

A query of [Placement by picked geometry › The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement). Asked as `{"query": "place_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` |  |  |  |  | (as a feature takes it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": {
    "axis": "F5",
    "offset": 10
  },
  "query": "place_frame"
}
```

## Result

where the placement puts a part at the timeline marker: `origin`, `x_axis`, `y_axis`, `axis` (the normal); with an `axis` form also `seat` (as `seat_frame` gives it; `diameter` null on an axis on its own); an error with the reason when a reference does not resolve. A construction point offset from a face takes its base from the same face form (`origin`) and its normal (`axis`) (construction-measure.md, "Construction points offset from a face and at coordinates")

## Also described in

- [Feature definitions › construction_plane, construction_axis, construction_point › Points offset from a face and at coordinates](../topics/feature-definitions.md#points-offset-from-a-face-and-at-coordinates)
- [Feature definitions › hole › A hole's placement sketch](../topics/feature-definitions.md#a-holes-placement-sketch)
