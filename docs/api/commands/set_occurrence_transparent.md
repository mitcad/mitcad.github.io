# `set_occurrence_transparent`

Draws an occurrence, with what it contains, see-through or opaque.

A command of [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences). Run as `{"cmd": "set_occurrence_transparent", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `transparent` | boolean |  |  | yes | true see-through, false opaque |

## Example

```json
{
  "cmd": "set_occurrence_transparent",
  "occurrence": "Bracket:1",
  "transparent": true
}
```

## Result

undo step `Make Bracket:1 Transparent` / `Make Bracket:1 Opaque` unless nothing changes; nothing recomputed
