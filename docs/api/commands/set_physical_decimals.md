# `set_physical_decimals`

Sets how many decimals the design shows masses, areas and volumes with in Physical Properties and in drawing title blocks, rounded in the unit shown (1.2 kg with 2 decimals reads 1.20 kg). Saved with the design; values and calculations do not change, and a stored text such as a weighed mass is shown as written. One undo step that recomputes nothing.

A command of [Decimals of physical properties](../topics/decimals-of-physical-properties.md). Run as `{"cmd": "set_physical_decimals", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `decimals` | integer or null |  |  | no | Decimals, or null (left out) for the automatic texts |

## Example

```json
{
  "cmd": "set_physical_decimals",
  "decimals": 2
}
```

```json
{
  "cmd": "set_physical_decimals",
  "decimals": null
}
```

## Result

decimals, thousands_separator.

`{"decimals"}`; undo step `Physical Properties Precision` (nothing to recompute), none when nothing changes; more than 6 refused (`masses, areas and volumes are shown with 0 to 6 decimals, not 7`)

## Refusals and errors

- `{"decimals"}`; undo step `Physical Properties Precision` (nothing to recompute), none when nothing changes; more than 6 refused (`masses, areas and volumes are shown with 0 to 6 decimals, not 7`)

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
