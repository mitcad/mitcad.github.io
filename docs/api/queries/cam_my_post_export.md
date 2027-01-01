# `cam_my_post_export`

Gives the text of a post file of one of the design's posts of your own, to share it, without changing the design.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_my_post_export", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dialect` |  |  |  |  | (`my:<id>`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "dialect": "my:shop-grbl",
  "query": "cam_my_post_export"
}
```

## Result

`{text, file}`: the design's post as a library's file has it, and a name for the file. Refused for a built-in dialect ("Only a post of your own is exported: save the controller's post as My Post first.")

## Refusals and errors

- Refused for a built-in dialect ("Only a post of your own is exported: save the controller's post as My Post first.")
