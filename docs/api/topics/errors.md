# Errors

What an agent tells the user of an error in an MCP result, and what it keeps. An error there has up to three parts, the same as a feature's failure ([Errors: message, places and detail](../topics/errors-message-places-and-detail.md)):

| Field | What it is | Use |
|---|---|---|
| `error` | the short cause in the design's words: the feature's name and what is wrong, without topological names, region keys or coordinates (an MCP text still names an array's entry, `commands[2]`, and a failed feature's uid, `F57`) | summarize this to the user |
| `error_detail` | the same text with the exact names, ids and coordinates the short one leaves out, word for word as the model gave it; only where it differs from `error` | keep it whole for diagnosis and bug reports; do not shorten or paraphrase it |
| `places` | the faces, edges, vertices, sketch regions, points, occurrences and joints the error is about, each with its exact persistent reference (`name`, `body`, `sketch`, `at`, `path`, `feature`) | select or query that geometry with them (`model_query`, `ui_select`); a place is never replaced by a shorter label |

An error with nothing to place has `error` only. A result's keys are in alphabetical order, so its text shows `error` before `error_detail`. Where they are:

- **A refused `model_command`** (`isError`, `applied: false`; in an array also `entry` and `undone`): nothing of the call stayed. Its `error`, `error_detail` and `places` as above.
- **An applied `model_command` whose added or edited feature fails** (`isError`, `applied: true`; in an array `stopped_at`): the feature stays in the timeline. `error` is `F57 (Chamfer3) was added but failed: <the short cause>. It stays in the timeline; …`, `error_detail` the same with the exact cause, `places` those of the failed features. Each entry of `failed_features` keeps the model's form ([Failed features in command results](../topics/failed-features-in-command-results.md)): `error` exact, `message` the short cause where it differs, `places`.
- **Other tools' errors** (`model_query`, `model_export`, `model_render`, `model_reference`): the same, where the model's text carries places.
- **The `timeline` and `feature` queries:** a failed feature's `error` is the exact text; its short cause and its places are its error notice in `notices` (`level` `error`, `message`, `places`).

```json
{"applied": false, "entry": 1, "undone": 1,
 "error": "commands[1]: an edge is listed more than once; the 1 step(s) of the entries before it were undone",
 "error_detail": "commands[1]: edge E{F2:end(r{…})|F2:side(r{…})} is listed more than once; the 1 step(s) of the entries before it were undone",
 "places": [{"kind": "edge", "body": "F2.b0", "name": "E{F2:end(r{…})|F2:side(r{…})}"}]}
```

For a bug report keep the whole result as it came: `isError`, `applied`, `entry` or `stopped_at`, `error`, `error_detail`, `places`, `failed_features`, warnings and notices. Tell the user the `error`; quote `error_detail` and `places` only where the exact reference matters.

**The exact text.** A client that reads names from an MCP result's error reads `error_detail` where there is one, else `error`: that is the model's exact text word for word. The model's own results keep their own form: a command's `error` and `error_notice`, `failed_features`, and the queries.
