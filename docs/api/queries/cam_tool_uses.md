# `cam_tool_uses`

Lists the CAM operations that cut with a machine's tools, with the tool number each uses, and the numbers they use that no tool of the machine has.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_tool_uses", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` |  |  |  |  | (the design's machine) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "machine": "mill",
  "query": "cam_tool_uses"
}
```

## Result

`{machine, uses: [{setup, setup_name, operation, name, tool, role (tool, rest_from), has_tool}], missing}`: the operations of the setups on it with the tool numbers they use; `missing` the numbers they use that no tool of the machine has (none for a machine the design does not keep)

## Also described in

- [CAM: posts, machines and tool libraries › CAM: machine and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md#cam-machine-and-tool-libraries)
