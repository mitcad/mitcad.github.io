# `delete_analysis`

Deletes an analysis.

A command of [Analyses](../topics/analyses.md). Run as `{"cmd": "delete_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The analysis by its name |

## Example

```json
{
  "cmd": "delete_analysis",
  "name": "Section1"
}
```

## Result

undo step `Delete Section1`
