# `cam_machine_delete`

Deletes one of the design's machines; refused while a setup uses it.

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_machine_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` | string |  |  | yes | The machine's id |

## Example

```json
{
  "cmd": "cam_machine_delete",
  "machine": "router"
}
```

## Result

`{}`; undo `Delete CAM Machine`. Refused while a setup uses it

## Refusals and errors

- Refused while a setup uses it
- Deletes one of the design's machines; refused while a setup uses it.

## Also described in

- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
