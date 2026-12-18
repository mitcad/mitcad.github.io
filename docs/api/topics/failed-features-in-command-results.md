# Failed features in command results

A feature that fails does not reject a command: the command is applied and the feature is skipped. So that a client can tell "the feature this command made fails" from "a feature elsewhere fails", a command's result has, when any feature is in error after it, `"failed_features"`: every failed feature in timeline order, each

- `uid`, `name`, `error` (the feature's error for agents: with its topological names, ids and coordinates);
- `message`: what a person reads of it, without those, when it differs from `error`; `places`: the faces, edges, vertices and points it is about, when it has any ([Errors: message, places and detail](../topics/errors-message-places-and-detail.md));
- `edited`: the command added the feature or edited it: its definition, suppression or component changed, or it is the `uid` of `edit_feature`, `suppress_feature` or `reorder_feature` or the `sketch` of a sketch command (an edit of a dimension's value changes no definition);
- `new`: it did not fail before the command (also a later feature this command broke, for example through a parameter, with `edited` false).

```json
{"changed": ["d4"], "recomputed": 1, "error": "Fillet1: fillet failed",
 "failed_features": [{"uid": "F3", "name": "Fillet1", "error": "fillet failed",
                      "edited": false, "new": true}]}
```

Without failed features the field is left out. `error` stays the first failed feature, as before; `error_notice` beside it is that failure as a person reads it (`level`, `message` "Fillet1: …" without names, ids or coordinates, `target`, `places`), which the application's status line shows. The MCP server's `model_command` is an error only when one of these is `edited` and lists them at the top level (docs/mcp.md). Its `error` text then says that the feature stays in the timeline and how to remove it: `F57 (Fillet3) was added but failed: fillet failed. It stays in the timeline; edit it, or remove it with undo or delete_feature` ("was changed" for an edit; an array's entry is named, `commands[1]: …`).
