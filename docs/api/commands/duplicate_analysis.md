# `duplicate_analysis`

Copies an analysis, right after it and not shown.

A command of [Analyses](../topics/analyses.md). Run as `{"cmd": "duplicate_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The analysis by its name |
| `new_name` | string |  |  | no | The copy's name; <name> (2), the next free number, when left out |

## Example

```json
{
  "cmd": "duplicate_analysis",
  "name": "ToleranceStack1",
  "new_name": "Coarse"
}
```

## Result

name.

`name`; undo step `Duplicate Section1`. The copy stands right after it and is not shown; a broken one is copied too
