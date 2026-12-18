# `edit_comment`

Edits a comment or, with reply, one of its replies: its text, images removed and images attached after the ones it keeps, all checked first and one undo step; give at least one of text, attachments and remove_attachments. The author, the time, the target, the status and the resolution stay; kept images keep their ids.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "edit_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `attachments` | array of object |  |  | no | Images to attach: a picture of the place or of the result; comment_attachment gives one back |
| `remove_attachments` | array of string |  |  | no | Images of this comment or reply to remove (A2), as the comments query lists them; replace an image by removing it and attaching another |
| `reply` | integer |  |  | no | The reply to edit, from 1 as the comments query lists them; left out: the comment itself |
| `text` | string |  |  | no | Its new text; left out: the text stays |

## Example

```json
{
  "cmd": "edit_comment",
  "id": "C1",
  "text": "Make this wall 4 mm"
}
```

```json
{
  "cmd": "edit_comment",
  "id": "C1",
  "remove_attachments": [
    "A3"
  ],
  "reply": 2
}
```

## Result

changed (false when nothing changes), and attachments (the new images' ids) when it attached any.

`changed`, and `attachments` (the new images' ids) when it added any; undo step `Edit Comment C1` or `Edit Reply to C1`, none when nothing changes

## Also described in

- [Editing comments and replies](../topics/editing-comments-and-replies.md)
