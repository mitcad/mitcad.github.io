# `comment_attachment`

Gives an image attached to a comment, as base64 data.

A query of [Comments](../topics/comments.md). Asked as `{"query": "comment_attachment", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `comment` |  |  |  |  |  |
| `id` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

an image's fields (below) with `comment` and `data`, the file's bytes in base64, as they were attached. Through MCP's `model_query` the bytes come as an image block with its `mimeType` instead of `data`
