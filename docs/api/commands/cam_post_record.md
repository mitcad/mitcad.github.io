# `cam_post_record`

Records the program a setup was posted to a file as: the next cam_post compares with it before writing (model_reference {"section": "CAM: posts of your own"}).

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_post_record", …}`.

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

`{}`: the program the setup's next `cam_post` compares with, replacing the earlier one (a text over 2 MB is kept by its fingerprint only); undo `Record Posted Program`. It writes no file and is no input of the toolpaths: they stay up to date

## Also described in

- [CAM: posts, machines and tool libraries › CAM: a repeat post's changed lines](../topics/cam-posts-machines-and-tool-libraries.md#cam-a-repeat-posts-changed-lines)
