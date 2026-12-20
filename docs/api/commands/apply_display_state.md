# `apply_display_state`

Brings a Display State back in one undo step: the display as saved and the saved light bulbs of the items still there; items added after it keep theirs.

A command of [Display States](../topics/display-states.md). Run as `{"cmd": "apply_display_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The Display State by its name |

## Example

```json
{
  "cmd": "apply_display_state",
  "name": "Review"
}
```

## Result

undo step `Apply Display State Review` unless the display is already so

## Also described in

- [Display States › Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports)
