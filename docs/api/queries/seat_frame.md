# `seat_frame`

Gives where a seat on a shaft puts the seated item at the timeline marker: its origin and axis in the component's coordinates.

A query of [Seats on shafts](../topics/seats-on-shafts.md). Asked as `{"query": "seat_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `seat` |  |  |  |  | (as a feature takes it) |
| `component` |  |  |  |  | (the seated feature's; the active one without it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

where the seat puts a part at the timeline marker, in that component's coordinates: `origin`, `axis` (unit, into the shaft or hole), `end` (the end measured from), `diameter`, `length` (the cylindrical face's along the axis), `hole` (a hole's wall); an error when the shaft is not round or does not resolve

## Also described in

- [Gears](../topics/gears.md)
- [Pulleys](../topics/pulleys.md)
- [Printable bearings](../topics/printable-bearings.md)
- [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
