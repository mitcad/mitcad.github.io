# `set_length_display`

Sets how the design shows lengths in sketch dimension values and Measure: decimals of its length unit (the default), fractional inches (122 1/2") or feet and fractional inches (10' 2 1/2"), rounded to 1/64 inch. Saved with the design; the length unit, stored lengths, expressions and values do not change. One undo step that recomputes nothing.

A command of [Values › Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input). Run as `{"cmd": "set_length_display", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `display` | one of `decimal`, `fractional_inches`, `feet_inches` |  |  | yes | How lengths are shown |

## Example

```json
{
  "cmd": "set_length_display",
  "display": "fractional_inches"
}
```

```json
{
  "cmd": "set_length_display",
  "display": "decimal"
}
```

## Result

display.

`{"display"}`; undo step `Length Display` (nothing to recompute), none when nothing changes; another name refused (`“eighths” is not a display of lengths: one of decimal, fractional_inches, feet_inches`)

## Refusals and errors

- `{"display"}`; undo step `Length Display` (nothing to recompute), none when nothing changes; another name refused (`“eighths” is not a display of lengths: one of decimal, fractional_inches, feet_inches`)

## In the reference

- An exported script sets it with `set_length_display` after `set_units`.

## Also described in

- [Values › Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input)
