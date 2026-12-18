# `print_profiles`

Lists the design's print profiles with their fields and the owners that chose each.

A query of [Print profiles](../topics/print-profiles.md). Asked as `{"query": "print_profiles", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "print_profiles"
}
```

## Result

the design's profiles: their fields (without `raw`), `raw_slicers`, `chosen_by` (the owners that chose each)
