# `rename_display_state`

Renames a Display State; the named views that bring it follow.

A command of [Display States](../topics/display-states.md). Run as `{"cmd": "rename_display_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The Display State by its name |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_display_state",
  "name": "Review",
  "new_name": "Customer"
}
```

## Result

undo step `Rename Display State Review`; the named views that bring it, and the render shots and drawing views that show by it, follow
