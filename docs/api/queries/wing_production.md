# `wing_production`

Gives the parts a wing structure has now for making them: each body's mark, side, material, stock with its sizes, end angles and grain, its mass, and whether it is cut from its outline or exported as a solid and why; the flat parts by sheet, the bars and tubes by section, and the totals.

A query of [Wing parts](../topics/wing-parts.md). Asked as `{"query": "wing_production", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | a computed Wing Structure |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "wing_production",
  "uid": "F2"
}
```

## Result

Answer: `structure` (its name), `parts`, `groups`, `stock`, `totals` and `left_out`, below. Nothing changes in the design

## In the reference

```json
{"query": "wing_production", "uid": "F2"}
```

It lists the bodies the structure has now, so an edit leaves no part of before:

## Also described in

- [Wing parts](../topics/wing-parts.md)
