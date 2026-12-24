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

`changed` (false when nothing changes: the same text, nothing removed or attached), and `attachments` (the new images' ids, the next ones of the design's sequence) when it attached any; undo step `Edit Comment C1` or `Edit Reply to C1`, none when nothing changes

## Refusals and errors

- A refused image refuses its command: nothing of it is added.

## In the reference

```json
{"cmd": "edit_comment", "id": "C1", "reply": 1, "text": "Like this one",
 "remove_attachments": ["A2"],
 "attachments": [{"data": "<base64>", "name": "better.png"}]}
→ {"changed": true, "attachments": ["A6"]}
```

(`{"cmd": "edit_comment", "id": "C1", "text": "…"}` changes the comment's text and answers `changed` alone.)

**Images.** A comment and each reply may carry images: a picture of the place, marked up, or of the result (an agent's too). `add_comment`, `reply_comment` and `edit_comment` take `attachments`, `[{"data": "<base64>", "name": "capture.png"}]`: each a PNG or JPEG file of at most 4 MB (`the image is 5.2 MB, more than the 4 MB a comment's image may be`; `only PNG and JPEG images can be attached, and this one is BMP`; `image 2: …` for the second of several), its `name` cut to the file's name (`image.png` when none). The images come with their comment or reply in its one undo step. A refused image refuses its command: nothing of it is added. Each is listed as:

## Also described in

- [Comments](../topics/comments.md)
- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
