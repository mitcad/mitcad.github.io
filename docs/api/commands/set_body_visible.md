# `set_body_visible`

Shows or hides a body, or makes its visibility follow a condition; one of visible and expression.

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_body_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `expression` | string |  |  | no | Instead of visible: a condition the visibility follows (Lid = 'Yes'); "" removes it |
| `visible` | boolean |  |  | no | Shown or hidden |

## Example

```json
{
  "cmd": "set_body_visible",
  "uid": "F2.b0",
  "visible": false
}
```

## Result

`expression`: a condition: shown while it holds

Undo step: `Show Body1 When`

## Also described in

- [Thicken hides its surfaces](../topics/thicken-hides-its-surfaces.md)
- [The eyes of a component's folders](../topics/the-eyes-of-a-components-folders.md)
