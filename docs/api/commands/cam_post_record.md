# `cam_post_record`

Records the program a setup was posted to a file as: the next cam_post compares with it before writing (model_reference {"section": "CAM: posts of your own and the changed lines of a repeat post"}).

A command of [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md). Run as `{"cmd": "cam_post_record", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `record` | object |  |  | yes | cam_post's record (dialect, units, program, choices, mitcad) with the text written and the date (2026-12-01) |
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |

- It replaces the setup's earlier record; it does not write the file.

## Example

```json
{
  "cmd": "cam_post_record",
  "record": {
    "choices": "77a0",
    "date": "2026-12-01",
    "dialect": "grbl",
    "program": "5d1c",
    "text": "G21\nM30\n",
    "units": "millimetres"
  },
  "setup": 1
}
```

## Result

`{}`: the program the setup's next `cam_post` compares with, replacing the earlier one (a text over 2 MB is kept by its fingerprint only); undo `Record Posted Program`. No input of the toolpaths: they stay up to date

## In the reference

- **`cam_post`**'s `compare`, against the program last recorded for the setup: `{"state": "first"}` without one; else `state` (`same`: the same text; `post_changed`: the same program and choices, another text; `toolpaths_changed`; `choices_changed`), `posted` (its date), `mitcad`, `dialect`, `units`, `lines`, `toolpaths_changed`, `choices_changed`, and with `post_changed` the changed lines: `changed` (per run the longer side), `removed`, `added`, `changes: [{old_line, new_line, old, new}]` (lines 1-based; at most 2000 lines carried) and `complete`. `record` is what `cam_post_record` keeps once the text is written.

## Also described in

- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
