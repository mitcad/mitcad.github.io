# `remove_comment_attachment`

Removes an image from a comment or one of its replies; its id is not given again.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "remove_comment_attachment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `comment` | string |  |  | yes | The comment (C3) |
| `id` | string |  |  | yes | The image (A2), as the comments query lists it |

## Example

```json
{
  "cmd": "remove_comment_attachment",
  "comment": "C1",
  "id": "A2"
}
```

## Result

the image goes from the comment or the reply it is on (the image viewer's Remove Image); undo step `Remove Image`; its id is not given again
