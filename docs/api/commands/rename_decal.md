# `rename_decal`

Renames a decal.

A command of [Decals](../topics/decals.md). Run as `{"cmd": "rename_decal", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The decal by its name (Decal1) |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_decal",
  "name": "Decal1",
  "new_name": "Warning label"
}
```

## Result

undo step `Rename Decal1`
