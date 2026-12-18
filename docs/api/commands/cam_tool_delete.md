# `cam_tool_delete`

Deletes a tool from a machine's tool library.

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_tool_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` | string |  |  | yes | The machine's id |
| `number` | integer |  |  | yes | The tool's number |

## Example

```json
{
  "cmd": "cam_tool_delete",
  "machine": "router",
  "number": 1
}
```

## Result

`{}`; undo `Delete CAM Tool`
