# `sketch.set_active`

Makes constraints and dimensions inactive (kept, left out of the solve) or active again.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_active", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of string |  |  | yes | The constraints and dimensions (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `active` | boolean |  | `true` | no | Active |
| `reason` | string |  |  | no | Why inactive (with active false) |

## Example

```json
{
  "active": false,
  "cmd": "sketch.set_active",
  "items": [
    "k4"
  ],
  "sketch": "F1"
}
```

## Result

Notes: inactive ones are kept but left out of the solve; activating is refused when the sketch then does not solve or is over-constrained; `made` lists the items whose state changed; undo step `Activate in Sketch1` / `Deactivate in Sketch1` (see Inactive constraints and dimensions)

## Refusals and errors

- inactive ones are kept but left out of the solve; activating is refused when the sketch then does not solve or is over-constrained; `made` lists the items whose state changed; undo step `Activate in Sketch1` / `Deactivate in Sketch1` (see Inactive constraints and dimensions)

## Also described in

- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Inactive constraints and dimensions](../topics/inactive-constraints-and-dimensions.md)
