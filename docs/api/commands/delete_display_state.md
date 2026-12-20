# `delete_display_state`

Deletes a Display State; the named views that brought it keep their cameras alone.

A command of [Display States](../topics/display-states.md). Run as `{"cmd": "delete_display_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The Display State by its name |

## Example

```json
{
  "cmd": "delete_display_state",
  "name": "Review"
}
```

## Result

undo step `Delete Display State Review`; the named views that brought it keep their cameras alone; with `shots` and `drawing_views` (`{"drawing", "view"}`) and a warning when render shots or drawing views show by it: they keep its name and show the design's display ([Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports))

## Also described in

- [Display States › Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports)
