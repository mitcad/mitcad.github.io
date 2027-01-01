# `edit_named_place`

Renames a Named Place, names another place with it, or shows or hides its label. Links follow a rename in the same undo step.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "edit_named_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The Named Place (P2), as the notebook query lists it |
| `name` | string |  |  | no | Its new name |
| `target` | object | mm |  | no | What the comment is pinned to: {"feature"}, {"body"} with face, edge or vertex, {"sketch"} with curve, point, constraint or dimension, {"parameter"}, {"at": [x, y, z]} (mm in its component's coordinates) with component, {"cam_setup"}, {"cam_operation"} or {"cam_pattern"} with an id, or {"design": true} (the whole design, also an empty one); occurrence places a body or a point's component |
| `visible` | boolean |  |  | no | Whether its label is shown in the view |

## Example

```json
{
  "cmd": "edit_named_place",
  "id": "P1",
  "name": "Upper seat"
}
```

## Result

changed.

`changed`
