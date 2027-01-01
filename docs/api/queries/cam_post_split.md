# `cam_post_split`

Plans one program per tool for a milling setup: each file's operations and the order the files run in.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_post_split", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `copies` |  |  |  |  | (as `cam_post`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_post_split",
  "setup": 1
}
```

## Result

`{setup, files: [{number, tool, operations, names, after}]}`: a program for each tool of a milling setup, in the order they run ([CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool))

## Also described in

- [CAM: posts, machines and tool libraries › CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)
