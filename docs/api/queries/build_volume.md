# `build_volume`

Gives the build volume of the root's printer: its bed outline, excluded areas and height.

A query of [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets). Asked as `{"query": "build_volume", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "build_volume"
}
```

## Result

the root's printer: `printer` (`id`, `name`) or null, `bed` (its outline moved so that its middle is on the origin; null without one), `excluded`, `height`, `shift` (what the bed was moved by), `outside`: the shown bodies (a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) only when a plate has it) whose box is beyond the bed's outline or height, below the bed or over an excluded area: `body`, `occurrence` (uids `O1/O4`), `name`, `path_name`, `min`, `max`, `reasons`

## Also described in

- [Manufacturing check](../topics/manufacturing-check.md)
- [Design review](../topics/design-review.md)
