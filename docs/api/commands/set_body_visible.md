# `set_body_visible`

Shows or hides a body, or makes its visibility follow a condition; one of visible and expression.

A command of [Visibility and display](../topics/visibility-and-display.md). Run as `{"cmd": "set_body_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `expression` | string |  |  | no | Instead of visible: a condition the visibility follows (Lid == 'Yes'); "" removes it |
| `visible` | boolean |  |  | no | Shown or hidden |

## Example

```json
{
  "cmd": "set_body_visible",
  "uid": "F2.b0",
  "visible": false
}
```

```json
{
  "cmd": "set_body_visible",
  "expression": "Lid == 'Yes'",
  "uid": "F2.b0"
}
```

## Result

undo step `Hide Body1` / `Show Body1`, `Show Body1 When` with `expression`; the body must exist at the marker

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Feature definitions › thicken › Hiding the thickened surface bodies](../topics/feature-definitions.md#hiding-the-thickened-surface-bodies)
- [Thicken hides its surfaces](../topics/thicken-hides-its-surfaces.md)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
