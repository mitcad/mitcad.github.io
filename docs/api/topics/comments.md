# Comments

Notes pinned to the model that point an AI agent at the right place: the user marks a face, edge, feature or point with "make this hole an M6 thread", the agent (MCP or the chat panel) reads the open comments, does the work and marks each addressed with what it did, and the user resolves them. They are not [annotations](../topics/annotations.md), which are dimensions and notes of the design itself. Each change is an undo step of its own that recomputes nothing.

| Field | Meaning |
|---|---|
| `id` | `C1`, `C2`, …: the next one is one past the largest ever used, so an id is not given again within the design (a design whose comments were all deleted starts again at `C1` when it is opened again). |
| `text` | what is asked, trimmed; not empty. |
| `target` | what it is pinned to (below), stored as given: names trimmed, the root's `component` and an empty `occurrence` left out. |
| `status` | `open`, `addressed` (the work is done, with a `resolution`) or `resolved` (the user accepted it). |
| `component` | only where it is about a whole component (`add_component_todo`, `pin_todo_to_component`): that component. `target` is then `{"design": true}`; `label` is the component's name, and `place` the middle of its bodies, its origin without one. |
| `orphaned` | the target is not found at the timeline marker (a feature removed the face, the feature was deleted or rolled back): the comment stays, at its last known `place`, until the target is found again or it is retargeted. A flag, not a status. |
| `author` | `user`, or an MCP client's name (`claude-code`): the MCP layer writes its client's name on every comment command, so a client cannot pose as the user. Left out in a command: `user`. |
| `resolution`, `addressed_by` | what was done and who wrote it, set by `address_comment`; kept when the comment is reopened, until the next address replaces them. |
| `replies` | `{"author", "text", "created"}` each, in order, with `attachments` where it has images. |
| `created` | when it was written, UTC `YYYY-MM-DDTHH:MM:SSZ`. |
| `attachments` | the comment's images, listed where it has any; see *Images* below. |

**Targets** take the field names of the `measure` query's picks:

| `target` | Pinned to | `label` | `place` |
|---|---|---|---|
| `{"feature": "F7"}` | a timeline feature, while it is in the timeline (also rolled back or suppressed) | its name, `Hole1` | its first body's (`F7.b0`) box centre; null without one |
| `{"body": "F2.b0", "occurrence": "O1/O4"}` | a body | its name, `Body1` | its box centre |
| `{"body": …, "face": "F2:side(…)", "occurrence": …}` | a face by topological name, or its pieces after splits | `Body1 › Extrude1 side face` (the feature that made the face and its role) | a planar face's middle on its plane (as `measure` gives it), else its box's middle |
| `{"body": …, "edge": "E{…}", "occurrence": …}` | an edge | `Body1 › edge` | its middle, else a straight edge's ends' middle or a circle's centre |
| `{"body": …, "vertex": "V{…}", "occurrence": …}` | a vertex | `Body1 › vertex` | its point |
| `{"sketch": "F1", "curve": "c4"}`, `"point": "p3"`, `"constraint": "k2"`, `"dimension": "k5"` | a sketch's curve, point, constraint or dimension (constraints and dimensions share the `k` numbers) | `Sketch1 › line c4`, `Sketch1 › point p3`, `Sketch1 › horizontal k2`, `Sketch1 › dimension k5` | the middle of the points it uses as the sketch last solved |
| `{"parameter": "width"}` | a parameter, by its name: a rename (`rename_parameter`, or a value slot's `name = expression`) rewrites the target in its own undo step, so the comment follows it and is not orphaned | its name | null |
| `{"at": [x, y, z], "component": "C3", "occurrence": "O1/O4"}` | a free point in its component's coordinates (`component` empty or left out: the root), following the occurrence as an annotation's `at` does | `Point` | the point placed |
| `{"design": true}` | the whole design: a request about the design as a whole, also in an empty design before any geometry; alone (no other field, no `occurrence`); always found, so never orphaned; `false` is no target | `Design` | null |
| `{"cam_setup": 1}`, `{"cam_operation": 4}` | a CAM setup or an operation, by its `id` in `cam_setups`; alone. Ids are not given again, so a renamed or moved one keeps its comments, and a copy of an operation has none | its name, `Pocket 1` | null |
| `{"cam_pattern": 4}` | the toolpath pattern an operation is in, by that operation's id (a pattern has no id); alone. When the operation leaves the pattern, the target names another of its operations in the same undo step | its name, `Pattern 1` | null |

`occurrence` is optional as in `measure`: left out, the root's, or the owner's only placement. In a component placed more than once, a target without one is on every copy: `places` lists them all, `place` is the first. `place` is mm in the design's (root's) coordinates at the marker, where a pin goes. A target is refused when it is added or retargeted unless it is found at the marker (`the comment's target: the face F2:end(…) is gone from Body1`, `the feature F9 is gone`, `c99 is gone from Sketch1`, `Extrude1 is no sketch`, `the parameter depth is gone`, `the component C5 is gone`, `the operation 9 is gone`), or when its fields are no target (`a target is {"feature"}, …, or {"design": true}`).

