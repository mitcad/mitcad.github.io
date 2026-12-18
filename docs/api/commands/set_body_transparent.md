# `set_body_transparent`

Draws a body see-through or opaque.

A command of [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences). Run as `{"cmd": "set_body_transparent", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `transparent` | boolean |  |  | yes | See-through or opaque |
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |

## Example

```json
{
  "cmd": "set_body_transparent",
  "transparent": true,
  "uid": "F2.b0"
}
```

## Result

undo step `Make Body1 Transparent` / `Make Body1 Opaque` unless nothing changes; nothing recomputed; the body must exist at the marker
