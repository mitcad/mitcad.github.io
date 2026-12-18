# `reply_comment`

Replies to a comment; its status stays.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "reply_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `text` | string |  |  | yes | The reply |
| `attachments` | array of object |  |  | no | Images to attach: a picture of the place or of the result; comment_attachment gives one back |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |

## Example

```json
{
  "cmd": "reply_comment",
  "id": "C1",
  "text": "Done in Extrude2"
}
```

## Result

reply (its number from 1), and attachments (the images' ids) when it has images.

`reply` (its number from 1), and `attachments` when it has images; undo step `Reply to C1`; the status stays

## Refusals and errors

- A refused image refuses its command: nothing of it is added.

## In the reference

**Images.** A comment and each reply may carry images: a picture of the place, marked up, or of the result (an agent's too). `add_comment`, `reply_comment` and `edit_comment` take `attachments`, `[{"data": "<base64>", "name": "capture.png"}]`: each a PNG or JPEG file of at most 4 MB (`the image is 5.2 MB, more than the 4 MB a comment's image may be`; `only PNG and JPEG images can be attached, and this one is BMP`; `image 2: …` for the second of several), its `name` cut to the file's name (`image.png` when none). The images come with their comment or reply in its one undo step. A refused image refuses its command: nothing of it is added. Each is listed as:

## Also described in

- [Comments](../topics/comments.md)
