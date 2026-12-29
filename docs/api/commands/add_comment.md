# `add_comment`

Pins a comment to the model.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "add_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `target` | object | mm |  | yes | What the comment is pinned to: {"feature"}, {"body"} with face, edge or vertex, {"sketch"} with curve, point, constraint or dimension, {"parameter"}, {"at": [x, y, z]} (mm in its component's coordinates) with component, {"cam_setup"}, {"cam_operation"} or {"cam_pattern"} with an id, or {"design": true} (the whole design, also an empty one); occurrence places a body or a point's component |
| `text` | string |  |  | yes | The comment |
| `attachments` | array of object |  |  | no | Images to attach: a picture of the place or of the result; comment_attachment gives one back |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |

## Example

```json
{
  "cmd": "add_comment",
  "target": {
    "feature": "F2"
  },
  "text": "Make this wall 3 mm"
}
```

```json
{
  "cmd": "add_comment",
  "target": {
    "parameter": "w"
  },
  "text": "Check this size"
}
```

## Result

id, and attachments (the images' ids) when it has images.

`id`, and `attachments` (the images' ids) when it has images; undo step `Add Comment C1`

## Refusals and errors

- A refused image refuses its command: nothing of it is added.

## In the reference

**Images.** A comment and each reply may carry images: a picture of the place, marked up, or of the result (an agent's too). `add_comment`, `reply_comment` and `edit_comment` take `attachments`, `[{"data": "<base64>", "name": "capture.png"}]`: each a PNG or JPEG file of at most 4 MB (`the image is 5.2 MB, more than the 4 MB a comment's image may be`; `only PNG and JPEG images can be attached, and this one is BMP`; `image 2: …` for the second of several), its `name` cut to the file's name (`image.png` when none). The images come with their comment or reply in its one undo step. A refused image refuses its command: nothing of it is added. Each is listed as:

## Also described in

- [Comments](../topics/comments.md)
