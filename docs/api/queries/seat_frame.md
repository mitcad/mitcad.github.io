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

```json
{
  "query": "seat_frame",
  "seat": {
    "offset": 3,
    "shaft": {
      "body": "F2.b0",
      "face": "F2:side(c1)"
    }
  }
}
```

## Result

where the seat puts a part at the timeline marker, in that component's coordinates: `origin`, `axis` (unit, into the shaft or hole), `end` (the end measured from), `diameter` (null on an axis on its own), `length` (the cylindrical face's along the axis), `hole` (a hole's wall); an error when the shaft is not round or does not resolve

## Also described in

- [Gears › gear](../topics/gears.md#gear)
- [Pulleys › pulley](../topics/pulleys.md#pulley)
- [Placement by picked geometry › The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)
- [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)
- [Printable bearings](../topics/printable-bearings.md)
