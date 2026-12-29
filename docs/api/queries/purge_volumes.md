# `purge_volumes`

Gives the purge volumes between the materials of bodies printed together, with the values each material uses.

A query of [Purge volumes](../topics/purge-volumes.md). Asked as `{"query": "purge_volumes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (uids of the bodies printed, in order; the design's but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0",
    "F5.b0"
  ],
  "query": "purge_volumes"
}
```

## Result

`multiplier`; `slots`: `{material, name, color, appearance, purge_into, purge_out, bodies}` (the export's slots, above; the values used: the material's own or its colour's); `volumes[from][to]`: `{computed, volume, edited}` (`volume` the one used, `edited` set by hand)

## Also described in

- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