| Command | Fields | Result |
|---|---|---|
| `add_comment` | `text`, `target`, `author` (default `user`), optional `attachments` (images, below) | `id`, and `attachments` (the images' ids) when it has images; undo step `Add Comment C1` |
| `edit_comment` | `id`; `reply` (optional: the reply to edit, from 1 as the `comments` query lists them; left out: the comment itself); at least one of `text` (the new text, trimmed, not empty; left out, the text stays), `attachments` (images to attach after the ones it keeps, as `add_comment` takes them) and `remove_attachments` (images of that comment or reply to remove, `["A2"]`, each one it has, once) | `changed` (false when nothing changes: the same text, nothing removed or attached), and `attachments` (the new images' ids, the next ones of the design's sequence) when it attached any; undo step `Edit Comment C1` or `Edit Reply to C1`, none when nothing changes |
| `reply_comment` | `id`, `text`, `author`, optional `attachments` | `reply` (its number from 1), and `attachments` when it has images; undo step `Reply to C1`; the status stays |
| `retarget_comment` | `id`, `target` | `changed`; clears `orphaned` and takes the new target's place (none for a parameter or the whole design, never the old target's); undo step `Retarget C1`, none when nothing changes |
| `address_comment` | `id`, `resolution` (not empty), `author` | status `addressed` with its `resolution` and `addressed_by`; undo step `Address C1`, none when it is addressed so already. A resolved comment is refused (`C1 is resolved: reopen it first`) |
| `resolve_comment` | `id` | status `resolved` (from open or addressed); undo step `Resolve C1`, none when resolved already. An MCP client's is refused unless *Preferences › AI Assistants › Agents may mark to-dos done* is on (the MCP layer's check; the model does not know who calls) |
| `reopen_comment` | `id`, optional `text` (a reply saying why) and `author` | status `open`; undo step `Reopen C1`. An open comment without a `text` changes nothing; with one it gets the reply |
| `delete_comment` | `id` | undo step `Delete Comment C1`; its id is not given again |
| `remove_comment_attachment` | `comment`, `id` (`A2`) | the image goes from the comment or the reply it is on (the image viewer's Remove Image); undo step `Remove Image`; its id is not given again |

| Query | Fields | Result |
|---|---|---|
| `comments` | `status` (optional: `"open"`, or a list `["open", "addressed"]`), `target` (optional: only comments on that target, compared as stored) | `comments`: each as above with `label` and `place` as its target is found now (for an orphan its last known place, `label` from what is left of the target, and `error`, why it is gone), `orphaned`, `resolution` (null until addressed) and `addressed_by` once addressed, and the images' fields (`attachments`, no bytes); `open`: the number of open comments in the design, whatever the filters; `revision`: a number that grows whenever the comments as listed change (a command, an image attached or removed, an effective edit, undo, redo, a target found elsewhere or gone) and stays while they do not, for a client to tell whether to read them again |
| `comment_attachment` | `comment`, `id` | an image's fields (below) with `comment` and `data`, the file's bytes in base64, as they were attached. Through MCP's `model_query` the bytes come as an image block with its `mimeType` instead of `data` |

**Editing.** A comment or one of its replies is edited after it was written, whoever wrote it (the user or an agent): its text changed, single images removed and new ones attached, in one command and one undo step. Everything is checked before anything changes: a refusal leaves the comment as it was, makes no undo step and uses no image id. The refusals: `C1 has no reply 3 (replies are numbered from 1)`, `a comment needs a text`, `a reply needs a text`, `C1 has no image A2`, `reply 1 of C1 has no image A1`, `image A2 is removed more than once`, and without any change asked `an edit gives a new text, images to attach or images to remove`. Replacing an image is removing it and attaching another in the same edit. What stays: the author and the time of the comment or reply, its target and place, its other replies, the status and the resolution (an addressed comment stays addressed after its text changes; opening it again is `reopen_comment`'s), and the images kept, with their ids and bytes. MCP passes the command as given (an edit names no author), and an effective edit grows the `comments` revision, so a subscriber of `mitcad://comments` hears of it.

```json
{"cmd": "edit_comment", "id": "C1", "reply": 1, "text": "Like this one",
 "remove_attachments": ["A2"],
 "attachments": [{"data": "<base64>", "name": "better.png"}]}
→ {"changed": true, "attachments": ["A6"]}
```

(`{"cmd": "edit_comment", "id": "C1", "text": "…"}` changes the comment's text and answers `changed` alone.)

**Arrays.** Several commands in one array are each their own step, as any array's; MCP's `model_command` merges an array's steps into one (`merge_undo`), so an agent's model change and its `address_comment` in one array undo and redo together.

**Orphans.** After every command (also undo and redo) the API finds every comment's target at the marker and keeps what it found in the design without an undo step or a new revision: a target found keeps its `place` as the last known one and is no orphan; one gone is `orphaned` and keeps its place. Undo takes back a state as it was then (a face the undone feature removed is found again). A deleted setup, operation or toolpath pattern leaves its comment as an orphan whose `label` is the last name it had (kept with the comment as `last_name`). The edits that change occurrence paths or body ids carry the targets along in their own undo step: Reparent Occurrence (a path through the occurrence goes its new way), Move Features into a Component and Move History into Component (a body that went, where a path placed it, goes on through the new occurrence; with an explicit `destination` it takes the destination's path) and Save Component as Design with `replace` (the component's bodies, faces, edges and vertices by their new names). Reorient Design turns the comments' points and places with the design (`turn_comment`).

**Images.** A comment and each reply may carry images: a picture of the place, marked up, or of the result (an agent's too). `add_comment`, `reply_comment` and `edit_comment` take `attachments`, `[{"data": "<base64>", "name": "capture.png"}]`: each a PNG or JPEG file of at most 4 MB (`the image is 5.2 MB, more than the 4 MB a comment's image may be`; `only PNG and JPEG images can be attached, and this one is BMP`; `image 2: …` for the second of several), its `name` cut to the file's name (`image.png` when none). The images come with their comment or reply in its one undo step. A refused image refuses its command: nothing of it is added. Each is listed as:

| Field | Meaning |
|---|---|
| `id` | `A1`, `A2`, …: one sequence for the design's images, one past the largest ever used, so an id is not given again within the design and stays the image's while it is there. |
| `media_type` | `image/png` or `image/jpeg`. |
| `width`, `height` | in pixels, from the file's header. |
| `bytes` | the file's size. |
| `sha256` | the file's SHA-256, hex. |
| `name` | the file's name, no folders. |

**The file.** `comments` (each with its stored fields and `place`, the last known one; `"orphaned": true` only for an orphan; `last_name` only with a target of the CAM) and `next_comment` where it is not one past the largest id listed; a design without comments leaves both out. Builds without comment support handle these as fields of a newer MitCad. An id twice, an empty text, author, resolution or reply, or fields that are no target are refused on load, in words as the application shows it (`a comment is damaged: its text is empty`), with the field and the ids as the error's detail for agents and the log (`comments[1] (C2): the text is empty`); a target that is not found loads as an orphan. A build that does not know comments on the whole design refuses a design with one (`design` is an unknown field of a target), as it refuses a feature type it does not know; there is no compatibility layer. So does one that does not know the targets of the CAM (`cam_setup`, `cam_operation`, `cam_pattern`) with a design that has a comment on one; a design without such a comment is written as before.

The images are kept apart from the comments, in `comment_attachments`, in the comments' order: `{"comment": "C1", "reply": 2, "id": "A3", "name": "capture.png", "image": {"format": "png", "width", "height", "data"}}` (`reply` the reply's number from 1, left out for the comment's own image; `data` the file in base64), and `next_comment_attachment` where it is not one past the largest id listed. On load each must be on a comment and a reply of the file, its bytes a PNG or JPEG of the format and size its fields say and within the limit, each id once; the refusal says it in words (`an image of a comment is damaged: the image is a 2 × 2 png file, not the 3 × 2 png it says`), its detail names the field and the ids (`comment_attachments[0]: image A1: …`). A build without images handles both as fields of a newer MitCad: it opens the design with the comments and their text, and saving over it drops the images.
