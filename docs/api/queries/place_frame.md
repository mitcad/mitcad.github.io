# `place_frame`

Gives where a placement puts an item at the timeline marker: its origin and axes.

A query of [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive). Asked as `{"query": "place_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` |  |  |  |  | (as a feature takes it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

where the placement puts a part at the timeline marker: `origin`, `x_axis`, `y_axis`, `axis` (the normal); with an `axis` form also `seat` (as `seat_frame` gives it; `diameter` null on an axis on its own); an error with the reason when a reference does not resolve

## Also described in

- [A hole's placement sketch](../topics/a-holes-placement-sketch.md)
- [Construction points offset from a face and at coordinates](../topics/construction-points-offset-from-a-face-and-at-coordinates.md)
