# `cam_my_post_delete`

Deletes one of the design's posts of your own; refused while a machine or a setup writes with it.

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_my_post_delete", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The post's id |

## Example

```json
{
  "cmd": "cam_my_post_delete",
  "id": "shop-grbl"
}
```

## Result

`{}`; undo `Delete CAM Post`. Refused while a machine or a setup writes with it

## Refusals and errors

- Refused while a machine or a setup writes with it
- Deletes one of the design's posts of your own; refused while a machine or a setup writes with it.

## Also described in

- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
