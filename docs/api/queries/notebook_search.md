# `notebook_search`

Finds a text on every page of the design; through MCP only in what the user approved.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "notebook_search", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` |  |  |  |  |  |
| `limit` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "notebook_search",
  "text": "bearing"
}
```

## Result

`found`: `page`, `line`, `text`

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
