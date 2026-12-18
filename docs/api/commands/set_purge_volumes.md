# `set_purge_volumes`

Sets the purge volumes of pairs of materials by hand, or resets pairs to their computed volumes.

A command of [Purge volumes](../topics/purge-volumes.md). Run as `{"cmd": "set_purge_volumes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `volumes` | array of object |  |  | yes | One entry per pair |

## Example

```json
{
  "cmd": "set_purge_volumes",
  "volumes": [
    {
      "from": "pla",
      "to": "abs",
      "volume": 120
    },
    {
      "from": "abs",
      "to": "pla"
    }
  ]
}
```

## Result

undo step `Set Purge Volume PLA Plastic to ABS Plastic`, `Reset Purge Volume …`, or for several `Set Purge Volumes` (`Reset Purge Volumes` when all reset), which recomputes nothing; none when nothing changes. Refused: an unknown material, a material to itself, a negative volume, no pairs

## Refusals and errors

- Refused: an unknown material, a material to itself, a negative volume, no pairs
