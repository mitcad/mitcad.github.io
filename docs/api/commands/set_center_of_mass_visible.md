# `set_center_of_mass_visible`

Shows or hides the Center of Mass marker.

A command of [Center of Mass](../topics/center-of-mass.md). Run as `{"cmd": "set_center_of_mass_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `visible` | boolean |  |  | yes | Shown or hidden |

## Example

```json
{
  "cmd": "set_center_of_mass_visible",
  "visible": false
}
```

## Result

undo step `Show Center of Mass` / `Hide Center of Mass` unless nothing changes; refused without a marker (`the design has no Center of Mass marker`)

## Refusals and errors

- undo step `Show Center of Mass` / `Hide Center of Mass` unless nothing changes; refused without a marker (`the design has no Center of Mass marker`)
