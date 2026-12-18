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

The reference has no example of it.

## Result

`comments`: each as above with `label` and `place` as its target is found now (for an orphan its last known place, `label` from what is left of the target, and `error`, why it is gone), `orphaned`, `resolution` (null until addressed) and `addressed_by` once addressed, and the images' fields (`attachments`, no bytes); `open`: the number of open comments in the design, whatever the filters; `revision`: a number that grows whenever the comments as listed change (a command, an image attached or removed, undo, redo, a target found elsewhere or gone) and stays while they do not, for a client to tell whether to read them again

## Refusals and errors

- An id twice, an empty text, author, resolution or reply, or fields that are no target are refused on load, in words as the application shows it (`a comment is damaged: its text is empty`), with the field and the ids as the error's detail for agents and the log (`comments[1] (C2): the text is empty`); a target that is not found loads as an orphan.

## In the reference

**The file.** `comments` (each with its stored fields and `place`, the last known one; `"orphaned": true` only for an orphan) and `next_comment` where it is not one past the largest id listed; a design without comments leaves both out, so older versions read it. An id twice, an empty text, author, resolution or reply, or fields that are no target are refused on load, in words as the application shows it (`a comment is damaged: its text is empty`), with the field and the ids as the error's detail for agents and the log (`comments[1] (C2): the text is empty`); a target that is not found loads as an orphan.

## Also described in

- [Editing comments and replies](../topics/editing-comments-and-replies.md)
- [Design properties](../topics/design-properties.md)
- [Comments](../topics/comments.md)
