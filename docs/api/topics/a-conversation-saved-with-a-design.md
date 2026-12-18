# A conversation saved with a design

The chat panel's Save Conversation to Model (app/COMMANDS.md) puts a snapshot of a design's conversation into its file, so that it goes to another computer with the design; no project version and nothing sent from a project ever holds one.

**The design file.** A single-file design may have the top-level field `conversation`, last of all:

```json
"conversation": {"format": "mitcad-conversation", "version": 1,
  "saved": "2026-12-04T12:00:00Z",
  "entries": [{"v": 1, "role": "user", "time": "2026-12-04T11:58:00Z",
               "agent": "claude", "text": "a 30 x 20 x 10 mm box"}]}
```

The entries are the chat history's without sessions. The model keeps it beside the definition like the preview: undo leaves it, a design comparison does not see it, a later save of the single file keeps it, an autosave writes it. A save in a project's form leaves it out and the document lets it go; copies made from a design's text elsewhere (Remove Project's single file, copies of linked designs) leave it out. One whose envelope is wrong (not an object, not the format, a newer version, entries that are not objects, larger than 32 MiB) is left out with the warning `the conversation saved with the design is left out: …`. A build without conversations ignores it as a newer MitCad's field.

**The bridge** (not JSON commands): `design_conversation` (its JSON, empty without one), `set_design_conversation` (a snapshot, "" for none; a wrong one is an error) and `save_design_copy_with_conversation(previous, path, json)` (a single-file copy with it, relative links rebased from `previous`; a `path` in a project is refused: `a copy with the conversation is saved outside projects, so that no project version holds the conversation`).

**The chat logic** (`agent_chat` ops): `history_snapshot` (`content`, `saved` → the snapshot; an error without a message), `history_snapshot_state` (`content`, `snapshot` → `state` `none`, `same`, `differs` or `invalid`, `count`), `history_restore` (`snapshot`, `notice` → `content`, the history lines ended by the notice with the event `restored`, and `entries`), `design_conversation` (`content`: a design file's text → `conversation` or null; answered by the bridge, as `mitcad-mcp` does not depend on the model and checks the snapshot's envelope with constants of its own, which a test holds to the model's); `history_read` adds `restored` (no session took the restored conversation up yet), `history_handoff` takes `restored` (its preface says the conversation was saved with the design), and every agent's `message` takes `handoff`, the first text before the message.

A file whose text is no JSON object but names the field stays as it is with a warning.

**MitCad Cloud**: `save` and the upload of a design file take the conversation out of its text and write the folder's file without it, so the version uploaded matches it; one that cannot be taken out is not uploaded (`invalid`). Moving a project to MitCad Cloud with all its saved history refuses, before anything is made there, when a saved version of a design holds one (`invalid`, `Nothing was uploaded: a saved version of the project holds a chat conversation …`); the history's upload checks it again.
