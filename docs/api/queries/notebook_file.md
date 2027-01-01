# `notebook_file`

Gives a picture or a file of the Notebook, as base64 data; through MCP only one the user approved.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "notebook_file", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "test.png",
  "query": "notebook_file"
}
```

## Result

its `data` in base64, `picture`, `program`

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
