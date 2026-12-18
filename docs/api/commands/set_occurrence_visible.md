# `set_occurrence_visible`

Shows or hides an occurrence, or makes its visibility follow a condition.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "set_occurrence_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `expression` | string |  |  | no | Instead of visible: a condition it is shown while it holds (Holes = 'Yes'); "" removes it |
| `visible` | boolean |  |  | no | Shown or hidden |

- One of visible and expression, not both.

## Example

```json
{
  "cmd": "set_occurrence_visible",
  "occurrence": "O1",
  "visible": false
}
```

```json
{
  "cmd": "set_occurrence_visible",
  "expression": "w > 40 mm",
  "occurrence": "O1"
}
```

## Result

`expression`: a condition: shown while it holds

Undo step: `Show Board:1 When`

## Also described in

- [Commands › Visibility and display](../topics/commands.md#visibility-and-display)
- [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences)
