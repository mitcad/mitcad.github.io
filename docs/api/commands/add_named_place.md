# `add_named_place`

Names a face, an edge, a vertex, a sketch's point or a free point, so that pages and people can speak of it. The name is unique in its component.

A command of [Notebook](../topics/notebook.md). Run as `{"cmd": "add_named_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The name (Bearing seat) |
| `target` | object | mm |  | yes | What the comment is pinned to: {"feature"}, {"body"} with face, edge or vertex, {"sketch"} with curve, point, constraint or dimension, {"parameter"}, {"at": [x, y, z]} (mm in its component's coordinates) with component, {"cam_setup"}, {"cam_operation"} or {"cam_pattern"} with an id, or {"design": true} (the whole design, also an empty one); occurrence places a body or a point's component |

## Example

```json
{
  "cmd": "add_named_place",
  "name": "Bearing seat",
  "target": {
    "body": "F2.b0",
    "face": "F2:end(r{c1})"
  }
}
```

## Result

id.

`id` (`P1`)
