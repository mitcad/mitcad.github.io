# `reopen_comment`

Opens a comment again, with an optional reply saying why.

A command of [Comments](../topics/comments.md). Run as `{"cmd": "reopen_comment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The comment (C3) |
| `author` | string |  |  | no | Set by MCP to the client's name; a value given is replaced |
| `text` | string |  |  | no | A reply saying why |

## Example

```json
{
  "cmd": "reopen_comment",
  "id": "C1",
  "text": "The wall is still 2 mm"
}
```

## Result

status `open`; undo step `Reopen C1`. An open comment without a `text` changes nothing; with one it gets the reply

## Refusals and errors

- Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id.
- The refusals: `C1 has no reply 3 (replies are numbered from 1)`, `a comment needs a text`, `a reply needs a text`, `C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`, and without any change asked `an edit gives a new text, images to attach or images to remove`.

## In the reference

**Editing.** A comment or one of its replies is edited after it was written, whoever wrote it (the user or an agent): its text changed, single images removed and new ones attached, in one command and one undo step. Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id. The refusals: `C1 has no reply 3 (replies are numbered from 1)`, `a comment needs a text`, `a reply needs a text`, `C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`, and without any change asked `an edit gives a new text, images to attach or images to remove`. Replacing an image is removing it and attaching another in the same edit. What stays: the author and the time of the comment or reply, its target and place, its other replies, the status and the resolution (an addressed comment stays addressed after its text changes; opening it again is `reopen_comment`'s), and the images kept, with their ids and bytes. MCP passes the command as given (an edit names no author), and an effective edit grows the `comments` revision, so a subscriber of `mitcad://comments` hears of it.

## Also described in

- [Comments](../topics/comments.md)
