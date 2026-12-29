# `cam_nests`

Gives every nest of parts on stock sheets as kept: its parts and stock, each sheet with its id and contour, each placed copy with its key, source, name, cut size and placement, the parts not placed and why, each sheet's setup, its lengths worked out, and why it is out of date with the design.

A query of [Nest Parts](../topics/nest-parts.md). Asked as `{"query": "cam_nests", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "cam_nests"
}
```

## Result

`{nests}`: each nest as kept (below) with `setups`: per sheet `{sheet, setup, setup_name}` (`setup` null when its setup was deleted), `lengths` (worked out, mm: `{stocks, spacing, edge, thickness}`, a stock as `[width, height]`, null for an offcut and for what cannot be worked out) and `out_of_date` (why its layout is out of date, in words; [below](../topics/nest-parts.md#a-nests-lengths))

## Also described in

- [Nest Parts › A nest's lengths](../topics/nest-parts.md#a-nests-lengths)
