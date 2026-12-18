# `gravity`

Gives the design's gravity direction, where it comes from and which Flex item hangs.

A query of [Gravity › Commands](../topics/gravity.md#commands). Asked as `{"query": "gravity", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "gravity"
}
```

## Result

`direction` (null without one), `source`, `source_direction` (what the source gives at the marker now), `hanging` (the uid of the Flex item that hangs, null when none does)

## Also described in

- [Gravity › The direction of gravity](../topics/gravity.md#the-direction-of-gravity)
- [Gravity › Commands](../topics/gravity.md#commands)
