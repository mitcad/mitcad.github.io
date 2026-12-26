# `gravity`

Gives the design's gravity direction, where it comes from and which Flex item hangs.

A query of [Gravity › Gravity commands and query](../topics/gravity.md#gravity-commands-and-query). Asked as `{"query": "gravity", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "gravity"
}
```

## Result

`direction` (null without one), `source` (null for a direction given as a vector), `source_direction` (what the source gives at the marker; null without a source or when it cannot be resolved there), `hanging` (the uid of the Flex item that hangs, null when none does)

## Also described in

- [Gravity › The direction of gravity](../topics/gravity.md#the-direction-of-gravity)
- [Gravity › Gravity commands and query](../topics/gravity.md#gravity-commands-and-query)
- [Simulation studies: results on the reference meshes and meshing time](../topics/simulation-studies-results-on-the-reference-meshes-and-meshing-time.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Simulation studies: elastic supports, point masses, liquids and areas](../topics/simulation-studies-elastic-supports-point-masses-liquids-and-areas.md)
- [Simulation studies: drop](../topics/simulation-studies-drop.md)
