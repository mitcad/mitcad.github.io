# `set_occurrence_visible`

Shows or hides an occurrence, or makes its visibility follow a condition.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "set_occurrence_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `expression` | string |  |  | no | Instead of visible: a condition it is shown while it holds (Holes == 'Yes'); "" removes it |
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

none; undo step `Hide Plate:1` / `Show Plate:1`, with `expression` `Show Board:1 When`

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Components and occurrences › Component commands and queries › Undo steps, visibility and the design file](../topics/components-and-occurrences.md#undo-steps-visibility-and-the-design-file)
- [Visibility and display](../topics/visibility-and-display.md)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
- [Visibility and display › Transparent bodies and occurrences](../topics/visibility-and-display.md#transparent-bodies-and-occurrences)
