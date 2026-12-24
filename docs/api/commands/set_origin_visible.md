# `set_origin_visible`

Shows or hides the root's origin planes, axes and point.

A command of [Visibility and display](../topics/visibility-and-display.md). Run as `{"cmd": "set_origin_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `visible` | boolean |  |  | yes | Shown or hidden |
| `opening` | boolean |  | `false` | no | As a new design opens: no undo step, no new revision |

## Example

```json
{
  "cmd": "set_origin_visible",
  "visible": true
}
```

## Result

the root's Origin folder shown or hidden; undo step `Show Origin` / `Hide Origin`

## Also described in

- [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
