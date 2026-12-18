# `delete_decal`

Deletes a decal.

A command of [Decals](../topics/decals.md). Run as `{"cmd": "delete_decal", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The decal by its name (Decal1) |

## Example

```json
{
  "cmd": "delete_decal",
  "name": "Decal1"
}
```

## Result

undo step `Delete Decal1`
