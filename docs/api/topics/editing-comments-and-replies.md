# Editing comments and replies

A comment or one of its replies is edited after it was written, whoever wrote it (the user or an agent): its text changed, single images removed and new ones attached, in one command and one undo step. `edit_comment` (the comments' table in `commands-2.md`, "Comments") takes:

| Field | Meaning |
|---|---|
| `id` | The comment (`C1`). |
| `reply` | Optional: the reply to edit, from 1 as the `comments` query lists them; left out: the comment itself. `C1 has no reply 3 (replies are numbered from 1)`. |
| `text` | Optional: the new text, trimmed, not empty (`a comment needs a text`, `a reply needs a text`); left out, the text stays. |
| `remove_attachments` | Optional: images of that comment or reply to remove (`["A2"]`), each one it has, once (`C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`). |
| `attachments` | Optional: images to attach after the ones it keeps, as `add_comment` takes them (a PNG or JPEG file of at most 4 MB each). |

At least one of `text`, `attachments` and `remove_attachments` is given (`an edit gives a new text, images to attach or images to remove`). Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id. Replacing an image is removing it and attaching another in the same edit. The result is `changed` (false when nothing changes: the same text, nothing removed or attached; then there is no undo step and the `comments` revision stays) and, when it attached images, `attachments`, their ids, the next ones of the design's sequence. The undo step is `Edit Comment C1` for the comment and `Edit Reply to C1` for a reply.

What stays: the author and the time of the comment or reply, its target and place, its other replies, the status and the resolution (an addressed comment stays addressed after its text changes; opening it again is `reopen_comment`'s), and the images kept, with their ids and bytes. A command with only `id` and `text` (`{"cmd": "edit_comment", "id": "C1", "text": "…"}`) changes the comment's text and answers `changed` alone. MCP passes the command as given (an edit names no author), and an effective edit grows the `comments` revision, so a subscriber of `mitcad://comments` hears of it. `remove_comment_attachment` removes one image alone (the image viewer's Remove Image).

```json
{"cmd": "edit_comment", "id": "C1", "reply": 1, "text": "Like this one",
 "remove_attachments": ["A2"],
 "attachments": [{"data": "<base64>", "name": "better.png"}]}
→ {"changed": true, "attachments": ["A6"]}
```
