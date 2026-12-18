# `set_body_folder`

Puts a body in a folder of its component's Bodies folder, or back in the Bodies folder itself.

A command of [Visibility and display › Folders of the Bodies folder](../topics/visibility-and-display.md#folders-of-the-bodies-folder). Run as `{"cmd": "set_body_folder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `folder` | string or null |  |  | no | The folder's name; null or left out: the Bodies folder itself |

## Example

```json
{
  "cmd": "set_body_folder",
  "folder": "Fasteners",
  "uid": "F2.b0"
}
```

## Result

undo step `Move Body1 to Glass` / `Take Body1 out of its Folder`; the body must exist at the marker; an empty name is refused

## Refusals and errors

- undo step `Move Body1 to Glass` / `Take Body1 out of its Folder`; the body must exist at the marker; an empty name is refused
