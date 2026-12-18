# `set_origin_visible`

Shows or hides the root's origin planes, axes and point.

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_origin_visible", …}`.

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

the root's Origin folder shown; undo step `Show Origin` / `Hide Origin` unless nothing changes; nothing recomputed

## Also described in

- [View › Show of the whole design](../topics/view--show-of-the-whole-design.md)
