# `set_selectable`

Selectable of a body's or a sketch's row: whether the view picks the item's geometry in one occurrence; it stays shown as its light bulb says. With neither body nor sketch, a whole occurrence (a component row's Selectable): everything it places, the occurrences inside it too, in that occurrence alone. One undo step unless nothing changes.

A command of [Visibility and display › Selectable bodies, sketches and occurrences](../topics/visibility-and-display.md#selectable-bodies-sketches-and-occurrences). Run as `{"cmd": "set_selectable", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `selectable` | boolean |  |  | yes | Picked in the view or not |
| `body` | string |  |  | no | The body; or give sketch, or neither for a whole occurrence (its uid, F2.b0) |
| `occurrence` | string |  |  | no | The occurrence that places it, by its path from the root (O1/O4); "" or left out for the root's; the occurrence itself when neither body nor sketch is given |
| `sketch` | string |  |  | no | The sketch; or give body, or neither for a whole occurrence |

## Example

```json
{
  "body": "F2.b0",
  "cmd": "set_selectable",
  "selectable": false
}
```

```json
{
  "cmd": "set_selectable",
  "occurrence": "O1",
  "selectable": true,
  "sketch": "F1"
}
```

```json
{
  "cmd": "set_selectable",
  "occurrence": "O1",
  "selectable": false
}
```

## Result

undo step `Make Body1 Unselectable` / `Make Body1 Selectable` (`Make Part:1 Unselectable` for an occurrence, by its name). Refused: both `body` and `sketch`, neither with an empty `occurrence`, a body that is not there at the marker, a feature that is no sketch, an occurrence path that is not placed

## Refusals and errors

- Refused: both `body` and `sketch`, neither with an empty `occurrence`, a body that is not there at the marker, a feature that is no sketch, an occurrence path that is not placed

## Also described in

- [Components and occurrences › Selectable of a whole occurrence](../topics/components-and-occurrences.md#selectable-of-a-whole-occurrence)
- [Convert to Features](../topics/convert-to-features.md)
