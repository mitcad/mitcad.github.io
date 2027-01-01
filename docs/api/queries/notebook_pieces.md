# `notebook_pieces`

Lists the pieces of all pages and the files, each approved for assistants by itself.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "notebook_pieces", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  | no | (optional: only what this drawing's sheets show) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "notebook_pieces"
}
```

## Result

the `pieces` of every page, and the `files`

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
