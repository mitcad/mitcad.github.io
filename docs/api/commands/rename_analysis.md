# `rename_analysis`

Renames an analysis.

A command of [Commands › Analyses](../topics/commands.md#analyses). Run as `{"cmd": "rename_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The analysis by its name |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_analysis",
  "name": "Section1",
  "new_name": "Mid section"
}
```

## Result

undo step `Rename Section1`
