# `retarget_comment`

Pins a comment to another target.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "retarget_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `target` | object | mm |  | yes | What the comment is pinned to: {"feature"}, {"body"} with face, edge or vertex, {"sketch"} with curve, point, constraint or dimension, {"parameter"}, {"at": [x, y, z]} (mm in its component's coordinates) with component, {"cam_setup"}, {"cam_operation"} or {"cam_pattern"} with an id, or {"design": true} (the whole design, also an empty one); occurrence places a body or a point's component |

## Example

```json
{
  "cmd": "retarget_comment",
  "id": "C1",
  "target": {
    "feature": "F3"
  }
}
```

## Result

changed.

`changed`; clears `orphaned` and takes the new target's place (none for a parameter or the whole design, never the old target's); undo step `Retarget C1`, none when nothing changes
