# `set_decal_visible`

Shows or hides a decal.

A command of [Decals](../topics/decals.md). Run as `{"cmd": "set_decal_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The decal by its name (Decal1) |
| `visible` | boolean |  |  | yes |  |

## Example

```json
{
  "cmd": "set_decal_visible",
  "name": "Decal1",
  "visible": false
}
```

## Result

undo step `Show Decal1` / `Hide Decal1` unless nothing changes
