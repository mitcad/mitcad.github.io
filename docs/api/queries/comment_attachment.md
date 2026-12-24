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

```json
{
  "comment": "C1",
  "id": "A2",
  "query": "comment_attachment"
}
```

## Result

an image's fields (below) with `comment` and `data`, the file's bytes in base64, as they were attached. Through MCP's `model_query` the bytes come as an image block with its `mimeType` instead of `data`

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
