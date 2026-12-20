# `drafting_convert_dimensions`

Converts associative dimensions of a drawing's 2D drafting into annotational dimensional constraints of their values, styles and text places, one undo step; the dimensions go. Refused for one not tied to what it measures.

A command of [2D drafting › `drafting_convert_dimensions`](../topics/2d-drafting.md#drafting_convert_dimensions). Run as `{"cmd": "drafting_convert_dimensions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimensions` | array of string |  |  | yes | The dimensions, by handle |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_convert_dimensions",
  "dimensions": [
    "3C"
  ],
  "drawing": "D1"
}
```

## Result

drawing, constraints.

## Refusals and errors

- Refused for one not tied to what it measures.

## In the reference

```json
{"cmd": "drafting_convert_dimensions", "drawing": "D1", "dimensions": ["3C"]}
```

- Each associative dimension tied to what it measures (aligned, a horizontal or vertical linear, radius, diameter, a two-line angular) becomes an annotational dimensional constraint of its value, style and text place; the dimension goes. Answer: `constraints`.

## Also described in

- [2D drafting: a long multiline text panned › 2D drafting: Radius, Diameter and Arc Length on a polyline's arc segment](../topics/2d-drafting-a-long-multiline-text-panned.md#2d-drafting-radius-diameter-and-arc-length-on-a-polylines-arc-segment)
