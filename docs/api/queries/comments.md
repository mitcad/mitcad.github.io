# `comments`

Lists the comments, or those with a status or on a target, with their targets and places.

A query of [Comments](../topics/comments.md). Asked as `{"query": "comments", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `status` |  |  |  | no | (optional: `"open"`, or a list `["open", "addressed"]`) |
| `target` |  |  |  | no | (optional: only comments on that target, compared as stored) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "comments",
  "status": "open"
}
```

## Result

`comments`: each as above with `label` and `place` as its target is found now (for an orphan its last known place, `label` from what is left of the target, and `error`, why it is gone), `orphaned`, `resolution` (null until addressed) and `addressed_by` once addressed, and the images' fields (`attachments`, no bytes); `open`: the number of open comments in the design, whatever the filters; `revision`: a number that grows whenever the comments as listed change (a command, an image attached or removed, an effective edit, undo, redo, a target found elsewhere or gone) and stays while they do not, for a client to tell whether to read them again

## Refusals and errors

- Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id.
- The refusals: `C1 has no reply 3 (replies are numbered from 1)`, `a comment needs a text`, `a reply needs a text`, `C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`, and without any change asked `an edit gives a new text, images to attach or images to remove`.
- An id twice, an empty text, author, resolution or reply, or fields that are no target are refused on load, in words as the application shows it (`a comment is damaged: its text is empty`), with the field and the ids as the error's detail for agents and the log (`comments[1] (C2): the text is empty`); a target that is not found loads as an orphan.
- A build that does not know comments on the whole design refuses a design with one (`design` is an unknown field of a target), as it refuses a feature type it does not know; there is no compatibility layer.

## In the reference

**Editing.** A comment or one of its replies is edited after it was written, whoever wrote it (the user or an agent): its text changed, single images removed and new ones attached, in one command and one undo step. Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id. The refusals: `C1 has no reply 3 (replies are numbered from 1)`, `a comment needs a text`, `a reply needs a text`, `C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`, and without any change asked `an edit gives a new text, images to attach or images to remove`. Replacing an image is removing it and attaching another in the same edit. What stays: the author and the time of the comment or reply, its target and place, its other replies, the status and the resolution (an addressed comment stays addressed after its text changes; opening it again is `reopen_comment`'s), and the images kept, with their ids and bytes. MCP passes the command as given (an edit names no author), and an effective edit grows the `comments` revision, so a subscriber of `mitcad://comments` hears of it.

**The file.** `comments` (each with its stored fields and `place`, the last known one; `"orphaned": true` only for an orphan; `last_name` only with a target of the CAM) and `next_comment` where it is not one past the largest id listed; a design without comments leaves both out. Builds without comment support handle these as fields of a newer MitCad. An id twice, an empty text, author, resolution or reply, or fields that are no target are refused on load, in words as the application shows it (`a comment is damaged: its text is empty`), with the field and the ids as the error's detail for agents and the log (`comments[1] (C2): the text is empty`); a target that is not found loads as an orphan. A build that does not know comments on the whole design refuses a design with one (`design` is an unknown field of a target), as it refuses a feature type it does not know; there is no compatibility layer. So does one that does not know the targets of the CAM (`cam_setup`, `cam_operation`, `cam_pattern`) with a design that has a comment on one; a design without such a comment is written as before.

## Also described in

- [Properties › Design properties](../topics/properties.md#design-properties)
- [CAM: posts, machines and tool libraries › CAM: RichAuto DSP](../topics/cam-posts-machines-and-tool-libraries.md#cam-richauto-dsp)
- [Comments](../topics/comments.md)
- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
