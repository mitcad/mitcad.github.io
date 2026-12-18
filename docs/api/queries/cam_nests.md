# `cam_nests`

Gives every nest of parts on stock sheets as kept: its parts and stock, each sheet with its id and contour, each placed copy with its key, source, name, cut size and placement, the parts not placed and why, and each sheet's setup.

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

`{nests}`: each nest as kept (below) with `setups`: per sheet `{sheet, setup, setup_name}` (`setup` null when its setup was deleted)
