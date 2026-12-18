# `set_analysis_visible`

Shows an analysis (hiding the others) or hides it; an interference check is never shown.

A command of [Commands › Analyses](../topics/commands.md#analyses). Run as `{"cmd": "set_analysis_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The analysis by its name |
| `visible` | boolean |  |  | yes | Shown or hidden |

## Example

```json
{
  "cmd": "set_analysis_visible",
  "name": "Section1",
  "visible": false
}
```

## Result

undo step `Show Section1` / `Hide Section1` unless nothing changes; showing hides the others. Showing an interference check is refused in words, hiding it changes nothing

## Refusals and errors

- Showing an interference check is refused in words, hiding it changes nothing

## Also described in

- [Interference checks kept in the document](../topics/interference-checks-kept-in-the-document.md)
